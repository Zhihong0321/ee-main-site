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
