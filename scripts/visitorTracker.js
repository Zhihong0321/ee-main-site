const db = require('../db');

/**
 * Classifies a user-agent string into visitor types: human, seo_crawler, ai_crawler, or other_bot
 * @param {string} ua User-Agent string
 * @returns {{ type: string, name: string|null }}
 */
function isSuspiciousProbePath(pathname) {
  const path = (pathname || '').toLowerCase().split('?')[0];
  if (!path || path === '/') return false;

  const exactOrPrefix = [
    '/.env',
    '/.git',
    '/wp-',
    '/wordpress',
    '/xmlrpc.php',
    '/phpinfo.php',
    '/admin',
    '/administrator',
    '/vendor/phpunit',
    '/server-status',
    '/config',
    '/backup',
    '/backups'
  ];
  if (exactOrPrefix.some(prefix => path === prefix || path.startsWith(prefix + '/') || path.startsWith(prefix))) {
    return true;
  }

  return /\.(env|ini|conf|config|sql|bak|backup|old|log|php)$/i.test(path);
}

function classifyVisitor(ua, pathname = '') {
  if (isSuspiciousProbePath(pathname)) {
    return { type: 'other_bot', name: 'Security Scanner' };
  }

  if (!ua) return { type: 'human', name: null };
  const uaLower = ua.toLowerCase();

  // 1. LLM / AI Bots
  const aiBots = [
    { name: 'ChatGPT-User', pattern: 'chatgpt-user' },
    { name: 'Perplexity-User', pattern: 'perplexity-user' },
    { name: 'Claude-User', pattern: 'claude-user' },
    { name: 'Claude-SearchBot', pattern: 'claude-searchbot' },
    { name: 'MistralAI-User', pattern: 'mistralai-user' },
    { name: 'DuckAssistBot', pattern: 'duckassistbot' },
    { name: 'Meta-ExternalAgent', pattern: 'meta-externalagent' },
    { name: 'Bytespider', pattern: 'bytespider' },
    { name: 'Amazonbot', pattern: 'amazonbot' },
    { name: 'GPTBot', pattern: 'gptbot' },
    { name: 'OAI-SearchBot', pattern: 'oai-searchbot' },
    { name: 'ClaudeBot', pattern: 'claudebot' },
    { name: 'Claude-Web', pattern: 'claude-web' },
    { name: 'PerplexityBot', pattern: 'perplexitybot' },
    { name: 'Google-Extended', pattern: 'google-extended' },
    { name: 'Applebot-Extended', pattern: 'applebot-extended' },
    { name: 'Cohere', pattern: 'cohere-ai' },
    { name: 'Cohere', pattern: 'cohere' },
    { name: 'MetaBot', pattern: 'metabot' },
    { name: 'MetaBot', pattern: 'facebookexternalhit' },
    { name: 'CCBot', pattern: 'ccbot' },
    { name: 'Diffbot', pattern: 'diffbot' },
    { name: 'YouBot', pattern: 'youbot' }
  ];

  for (const bot of aiBots) {
    if (uaLower.includes(bot.pattern)) {
      return { type: 'ai_crawler', name: bot.name };
    }
  }

  // 2. SEO Spiders
  const seoSpiders = [
    { name: 'Googlebot', pattern: 'googlebot' },
    { name: 'Bingbot', pattern: 'bingbot' },
    { name: 'Baiduspider', pattern: 'baiduspider' },
    { name: 'YandexBot', pattern: 'yandexbot' },
    { name: 'Sogou Spider', pattern: 'sogouspider' },
    { name: 'DuckDuckBot', pattern: 'duckduckbot' },
    { name: 'Yahoo! Slurp', pattern: 'yahoo! slurp' }
  ];

  for (const bot of seoSpiders) {
    if (uaLower.includes(bot.pattern)) {
      return { type: 'seo_crawler', name: bot.name };
    }
  }

  // 3. General bots/crawlers/scrapers
  const generalBots = ['bot', 'crawler', 'spider', 'scrap', 'curl', 'wget', 'python', 'node-fetch', 'headless', 'selenium', 'playwright'];
  for (const botPattern of generalBots) {
    if (uaLower.includes(botPattern)) {
      return { type: 'other_bot', name: 'Generic Bot/Scraper' };
    }
  }

  // 4. Default to Human; reporting applies stricter quality filters later.
  return { type: 'human', name: null };
}

