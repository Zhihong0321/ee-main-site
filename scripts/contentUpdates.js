const db = require('../db');
const { marked } = require('marked');
const { MERGED } = require('../data/merged-guides');
const { GUIDE_REWRITES } = require('../data/guide-rewrites');

/**
 * Small text corrections to rows that already exist in the live database.
 *
 * Runs after initDb() has finished, one update at a time. Each one only touches rows
 * that still hold the old text, so it is safe on every start. An update that fails is
 * logged and the others still run.
 */
const UPDATES = [
  {
    name: 'SuRIA Home rebate extended to 31 March 2027 (PETRA, 16 December 2026)',
    sql: `UPDATE main_site_faqs
             SET answer = replace(answer, $1, $2), html_answer = replace(html_answer, $3, $4)
           WHERE position($1 in answer) > 0 OR position($3 in html_answer) > 0`,
    params: [
      'The active rebate is the **SuRIA Home Rebate** (effective **1 June 2026 to 31 December 2026**).',
      'The active rebate is the **SuRIA Home Rebate**, which has been extended. Apply to SEDA by **31 March 2027**, then send the claim to TNB by **30 June 2027**, after the system is installed and commissioned. (Source: PETRA statement, 16 December 2026. Checked 23 December 2026.)',
      'The active rebate is the <strong>SuRIA Home Rebate</strong> (effective <strong>1 June 2026 to 31 December 2026</strong>).',
      'The active rebate is the <strong>SuRIA Home Rebate</strong>, which has been extended. Apply to SEDA by <strong>31 March 2027</strong>, then send the claim to TNB by <strong>30 June 2027</strong>, after the system is installed and commissioned. (Source: PETRA statement, 16 December 2026. Checked 23 December 2026.)'
    ]
  },
  {
    name: 'New FAQ: SuRIA Bakti rebate for places of worship and welfare homes',
    sql: `INSERT INTO main_site_faqs (category, question, answer, html_answer)
          SELECT 'financial', $1::text, $2::text, $3::text
           WHERE NOT EXISTS (SELECT 1 FROM main_site_faqs WHERE question = $1::text)`,
    params: [
      'Can a mosque, temple, church or welfare home get a solar rebate in Malaysia?',
      'Yes. **SuRIA Bakti** gives registered places of worship and welfare homes **RM1,000 per kWac**, up to **RM10,000 per premises**. It runs from **1 January to 31 December 2027**, with RM150 million set aside. Welfare homes can be government-funded or run on public donations. (Source: PETRA statement, 16 December 2026. Checked 23 December 2026.)',
      '<p>Yes. <strong>SuRIA Bakti</strong> gives registered places of worship and welfare homes <strong>RM1,000 per kWac</strong>, up to <strong>RM10,000 per premises</strong>. It runs from <strong>1 January to 31 December 2027</strong>, with RM150 million set aside. Welfare homes can be government-funded or run on public donations. (Source: PETRA statement, 16 December 2026. Checked 23 December 2026.)</p>'
    ]
  }
];

// Exact phrases in articles, corrected in the text and in the HTML copy. [what, old, new].
// The new text never contains the old text, so running it again changes nothing.
const ARTICLE_FIXES = [
  ['SuRIA deadline in the Solar ATAP guide (SEDA notice, checked 24 December 2026)',
    'Schedule installations to ensure system commissioning occurs before the December 31, 2026 deadline to claim',
    'Send the Solar ATAP application to SEDA by March 31, 2027, and complete the installation and the TNB submission by June 30, 2027, to claim'],
  ['GITA dates in the Solar ATAP guide (Budget 2027, Appendix 25)',
    'the government has extended key fiscal incentives to December 31, 2026, to encourage private-sector solar investment.',
    'the current GITA rules run until December 31, 2026. Budget 2027 changes them from January 1, 2027.'],
  ['GITA rate in the Solar ATAP guide (Budget 2027, Appendix 25)',
    'Provides a 60% allowance on qualifying solar capital expenditure.',
    'Provides a 60% allowance on solar bought by December 31, 2026. From January 1, 2027 to December 31, 2030, Budget 2027 lists solar for own use only together with battery storage, at 100%. (Checked 24 December 2026.)'],
  ['GITA advice in the Solar ATAP guide (Budget 2027, Appendix 25)',
    'to claim the 60% GITA tax allowance,',
    'to claim the GITA tax allowance (from January 1, 2027, solar for own use needs battery storage to qualify),'],
  ['Our CIDB grade in the Solar ATAP guide', 'CIDB Grade G3', 'CIDB Grade G7'],
  ['Unconfirmed 70% subsidy: introduction',
    'can utilize two primary financial incentive programs to lower their upfront investment',
    'can use the SuRIA Home rebate to lower their cost'],
  ['Unconfirmed 70% subsidy: heading', 'The 70% Capacity Subsidy and RM 9,800 Rebate', 'Correction: 70% subsidy, unconfirmed'],
  ['Unconfirmed 70% subsidy: text',
    'Residential applicants can claim a 70% capacity subsidy capped at RM 9,800.',
    'An earlier version of this guide listed a 70% subsidy. We found no official source for it, so please do not count on it. The official home rebate is SuRIA Home, below. (Checked 24 December 2026.)'],
  ['Unconfirmed 70% subsidy: payback',
    'For a typical 4 kWac to 6 kWac system costing RM 18,000, this rebate cuts the upfront investment by more than half, reducing the payback period to 2.5 to 3 years.',
    'Payback depends on your bill, your roof and how much power you use in the daytime.'],
  ['Unconfirmed 70% subsidy: comparison',
    'This represents a substantial increase in support compared to the previous SolaRIS rebate, which was capped at RM 4,000.',
    'The earlier SolaRIS rebate, up to RM 4,000, has ended.']
];
ARTICLE_FIXES.forEach(([name, from, to]) => UPDATES.push({
  name,
  sql: `UPDATE main_site_articles
           SET content = replace(content, $1::text, $2::text), html_content = replace(html_content, $1::text, $2::text),
               updated_at = CURRENT_TIMESTAMP
         WHERE position($1::text in content) > 0 OR position($1::text in html_content) > 0`,
  params: [from, to]
}));

