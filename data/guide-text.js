// Shared words for the guide pages (/home-solar and /answers), in three languages.

// The day the rules on these pages were last checked on the official pages.
const CHECKED = '2026-12-24';

const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  ms: ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember']
};
const day = (iso) => {
  const [y, m, d] = String(iso || CHECKED).split('-').map(Number);
  return { y, m, d };
};

const UI = {
  en: {
    checked: (iso) => { const { y, m, d } = day(iso); return `Checked ${d} ${MONTHS.en[m - 1]} ${y}.`; },
    homeNav: 'Solar for homes', all: 'See all questions', more: 'Read next', common: 'Common questions', also: 'People also ask',
    statesH: 'Solar in your state', statesP: 'Sunlight, rebates and our nearest office differ from state to state.',
    photo: 'Taman Rinting, Johor: 104 homes, with one developer.', photoAlt: 'Aerial view of the Taman Rinting homes with rooftop solar',
    indexTitle: 'Solar Questions, Answered: Bills, Rules & Rebates | Eternalgy',
    indexDesc: 'Short, sourced answers about solar in Malaysia: the RM500 bill, Solar ATAP, system size, unused credit, the SuRIA rebate, roof leaks and more.',
    indexH1: 'Solar questions, answered',
    indexAnswer: 'Short answers about solar in Malaysia, with the official source and the date we checked it. If your question is not here, WhatsApp us and an engineer will answer.'
  },
  ms: {
    checked: (iso) => { const { y, m, d } = day(iso); return `Disemak pada ${d} ${MONTHS.ms[m - 1]} ${y}.`; },
    homeNav: 'Solar untuk rumah', all: 'Lihat semua soalan', more: 'Baca seterusnya', common: 'Soalan lazim', also: 'Soalan lain',
    statesH: 'Solar di negeri anda', statesP: 'Cahaya matahari, rebat dan pejabat terdekat kami berbeza mengikut negeri.',
    photo: 'Taman Rinting, Johor: 104 buah rumah, bersama satu pemaju.', photoAlt: 'Pandangan udara rumah di Taman Rinting dengan solar di atas bumbung',
    indexTitle: 'Soal Jawab Solar: Bil, Peraturan & Rebat | Eternalgy',
    indexDesc: 'Jawapan ringkas dengan sumber rasmi tentang solar di Malaysia: bil RM500, Solar ATAP, saiz sistem, baki kredit, rebat SuRIA, bumbung bocor dan lain-lain.',
    indexH1: 'Soal jawab solar',
    indexAnswer: 'Jawapan ringkas tentang solar di Malaysia, dengan sumber rasmi dan tarikh kami menyemaknya. Jika soalan anda tiada di sini, WhatsApp kami dan jurutera kami akan menjawab.'
  },
  zh: {
    checked: (iso) => { const { y, m, d } = day(iso); return `${y} 年 ${m} 月 ${d} 日查证。`; },
    homeNav: '住宅太阳能', all: '查看所有问题', more: '接着看', common: '常见问题', also: '大家也问',
    statesH: '您所在州属的太阳能', statesP: '每个州属的日照、回扣和离您最近的办事处都不同。',
    photo: '柔佛 Taman Rinting：104 户住宅，与一家发展商合作。', photoAlt: 'Taman Rinting 住宅屋顶太阳能航拍图',
    indexTitle: '太阳能问答：电费、条例与回扣 | Eternalgy',
    indexDesc: '关于马来西亚太阳能的简短解答，附官方来源：RM500 电费、Solar ATAP、系统大小、未用完的抵扣额、SuRIA 回扣、屋顶漏水等。',
    indexH1: '太阳能问答',
    indexAnswer: '关于马来西亚太阳能的简短解答，附上官方来源和查证日期。如果这里没有您的问题，请 WhatsApp 我们，由工程师为您解答。'
  }
};

module.exports = { UI, CHECKED };
