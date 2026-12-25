// ============================================================
// State pages: /solar-{state}, /ms/solar-{state}, /zh/solar-{state}
// Text and figures live in data/state-pages.js. No database needed.
// ============================================================
const { STATES, TEXT, OFFICES, PETRA, SEDA } = require('../data/state-pages');
const serviceAreas = require('../data/service-areas');

const LANGS = ['en', 'ms', 'zh'];
const PHONE = '+60 11-2100 0099';
const WA = 'https://wa.me/601121000099';
const CHECKED = '2026-12-23';

const pagePath = (slug, lang) => `${lang === 'en' ? '' : '/' + lang}/solar-${slug}`;
const langsOf = (s) => LANGS.filter((l) => s[l]);
const nameOf = (s, lang) => (s.name && (s.name[lang] || s.name.en)) || s.slug;
const cityOf = (s, lang) => (s.city && (s.city[lang] || s.city.en)) || nameOf(s, lang);
const officeLine = (o) => `${o.street}, ${o.postcode} ${o.town}`;

/** Our town pages in this state, by district: [{ district, towns: [{ name, path }] }]. */
function townsOf(s) {
  const st = serviceAreas.states.find((x) => x.stateSlug === s.agent);
  return ((st && st.districts) || []).filter((d) => (d.towns || []).length).map((d) => ({
    district: d.district,
    towns: d.towns.map((t) => ({ name: t.town, path: `/agent/${t.stateSlug}/${t.townSlug}` }))
  }));
}

/** Address of the English state page for a service-area state (/agent/{state}), or null if there is none. */
function statePathFor(agentState) {
  const s = STATES.find((x) => x.agent && x.agent === agentState);
  return s ? pagePath(s.slug, 'en') : null;
}

/** Every state page with its address, for the sitemap, llms.txt and links. */
function listStatePages() {
  return STATES.flatMap((s) => langsOf(s).map((lang) => ({
    slug: s.slug, agent: s.agent, lang, path: pagePath(s.slug, lang), name: nameOf(s, lang),
    title: s[lang].h1, summary: s[lang].desc, lastmod: CHECKED
  })));
}

function buildPage(s, lang, baseUrl) {
  const t = TEXT[lang];
  const c = s[lang];
  const name = nameOf(s, lang);
  const city = cityOf(s, lang);
  const kwh = (s.m || []).map((v) => Math.round(v * 10));
  const max = Math.max(...kwh);
  const min = Math.min(...kwh);
  const offices = (s.offices || []).map((k) => OFFICES[k]).filter(Boolean);
  const url = baseUrl + pagePath(s.slug, lang);
  const qa = (c.qa || []).concat([t.qaAll]);
  const near = (s.near || []).map((k) => STATES.find((x) => x.slug === k)).filter(Boolean).map((x) => {
    const l = x[lang] ? lang : 'en';
    return { name: nameOf(x, lang), path: pagePath(x.slug, l) };
  });

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: c.title, description: c.desc,
        inLanguage: t.htmlLang, dateModified: CHECKED, about: { '@id': `${url}#service` }
      },
      {
        '@type': 'Service', '@id': `${url}#service`, name: c.h1, serviceType: 'Solar PV installation', url,
        provider: {
          '@type': 'Organization', '@id': `${baseUrl}/#organization`, name: 'Eternalgy Sdn Bhd', url: baseUrl,
          telephone: '+601121000099', email: 'sales@eternalgy.me'
        },
        areaServed: { '@type': 'State', name: s.name.en, containedInPlace: { '@type': 'Country', name: 'Malaysia' } }
      },
      ...offices.map((o) => ({
        '@type': 'HomeAndConstructionBusiness', '@id': `${baseUrl}/#office-${o.name.toLowerCase().replace(/\s+/g, '-')}`,
        name: `Eternalgy ${o.name}`, parentOrganization: { '@id': `${baseUrl}/#organization` },
        telephone: '+601121000099', email: 'sales@eternalgy.me', url: `${baseUrl}${pagePath(s.slug, 'en')}`,
        address: {
          '@type': 'PostalAddress', streetAddress: o.street, addressLocality: o.town, postalCode: o.postcode,
          addressRegion: o.region, addressCountry: 'MY'
        }
      })),
      {
        '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: t.htmlLang,
        mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.home, item: baseUrl },
          { '@type': 'ListItem', position: 2, name: c.h1, item: url }
        ]
      }
    ]
  };

  return {
    title: c.title,
    meta_description: c.desc,
    canonicalUrl: url,
    baseUrl,
    htmlLang: t.htmlLang,
    ogLocale: t.ogLocale,
    alternates: langsOf(s).map((l) => ({ hreflang: TEXT[l].htmlLang, href: baseUrl + pagePath(s.slug, l) }))
      .concat([{ hreflang: 'x-default', href: baseUrl + pagePath(s.slug, 'en') }]),
    preloadHero: false,
    extraCss: '/css/state-page.css',
    schemaData,
    t, c, name, city, qa, near, offices: offices.map(officeLine),
    languages: langsOf(s).map((l) => ({ code: TEXT[l].htmlLang, label: TEXT[l].label, path: pagePath(s.slug, l), on: l === lang })),
    bars: kwh.map((v, i) => ({ v: v.toLocaleString('en-US'), h: (v / max).toFixed(3), m: t.months[i] || '', cls: v === max ? 'hi' : v === min ? 'lo' : '' })),
    homePath: `${lang === 'en' ? '' : '/' + lang}/home-solar`,
    answersPath: `${lang === 'en' ? '' : '/' + lang}/answers`,
    townGroups: townsOf(s),
    phone: PHONE, wa: WA, petra: PETRA, seda: SEDA
  };
}