UPDATES.push({
  name: 'FAQ: when a home needs the connection check (SEDA guideline, checked 24 December 2026)',
  sql: `UPDATE main_site_faqs
           SET answer = replace(answer, $1::text, $2::text), html_answer = replace(html_answer, $1::text, $2::text)
         WHERE position($1::text in answer) > 0 OR position($1::text in html_answer) > 0`,
  params: [
    'on a single-phase supply. Three-phase domestic systems are capped at 15 kWac under ATAP; check the current TNB thresholds for your supply before sizing.',
    'on a single-phase supply, or above 15 kWac on a three-phase supply.'
  ]
});

UPDATES.push({
  name: 'Merged guides leave the lists and the sitemap (their addresses forward, see data/merged-guides.js)',
  sql: `UPDATE main_site_articles SET published = false, updated_at = CURRENT_TIMESTAMP
         WHERE slug = ANY($1::text[]) AND published = true`,
  params: [Object.keys(MERGED)]
});

UPDATES.push({
  name: 'Jinko Tiger Neo 3.0 heat figure is -0.26%/°C (jinkosolar.com and jinkosolar.eu, checked 25 December 2026)',
  sql: `UPDATE main_site_faqs
           SET answer = replace(answer, $1, $2), html_answer = replace(html_answer, $1, $2)
         WHERE position('Tiger Neo 3.0' in question) > 0
           AND (position($1 in answer) > 0 OR position($1 in html_answer) > 0)`,
  params: ['-0.29%/°C', '-0.26%/°C']
});

GUIDE_REWRITES.forEach((g) => UPDATES.push({
  name: `Guide rewritten from the maker's own pages: ${g.slug}`,
  sql: `UPDATE main_site_articles
           SET title = $2, summary = $3, meta_description = $4, tags = $5, content = $6, html_content = $7,
               author = 'Eternalgy', updated_at = CURRENT_TIMESTAMP
         WHERE slug = $1 AND position($8::text in content) > 0`,
  params: [g.slug, g.title, g.summary, g.meta, g.tags, g.content, marked.parse(g.content), g.had]
}));

UPDATES.push({
  name: 'SAJ HS2 product figures (asia.saj-electric.com and SAJ warranty paper, checked 26 December 2026)',
  sql: `UPDATE main_site_products
           SET specifications = $2, updated_at = CURRENT_TIMESTAMP
         WHERE slug = $1 AND specifications::text LIKE '%5kW - 20kW%'`,
  params: ['saj-hs2-smart-energy-storage-system', JSON.stringify({
    capacity_kwh: 'Up to 25.0 kWh',
    inverter_power_kw: '3 kW - 10 kW',
    ups_transfer_time: '≤ 10ms',
    max_solar_input_current: '16 A',
    ingress_protection: 'IP65',
    management_software: 'elekeeper App'
  })]
});

UPDATES.push({
  name: 'FAQ: SAJ HS3 warranty (SAJ global battery warranty paper, checked 26 December 2026)',
  sql: `UPDATE main_site_faqs
           SET answer = replace(answer, $1::text, $2::text), html_answer = replace(html_answer, $1::text, $2::text)
         WHERE position($1::text in answer) > 0 OR position($1::text in html_answer) > 0`,
  params: [
    'While SAJ offers a standard 10-year warranty, it is limited by a strict throughput energy cap (e.g. 15 MWh for a 5 kWh pack). Systems running aggressive energy arbitrage or virtual power plant (VPP) cycles may exhaust these limits prematurely (under 8.4 years).',
    "SAJ's global battery warranty paper lists the B1, BU2, B2, AS1, AS2 and HS2 series, but not the HS3, so ask for the HS3 warranty in writing before you buy. For the listed series, the 10-year capacity cover ends early once 3.06 MWh has passed through for each kWh of usable size. (Checked 26 December 2026.)"
  ]
});

async function applyContentUpdates() {
  for (const u of UPDATES) {
    try {
      const r = await db.pool.query(u.sql, u.params);
      if (r.rowCount) console.log(`Content update applied to ${r.rowCount} row(s): ${u.name}`);
    } catch (err) {
      console.error(`Content update failed: ${u.name}:`, err.message);
    }
  }
}

module.exports = { applyContentUpdates };
