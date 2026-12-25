const db = require('../db');

/**
 * Where visitors come from: Google, AI assistants, ads, social, our other sites.
 *
 * Built from the rows main_site_visitor_logs already stores, so it also works for
 * past days. Nothing here can break a page: errors are logged and reported as null.
 * Google does not pass on the words people typed; only Search Console has those.
 */

const TZ = 'Asia/Kuala_Lumpur';

// Assistants that open a page live because a person asked them a question.
const AI_READERS = [
  ['ChatGPT', 'chatgpt-user'],
  ['Perplexity', 'perplexity-user'],
  ['Claude', 'claude-user'],
  ['Mistral', 'mistralai-user'],
  ['DuckDuckGo AI', 'duckassistbot'],
  ['Google NotebookLM', 'google-notebooklm']
];

// SQL: source label for a visit, from its referring address and page address.
// (Real Google visits never show the search words, so an address with them is a bot pretending.)
function sourceSql(refererCol, urlCol) {
  const host = `lower(coalesce(substring(${refererCol} from '^[A-Za-z-]+://([^/:?#]+)'), ''))`;
  const url = `lower(coalesce(${urlCol}, ''))`;
  return `CASE
    WHEN ${url} ~ '[?&](gclid|gbraid|wbraid|gad_source|gad_campaignid)=' THEN 'Google Ads'
    WHEN ${host} ~ '(^|\\.)(chatgpt|openai)\\.com$' OR ${url} ~ '[?&]utm_source=(chatgpt|openai)' THEN 'ChatGPT'
    WHEN ${host} ~ '(^|\\.)perplexity\\.ai$' OR ${url} ~ '[?&]utm_source=perplexity' THEN 'Perplexity'
    WHEN ${host} ~ '^(gemini|bard)\\.google\\.com$' THEN 'Gemini'
    WHEN ${host} ~ '(^|\\.)copilot\\.(microsoft\\.com|cloud\\.microsoft|com)$' THEN 'Copilot'
    WHEN ${host} ~ '(^|\\.)claude\\.ai$' THEN 'Claude'
    WHEN ${host} ~ '(^|\\.)(deepseek\\.com|grok\\.com|x\\.ai|meta\\.ai|poe\\.com|doubao\\.com|kimi\\.com|moonshot\\.cn)$' THEN 'Other AI'
    WHEN (${host} LIKE '%google.%' AND lower(${refererCol}) LIKE '%/search?%') OR ${host} ~ '(^|\\.)binance\\.com$'
      OR (${host} = '' AND coalesce(${refererCol}, '') <> '') THEN 'Probably bots'
    WHEN ${host} ~ '^((www|m)\\.)?google\\.[a-z.]+$' OR ${host} LIKE '%googlequicksearchbox%' THEN 'Google search'
    WHEN ${host} ~ '(^|\\.)bing\\.com$' THEN 'Bing search'
    WHEN ${host} ~ '(^|\\.)(duckduckgo\\.com|yahoo\\.com|baidu\\.com|ecosia\\.org|yandex\\.(com|ru)|search\\.brave\\.com|sogou\\.com|so\\.com|naver\\.com)$' THEN 'Other search'
    WHEN ${host} ~ '(^|\\.)(facebook\\.com|fb\\.com|messenger\\.com)$' OR ${url} ~ '[?&]fbclid=' THEN 'Facebook'
    WHEN ${host} ~ '(^|\\.)(instagram\\.com|tiktok\\.com|xiaohongshu\\.com|xhslink\\.com|youtube\\.com|youtu\\.be|linkedin\\.com|lnkd\\.in|t\\.co|x\\.com|twitter\\.com|threads\\.(net|com)|reddit\\.com)$' OR ${host} LIKE '%linkedin%' THEN 'Other social'
    WHEN ${host} ~ '(^|\\.)(whatsapp\\.com|wa\\.me)$' OR ${host} = 'com.whatsapp' THEN 'WhatsApp'
    WHEN ${host} ~ '(^|\\.)(eternalgy\\.com|eternalgy\\.asia|solarpanels\\.my)$' OR ${host} LIKE 'ee-pr%.railway.app' THEN 'Our other websites'
    WHEN ${host} = '' THEN 'Direct or unknown'
    ELSE 'Other websites'
  END`;
}

