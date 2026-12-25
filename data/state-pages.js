// State pages: /solar-{state}, plus /ms/solar-{state} and /zh/solar-{state} where written.
// Sunlight: Global Solar Atlas, long-term average, kWh per kWp for each month, one city per state.
// No prices on these pages (owner's decision, 23 December 2026).

const STAR = 'https://www.thestar.com.my/metro/metro-news/';
const COUNCIL_SOURCES = [
  ['The Star, Klang', STAR + '2026/10/24/up-to-rm900-in-green-tax-rebates-for-klang-homeowners-'],
  ['The Star, Subang Jaya', STAR + '2026/12/19/rebates-for-green-residences'],
  ['The Star, Petaling Jaya', STAR + '2026/03/11/green-rebates-hit-rm1mil-in-pj']
];
const APEX = '/apex-manufacturing-1-2mwp-commercial-solar';
const IMG = '/images/b2b/real/';

const OFFICES = {
  klang: { name: 'Klang', street: '8, Jalan Permata 8A/KS09, Jln Kg Air Hitam, Taman Perindustrian', town: 'Klang', postcode: '41200', region: 'Selangor' },
  seremban: { name: 'Seremban', street: '252 First Floor, Uptown Avenue, Jalan S2 B12, Seremban 2', town: 'Seremban', postcode: '70300', region: 'Negeri Sembilan' },
  jb: { name: 'Johor Bahru', street: '01-23, Jalan Mutiara Emas 10/19, Taman Mount Austin', town: 'Johor Bahru', postcode: '81100', region: 'Johor' },
  kluang: { name: 'Kluang', street: 'No. 26, Jalan Tasik Indah 1/1, Taman Tasik Indah', town: 'Kluang', postcode: '86000', region: 'Johor' }
};

