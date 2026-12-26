// ============================================================
// Guide pages: /home-solar and /answers/{question}, plus /ms/... and /zh/...
// Text lives in data/home-solar.js and data/answers.js. No database needed.
// ============================================================
const { HOME } = require('../data/home-solar');
const { ANSWERS } = require('../data/answers');
const { UI, CHECKED } = require('../data/guide-text');
const { TEXT, STATES } = require('../data/state-pages');
const business = require('../data/business');

const LANGS = ['en', 'ms', 'zh'];
const PHONE = '+60 11-2100 0099';
const WA = 'https://wa.me/601121000099';
const prefix = (lang) => (lang === 'en' ? '' : '/' + lang);

// Every guide page: the home page, the list of answers, then each answer.
const INDEX = { path: '/answers', kind: 'index' };
LANGS.forEach((l) => { INDEX[l] = { title: UI[l].indexTitle, desc: UI[l].indexDesc, h1: UI[l].indexH1, answer: UI[l].indexAnswer, sections: [] }; });
const PAGES = [{ ...HOME, path: '/home-solar', kind: 'home' }, INDEX, business.BUSINESS]
  .concat(ANSWERS.concat(business.ANSWERS).map((a) => ({ ...a, path: `/answers/${a.slug}`, kind: 'answer' })));

const langsOf = (p) => LANGS.filter((l) => p[l]);
const pathOf = (p, lang) => prefix(lang) + p.path;

/** Every guide page with its address, for the sitemap and llms.txt. */
function listGuidePages() {
  return PAGES.flatMap((p) => langsOf(p).map((lang) => ({
    lang, kind: p.kind, path: pathOf(p, lang), title: p[lang].h1, summary: p[lang].desc, lastmod: p.checked || CHECKED
  })));
}

const linkTo = (p, lang) => ({ path: pathOf(p, p[lang] ? lang : 'en'), name: (p[lang] || p.en).h1 });

function buildPage(p, lang, baseUrl) {
  const t = TEXT[lang];
  const u = UI[lang];
  const c = p[lang];
  const url = baseUrl + pathOf(p, lang);
  const answers = PAGES.filter((x) => x.kind === 'answer');
  const picked = p.related
    ? (p.related || []).map((s) => answers.find((x) => x.slug === s)).filter(Boolean)
    : answers;
  const questions = (p.kind === 'answer' ? [[c.h1, c.answer]] : []).concat(c.qa || []);
  const crumbs = [{ name: t.home, item: baseUrl }]
    .concat(p.kind === 'answer' ? [{ name: u.indexH1, item: baseUrl + pathOf(INDEX, lang) }] : [])
    .concat([{ name: c.h1, item: url }]);

  const graph = [
    {
      '@type': p.kind === 'index' ? 'CollectionPage' : 'WebPage', '@id': `${url}#webpage`, url, name: c.title, description: c.desc,
      inLanguage: t.htmlLang, dateModified: p.checked || CHECKED,
      publisher: {
        '@type': 'Organization', '@id': `${baseUrl}/#organization`, name: 'Eternalgy Sdn Bhd', url: baseUrl,
        telephone: '+601121000099', email: 'sales@eternalgy.me'
      }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.item }))
    }
  ];
  if (questions.length) {
    graph.push({
      '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: t.htmlLang,
      mainEntity: questions.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    });
  }

  return {
    title: c.title, meta_description: c.desc, canonicalUrl: url, baseUrl, htmlLang: t.htmlLang, ogLocale: t.ogLocale,
    alternates: langsOf(p).map((l) => ({ hreflang: TEXT[l].htmlLang, href: baseUrl + pathOf(p, l) }))
      .concat([{ hreflang: 'x-default', href: baseUrl + pathOf(p, 'en') }]),
    preloadHero: false, extraCss: '/css/state-page.css',
    schemaData: { '@context': 'https://schema.org', '@graph': graph },
    t, u, c, kind: p.kind, checked: u.checked(p.checked || CHECKED),
    homePath: pathOf(PAGES[0], lang), businessPath: pathOf(business.BUSINESS, lang),
    businessNav: business.BUSINESS[lang].h1, answersPath: pathOf(INDEX, lang),
    questions: picked.map((x) => linkTo(x, lang)),
    states: p.kind === 'answer' ? [] : STATES.map((s) => ({
      path: `${prefix(s[lang] ? lang : 'en')}/solar-${s.slug}`, name: s.name[lang] || s.name.en
    })),
    languages: langsOf(p).map((l) => ({ code: TEXT[l].htmlLang, label: TEXT[l].label, path: pathOf(p, l), on: l === lang })),
    phone: PHONE, wa: WA
  };
}

/** Plain text version: for AI assistants (?format=md) and as the fallback if the page cannot be drawn. */
function toMarkdown(p) {
  const { t, u, c, baseUrl } = p;
  const abs = (h) => (/^https?:/.test(h) ? h : baseUrl + h);
  const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');
  const out = [`# ${c.h1}`, c.answer];
  (c.sections || []).forEach((s) => {
    out.push(`## ${s.h}`, ...(s.p || []));
    if (s.rows) out.push(s.head ? table(s.head, s.rows) : s.rows.map((r) => `- **${r[0]}:** ${r.slice(1).join(' ')}`).join('\n'));
    if (s.note) out.push(s.note);
    if (s.links) out.push(s.links.map(([l, h]) => `[${l}](${abs(h)})`).join(' · '));
    if (s.sources) out.push(`${t.sources}: ${s.sources.map(([l, h]) => `[${l}](${abs(h)})`).join(', ')}. ${p.checked}`);
  });
  if (c.bill) out.push(`## ${t.billH}`, `${t.before}: RM504.67. ${t.after}: RM143.09.`, t.billNote);
  (c.qa || []).forEach(([q, a]) => out.push(`## ${q}`, a));
  if (p.questions.length) out.push(`## ${p.kind === 'answer' ? u.more : u.common}`, p.questions.map((x) => `- [${x.name}](${abs(x.path)})`).join('\n'));
  if (p.states.length) out.push(`## ${u.statesH}`, p.states.map((x) => `[${x.name}](${abs(x.path)})`).join(' · '));
  out.push(`## ${t.send}`, `WhatsApp ${p.phone} · sales@eternalgy.me`);
  return out.filter(Boolean).join('\n\n') + '\n';
}

function registerGuidePages(app, getBaseUrl) {
  const send = (p, lang) => (req, res) => {
    const page = buildPage(p, lang, getBaseUrl(req));
    const markdown = () => res.type('text/markdown; charset=utf-8').send(toMarkdown(page));
    const format = req.query.format;
    if (format === 'md' || format === 'raw') return markdown();
    if (format === 'json') {
      return res.json({ type: 'GuidePage', url: page.canonicalUrl, title: page.title, description: page.meta_description, content: toMarkdown(page), schemaData: page.schemaData });
    }
    req.app.render('shared/guide-page', { ...res.locals, ...page }, (err, html) => {
      if (err) {
        console.error('Guide page could not be drawn, sending the text version:', err.message);
        return markdown();
      }
      res.setHeader('Content-Language', page.htmlLang);
      res.send(html);
    });
  };
  PAGES.forEach((p) => LANGS.forEach((lang) => {
    // A language that is not written yet goes to the English page.
    app.get(pathOf(p, lang), p[lang] ? send(p, lang) : (req, res) => res.redirect(302, pathOf(p, 'en')));
  }));
}

module.exports = { registerGuidePages, listGuidePages };
