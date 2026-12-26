// Town pages that stay in Google: people already reach them from search, another website or an AI assistant.
// The other town pages are near-copies of each other. They stay open to visitors and keep their links, but
// carry "noindex, follow" and are left out of the sitemap. The state pages (/solar-{state}) are the ones to find.
// To put a town back, add it here. Visits per town: /visitor-analysis/sources?timeframe=all ("townPages").
// Last read: 26 December 2026.
const INDEXED_TOWNS = new Set([
  'johor/johor-bahru',
  'kelantan/wakaf-bharu',
  'melaka/alor-gajah',
  'melaka/batu-berendam',
  'melaka/bemban',
  'melaka/durian-tunggal',
  'melaka/jasin',
  'melaka/merlimau',
  'melaka/pulau-sebang',
  'melaka/simpang-ampat',
  'negeri-sembilan/bandar-seri-jempol',
  'penang/batu-maung',
  'penang/bertam',
  'penang/bukit-mertajam',
  'penang/butterworth',
  'penang/nibong-tebal',
  'perak/pengkalan-hulu',
  'selangor/klang',
  'selangor/petaling-jaya',
  'selangor/sepang',
  'terengganu/kemasik',
  'terengganu/rantau-abang'
]);

const isIndexedTown = (stateSlug, townSlug) => INDEXED_TOWNS.has(`${stateSlug}/${townSlug}`);

module.exports = { INDEXED_TOWNS, isIndexedTown };