const STATES = [
  {
    slug: 'selangor', iso: 'MY-10', agent: 'selangor', offices: ['klang'], near: ['kuala-lumpur', 'negeri-sembilan', 'perak'],
    name: { en: 'Selangor', ms: 'Selangor', zh: '雪兰莪' }, city: { en: 'Shah Alam', ms: 'Shah Alam', zh: '莎阿南' },
    m: [107.2, 109.8, 124.7, 114.7, 114.3, 105.6, 108.7, 111.5, 111.6, 113.6, 102.9, 100.9],
    en: {
      title: 'Solar Selangor: Home & Factory Solar Installer | Eternalgy',
      desc: 'Solar panel installation across Selangor from our Klang office. See real monthly output for Shah Alam, council tax rebates in Klang and Subang Jaya, and the SuRIA rebate.',
      h1: 'Solar in Selangor',
      answer: 'Eternalgy installs solar for homes, shops and factories across Selangor, from our office in Klang. A 10 kWp system in Shah Alam produces about 1,105 kWh in an average month.',
      jump: 'See council rebates',
      sections: [{
        h: 'Council rebates most owners miss',
        p: ['Selangor councils run their own green-home rebates, separate from the federal one.'],
        head: ['Council', 'Rebate', 'Conditions'],
        rows: [
          ['Klang (MBDK)', 'Up to RM900 in total for green steps, including solar', 'Steps taken January to December 2026, credited to the 2027 assessment. No arrears.'],
          ['Subang Jaya (MBSJ)', 'For solar: 100% of the assessment tax or RM500, whichever is lower', 'Owner-occupied homes, one time. System installed and in use as of 1 January 2026. This round closes 31 December 2026; ask MBSJ about the next one.'],
          ['Petaling Jaya (MBPJ)', 'Green-home rebate through PJ Eco Rebate', 'Apply online. Ask MBPJ for the current solar amount.'],
          ['Other areas', 'Each council sets its own rules', 'Living in Shah Alam, Kajang or Selayang? Ask your council.']
        ],
        sources: COUNCIL_SOURCES
      }],
      work: [
        { t: 'SHRDC, Shah Alam', d: 'Battery storage training facility; we are a Centre of Excellence partner', img: IMG + 'shrdc-coe.webp', alt: 'Partner wall at the SHRDC Centre of Excellence in Shah Alam, with the Eternalgy plaque' },
        { t: 'Factory, Shah Alam', d: 'Apex Manufacturing: 1.2 MWp on the roof, 1,790 panels', href: APEX },
        { t: 'Home, Klang', d: 'Taman Desa Idaman' },
        { t: 'Home, Petaling Jaya', d: 'Taman Bahagia' },
        { t: 'Warehouse, Selangor', d: 'Replacement parts are close by' }
      ],
      qa: [
        ['Which month gives the most solar in Selangor?', 'March, at about 1,247 kWh for a 10 kWp system in Shah Alam. December is lowest, at about 1,009 kWh. That 19% gap is the smallest of the 12 cities we compared, so your savings stay steady through the year.'],
        ['Can a factory in Shah Alam or Klang export solar to TNB?', "Yes, under Solar ATAP, up to 100% of the factory's maximum demand and no more than 1 MW. Exports earn the average market price of power (SMP), which is different from the rate homes get. Factories that use all their power in the day may do better with a self-use system that doesn't export."],
        ['Can I get the council rebate and the SuRIA rebate?', 'They are separate: SuRIA is federal, and the council rebate comes off your assessment tax. We found no rule against having both. Confirm with your council when you apply.']
      ],
      areas: 'Klang, Shah Alam, Petaling Jaya, Subang Jaya, Puchong, Kajang, Bangi, Rawang, Selayang, Sepang, Cyberjaya, Banting, Kuala Selangor and nearby.'
    },
    ms: {
      title: 'Pasang Solar Selangor: Rumah & Kilang | Eternalgy',
      desc: 'Pasang panel solar di seluruh Selangor dari pejabat kami di Klang. Lihat penjanaan bulanan sebenar di Shah Alam, rebat cukai taksiran dan rebat SuRIA.',
      h1: 'Pasang solar di Selangor',
      answer: 'Eternalgy memasang solar untuk rumah, kedai dan kilang di seluruh Selangor, dari pejabat kami di Klang. Sistem 10 kWp di Shah Alam menjana kira-kira 1,105 kWh pada bulan biasa.',
      jump: 'Lihat rebat majlis',
      sections: [{
        h: 'Rebat majlis yang ramai terlepas pandang',
        p: ['Majlis tempatan di Selangor ada rebat rumah hijau sendiri, berasingan daripada rebat persekutuan.'],
        head: ['Majlis', 'Rebat', 'Syarat'],
        rows: [
          ['Klang (MBDK)', 'Sehingga RM900 untuk semua langkah hijau, termasuk solar', 'Langkah dari Januari hingga Disember 2026, bagi cukai taksiran 2027. Tiada tunggakan.'],
          ['Subang Jaya (MBSJ)', 'Untuk solar: 100% cukai taksiran atau RM500, yang mana lebih rendah', 'Rumah yang diduduki pemilik, sekali sahaja. Sistem mesti sudah dipasang dan digunakan pada 1 Januari 2026. Pusingan ini tutup pada 31 Disember 2026; tanya MBSJ tentang pusingan seterusnya.'],
          ['Petaling Jaya (MBPJ)', 'Rebat rumah hijau melalui PJ Eco Rebate', 'Mohon dalam talian. Tanya MBPJ jumlah semasa untuk solar.']
        ],
        sources: COUNCIL_SOURCES
      }],
      work: [
        { t: 'SHRDC, Shah Alam', d: 'Pusat latihan storan bateri; kami rakan Pusat Kecemerlangan', img: IMG + 'shrdc-coe.webp', alt: 'Dinding rakan kongsi di Pusat Kecemerlangan SHRDC, Shah Alam' },
        { t: 'Kilang, Shah Alam', d: 'Apex Manufacturing: 1.2 MWp di atas bumbung, 1,790 panel', href: APEX },
        { t: 'Rumah, Klang', d: 'Taman Desa Idaman' },
        { t: 'Rumah, Petaling Jaya', d: 'Taman Bahagia' }
      ],
      qa: [
        ['Bulan manakah solar paling banyak menjana di Selangor?', 'Bulan Mac, kira-kira 1,247 kWh bagi sistem 10 kWp. Disember paling rendah, kira-kira 1,009 kWh.'],
        ['Bolehkah saya dapat rebat majlis dan rebat SuRIA?', 'Kedua-duanya berasingan: SuRIA ialah rebat persekutuan, manakala rebat majlis ditolak daripada cukai taksiran. Kami tidak menemui peraturan yang melarang kedua-duanya. Sahkan dengan majlis anda semasa memohon.']
      ],
      areas: 'Klang, Shah Alam, Petaling Jaya, Subang Jaya, Puchong, Kajang, Bangi, Rawang, Selayang, Sepang, Cyberjaya, Banting, Kuala Selangor dan kawasan sekitar.'
    },
    zh: {
      title: '雪兰莪太阳能安装：住宅与工厂 | Eternalgy',
      desc: '我们在巴生设有办事处，为雪兰莪住宅、商店和工厂安装太阳能。查看莎阿南每月发电量、市政厅门牌税回扣和 SuRIA 回扣。',
      h1: '雪兰莪太阳能',
      answer: 'Eternalgy 在巴生设有办事处，为雪兰莪各地的住宅、商店和工厂安装太阳能。在莎阿南，10 kWp 的系统平均每月发电约 1,105 度。',
      jump: '查看市政厅回扣',
      sections: [{
        h: '很多屋主错过的市政厅回扣',
        p: ['雪兰莪的市政厅有自己的绿色住宅回扣，与联邦回扣分开。'],
        head: ['市政厅', '回扣', '条件'],
        rows: [
          ['巴生（MBDK）', '各项环保措施（包括太阳能）合共最高 RM900', '2026 年 1 月至 12 月期间采取的措施，用于 2027 年门牌税。不可有欠款。'],
          ['梳邦再也（MBSJ）', '太阳能：门牌税 100% 或 RM500，以较低者为准', '屋主自住，只限一次。系统须在 2026 年 1 月 1 日时已安装并使用。本轮申请 2026 年 12 月 31 日截止，下一轮请向 MBSJ 查询。'],
          ['八打灵再也（MBPJ）', '通过 PJ Eco Rebate 申请绿色住宅回扣', '网上申请。太阳能的现行金额请向 MBPJ 查询。']
        ],
        sources: COUNCIL_SOURCES
      }],
      work: [
        { t: 'SHRDC，莎阿南', d: '电池储能培训设施；我们是卓越中心合作伙伴', img: IMG + 'shrdc-coe.webp', alt: '莎阿南 SHRDC 卓越中心的合作伙伴墙' },
        { t: '工厂，莎阿南', d: 'Apex Manufacturing：屋顶 1.2 MWp，1,790 片太阳能板', href: APEX },
        { t: '住宅，巴生', d: 'Taman Desa Idaman' },
        { t: '住宅，八打灵再也', d: 'Taman Bahagia' }
      ],
      qa: [
        ['雪兰莪哪个月发电最多？', '三月最多，10 kWp 系统约 1,247 度；十二月最少，约 1,009 度。'],
        ['可以同时申请市政厅回扣和 SuRIA 回扣吗？', '两者是分开的：SuRIA 是联邦回扣，市政厅回扣则从门牌税中扣除。我们没有找到禁止同时申请的规定，申请时请向市政厅确认。']
      ],
      areas: '巴生、莎阿南、八打灵再也、梳邦再也、蒲种、加影、万宜、万挠、士拉央、雪邦、赛城、万津、瓜拉雪兰莪及附近地区。'
    }
  },
  {
    slug: 'melaka', iso: 'MY-04', agent: 'melaka', offices: [], near: ['negeri-sembilan', 'johor', 'selangor'],
    name: { en: 'Melaka', ms: 'Melaka', zh: '马六甲' }, city: { en: 'Melaka City', ms: 'Bandaraya Melaka', zh: '马六甲市' },
    m: [111.8, 119.2, 132.9, 123.6, 121.8, 110.2, 114.7, 118.1, 121.0, 121.9, 108.9, 104.3],
    en: {
      title: 'Solar Melaka: Installer with a Melaka Office | Eternalgy',
      desc: 'Solar installation in Melaka for homes and businesses. Melaka gets about 7% more solar output than Kuala Lumpur. See month-by-month figures and the SuRIA home rebate.',
      h1: 'Solar in Melaka',
      answer: 'Eternalgy installs solar for homes and businesses in Melaka and has an office in the state. A 10 kWp system here produces about 1,174 kWh in an average month, roughly 7% more than in Kuala Lumpur.',
      sections: [{
        h: 'More sun can mean a smaller system',
        p: ['Under Solar ATAP, power you export earns credit only up to what you import that month. The rest is lost.', 'In a sunnier state like Melaka, a slightly smaller system can do the same job. We size from your bill, not from the space on your roof.']
      }],
      work: [{ t: 'Home, Melaka', d: 'Tanjung Minyak' }],
      qa: [
        ['Is there a solar company with an office in Melaka?', "Yes. Eternalgy has a Melaka office, plus offices in Seremban, Kluang, Klang and Johor Bahru. Our own engineers design the system, and we look after it once it's running."],
        ['How much power does solar make in Melaka?', 'About 1,409 kWh a year for every kWp installed. March is best and December is lowest, about 22% below March.'],
        ['Does Melaka have its own solar rebate?', 'We found no state or council solar rebate in Melaka as of December 2026. Homes in Melaka can still apply for the federal SuRIA rebate, up to RM3,000.']
      ],
      areas: 'Melaka City, Ayer Keroh, Batu Berendam, Bukit Baru, Klebang, Tanjung Kling, Alor Gajah, Masjid Tanah, Durian Tunggal, Jasin, Merlimau and nearby.'
    },
    ms: {
      title: 'Pasang Solar Melaka: Pejabat Kami di Melaka | Eternalgy',
      desc: 'Pasang solar untuk rumah dan perniagaan di Melaka. Penjanaan solar di Melaka kira-kira 7% lebih tinggi daripada Kuala Lumpur.',
      h1: 'Pasang solar di Melaka',
      answer: 'Eternalgy memasang solar untuk rumah dan perniagaan di Melaka, dan mempunyai pejabat di negeri ini. Sistem 10 kWp di sini menjana kira-kira 1,174 kWh pada bulan biasa, lebih kurang 7% lebih tinggi daripada Kuala Lumpur.',
      sections: [{
        h: 'Lebih cerah, sistem boleh lebih kecil',
        p: ['Di bawah Solar ATAP, eksport hanya mendapat kredit setakat tenaga yang anda import pada bulan itu. Lebihannya hilang.', 'Di Melaka yang lebih cerah, sistem yang lebih kecil mungkin sudah cukup. Kami kira saiz daripada bil anda, bukan daripada keluasan bumbung.']
      }],
      work: [{ t: 'Rumah, Melaka', d: 'Tanjung Minyak' }],
      qa: [
        ['Adakah Melaka mempunyai rebat solar sendiri?', 'Setakat Disember 2026, kami tidak menemui rebat solar negeri atau majlis di Melaka. Rumah di Melaka masih boleh memohon rebat SuRIA, sehingga RM3,000.'],
        ['Perlukah saya memasang sistem paling besar?', 'Tidak semestinya. Eksport hanya mendapat kredit setakat tenaga yang anda import pada bulan itu, jadi sistem yang terlalu besar membazir.'],
        ['Berapa lama waranti pemasangan?', '3 tahun untuk kerja pemasangan dan 1 tahun untuk kebocoran bumbung. Inverter SAJ dilindungi 10 tahun.']
      ],
      areas: 'Bandaraya Melaka, Ayer Keroh, Batu Berendam, Bukit Baru, Klebang, Tanjung Kling, Alor Gajah, Masjid Tanah, Durian Tunggal, Jasin, Merlimau dan kawasan sekitar.'
    },
    zh: {
      title: '马六甲太阳能安装：本地办事处 | Eternalgy',
      desc: '为马六甲住宅和商家安装太阳能。马六甲的太阳能发电量比吉隆坡高约 7%。',
      h1: '马六甲太阳能',
      answer: 'Eternalgy 在马六甲设有办事处，为当地住宅和商家安装太阳能。在这里，10 kWp 的系统平均每月发电约 1,174 度，比吉隆坡高约 7%。',
      sections: [{
        h: '阳光更强，系统可以更小',
        p: ['在 Solar ATAP 计划下，输出的电只能抵扣当月从电网使用的电量，超出的部分没有回报。', '马六甲阳光较强，较小的系统可能已经足够。我们按您的电费单计算大小，不是按屋顶面积。']
      }],
      work: [{ t: '住宅，马六甲', d: 'Tanjung Minyak' }],
      qa: [
        ['马六甲有自己的太阳能回扣吗？', '截至 2026 年 12 月，我们没有找到马六甲州政府或市政厅的太阳能回扣。马六甲住户仍可申请联邦的 SuRIA 回扣，最高 RM3,000。'],
        ['系统是不是越大越好？', '不一定。输出的电只能抵扣当月从电网使用的电量，系统太大反而浪费。'],
        ['安装后漏水怎么办？', '我们提供 1 年屋顶漏水保障和 3 年安装工艺保修，由我们自己的团队负责。']
      ],
      areas: '马六甲市、爱极乐、峇株安南、武吉峇汝、吉里望、丹绒吉宁、亚罗牙也、马日丹那、榴梿洞葛、野新、万里茂及附近地区。'
    }
  },
  {
    slug: 'perak', iso: 'MY-08', agent: 'perak', offices: [], near: ['selangor', 'penang', 'kedah'],
    name: { en: 'Perak', ms: 'Perak', zh: '霹雳' }, city: { en: 'Ipoh', ms: 'Ipoh', zh: '怡保' },
    m: [116.0, 121.1, 133.9, 122.2, 118.4, 112.8, 115.7, 116.9, 115.1, 115.5, 105.0, 107.0],
    en: {
      title: 'Solar Perak: Solar Panels in Ipoh, Taiping & Manjung | Eternalgy',
      desc: 'Solar installation in Perak for homes, shops and factories. A 10 kWp system in Ipoh makes about 1,166 kWh a month. See the yearly pattern, rules and rebates.',
      h1: 'Solar in Perak',
      answer: 'Eternalgy installs solar for homes, shops and factories in Perak, including Ipoh, Taiping and Manjung. A 10 kWp system in Ipoh produces about 1,166 kWh in an average month, around 6% more than in Kuala Lumpur.',
      sections: [{
        h: 'Who does the work',
        p: ["We don't have an office in Perak. Our teams travel from Klang, our nearest office.", 'Systems report online, so we can often see a fault before we drive, and urgent breakdowns are attended within 48 hours. Our solar design engineer, Ahmad Safwan, has also worked on the Kerian solar farm in north Perak.']
      }],
      work: [],
      qa: [
        ['Is solar worth it in Ipoh, with so much rain?', 'Yes. Ipoh still gets about 1,400 kWh a year per kWp, more than Kuala Lumpur or Johor Bahru. The weakest month, November, is about 22% below March.'],
        ['Who do I call if my Perak system stops working?', 'Call or WhatsApp +60 11-2100 0099. We check your system online first, then send a team if it needs one. Urgent cases are attended within 48 hours.'],
        ['Does Perak have its own solar rebate?', 'We found no state or council solar rebate in Perak as of December 2026. Homes can apply for the federal SuRIA rebate, up to RM3,000.']
      ],
      areas: 'Ipoh, Batu Gajah, Taiping, Kamunting, Sitiawan, Seri Manjung, Lumut, Teluk Intan, Kampar, Tapah, Tanjung Malim, Kuala Kangsar, Parit Buntar and nearby.'
    },
    ms: {
      title: 'Pasang Solar Perak: Ipoh, Taiping & Manjung | Eternalgy',
      desc: 'Pasang solar untuk rumah, kedai dan kilang di Perak. Sistem 10 kWp di Ipoh menjana kira-kira 1,166 kWh sebulan.',
      h1: 'Pasang solar di Perak',
      answer: 'Eternalgy memasang solar untuk rumah, kedai dan kilang di Perak, termasuk Ipoh, Taiping dan Manjung. Sistem 10 kWp di Ipoh menjana kira-kira 1,166 kWh pada bulan biasa, sekitar 6% lebih tinggi daripada Kuala Lumpur.',
      sections: [{
        h: 'Siapa yang buat kerja',
        p: ['Kami belum mempunyai pejabat di Perak. Pasukan kami datang dari Klang, pejabat kami yang terdekat.', 'Setiap sistem dipantau dalam talian, jadi kami selalunya boleh nampak masalah sebelum bertolak.']
      }],
      work: [],
      qa: [
        ['Ipoh selalu hujan. Berbaloikah pasang solar?', 'Ya. Ipoh menjana kira-kira 1,400 kWh setahun bagi setiap kWp, lebih tinggi daripada Kuala Lumpur dan Johor Bahru.'],
        ['Siapa yang saya hubungi jika sistem rosak?', 'WhatsApp +60 11-2100 0099. Kami periksa sistem anda dalam talian dahulu, kemudian hantar pasukan jika perlu. Kes kecemasan dihadiri dalam 48 jam.'],
        ['Adakah panel solar berfungsi pada hari mendung?', 'Ya, tetapi kurang. Panel menggunakan cahaya, bukan haba.']
      ],
      areas: 'Ipoh, Batu Gajah, Taiping, Kamunting, Sitiawan, Seri Manjung, Lumut, Teluk Intan, Kampar, Tapah, Tanjung Malim, Kuala Kangsar, Parit Buntar dan kawasan sekitar.'
    },
    zh: {
      title: '霹雳太阳能安装：怡保、太平、曼绒 | Eternalgy',
      desc: '为霹雳住宅、商店和工厂安装太阳能。怡保 10 kWp 系统平均每月发电约 1,166 度。',
      h1: '霹雳太阳能',
      answer: 'Eternalgy 为霹雳的住宅、商店和工厂安装太阳能，包括怡保、太平和曼绒。在怡保，10 kWp 的系统平均每月发电约 1,166 度，比吉隆坡高约 6%。',
      sections: [{
        h: '谁来施工',
        p: ['我们在霹雳还没有办事处，团队从最近的巴生办事处出发。', '每套系统都有线上监控，很多时候我们出发前就能看到问题。']
      }],
      work: [],
      qa: [
        ['怡保常下雨，装太阳能值得吗？', '值得。怡保每 kWp 每年发电约 1,400 度，高于吉隆坡和新山。'],
        ['系统坏了找谁？', '请 WhatsApp +60 11-2100 0099。我们先在线检查，有需要再派人上门。紧急情况 48 小时内到场处理。'],
        ['阴天还能发电吗？', '可以，但会减少。太阳能板靠光线发电，不是靠热量。']
      ],
      areas: '怡保、华都牙也、太平、甘文丁、实兆远、斯里曼绒、红土坎、安顺、金宝、打巴、丹绒马林、江沙、巴里文打及附近地区。'
    }
  },
  {
    slug: 'johor', iso: 'MY-01', agent: 'johor', offices: ['jb', 'kluang'], near: ['melaka', 'negeri-sembilan', 'pahang'],
    name: { en: 'Johor' }, city: { en: 'Johor Bahru' },
    m: [104.8, 110.5, 121.4, 109.1, 107.3, 99.3, 105.9, 107.1, 109.4, 109.3, 97.7, 98.4],
    en: {
      title: 'Solar Johor: Installer in Johor Bahru & Kluang | Eternalgy',
      desc: 'A Johor solar company with offices in Johor Bahru and Kluang. See our petrol station, resort, factory and 104-home projects across the state.',
      h1: 'Solar in Johor',
      answer: 'Eternalgy started in Johor Bahru in 2023 and has two offices in the state: our headquarters in Taman Mount Austin and a branch in Kluang. A 10 kWp system in Johor Bahru produces about 1,067 kWh in an average month.',
      jump: 'See our Johor projects',
      jumpTo: 'work',
      sections: [{
        h: 'An honest word on Johor sunlight',
        p: ['Johor Bahru gets the least solar output of the 12 cities we compared: about 1,280 kWh a year per kWp, 3% below Kuala Lumpur and 14% below Alor Setar.', 'Solar still works well here, but a quote using a national average will promise too much. Ask any installer which sunlight figure they used.']
      }],
      work: [
        { t: 'BHP petrol station, Seri Alam', d: '126.26 kWp, 214 panels, all power used on site', img: IMG + 'bhp-seri-alam.webp', alt: 'Rooftop solar on the BHP Seri Alam petrol station' },
        { t: 'Taman Rinting', d: '104 homes, with one developer', img: IMG + 'taman-rinting.webp', alt: 'Aerial view of the Taman Rinting housing development with rooftop solar' },
        { t: 'PETRONAS, Pengerang', d: 'Off-grid: 11.16 kWp of solar with 48 kWh of battery', img: IMG + 'petronas-pengerang-bess.webp', alt: 'Inverter and battery storage room at the PETRONAS Pengerang off-grid site' },
        { t: 'Beach resort, Pengerang', d: 'Built for a coastal site', img: IMG + 'beach-resort-pengerang.webp', alt: 'Rooftop solar at a beach resort in Pengerang' },
        { t: 'Factory, Kota Tinggi', d: 'Industrial roof under Solar ATAP', img: IMG + 'industrial-kota-tinggi.webp', alt: 'Industrial rooftop solar installation in Kota Tinggi, Johor' },
        { t: 'Homes', d: 'Kluang, Kulai, Yong Peng, Pekan Nanas and Masai' }
      ],
      qa: [
        ['How much power does a 10 kWp system make in Johor Bahru?', 'About 1,067 kWh in an average month: 1,214 kWh in March and 977 kWh in November.'],
        ['Do you have parts in Johor?', "Yes. We keep a warehouse in Johor and are the sole distributor of SAJ inverters in Malaysia, so most replacements don't wait for a shipment."],
        ['Can solar work with no TNB supply at all?', 'Yes, with batteries. Our PETRONAS Pengerang site runs on 11.16 kWp of solar and 48 kWh of storage, with no grid connection.']
      ],
      areas: 'Johor Bahru, Iskandar Puteri, Skudai, Masai, Pasir Gudang, Kulai, Senai, Kluang, Batu Pahat, Muar, Segamat, Kota Tinggi, Pengerang, Pontian, Mersing and nearby.'
    }
  },
  {
    slug: 'negeri-sembilan', iso: 'MY-05', agent: 'negeri-sembilan', offices: ['seremban'], near: ['selangor', 'melaka', 'kuala-lumpur'],
    name: { en: 'Negeri Sembilan' }, city: { en: 'Seremban' },
    m: [110.3, 115.0, 126.5, 113.5, 111.7, 102.2, 107.5, 110.2, 110.7, 112.1, 101.7, 102.1],
    en: {
      title: 'Solar Negeri Sembilan: Seremban, Nilai & PD | Eternalgy',
      desc: 'Solar installation from our Seremban 2 office. Homes and businesses in Seremban, Nilai, Senawang and Port Dickson. Real monthly output for Seremban.',
      h1: 'Solar in Negeri Sembilan',
      answer: 'Eternalgy installs solar across Negeri Sembilan from our office at Uptown Avenue, Seremban 2. A 10 kWp system in Seremban produces about 1,103 kWh in an average month, and the weakest month is only 20% below the best.',
      sections: [{
        h: 'Bring your bill to Seremban 2',
        p: ['Bring your latest TNB bill to our office. We can work out a system size from the bill before anyone climbs your roof.', 'We use the Seremban sunlight figure for Seremban homes, not a national average.']
      }],
      work: [{ t: 'Home, Nilai', d: 'Taman Casuarina' }],
      qa: [
        ['Can I visit you in Seremban?', 'Yes. We are at 252 First Floor, Uptown Avenue, Jalan S2 B12, Seremban 2. WhatsApp us first so an engineer is there to meet you.'],
        ['Is Seremban as good for solar as Melaka?', 'Not quite. Seremban gets about 1,324 kWh a year per kWp and Melaka City about 1,409, a gap of 6%.']
      ],
      areas: 'Seremban, Seremban 2, Senawang, Nilai, Bandar Enstek, Mantin, Port Dickson, Lukut, Rembau, Tampin, Bahau, Kuala Pilah and nearby.'
    }
  },
  {
    slug: 'kuala-lumpur', iso: 'MY-14', agent: 'federal-territories', offices: [], near: ['selangor', 'negeri-sembilan', 'pahang'],
    name: { en: 'Kuala Lumpur' }, city: { en: 'Kuala Lumpur' },
    m: [107.8, 110.6, 125.7, 114.2, 112.8, 104.0, 106.7, 109.7, 110.8, 113.3, 101.7, 100.8],
    en: {
      title: 'Solar Kuala Lumpur & Putrajaya: Homes & Shoplots | Eternalgy',
      desc: 'Solar for landed homes, shoplots and offices in KL and Putrajaya. What to know about shade, small roofs and condos before you ask for a quote.',
      h1: 'Solar in Kuala Lumpur',
      answer: 'Eternalgy installs solar on landed homes, shoplots and offices in Kuala Lumpur and Putrajaya. A 10 kWp system in KL produces about 1,098 kWh in an average month. In the city, shade and roof ownership matter most, so we check those first.',
      sections: [{
        h: 'City roofs are different',
        p: ['Three things decide whether solar works for you in the city.'],
        rows: [
          ['Shade', "A tower next door can shade a roof for hours. Our Duo Mix design puts micro inverters on the shaded part and a string inverter on the rest, so one dark panel doesn't pull down the others."],
          ['Small roofs', 'A modern panel gives 650 W, so 8 panels make 5.2 kWp.'],
          ['Condos and apartments', "The roof usually belongs to everyone, so the management body must agree first. Solar ATAP isn't open to multi-tenant properties."]
        ]
      }],
      work: [],
      qa: [
        ['Can I put solar on my condo in KL?', 'Not by yourself in most cases, because the roof is shared property. Speak to your management body. Landed homes and whole shoplots are much simpler.'],
        ['My roof is partly shaded. Is it still worth it?', "Often, yes. Micro inverters let each panel work alone. We survey the shade first and tell you plainly if the numbers don't work."]
      ],
      areas: 'Bangsar, Mont Kiara, Sri Hartamas, Kepong, Segambut, Setapak, Wangsa Maju, Cheras, Bukit Jalil, Kuchai Lama, Sungai Besi, Sentul and Putrajaya.'
    }
  },
  {
    slug: 'penang', iso: 'MY-07', agent: 'penang', offices: [], near: ['kedah', 'perak', 'perlis'],
    name: { en: 'Penang' }, city: { en: 'George Town' },
    m: [127.0, 129.9, 138.9, 122.2, 113.2, 107.7, 111.8, 114.0, 111.2, 116.0, 110.2, 114.8],
    en: {
      title: 'Solar Penang: Island & Seberang Perai Installation | Eternalgy',
      desc: "Solar for homes, shoplots and factories in Penang. George Town's lowest solar month is June, not December. See the full year before you choose a size.",
      h1: 'Solar in Penang',
      answer: 'Eternalgy installs solar for homes and businesses on Penang Island and in Seberang Perai. A 10 kWp system in George Town produces about 1,181 kWh in an average month, around 8% more than in Kuala Lumpur.',
      sections: [{
        h: "Penang's year runs differently",
        p: ["In the other 11 cities we compared, solar is weakest in November or December. In George Town it's June, at about 1,077 kWh for 10 kWp, while January to March is strong.", 'A quote built on a Klang Valley pattern will get your monthly savings wrong.']
      }, {
        h: 'Who does the work',
        p: ["We don't have an office in Penang. Our teams travel from Klang, and every system is watched online."]
      }],
      work: [],
      qa: [
        ['Will sea air damage the system?', 'Salt air is hard on metal, so coastal sites need the right frame, fixings and regular checks. We have built for a beach resort in Pengerang, Johor, and we inspect systems every six months.'],
        ['Can a Bayan Lepas or Perai factory use solar?', 'Yes. Solar ATAP allows up to 100% of your maximum demand, capped at 1 MW. For more than that, ask us about a self-use system.']
      ],
      areas: 'George Town, Bayan Lepas, Tanjung Tokong, Air Itam, Balik Pulau, Butterworth, Bukit Mertajam, Perai, Simpang Ampat, Nibong Tebal and nearby.'
    }
  },
  {
    slug: 'kedah', iso: 'MY-02', agent: 'kedah', offices: [], near: ['perlis', 'penang', 'perak'],
    name: { en: 'Kedah' }, city: { en: 'Alor Setar' },
    m: [132.4, 134.9, 147.0, 134.5, 122.9, 114.0, 116.2, 121.6, 117.3, 120.9, 111.6, 115.7],
    en: {
      title: 'Solar Kedah: Alor Setar, Sungai Petani & Kulim | Eternalgy',
      desc: 'Alor Setar has the strongest solar output of the 12 Peninsular Malaysia cities we compared: 16% more than Johor Bahru. See what that means for system size.',
      h1: 'Solar in Kedah',
      answer: 'Kedah came out best for solar in our comparison of 12 Peninsular Malaysia cities. A 10 kWp system in Alor Setar produces about 1,241 kWh in an average month, 13% more than in Kuala Lumpur. Eternalgy installs for homes, shops and factories across the state.',
      sections: [{
        h: 'In Kedah, you can buy a smaller system',
        p: ['To make the same power as 10 kWp in Johor Bahru, you need only about 8.6 kWp in Alor Setar.', "Solar ATAP doesn't pay for exports beyond what you import that month, so a system that is too big is money wasted."]
      }, {
        h: 'Who does the work',
        p: ["We don't have an office in Kedah. Our teams travel from Klang, and every system is watched online."]
      }],
      work: [],
      qa: [
        ['How many panels do I need in Alor Setar?', 'For 1,000 kWh a month, about 8.1 kWp, or 13 panels of 650 W. In Johor Bahru the same output takes about 9.4 kWp, or 15 panels.'],
        ['Is Kulim Hi-Tech Park suitable for factory solar?', "Large flat roofs and daytime machines suit solar well. What matters most is your maximum demand and your weekend shutdown. Send us 12 months of bills and we'll show both."]
      ],
      areas: 'Alor Setar, Sungai Petani, Kulim, Jitra, Gurun, Bedong, Langkawi, Baling, Yan and nearby.'
    }
  },
  {
    slug: 'perlis', iso: 'MY-09', agent: 'perlis', offices: [], near: ['kedah', 'penang', 'perak'],
    name: { en: 'Perlis' }, city: { en: 'Kangar' },
    m: [131.0, 133.9, 146.1, 134.2, 121.4, 112.0, 113.1, 120.1, 114.5, 117.9, 107.0, 112.8],
    en: {
      title: 'Solar Perlis: Kangar & Arau Solar Panels | Eternalgy',
      desc: 'Solar for homes and businesses in Perlis. Kangar has the second-highest solar output of the 12 cities we compared. See monthly figures and home rebates.',
      h1: 'Solar in Perlis',
      answer: 'Perlis is small, but its sun is strong. A 10 kWp system in Kangar produces about 1,220 kWh in an average month, second only to Alor Setar in our 12-city comparison. Eternalgy takes on home and business projects in Kangar, Arau and Padang Besar.',
      sections: [{
        h: 'Plan for a dry start and a wet end',
        p: ["Output peaks in March at about 1,461 kWh for 10 kWp and falls 27% by November. Credit can't be saved from March for November, so we size for the whole year, not for the best month."]
      }, {
        h: 'Who does the work',
        p: ['Perlis is one of the states furthest from our offices. We plan the survey and installation in fewer, longer visits, and watch the system online. Ask us for a visit date before you commit.']
      }],
      work: [],
      qa: [
        ['Will a company from outside Perlis support me after installation?', 'Ask every installer this. We watch your system online, inspect it every six months and give 3 years of workmanship warranty.']
      ],
      areas: 'Kangar, Arau, Padang Besar, Kuala Perlis and Simpang Empat.'
    }
  },
  {
    slug: 'pahang', iso: 'MY-06', agent: 'pahang', offices: [], near: ['terengganu', 'kuala-lumpur', 'johor'],
    name: { en: 'Pahang' }, city: { en: 'Kuantan' },
    m: [106.6, 117.1, 140.2, 133.6, 127.0, 116.7, 117.7, 126.0, 124.7, 120.2, 101.5, 93.7],
    en: {
      title: 'Solar Pahang: Kuantan, Temerloh & Bentong | Eternalgy',
      desc: "Solar for homes, resorts and factories in Pahang. Kuantan's December output is a third lower than March. See how to plan for the monsoon.",
      h1: 'Solar in Pahang',
      answer: 'Eternalgy installs solar for homes, resorts and factories in Pahang. A 10 kWp system in Kuantan produces about 1,188 kWh in an average month, 8% more than in Kuala Lumpur, but the monsoon cuts December to about 937 kWh.',
      sections: [{
        h: 'East coast or west of the mountains?',
        p: ['These figures are for Kuantan, on the coast. Bentong, Temerloh and Cameron Highlands have different weather, so we look up the figure for your own address.']
      }, {
        h: 'Who does the work',
        p: ["We don't have an office in Pahang, so we agree a survey date with you first. Our solar design engineer, Ahmad Safwan, has worked on the Gebeng solar farm, near Kuantan."]
      }],
      work: [],
      qa: [
        ['How bad is the monsoon for solar in Kuantan?', 'December is about 33% below March. Your bill will be higher in those months, so judge savings over a full year.'],
        ['Can a resort in Pahang run on solar?', 'Partly. Resorts use a lot of power at night, when solar makes none. A battery or a smaller daytime system may fit better. We have worked on a beach resort and an off-grid battery site in Pengerang, Johor.']
      ],
      areas: 'Kuantan, Gebeng, Balok, Pekan, Temerloh, Mentakab, Bentong, Raub, Jerantut, Cameron Highlands and nearby.'
    }
  },
  {
    slug: 'terengganu', iso: 'MY-11', agent: 'terengganu', offices: [], near: ['kelantan', 'pahang', 'johor'],
    name: { en: 'Terengganu' }, city: { en: 'Kuala Terengganu' },
    m: [106.9, 122.8, 147.1, 140.4, 127.9, 115.7, 117.4, 125.2, 124.3, 120.6, 99.5, 93.0],
    en: {
      title: 'Solar Terengganu: Plan for Sun and Monsoon | Eternalgy',
      desc: 'Terengganu has strong solar output and the widest gap between seasons of the 12 cities we compared: December is 37% below March. See how to choose the right size.',
      h1: 'Solar in Terengganu',
      answer: 'Terengganu gets strong sun: a 10 kWp system in Kuala Terengganu produces about 1,201 kWh in an average month, 9% more than in Kuala Lumpur. It also has the widest swing of the 12 cities we compared, from 1,471 kWh in March to 930 kWh in December.',
      sections: [{
        h: 'Why the swing matters',
        p: ["Under Solar ATAP, unused credit ends with each bill. A big March can't pay for a wet December. An honest quote shows you all 12 months, not one average."]
      }, {
        h: 'Who does the work',
        p: ["We don't have an office in Terengganu. We confirm a survey date before asking for anything, and watch the system online after handover."]
      }],
      work: [],
      qa: [
        ['Should I add a battery for the monsoon?', 'Not for that reason. A home battery moves power from day to night, not from March to December. It makes sense if you want backup during blackouts or use most of your power at night.'],
        ['Does solar work on rainy days?', 'Yes, but less. Panels use daylight, not heat, so they still make power under cloud. Even in December, a 10 kWp system in Kuala Terengganu makes about 930 kWh.']
      ],
      areas: 'Kuala Terengganu, Kuala Nerus, Kemaman, Kerteh, Dungun, Marang, Besut, Setiu and nearby.'
    }
  },
  {
    slug: 'kelantan', iso: 'MY-03', agent: 'kelantan', offices: [], near: ['terengganu', 'perak', 'pahang'],
    name: { en: 'Kelantan' }, city: { en: 'Kota Bharu' },
    m: [107.8, 121.2, 144.4, 140.9, 128.8, 118.0, 119.6, 128.8, 125.8, 120.8, 96.6, 92.5],
    en: {
      title: 'Solar Kelantan: Kota Bharu Solar Panel Guide | Eternalgy',
      desc: 'Is solar worth it in Kelantan? Kota Bharu gets about 10% more solar output a year than Kuala Lumpur, with a clear drop in the monsoon. See each month.',
      h1: 'Solar in Kelantan',
      answer: 'Kelantan has more sun than most people expect. A 10 kWp system in Kota Bharu produces about 1,204 kWh in an average month, 10% more than in Kuala Lumpur. Eternalgy takes on home and business projects in Kota Bharu and nearby towns.',
      sections: [{
        h: 'Two things to check first',
        p: ['Both matter more in Kelantan than in most states.'],
        rows: [
          ['Flood level', "Keep the inverter, switches and any battery above your area's highest flood mark. Ask for this in writing in the design."],
          ['Your December bill', 'Output falls to about 925 kWh for 10 kWp, 36% below March.']
        ]
      }, {
        h: 'Who does the work',
        p: ["We don't have an office in Kelantan. We confirm a survey date before asking for anything, and watch the system online after handover."]
      }],
      work: [],
      qa: [
        ['Is solar worth it in Kelantan with the monsoon?', "Over a full year, yes: about 1,445 kWh per kWp, above KL, Selangor and Johor. The monsoon lowers November to January, and the sunny months make up for it in the yearly total. The credit itself can't be carried between months, so size matters."],
        ['Can a mosque or surau in Kelantan get help with solar?', 'Yes. A federal programme, SuRIA Bakti, offers RM1,000 per kWac, up to RM10,000, for registered places of worship and welfare homes. It runs from 1 January to 31 December 2027.']
      ],
      areas: 'Kota Bharu, Kubang Kerian, Pengkalan Chepa, Pasir Mas, Tumpat, Tanah Merah, Machang, Bachok, Pasir Puteh and nearby.'
    }
  }
];