/** Plain text version: for AI assistants (?format=md) and as the fallback if the page cannot be drawn. */
function toMarkdown(p) {
  const { t, c } = p;
  const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');
  const out = [`# ${c.h1}`, c.answer];
  (c.sections || []).forEach((s) => {
    out.push(`## ${s.h}`, ...(s.p || []));
    if (s.rows) out.push(s.head ? table(s.head, s.rows) : s.rows.map((r) => `- **${r[0]}:** ${r.slice(1).join(' ')}`).join('\n'));
    if (s.sources) out.push(`${t.sources}: ${s.sources.map(([l, u]) => `[${l}](${u})`).join(', ')}. ${t.checked}`);
  });
  out.push(`## ${t.chart(p.city)}`, table(t.months, [p.bars.map((b) => b.v)]), t.chartNote(p.city));
  if ((c.work || []).length) out.push(`## ${t.work(p.name)}`, c.work.map((w) => `- **${w.t}:** ${w.d}`).join('\n'));
  out.push(`## ${t.limitsH}`, t.limitsP, table(t.limitsHead, t.limits), `**${t.suria[0]}:** ${t.suria[1]}`,
    `${t.sources}: [SEDA Malaysia](${p.seda}), [PETRA](${p.petra}). ${t.checked}`);
  out.push(`## ${t.billH}`, `${t.before}: RM504.67. ${t.after}: RM143.09.`, t.billNote);
  out.push(`## ${t.careH}`, t.care.map((r) => `- ${r[0]}: ${r[1]}`).join('\n'));
  out.push(`## ${t.qaH(p.name)}`);
  p.qa.forEach(([q, a]) => out.push(`### ${q}`, a));
  out.push(`## ${t.areasH}`, c.areas);
  p.townGroups.forEach((g) => out.push(`**${g.district}:** ${g.towns.map((x) => `[${x.name}](${p.baseUrl}${x.path})`).join(', ')}`));
  out.push(`## ${t.send}`, `WhatsApp ${p.phone} · sales@eternalgy.me`);
  if (p.offices.length) out.push(`${t.visit} ${p.offices.join(' · ')}`);
  return out.filter(Boolean).join('\n\n') + '\n';
}

function registerStatePages(app, getBaseUrl) {
  const handler = (lang) => (req, res, next) => {
    const s = STATES.find((x) => x.slug === String(req.params.state || '').toLowerCase());
    if (!s) return next();
    // A language that is not written yet goes to the English page.
    if (!s[lang]) return res.redirect(302, pagePath(s.slug, 'en'));

    const page = buildPage(s, lang, getBaseUrl(req));
    const markdown = () => res.type('text/markdown; charset=utf-8').send(toMarkdown(page));
    const format = req.query.format;
    if (format === 'md' || format === 'raw') return markdown();
    if (format === 'json') {
      return res.json({ type: 'StatePage', url: page.canonicalUrl, title: page.title, description: page.meta_description, content: toMarkdown(page), schemaData: page.schemaData });
    }
    req.app.render('shared/state-page', { ...res.locals, ...page }, (err, html) => {
      if (err) {
        console.error('State page could not be drawn, sending the text version:', err.message);
        return markdown();
      }
      res.setHeader('Content-Language', page.htmlLang);
      res.send(html);
    });
  };
  app.get('/solar-:state', handler('en'));
  app.get('/ms/solar-:state', handler('ms'));
  app.get('/zh/solar-:state', handler('zh'));
}

module.exports = { registerStatePages, listStatePages, statePathFor };
