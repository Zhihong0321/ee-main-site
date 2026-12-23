const db = require('../db');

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