const cleanPath = `lower(split_part(url, '?', 1))`;
// People opening a page of the site. Leaves out bots, errors, redirects, probes, data formats and internal pages.
const HUMAN_PAGE = `(
  visitor_type = 'human' AND method = 'GET' AND (status_code < 300 OR status_code = 304)
  AND user_agent ~* '(mozilla|chrome|safari|firefox|edg|opr)'
  AND ${cleanPath} !~ '^/(api|visitor-analysis|visitor_analysis|leads|llms|robots|sitemap|news-sitemap|feed)'
  AND ${cleanPath} !~ '\\.(txt|env|ini|conf|config|sql|bak|backup|old|log|php)$'
  AND lower(url) !~ '[?&]format='
)`;
// Coming from another page of this site is not a new visit.
const FROM_OUTSIDE = `lower(coalesce(substring(referer from '^[A-Za-z-]+://([^/:?#]+)'), '')) !~ '(^|\\.)eternalgy\\.me$|^localhost$|^127\\.0\\.0\\.1$|^ee-main-site.*\\.railway\\.app$'`;

// Our own page checks look like visits from Google, so each one adds ?owncheck=1 to the address.
const OWN = `(url LIKE '%owncheck=1%')`;
const VISIT_SOURCE = `CASE WHEN ${OWN} THEN 'Our own checks' ELSE ${sourceSql('referer', 'url')} END`;

const SPAN = {
  '24h': `visited_at >= NOW() - INTERVAL '24 hours'`,
  '7d': `visited_at >= NOW() - INTERVAL '7 days'`,
  '30d': `visited_at >= NOW() - INTERVAL '30 days'`,
  all: 'TRUE'
};
const SPAN_BEFORE = {
  '24h': `visited_at >= NOW() - INTERVAL '48 hours' AND visited_at < NOW() - INTERVAL '24 hours'`,
  '7d': `visited_at >= NOW() - INTERVAL '14 days' AND visited_at < NOW() - INTERVAL '7 days'`,
  '30d': `visited_at >= NOW() - INTERVAL '60 days' AND visited_at < NOW() - INTERVAL '30 days'`
};

async function rows(label, sql, params) {
  try {
    return (await db.pool.query(sql, params || [])).rows;
  } catch (err) {
    console.error(`Traffic sources: "${label}" could not be read:`, err.message);
    return null; // shown as "could not be read", never as zero
  }
}