const PETRA = 'https://www.petra.gov.my/uploads/content-downloads/file_20261217092601.pdf';
const SEDA = 'https://www.seda.gov.my/reportal/?p=3262';

const TEXT = {
  en: {
    htmlLang: 'en-MY', ogLocale: 'en_MY', label: 'English', menu: 'Menu', home: 'Home', homeSolar: 'Solar for homes', answersNav: 'Solar questions, answered',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    send: 'Send us your TNB bill', jump: 'See the rebate and limits',
    chart: (c) => `What 10 kWp makes in ${c}, month by month (kWh)`,
    chartNote: (c) => `Global Solar Atlas, long-term average for ${c}. Shade, roof direction and heat change the real result.`,
    work: (s) => `Our work in ${s}`,
    limitsH: 'How big can it be, and what do you get back?',
    limitsP: "Unused credit ends with each bill, so bigger isn't always better.",
    limitsHead: ['', 'Biggest system', 'Exports earn'],
    limits: [['Home, single-phase', '5 kW', 'Your energy charge'], ['Home, three-phase', '15 kW', 'Your energy charge'], ['Business', '100% of maximum demand, up to 1 MW', 'Average market price (SMP)']],
    suria: ['SuRIA home rebate', 'RM600 per kWac, up to RM3,000. Apply to SEDA by 31 March 2027 and claim from TNB by 30 June 2027. First come, first served.'],
    sources: 'Sources', checked: 'Checked 23 December 2026.',
    billH: 'A RM500 bill, before and after', before: 'Before', after: 'After',
    billNote: 'Example: three-phase home, 10.4 kWp, 16 panels, 1,061 kWh a month, 30% used in the daytime. Eternalgy Solar Simulator, October 2026 tariff. Your result depends on your roof, usage and future tariffs.',
    careH: 'After we leave, we still answer', careImg: 'A thermal drone scan finds weak panels before they cost you output.',
    care: [['Workmanship', '3 years'], ['Roof leaks', '1 year'], ['SAJ inverter', '10 years'], ['Jinko panel output', '30 years'], ['Inspection', 'Every six months']],
    qaH: (s) => `Questions from ${s}`,
    qaAll: ['Can I carry unused solar credit to next month?', "No. Under Solar ATAP, credit you don't use ends with that bill. That is why we size the system from your bill, not from the space on your roof."],
    areasH: 'Where we work', alsoIn: 'We also install in', townList: (s) => `See every town in ${s}`,
    ctaP: 'An engineer will work out your system size and your new bill.', visit: 'Or visit us at'
  },
  ms: {
    htmlLang: 'ms-MY', ogLocale: 'ms_MY', label: 'Bahasa Malaysia', menu: 'Menu', home: 'Laman utama', homeSolar: 'Solar untuk rumah', answersNav: 'Soal jawab solar',
    months: ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'],
    send: 'Hantar bil TNB anda', jump: 'Lihat rebat dan had',
    chart: (c) => `Penjanaan 10 kWp di ${c}, bulan demi bulan (kWh)`,
    chartNote: (c) => `Global Solar Atlas, purata jangka panjang bagi ${c}. Bayang, arah bumbung dan haba mengubah hasil sebenar.`,
    work: (s) => `Kerja kami di ${s}`,
    limitsH: 'Berapa besar boleh dipasang, dan apa pulangannya?',
    limitsP: 'Baki kredit luput pada akhir setiap bil, jadi lebih besar tidak semestinya lebih baik.',
    limitsHead: ['', 'Sistem paling besar', 'Nilai eksport'],
    limits: [['Rumah, satu fasa', '5 kW', 'Caj tenaga anda'], ['Rumah, tiga fasa', '15 kW', 'Caj tenaga anda'], ['Perniagaan', '100% kehendak maksimum, sehingga 1 MW', 'Purata harga pasaran (SMP)']],
    suria: ['Rebat rumah SuRIA', 'RM600 bagi setiap kWac, sehingga RM3,000. Mohon kepada SEDA sebelum atau pada 31 Mac 2027 dan tuntut daripada TNB sebelum atau pada 30 Jun 2027. Siapa cepat dia dapat.'],
    sources: 'Sumber', checked: 'Disemak pada 23 Disember 2026.',
    billH: 'Bil RM500, sebelum dan selepas', before: 'Sebelum', after: 'Selepas',
    billNote: 'Contoh: rumah tiga fasa, 10.4 kWp, 16 panel, 1,061 kWh sebulan, 30% digunakan pada waktu siang. Simulator Solar Eternalgy, tarif Oktober 2026. Hasil anda bergantung pada bumbung, penggunaan dan tarif akan datang.',
    careH: 'Selepas pemasangan, kami masih jawab', careImg: 'Imbasan haba dengan dron mengesan panel lemah sebelum penjanaan anda terjejas.',
    care: [['Kerja pemasangan', '3 tahun'], ['Kebocoran bumbung', '1 tahun'], ['Inverter SAJ', '10 tahun'], ['Penjanaan panel Jinko', '30 tahun'], ['Pemeriksaan', 'Setiap enam bulan']],
    qaH: (s) => `Soalan dari ${s}`,
    qaAll: ['Adakah kredit yang tidak digunakan dibawa ke bulan depan?', 'Tidak. Di bawah Solar ATAP, baki kredit luput pada akhir setiap bil. Sebab itu saiz sistem mesti padan dengan penggunaan anda.'],
    areasH: 'Kawasan kami', alsoIn: 'Kami juga memasang di', townList: (s) => `Lihat semua bandar di ${s}`,
    ctaP: 'Jurutera kami akan mengira saiz sistem dan bil baharu anda.', visit: 'Atau datang ke'
  },
  zh: {
    htmlLang: 'zh-Hans-MY', ogLocale: 'zh_CN', label: '中文', menu: '菜单', home: '首页', homeSolar: '住宅太阳能', answersNav: '太阳能问答',
    months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    send: '把 TNB 电费单发给我们', jump: '查看回扣和上限',
    chart: (c) => `10 kWp 系统在${c}每月发多少电（度）`,
    chartNote: (c) => `数据来自 Global Solar Atlas，${c}长期平均值。遮阴、屋顶朝向和温度会影响实际发电量。`,
    work: (s) => `我们在${s}的项目`,
    limitsH: '可以装多大？能拿回多少？',
    limitsP: '未用完的抵扣额在每期账单结束时作废，所以不是越大越好。',
    limitsHead: ['', '系统上限', '输出电价'],
    limits: [['住宅，单相', '5 kW', '按您的电能费率'], ['住宅，三相', '15 kW', '按您的电能费率'], ['商业', '最高用电需求的 100%，上限 1 MW', '平均市场电价（SMP）']],
    suria: ['SuRIA 住宅回扣', '每 kWac RM600，每户最高 RM3,000。2027 年 3 月 31 日或之前向 SEDA 申请，2027 年 6 月 30 日或之前向 TNB 索取。先到先得。'],
    sources: '资料来源', checked: '2026 年 12 月 23 日查证。',
    billH: 'RM500 电费单，安装前后对比', before: '安装前', after: '安装后',
    billNote: '例子：三相住宅，10.4 kWp，16 片太阳能板，每月发电 1,061 度，白天使用 30%。Eternalgy 太阳能模拟器，2026 年 10 月电价。实际结果取决于屋顶、用电量和未来电价。',
    careH: '装好之后，我们还在', careImg: '无人机热成像可以在发电量下降前找出有问题的太阳能板。',
    care: [['安装工艺', '3 年'], ['屋顶漏水', '1 年'], ['SAJ 逆变器', '10 年'], ['Jinko 太阳能板发电量', '30 年'], ['检查', '每六个月一次']],
    qaH: (s) => `${s}屋主常问`,
    qaAll: ['用不完的电费抵扣可以留到下个月吗？', '不可以。在 Solar ATAP 计划下，未用完的抵扣额在每期账单结束时作废，所以系统大小必须配合您的用电量。'],
    areasH: '服务地区', alsoIn: '我们也服务', townList: (s) => `查看${s}所有城镇`,
    ctaP: '工程师会为您计算系统大小和新的电费。', visit: '或到访我们的办事处：'
  }
};

// Malay and Chinese for the other nine states are written in data/state-translations.js.
const TRANSLATIONS = require('./state-translations');
STATES.forEach((s) => {
  const x = TRANSLATIONS[s.slug];
  if (!x) return;
  Object.assign(s.name, x.name);
  Object.assign(s.city, x.city);
  if (x.ms) s.ms = x.ms;
  if (x.zh) s.zh = x.zh;
});

module.exports = { STATES, TEXT, OFFICES, PETRA, SEDA };