/**
 * Express middleware to track visitor information and log it to PostgreSQL
 */
function trackVisitor(req, res, next) {
  // Exclude static assets
  const staticAssetRegex = /\.(css|js|png|jpg|jpeg|gif|svg|ico|webp|woff|woff2|ttf|map|json|xml)$/i;
  
  const isStatic = staticAssetRegex.test(req.path) || 
                   req.path.startsWith('/css/') || 
                   req.path.startsWith('/logo.png') ||
                   req.path.startsWith('/favicon.ico');
                   
  if (isStatic) {
    return next();
  }

  const start = Date.now();

  // Listen to response finish to log details asynchronously
  res.on('finish', async () => {
    const duration = Date.now() - start;
    let ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';
    // If x-forwarded-for has multiple IPs, take the first one
    if (ip && ip.includes(',')) {
      ip = ip.split(',')[0].trim();
    }
    const ua = req.get('User-Agent') || '';
    const url = req.originalUrl || req.url;
    const referer = req.get('Referer') || req.get('Referrer') || '';
    const method = req.method;
    const statusCode = res.statusCode;
    // req.isMobile is set by the detectDevice middleware
    const deviceType = req.isMobile ? 'mobile' : 'desktop';

    const { type: visitorType, name: botName } = classifyVisitor(ua, url);

    try {
      await db.pool.query(
        `INSERT INTO main_site_visitor_logs
         (ip_address, user_agent, url, referer, method, status_code, device_type, visitor_type, bot_name, execution_time_ms)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [ip, ua, url, referer, method, statusCode, deviceType, visitorType, botName, duration]
      );
    } catch (err) {
      console.error('Failed to log visitor details:', err);
    }

    // Write to shared activity_log in prod_main (via LOG_DATABASE_URL pool)
    if (db.logPool) {
      try {
        const actorKindMap = {
          human:       'visitor',
          ai_crawler:  'ai_bot',
          seo_crawler: 'seo_bot',
          other_bot:   'bot'
        };
        const actorKind  = actorKindMap[visitorType] || 'visitor';
        const actorName  = botName || 'Anonymous Visitor';
        const statusStr  = statusCode < 400 ? 'success' : 'error';
        const errorMsg   = statusCode >= 400 ? `HTTP ${statusCode}` : null;
        const pagePath   = url.split('?')[0];
        const appEnv     = process.env.NODE_ENV || 'production';
        const host       = req.get('host') || 'eternalgy.me';
        const sourceUrl  = `${req.protocol || 'https'}://${host}${url}`;
        const description = `${actorName} (${visitorType}) visited ${pagePath} [${statusCode}, ${deviceType}, ${duration}ms]`;
        const metadata   = JSON.stringify({
          visitor_type:      visitorType,
          bot_name:          botName   || null,
          device_type:       deviceType,
          referer:           referer   || null,
          status_code:       statusCode,
          execution_time_ms: duration,
          method
        });

        await db.logPool.query(
          `INSERT INTO activity_log
             (app, app_env, source_url, actor_kind, actor_name, action,
              entity_type, entity_id, entity_label, description,
              status, error_message, ip, user_agent, metadata, occurred_at)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,NOW())`,
          [
            'main-site', appEnv, sourceUrl, actorKind, actorName, 'visit',
            'page', pagePath, pagePath, description,
            statusStr, errorMsg, ip, ua, metadata
          ]
        );
      } catch (err) {
        console.error('Failed to log to activity_log:', err);
      }
    }
  });

  next();
}

module.exports = {
  classifyVisitor,
  isSuspiciousProbePath,
  trackVisitor
};