/** @param {{timeframe?: string, date?: string}} opts date = one GMT+8 day, YYYY-MM-DD */
async function getTrafficSources(opts) {
  const o = opts || {};
  const isDay = /^\d{4}-\d{2}-\d{2}$/.test(o.date || '') && !Number.isNaN(Date.parse(o.date));
  const timeframe = SPAN[o.timeframe] ? o.timeframe : '24h';
  const params = isDay ? [o.date] : [];
  const day = (shift) => `(visited_at AT TIME ZONE '${TZ}')::date = $1::date${shift}`;
  const now = isDay ? day('') : SPAN[timeframe];
  const before = isDay ? day(' - 1') : SPAN_BEFORE[timeframe];
  const clicksNow = now.replace(/visited_at/g, 'clicked_at');

  const bySource = (when) => `
    SELECT ${VISIT_SOURCE} AS source,
           COUNT(*)::int AS visits, COUNT(DISTINCT ip_address)::int AS people
    FROM main_site_visitor_logs
    WHERE ${when} AND ${HUMAN_PAGE} AND ${FROM_OUTSIDE}
    GROUP BY 1 ORDER BY visits DESC`;

  const readerCase = AI_READERS.map(([n, p]) => `WHEN lower(user_agent) LIKE '%${p}%' THEN '${n}'`).join(' ');
  const readerAny = AI_READERS.map(([, p]) => `lower(user_agent) LIKE '%${p}%'`).join(' OR ');

  const [sources, previous, landings, aiReads, contacts, townPages] = await Promise.all([
    rows('sources', bySource(now), params),
    before ? rows('previous period', bySource(before), params) : null,
    rows('landing pages', `
      SELECT split_part(url, '?', 1) AS page, ${VISIT_SOURCE} AS source, COUNT(*)::int AS visits
      FROM main_site_visitor_logs
      WHERE ${now} AND ${HUMAN_PAGE} AND ${FROM_OUTSIDE}
        AND ${VISIT_SOURCE} NOT IN ('Direct or unknown', 'Other websites', 'Probably bots', 'Our own checks')
      GROUP BY 1, 2 ORDER BY visits DESC, page LIMIT 25`, params),
    rows('AI readers', `
      SELECT CASE ${readerCase} END AS assistant, split_part(url, '?', 1) AS page, COUNT(*)::int AS reads
      FROM main_site_visitor_logs
      WHERE ${now} AND (${readerAny})
        AND status_code < 400 AND ${cleanPath} !~ '/\\.' AND ${cleanPath} !~ '^/robots\\.txt'
      GROUP BY 1, 2 ORDER BY reads DESC, page LIMIT 25`, params),
    rows('contact clicks', `
      SELECT kind, page, ${sourceSql('entry_referer', 'entry_url')} AS source, COUNT(*)::int AS clicks
      FROM main_site_contact_clicks
      WHERE ${clicksNow} AND visitor_type = 'human'
      GROUP BY 1, 2, 3 ORDER BY clicks DESC, page LIMIT 25`, params),
    // Every town page opened first from outside, not only the busiest 25 (JSON address only).
    rows('town pages', `
      SELECT split_part(url, '?', 1) AS page, ${VISIT_SOURCE} AS source, COUNT(*)::int AS visits
      FROM main_site_visitor_logs
      WHERE ${now} AND ${HUMAN_PAGE} AND ${FROM_OUTSIDE} AND url LIKE '/agent/%/%'
        AND ${VISIT_SOURCE} NOT IN ('Direct or unknown', 'Probably bots', 'Our own checks')
      GROUP BY 1, 2 ORDER BY visits DESC, page LIMIT 1000`, params)
  ]);

  const prev = {};
  (previous || []).forEach((r) => { prev[r.source] = r.visits; });
  return {
    period: isDay ? o.date : timeframe,
    sources: sources && sources.map((r) => ({ ...r, previousVisits: previous ? (prev[r.source] || 0) : null })),
    landings,
    aiReads,
    contacts,
    townPages,
    note: 'Browser visits from outside the site. "Direct or unknown" can include bots that hide. Google does not share the words people searched.'
  };
}

/** Own small table, created outside initDb() so a problem here cannot undo other updates. */
async function initContactClicks() {
  try {
    await db.pool.query(`
      CREATE TABLE IF NOT EXISTS main_site_contact_clicks (
        id            SERIAL PRIMARY KEY,
        clicked_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
        kind          VARCHAR(20) NOT NULL,
        page          VARCHAR(500) NOT NULL,
        entry_url     VARCHAR(2048),
        entry_referer VARCHAR(500),
        visitor_type  VARCHAR(20) NOT NULL DEFAULT 'human'
      )`);
    await db.pool.query('CREATE INDEX IF NOT EXISTS idx_contact_clicks_at ON main_site_contact_clicks(clicked_at DESC)');
  } catch (err) {
    console.error('Contact click table could not be prepared:', err.message);
  }
}

async function saveContactClick(body, visitorType) {
  try {
    let p = body;
    if (typeof p === 'string') p = JSON.parse(p);
    p = p && typeof p === 'object' ? p : {};
    const str = (v, max) => (typeof v === 'string' ? v.replace(/\0/g, '').slice(0, max) : '');
    await db.pool.query(
      `INSERT INTO main_site_contact_clicks (kind, page, entry_url, entry_referer, visitor_type)
       VALUES ($1, $2, $3, $4, $5)`,
      [str(p.kind, 20) || 'other', str(p.page, 500) || '/', str(p.entryUrl, 2048), str(p.entryReferer, 500), visitorType || 'human']
    );
  } catch (err) {
    console.error('Contact click could not be saved:', err.message);
  }
}

module.exports = { getTrafficSources, initContactClicks, saveContactClick };
