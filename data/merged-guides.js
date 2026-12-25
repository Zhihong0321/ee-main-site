// Guides that were published twice, or replaced by a better page. Old address -> page that has the answer now.
// The rows stay in the database, unpublished, so this can be undone.
const MERGED = {
  // Two copies of one long guide, with prices and loan offers that had no official source.
  'malaysia-solar-atap-scheme-research': '/answers/what-is-solar-atap',
  'malaysias-solar-accelerated-transition-action-programme-2026-rooftop-solar-policy-guide': '/answers/what-is-solar-atap',
  // Word-for-word copies.
  'jinko-solar-tiger-neo-30-technical-assessment-for-malaysias-tropical-climate': '/jinko-solar-tiger-neo-malaysia-suitability',
  'how-jinko-tiger-neo-30-topcon-modules-maximize-solar-yield-in-malaysia': '/jinko-tiger-neo-3-0-topcon-efficiency-guide',
  'saj-electric-inverters-and-battery-storage-global-technology-and-market-assessment': '/saj-inverter-brand-global-market-research'
};

// An article with the same address as a product hid the product page. Without the article, the product page opens.
const HIDING_A_PRODUCT = 'saj-hs2-all-in-one-residential-energy-storage-system';

module.exports = { MERGED, HIDING_A_PRODUCT };
