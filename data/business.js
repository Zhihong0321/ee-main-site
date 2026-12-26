// /business-solar and the Maximum Demand and battery answers, in three languages.
// No prices for our systems (owner's decision). Tariff rates are official, before AFA and tax.
const { SRC } = require('./guide-sources');

const CHECKED = '2026-12-26';

const link = (label, url) => ({ en: [label[0], url], ms: [label[1], url], zh: [label[2], url] });
const RATES = SRC.tariff;
const HOURS = link(['TNB, understanding your business bill', 'TNB, memahami bil perniagaan', 'TNB，看懂商业电费单'],
  'https://www.mytnb.com.my/business/understand-your-bill');
const ATAP = link(['Energy Commission, Solar ATAP guidelines (PDF)', 'Suruhanjaya Tenaga, garis panduan Solar ATAP (PDF)', '能源委员会，Solar ATAP 指南（PDF）'],
  'https://www.st.gov.my/sites/default/files/2026-03/GUIDELINES-FOR-SOLAR-ACCELERATED_0.pdf');
const BESS = link(['Energy Commission, battery storage safety guidelines, 2026 (PDF)', 'Suruhanjaya Tenaga, garis panduan keselamatan storan bateri, 2026 (PDF)', '能源委员会，电池储能安全指南，2026（PDF）'],
  'https://www.st.gov.my/sites/default/files/2026-05/Guidelines-on-Battery-Energy-Storage-System-(BESS)-Safety_0.pdf');

const BUSINESS = {
  path: '/business-solar', kind: 'business', checked: CHECKED,
  related: ['maximum-demand', 'factory-solar-savings', 'factory-battery', 'atap-or-selco', 'gita-solar-2027', 'factory-roof-strength', 'solar-factory-downtime'],
  en: {
    title: 'Solar for Factories & Businesses in Malaysia | Eternalgy',
    desc: 'What solar saves on a business TNB bill, on low and medium voltage, the Solar ATAP and self-use rules, GITA dates, and real commercial projects. With official sources.',
    h1: 'Solar for factories and businesses',
    photo: 'Industrial rooftop solar installation in Kota Tinggi, Johor',
    answer: 'Solar cuts the units your business buys from TNB in the daytime. On low voltage each unit used on site saves 50.68 sen; on medium voltage it saves about 30 sen, and the charge on your highest demand often stays. These are general tariff rates before AFA and tax.',
    sections: [
      {
        h: 'What one unit of solar saves depends on your voltage',
        head: ['Your TNB tariff (general)', 'Saved per kWh used on site', 'Charge per kW of maximum demand'],
        rows: [
          ['Low voltage', '50.68 sen: energy 27.03, capacity 8.83, network 14.82', 'None'],
          ['Medium voltage', '29.83 sen, energy only', 'RM89.27 a month'],
          ['High voltage', '43.03 sen, energy only', 'RM31.21 a month']
        ],
        note: 'Time of Use tariffs have different rates. Agriculture and water operators have their own.',
        links: [['What solar saves at each voltage', '/answers/factory-solar-savings'], ['Maximum Demand explained', '/answers/maximum-demand']],
        sources: [RATES.en]
      },
      {
        h: 'A worked example',
        p: ['A low-voltage business with a RM5,000 bill, open daily from 8 am to 6 pm, with 45.5 kWp of panels: the bill goes from RM4,999.68 to RM2,612.54, a saving of RM2,387.14 a month.'],
        note: 'Under Solar ATAP. Eternalgy Solar Simulator, 70 panels of 650 W, TNB tariff in force October 2026. A simulation cannot know your shading, weekends or future tariffs. We check it against up to 12 months of your bills.'
      },
      {
        h: 'Two ways to connect',
        head: ['', 'Solar ATAP', 'SELCO (self-use)'],
        rows: [
          ['Extra power', 'Exported for credit at the average market price (SMP)', 'No export allowed'],
          ['Size', 'Up to 100% of maximum demand, no more than 1 MW', 'No set limit for businesses'],
          ['Battery', 'Optional', 'Required above 1 MWac']
        ],
        links: [['ATAP or SELCO for a factory', '/answers/atap-or-selco']],
        sources: [SRC.seda.en, SRC.selco.en]
      },
      {
        h: 'Tax: the dates matter',
        rows: [
          ['Bought by 31 December 2026', 'Green Investment Tax Allowance (GITA): 60% for solar for your own use, 100% for a battery.'],
          ['1 January 2027 to 31 December 2030', 'Budget 2027 lists solar for own use only together with a battery, at 100%. This is the Budget proposal; check the final rules with MGTC and your tax agent.']
        ],
        links: [['GITA for solar in 2027', '/answers/gita-solar-2027']],
        sources: [SRC.budget.en, SRC.mida.en]
      },
      {
        h: 'Commercial and industrial work we have done',
        rows: [
          ['Apex Manufacturing, Shah Alam', '1.2 MWp on a factory roof, 1,790 panels.'],
          ['BHP Seri Alam, Johor', 'Petrol station: 126.26 kWp, 214 panels, all used on site.'],
          ['Factory, Kota Tinggi', 'Industrial roof under Solar ATAP.'],
          ['PETRONAS, Pengerang', 'Off-grid site: 11.16 kWp with 48 kWh of battery.']
        ],
        note: 'Eternalgy holds CIDB Grade G7 and is a SEDA Registered PV Service Provider. More than 60 commercial and industrial projects completed (project records, 21 October 2026).'
      },
      {
        h: 'From your bills to a running system',
        rows: [
          ['1. Your bills', 'Send up to 12 months of TNB bills. We look at your tariff, highest demand and weekend use.'],
          ['2. Your roof and board', 'We check the roof, shading and your main switchboard.'],
          ['3. Proposal', 'System size, bill before and after, and the connection scheme.'],
          ['4. Approvals', 'We prepare the SEDA and TNB applications. Their timelines apply.'],
          ['5. Installation', 'Most commercial and industrial roofs take 4 to 8 weeks from survey to commissioning.'],
          ['6. After', 'Online monitoring and an inspection every six months.']
        ]
      }
    ],
    qa: [
      ['Will solar cut my maximum demand charge?', 'Do not count on it. The charge follows your highest 30 minutes in the month, and one cloudy or evening half hour is enough to set it.'],
      ['Do we have to stop production to install?', 'Not for most of the job. The power goes off when the system is connected to the main switchboard, so agree that day in advance.'],
      ['What should we send first?', 'Your last 12 months of TNB bills, the site address and your operating days and hours.']
    ]
  },
  ms: {
    title: 'Solar untuk Kilang & Perniagaan di Malaysia | Eternalgy',
    desc: 'Penjimatan solar pada bil TNB perniagaan bagi voltan rendah dan sederhana, peraturan Solar ATAP dan guna sendiri, tarikh GITA dan projek komersial sebenar.',
    h1: 'Solar untuk kilang dan perniagaan',
    photo: 'Pemasangan solar di atas bumbung industri di Kota Tinggi, Johor',
    answer: 'Solar mengurangkan unit yang perniagaan anda beli daripada TNB pada waktu siang. Bagi voltan rendah, setiap unit yang digunakan di premis menjimatkan 50.68 sen; bagi voltan sederhana kira-kira 30 sen, dan caj kehendak maksimum selalunya kekal. Ini kadar tarif am sebelum AFA dan cukai.',
    sections: [
      {
        h: 'Nilai satu unit solar bergantung pada voltan anda',
        head: ['Tarif TNB anda (am)', 'Jimat setiap kWj yang digunakan sendiri', 'Caj setiap kW kehendak maksimum'],
        rows: [
          ['Voltan rendah', '50.68 sen: tenaga 27.03, kapasiti 8.83, rangkaian 14.82', 'Tiada'],
          ['Voltan sederhana', '29.83 sen, tenaga sahaja', 'RM89.27 sebulan'],
          ['Voltan tinggi', '43.03 sen, tenaga sahaja', 'RM31.21 sebulan']
        ],
        note: 'Tarif Time of Use mempunyai kadar berbeza. Pengendali pertanian dan air ada kadar tersendiri.',
        links: [['Penjimatan solar mengikut voltan', '/ms/answers/factory-solar-savings'], ['Penjelasan kehendak maksimum', '/ms/answers/maximum-demand']],
        sources: [RATES.ms]
      },
      {
        h: 'Contoh pengiraan',
        p: ['Perniagaan voltan rendah dengan bil RM5,000, dibuka setiap hari dari 8 pagi hingga 6 petang, dengan panel 45.5 kWp: bil turun daripada RM4,999.68 kepada RM2,612.54, iaitu jimat RM2,387.14 sebulan.'],
        note: 'Di bawah Solar ATAP. Simulator Solar Eternalgy, 70 panel 650 W, tarif TNB pada Oktober 2026. Simulasi tidak dapat mengetahui teduhan, hujung minggu atau tarif akan datang. Kami menyemaknya dengan bil anda sehingga 12 bulan.'
      },
      {
        h: 'Dua cara penyambungan',
        head: ['', 'Solar ATAP', 'SELCO (guna sendiri)'],
        rows: [
          ['Lebihan tenaga', 'Dieksport untuk kredit pada purata harga pasaran (SMP)', 'Eksport tidak dibenarkan'],
          ['Saiz', 'Sehingga 100% kehendak maksimum, tidak melebihi 1 MW', 'Tiada had ditetapkan untuk perniagaan'],
          ['Bateri', 'Pilihan', 'Wajib jika melebihi 1 MWac']
        ],
        links: [['ATAP atau SELCO untuk kilang', '/ms/answers/atap-or-selco']],
        sources: [SRC.seda.ms, SRC.selco.ms]
      },
      {
        h: 'Cukai: tarikh sangat penting',
        rows: [
          ['Dibeli sehingga 31 Disember 2026', 'Elaun Cukai Pelaburan Hijau (GITA): 60% untuk solar guna sendiri, 100% untuk bateri.'],
          ['1 Januari 2027 hingga 31 Disember 2030', 'Belanjawan 2027 menyenaraikan solar guna sendiri hanya bersama bateri, pada 100%. Ini cadangan Belanjawan; semak peraturan akhir dengan MGTC dan ejen cukai anda.']
        ],
        links: [['GITA untuk solar pada 2027', '/ms/answers/gita-solar-2027']],
        sources: [SRC.budget.ms, SRC.mida.ms]
      },
      {
        h: 'Kerja komersial dan industri kami',
        rows: [
          ['Apex Manufacturing, Shah Alam', '1.2 MWp di atas bumbung kilang, 1,790 panel.'],
          ['BHP Seri Alam, Johor', 'Stesen minyak: 126.26 kWp, 214 panel, semuanya digunakan di premis.'],
          ['Kilang, Kota Tinggi', 'Bumbung industri di bawah Solar ATAP.'],
          ['PETRONAS, Pengerang', 'Tapak luar grid: 11.16 kWp dengan bateri 48 kWj.']
        ],
        note: 'Eternalgy memegang CIDB Gred G7 dan merupakan Registered PV Service Provider SEDA. Lebih 60 projek komersial dan industri disiapkan (rekod projek, 21 Oktober 2026).'
      },
      {
        h: 'Daripada bil anda hingga sistem berfungsi',
        rows: [
          ['1. Bil anda', 'Hantar bil TNB sehingga 12 bulan. Kami lihat tarif, kehendak tertinggi dan penggunaan hujung minggu.'],
          ['2. Bumbung dan papan suis', 'Kami periksa bumbung, teduhan dan papan suis utama.'],
          ['3. Cadangan', 'Saiz sistem, bil sebelum dan selepas, serta skim penyambungan.'],
          ['4. Kelulusan', 'Kami sediakan permohonan SEDA dan TNB. Tempoh mereka terpakai.'],
          ['5. Pemasangan', 'Kebanyakan bumbung komersial dan industri mengambil 4 hingga 8 minggu dari tinjauan hingga beroperasi.'],
          ['6. Selepas itu', 'Pemantauan dalam talian dan pemeriksaan setiap enam bulan.']
        ]
      }
    ],
    qa: [
      ['Adakah solar akan mengurangkan caj kehendak maksimum?', 'Jangan bergantung padanya. Caj mengikut 30 minit tertinggi dalam sebulan, dan hanya setengah jam yang mendung atau pada waktu petang sudah cukup untuk menetapkannya.'],
      ['Perlukah pengeluaran dihentikan semasa pemasangan?', 'Tidak untuk kebanyakan kerja. Bekalan dimatikan apabila sistem disambung ke papan suis utama, jadi tetapkan hari itu lebih awal.'],
      ['Apa yang perlu dihantar dahulu?', 'Bil TNB 12 bulan terakhir, alamat tapak serta hari dan waktu operasi.']
    ]
  },
  zh: {
    title: '马来西亚工厂与商业太阳能 | Eternalgy',
    desc: '低压和中压用户装太阳能能省多少电费、Solar ATAP 与自用条例、GITA 日期，以及真实的商业项目。附官方来源。',
    h1: '工厂与商业太阳能',
    photo: '柔佛 Kota Tinggi 工业屋顶太阳能',
    answer: '太阳能减少您公司白天向 TNB 购买的电量。低压用户每自用一度省 50.68 仙；中压用户约省 30 仙，而按最高需求收的费用往往照旧。以上是一般电价，未含 AFA 和税。',
    sections: [
      {
        h: '一度太阳能电值多少，看您的电压等级',
        head: ['TNB 电价（一般）', '每自用一度省下', '每 kW 最高需求收费'],
        rows: [
          ['低压', '50.68 仙：电能 27.03、容量 8.83、电网 14.82', '没有'],
          ['中压', '29.83 仙，只有电能费', '每月 RM89.27'],
          ['高压', '43.03 仙，只有电能费', '每月 RM31.21']
        ],
        note: '分时电价（Time of Use）的费率不同。农业和水务用户另有费率。',
        links: [['各电压等级省多少', '/zh/answers/factory-solar-savings'], ['什么是最高需求', '/zh/answers/maximum-demand']],
        sources: [RATES.zh]
      },
      {
        h: '计算例子',
        p: ['低压商业用户，电费 RM5,000，每天早上 8 点到下午 6 点营业，装 45.5 kWp：电费从 RM4,999.68 降到 RM2,612.54，每月省 RM2,387.14。'],
        note: '按 Solar ATAP 计划计算。Eternalgy 太阳能模拟器，70 块 650 W 太阳能板，2026 年 10 月的 TNB 电价。模拟无法预知遮挡、周末用电和未来电价，我们会用您最多 12 个月的电费单核对。'
      },
      {
        h: '两种接入方式',
        head: ['', 'Solar ATAP', 'SELCO（自用）'],
        rows: [
          ['多余的电', '输出电网，按平均市场电价（SMP）抵扣', '不允许输出'],
          ['系统大小', '最高需求的 100%，不超过 1 MW', '商业用户没有规定上限'],
          ['电池', '可选', '超过 1 MWac 必须配备']
        ],
        links: [['工厂该选 ATAP 还是 SELCO', '/zh/answers/atap-or-selco']],
        sources: [SRC.seda.zh, SRC.selco.zh]
      },
      {
        h: '税务优惠：日期很重要',
        rows: [
          ['2026 年 12 月 31 日或之前购买', '绿色投资税务津贴（GITA）：自用太阳能 60%，电池 100%。'],
          ['2027 年 1 月 1 日至 2030 年 12 月 31 日', '2027 年预算案只列入搭配电池的自用太阳能，津贴 100%。这是预算案建议，最终条例请向 MGTC 和税务代理确认。']
        ],
        links: [['2027 年太阳能 GITA', '/zh/answers/gita-solar-2027']],
        sources: [SRC.budget.zh, SRC.mida.zh]
      },
      {
        h: '我们做过的商业与工业项目',
        rows: [
          ['Apex Manufacturing，Shah Alam', '厂房屋顶 1.2 MWp，1,790 块太阳能板。'],
          ['BHP Seri Alam，柔佛', '油站：126.26 kWp，214 块板，发电全部自用。'],
          ['Kota Tinggi 工厂', 'Solar ATAP 工业屋顶。'],
          ['PETRONAS，Pengerang', '离网站点：11.16 kWp，配 48 kWh 电池。']
        ],
        note: 'Eternalgy 持有 CIDB G7 级承包资格，是 SEDA 注册光伏服务商。已完成超过 60 个商业与工业项目（项目记录，2026 年 10 月 21 日）。'
      },
      {
        h: '从电费单到系统运行',
        rows: [
          ['1. 电费单', '发给我们最多 12 个月的 TNB 电费单。我们看电价类别、最高需求和周末用电。'],
          ['2. 屋顶与总配电板', '检查屋顶、遮挡和总配电板。'],
          ['3. 方案', '系统大小、安装前后电费和接入方式。'],
          ['4. 审批', '我们准备 SEDA 和 TNB 申请，时间以他们为准。'],
          ['5. 安装', '多数商业与工业屋顶从勘察到启用需要 4 至 8 周。'],
          ['6. 之后', '线上监控，每六个月检查一次。']
        ]
      }
    ],
    qa: [
      ['太阳能能降低最高需求费用吗？', '不要指望。费用按当月最高的 30 分钟计算，只要有半小时碰上阴天或落在傍晚，就足以决定它。'],
      ['安装时要停产吗？', '大部分工程不需要。系统接入总配电板时才要断电，请提前约定日期。'],
      ['要先发什么资料？', '最近 12 个月的 TNB 电费单、厂址，以及营业日和时间。']
    ]
  }
};

const ANSWERS = [
  {
    slug: 'maximum-demand', checked: CHECKED, related: ['factory-solar-savings', 'factory-battery', 'atap-or-selco'],
    en: {
      title: 'TNB Maximum Demand: How It Is Measured, and Solar | Eternalgy',
      desc: 'Maximum Demand is your highest 30 minutes in the month. See the RM per kW charges for medium and high voltage, peak hours, and why solar alone rarely lowers it.',
      h1: 'What is Maximum Demand, and will solar lower it?',
      answer: 'Maximum Demand is your highest 30 minutes of use in a month: the units used in that half hour, times two, in kW. Medium and high voltage users pay a charge on it. Solar alone rarely lowers it much, because one cloudy or evening half hour can still set the month.',
      sections: [
        {
          h: 'How it is counted',
          p: ['If your site uses 250 kWh in its busiest half hour of the month, your Maximum Demand is 500 kW. The other half hours don\'t change it.'],
          sources: [ATAP.en]
        },
        {
          h: 'What each kW costs a month',
          head: ['Tariff', 'Capacity + network', 'On a 500 kW peak'],
          rows: [
            ['Medium voltage, general', 'RM89.27 per kW', 'RM44,635'],
            ['Medium voltage, Time of Use', 'RM97.06 per kW (peak hours)', 'RM48,530'],
            ['High voltage, general', 'RM31.21 per kW', 'RM15,605'],
            ['High voltage, Time of Use', 'RM44.82 per kW (peak hours)', 'RM22,410']
          ],
          note: 'Our arithmetic from the official rates, before AFA and tax. Low voltage users have no per-kW charge: they pay capacity and network on each unit.',
          sources: [RATES.en]
        },
        {
          h: 'Peak hours on Time of Use',
          p: ['Peak is 2 pm to 10 pm, Monday to Friday. Weekends and 10 pm to 2 pm are off-peak. On medium and high voltage Time of Use, a highest demand that happens off-peak is not charged.'],
          sources: [HOURS.en]
        },
        {
          h: 'Why solar alone rarely cuts it',
          rows: [
            ['Clouds', 'Output can drop just when your machines are all running.'],
            ['Time', 'Solar fades in the late afternoon, and the peak window runs to 10 pm.'],
            ['Export credit', 'Solar ATAP credit does not reduce capacity or network charges.']
          ],
          sources: [ATAP.en]
        }
      ],
      qa: [['How do I find my own peak?', 'Your TNB bill shows the Maximum Demand charged. To see when it happened, you need half-hourly meter readings or a logger on your main board.']]
    },
    ms: {
      title: 'Kehendak Maksimum TNB: Cara Diukur, dan Solar | Eternalgy',
      desc: 'Kehendak maksimum ialah 30 minit tertinggi dalam sebulan. Lihat caj RM setiap kW bagi voltan sederhana dan tinggi, waktu puncak, dan sebab solar sahaja jarang menurunkannya.',
      h1: 'Apa itu kehendak maksimum, dan bolehkah solar menurunkannya?',
      answer: 'Kehendak maksimum (Maximum Demand) ialah 30 minit penggunaan tertinggi dalam sebulan: unit yang digunakan dalam setengah jam itu, didarab dua, dalam kW. Pengguna voltan sederhana dan tinggi membayar caj atasnya. Solar sahaja jarang menurunkannya dengan banyak, kerana hanya setengah jam yang mendung atau pada waktu petang masih boleh menetapkannya.',
      sections: [
        {
          h: 'Cara ia dikira',
          p: ['Jika premis anda menggunakan 250 kWj dalam setengah jam paling sibuk pada bulan itu, kehendak maksimum anda ialah 500 kW. Setengah jam yang lain tidak mengubahnya.'],
          sources: [ATAP.ms]
        },
        {
          h: 'Kos setiap kW sebulan',
          head: ['Tarif', 'Kapasiti + rangkaian', 'Bagi puncak 500 kW'],
          rows: [
            ['Voltan sederhana, am', 'RM89.27 setiap kW', 'RM44,635'],
            ['Voltan sederhana, Time of Use', 'RM97.06 setiap kW (waktu puncak)', 'RM48,530'],
            ['Voltan tinggi, am', 'RM31.21 setiap kW', 'RM15,605'],
            ['Voltan tinggi, Time of Use', 'RM44.82 setiap kW (waktu puncak)', 'RM22,410']
          ],
          note: 'Pengiraan kami daripada kadar rasmi, sebelum AFA dan cukai. Pengguna voltan rendah tiada caj setiap kW: kapasiti dan rangkaian dibayar pada setiap unit.',
          sources: [RATES.ms]
        },
        {
          h: 'Waktu puncak bagi Time of Use',
          p: ['Waktu puncak ialah 2 petang hingga 10 malam, Isnin hingga Jumaat. Hujung minggu serta 10 malam hingga 2 petang ialah luar puncak. Bagi voltan sederhana dan tinggi Time of Use, kehendak tertinggi yang berlaku di luar puncak tidak dicaj.'],
          sources: [HOURS.ms]
        },
        {
          h: 'Mengapa solar sahaja jarang menurunkannya',
          rows: [
            ['Awan', 'Penjanaan boleh jatuh ketika semua mesin sedang berjalan.'],
            ['Masa', 'Solar berkurangan pada lewat petang, sedangkan waktu puncak berterusan hingga 10 malam.'],
            ['Kredit eksport', 'Kredit Solar ATAP tidak mengurangkan caj kapasiti atau rangkaian.']
          ],
          sources: [ATAP.ms]
        }
      ],
      qa: [['Bagaimana mencari puncak saya sendiri?', 'Bil TNB menunjukkan kehendak maksimum yang dicaj. Untuk mengetahui bila ia berlaku, anda perlukan bacaan meter setiap setengah jam atau perakam data pada papan suis utama.']]
    },
    zh: {
      title: 'TNB 最高需求（Maximum Demand）怎么算？太阳能有用吗 | Eternalgy',
      desc: '最高需求是当月用电最高的 30 分钟。查看中高压用户每 kW 的费用、高峰时段，以及单靠太阳能为何很难压低它。',
      h1: '什么是最高需求？太阳能能压低吗？',
      answer: '最高需求（Maximum Demand）是一个月里用电最高的 30 分钟：把那半小时用的度数乘以二，单位是 kW。中压和高压用户要按它付费。单靠太阳能很难大幅压低，因为只要有半小时碰上阴天或落在傍晚，就可能决定整个月的数字。',
      sections: [
        {
          h: '怎么计算',
          p: ['如果厂里当月最忙的半小时用了 250 度电，最高需求就是 500 kW。其他时段不影响这个数字。'],
          sources: [ATAP.zh]
        },
        {
          h: '每 kW 每月多少钱',
          head: ['电价类别', '容量费 + 电网费', '以 500 kW 峰值计'],
          rows: [
            ['中压，一般', '每 kW RM89.27', 'RM44,635'],
            ['中压，分时', '每 kW RM97.06（高峰时段）', 'RM48,530'],
            ['高压，一般', '每 kW RM31.21', 'RM15,605'],
            ['高压，分时', '每 kW RM44.82（高峰时段）', 'RM22,410']
          ],
          note: '我们按官方费率计算，未含 AFA 和税。低压用户没有按 kW 收费，容量费和电网费按度计。',
          sources: [RATES.zh]
        },
        {
          h: '分时电价的高峰时段',
          p: ['高峰时段是星期一至五下午 2 点到晚上 10 点。周末以及晚上 10 点到下午 2 点是非高峰。中压和高压分时电价下，发生在非高峰时段的最高需求不收费。'],
          sources: [HOURS.zh]
        },
        {
          h: '为什么单靠太阳能很难降低',
          rows: [
            ['云层', '机器全开的时候，发电量可能刚好下降。'],
            ['时间', '傍晚太阳能减弱，而高峰时段持续到晚上 10 点。'],
            ['输出抵扣', 'Solar ATAP 的抵扣额不能抵容量费和电网费。']
          ],
          sources: [ATAP.zh]
        }
      ],
      qa: [['怎么知道自己的峰值在什么时候？', 'TNB 电费单会列出收费的最高需求。要知道发生时间，需要半小时电表数据，或在总配电板装记录仪。']]
    }
  },
  {
    slug: 'factory-solar-savings', checked: CHECKED, related: ['maximum-demand', 'factory-battery', 'atap-or-selco'],
    en: {
      title: 'What Solar Saves a Factory: Low vs Medium Voltage | Eternalgy',
      desc: 'A unit of solar used on site saves 50.68 sen on low voltage and 29.83 sen on medium voltage general tariff. The full comparison, with official rates.',
      h1: 'How much does solar save a factory on low or medium voltage?',
      answer: 'On the general tariff, each unit of solar used on site saves 50.68 sen on low voltage, 29.83 sen on medium voltage and 43.03 sen on high voltage, before AFA and tax. Medium and high voltage sites also pay a demand charge that solar alone usually leaves in place.',
      sections: [
        {
          h: 'Saved for each unit you use yourself',
          head: ['Voltage', 'General tariff', 'Time of Use: peak', 'Time of Use: off-peak'],
          rows: [
            ['Low', '50.68 sen', '52.17 sen', '48.08 sen'],
            ['Medium', '29.83 sen', '31.32 sen', '27.23 sen'],
            ['High', '43.03 sen', '44.52 sen', '40.43 sen']
          ],
          note: 'Low voltage includes energy, capacity and network charges, because all three are charged per unit. Medium and high voltage save the energy charge only. Weekend sunshine is always off-peak.',
          sources: [RATES.en]
        },
        {
          h: 'Which one are you?',
          rows: [['Low voltage', 'Supply above 50 V up to 1 kV.'], ['Medium voltage', 'Above 1 kV up to 50 kV.'], ['High voltage', 'Above 50 kV up to 230 kV.']],
          note: 'Your tariff is printed on your TNB bill.',
          sources: [HOURS.en]
        },
        {
          h: 'Power you export is worth less',
          p: ['Under Solar ATAP, a business is credited for exports at the average market price of power (SMP), not at the tariff it pays. The credit does not reduce capacity or network charges or AFA, and unused credit is lost.', 'So size the system to what you use in daylight, including your quietest days.'],
          sources: [ATAP.en]
        }
      ],
      qa: [['Is medium voltage a bad case for solar?', 'No. It saves less on each unit, so check the numbers with your own bills. A site running all day, every day, still uses its solar in full.']]
    },
    ms: {
      title: 'Penjimatan Solar Kilang: Voltan Rendah vs Sederhana | Eternalgy',
      desc: 'Satu unit solar yang digunakan sendiri menjimatkan 50.68 sen bagi voltan rendah dan 29.83 sen bagi voltan sederhana (tarif am). Perbandingan penuh dengan kadar rasmi.',
      h1: 'Berapa solar menjimatkan kilang voltan rendah atau sederhana?',
      answer: 'Bagi tarif am, setiap unit solar yang digunakan di premis menjimatkan 50.68 sen pada voltan rendah, 29.83 sen pada voltan sederhana dan 43.03 sen pada voltan tinggi, sebelum AFA dan cukai. Premis voltan sederhana dan tinggi juga membayar caj kehendak yang biasanya kekal jika hanya memasang solar.',
      sections: [
        {
          h: 'Jimat bagi setiap unit yang digunakan sendiri',
          head: ['Voltan', 'Tarif am', 'Time of Use: puncak', 'Time of Use: luar puncak'],
          rows: [
            ['Rendah', '50.68 sen', '52.17 sen', '48.08 sen'],
            ['Sederhana', '29.83 sen', '31.32 sen', '27.23 sen'],
            ['Tinggi', '43.03 sen', '44.52 sen', '40.43 sen']
          ],
          note: 'Voltan rendah merangkumi caj tenaga, kapasiti dan rangkaian kerana ketiga-tiganya dikira setiap unit. Voltan sederhana dan tinggi hanya menjimatkan caj tenaga. Solar hujung minggu sentiasa di luar puncak.',
          sources: [RATES.ms]
        },
        {
          h: 'Anda kumpulan yang mana?',
          rows: [['Voltan rendah', 'Bekalan melebihi 50 V hingga 1 kV.'], ['Voltan sederhana', 'Melebihi 1 kV hingga 50 kV.'], ['Voltan tinggi', 'Melebihi 50 kV hingga 230 kV.']],
          note: 'Tarif anda tercetak pada bil TNB.',
          sources: [HOURS.ms]
        },
        {
          h: 'Tenaga yang dieksport kurang bernilai',
          p: ['Di bawah Solar ATAP, perniagaan dikreditkan untuk eksport pada purata harga pasaran (SMP), bukan pada tarif yang dibayar. Kredit itu tidak mengurangkan caj kapasiti, rangkaian atau AFA, dan baki yang tidak digunakan luput.', 'Jadi, saiz sistem perlu mengikut penggunaan siang hari anda, termasuk hari paling lengang.'],
          sources: [ATAP.ms]
        }
      ],
      qa: [['Adakah voltan sederhana tidak sesuai untuk solar?', 'Tidak. Penjimatan setiap unit lebih kecil, jadi semak angka dengan bil anda sendiri. Premis yang beroperasi sepanjang hari, setiap hari, tetap menggunakan solarnya sepenuhnya.']]
    },
    zh: {
      title: '工厂装太阳能省多少：低压与中压比较 | Eternalgy',
      desc: '一般电价下，自用一度太阳能电：低压省 50.68 仙，中压省 29.83 仙。附官方费率的完整比较。',
      h1: '低压和中压工厂装太阳能能省多少？',
      answer: '一般电价下，每自用一度太阳能电，低压省 50.68 仙，中压省 29.83 仙，高压省 43.03 仙（未含 AFA 和税）。中压和高压用户还要付需求费，单装太阳能通常降不下这一项。',
      sections: [
        {
          h: '每自用一度省下',
          head: ['电压', '一般电价', '分时：高峰', '分时：非高峰'],
          rows: [
            ['低压', '50.68 仙', '52.17 仙', '48.08 仙'],
            ['中压', '29.83 仙', '31.32 仙', '27.23 仙'],
            ['高压', '43.03 仙', '44.52 仙', '40.43 仙']
          ],
          note: '低压包括电能费、容量费和电网费，因为三项都按度收费。中压和高压只省电能费。周末的太阳能一律属非高峰。',
          sources: [RATES.zh]
        },
        {
          h: '您属于哪一类？',
          rows: [['低压', '供电高于 50 V 至 1 kV。'], ['中压', '高于 1 kV 至 50 kV。'], ['高压', '高于 50 kV 至 230 kV。']],
          note: '电价类别印在 TNB 电费单上。',
          sources: [HOURS.zh]
        },
        {
          h: '输出的电比较不值钱',
          p: ['在 Solar ATAP 下，商业用户输出的电按平均市场电价（SMP）抵扣，而不是按您支付的电价。抵扣额不能抵容量费、电网费或 AFA，用不完即作废。', '所以系统大小应按白天实际用电来定，包括最清闲的日子。'],
          sources: [ATAP.zh]
        }
      ],
      qa: [['中压用户不适合装太阳能吗？', '不是。每度省得较少，所以要用自己的电费单核算。全天、全周运作的厂房仍能把太阳能电用完。']]
    }
  },
  {
    slug: 'factory-battery', checked: CHECKED, related: ['maximum-demand', 'factory-solar-savings', 'gita-solar-2027'],
    en: {
      title: 'Factory Battery Storage: When It Pays, and the Rules | Eternalgy',
      desc: 'A battery can pay on medium or high voltage with short, sharp peaks. It rarely pays on low voltage. Energy Commission safety rules and the SELCO battery rule.',
      h1: 'Does my factory need a battery?',
      answer: 'Only for a clear reason. A battery can pay on medium or high voltage when short, sharp peaks set your Maximum Demand. On low voltage there is no per-kW charge to cut. SELCO systems above 1 MWac must have one, and from 2027, Budget 2027 proposes solar GITA only with storage.',
      sections: [
        {
          h: 'When it can pay, and when it usually won\'t',
          rows: [
            ['Short, sharp peaks on medium voltage', 'Can pay. Taking 100 kW off the month\'s demand is worth RM8,927 a month on the general tariff, or RM9,706 in peak hours on Time of Use.'],
            ['Long, flat peak', 'Needs a very large battery, because it must hold the demand down for hours.'],
            ['Low voltage', 'No per-kW demand charge to cut.'],
            ['Moving power from off-peak to peak', 'The energy rate differs by only 4.09 sen per kWh, and a battery loses some power each cycle.']
          ],
          note: 'Our arithmetic from the official rates, before AFA and tax. The saving only happens if the battery covers every peak in the month. One miss sets the charge.',
          sources: [RATES.en]
        },
        {
          h: 'Check before you buy',
          rows: [
            ['Data', 'Half-hourly readings for your peaks, ideally for 12 months.'],
            ['Power and size', 'kW to cover the peak and kWh to last as long as it does.'],
            ['Cost', 'Compare the saving with the battery cost, losses and replacement. We quote after seeing your data.']
          ]
        },
        {
          h: 'Rules for a battery at your premises',
          p: ['The Energy Commission issued battery storage safety guidelines in 2026. They require a licence for battery activities covered by section 9(1) of the Electricity Supply Act, a registered electrical contractor and competent persons.', 'Outdoor installation is recommended. Indoors, you need fire suppression and must meet Fire and Rescue Department requirements. The guidelines state no smallest size, so confirm with the Commission what applies to yours.'],
          sources: [BESS.en]
        },
        {
          h: 'Where a battery is required or changes the tax',
          rows: [
            ['SELCO above 1 MWac', 'At least 1 MWh of storage for each MWac.'],
            ['GITA from 1 January 2027', 'Budget 2027 lists solar and storage together at 100%. Solar alone and battery alone are not on the list. Proposal: check the final rules.']
          ],
          links: [['GITA for solar in 2027', '/answers/gita-solar-2027']],
          sources: [SRC.selco.en, SRC.budget.en]
        }
      ],
      qa: [['Will a battery keep the factory running in a blackout?', 'Only if it is designed for backup, with an inverter and switching made for it. A battery sized to trim peaks is usually too small for a whole factory.']]
    },
    ms: {
      title: 'Storan Bateri Kilang: Bila Berbaloi, dan Peraturannya | Eternalgy',
      desc: 'Bateri boleh berbaloi bagi voltan sederhana atau tinggi dengan puncak pendek. Jarang berbaloi bagi voltan rendah. Peraturan keselamatan dan syarat bateri SELCO.',
      h1: 'Perlukah kilang saya memasang bateri?',
      answer: 'Hanya jika ada sebab yang jelas. Bateri boleh berbaloi bagi voltan sederhana atau tinggi apabila puncak pendek dan tajam menetapkan kehendak maksimum. Bagi voltan rendah, tiada caj setiap kW untuk dikurangkan. Sistem SELCO melebihi 1 MWac wajib mempunyainya, dan mulai 2027, Belanjawan 2027 mencadangkan GITA solar hanya bersama storan.',
      sections: [
        {
          h: 'Bila berbaloi, dan bila biasanya tidak',
          rows: [
            ['Puncak pendek dan tajam, voltan sederhana', 'Boleh berbaloi. Mengurangkan 100 kW daripada kehendak bulanan bernilai RM8,927 sebulan bagi tarif am, atau RM9,706 pada waktu puncak Time of Use.'],
            ['Puncak panjang dan rata', 'Memerlukan bateri yang sangat besar kerana perlu menahan kehendak selama berjam-jam.'],
            ['Voltan rendah', 'Tiada caj kehendak setiap kW untuk dikurangkan.'],
            ['Alih tenaga dari luar puncak ke puncak', 'Kadar tenaga hanya berbeza 4.09 sen setiap kWj, dan bateri kehilangan sedikit tenaga setiap kitaran.']
          ],
          note: 'Pengiraan kami daripada kadar rasmi, sebelum AFA dan cukai. Penjimatan hanya berlaku jika bateri menampung setiap puncak dalam bulan itu. Sekali terlepas, caj ditetapkan.',
          sources: [RATES.ms]
        },
        {
          h: 'Semak sebelum membeli',
          rows: [
            ['Data', 'Bacaan setiap setengah jam bagi puncak anda, sebaiknya 12 bulan.'],
            ['Kuasa dan saiz', 'kW untuk menampung puncak dan kWj untuk bertahan selama puncak itu.'],
            ['Kos', 'Bandingkan penjimatan dengan kos bateri, kehilangan dan penggantian. Kami beri sebut harga selepas melihat data anda.']
          ]
        },
        {
          h: 'Peraturan untuk bateri di premis anda',
          p: ['Suruhanjaya Tenaga mengeluarkan garis panduan keselamatan storan bateri pada 2026. Ia memerlukan lesen bagi aktiviti bateri di bawah seksyen 9(1) Akta Bekalan Elektrik, kontraktor elektrik berdaftar dan orang yang kompeten.', 'Pemasangan di luar bangunan disyorkan. Di dalam bangunan, sistem pemadam api diperlukan dan kehendak Jabatan Bomba dan Penyelamat mesti dipatuhi. Garis panduan tidak menyatakan saiz minimum, jadi sahkan dengan Suruhanjaya apa yang terpakai pada sistem anda.'],
          sources: [BESS.ms]
        },
        {
          h: 'Bila bateri diwajibkan atau mengubah cukai',
          rows: [
            ['SELCO melebihi 1 MWac', 'Sekurang-kurangnya 1 MWj storan bagi setiap MWac.'],
            ['GITA mulai 1 Januari 2027', 'Belanjawan 2027 menyenaraikan solar bersama storan pada 100%. Solar sahaja dan bateri sahaja tiada dalam senarai. Ini cadangan: semak peraturan akhir.']
          ],
          links: [['GITA untuk solar pada 2027', '/ms/answers/gita-solar-2027']],
          sources: [SRC.selco.ms, SRC.budget.ms]
        }
      ],
      qa: [['Adakah bateri boleh menghidupkan kilang semasa bekalan terputus?', 'Hanya jika direka untuk sandaran, dengan penyongsang dan suis yang sesuai. Bateri yang disaiz untuk memotong puncak biasanya terlalu kecil untuk seluruh kilang.']]
    },
    zh: {
      title: '工厂储能电池：什么时候划算，有什么规定 | Eternalgy',
      desc: '中高压且峰值短而尖时，电池可能划算；低压很少划算。能源委员会的安全规定和 SELCO 的电池要求。',
      h1: '我的工厂需要装电池吗？',
      answer: '有明确理由才装。中压或高压用户，如果短而尖的峰值决定了最高需求，电池可能划算。低压用户没有按 kW 的费用可降。超过 1 MWac 的 SELCO 系统必须配电池；2027 年起，预算案建议只把搭配储能的太阳能列入 GITA。',
      sections: [
        {
          h: '什么时候划算，什么时候通常不划算',
          rows: [
            ['中压，峰值短而尖', '可能划算。把当月需求压低 100 kW，一般电价下每月值 RM8,927，分时电价高峰时段值 RM9,706。'],
            ['峰值长而平', '需要很大的电池，因为要连续几个小时压住需求。'],
            ['低压', '没有按 kW 的需求费可降。'],
            ['把非高峰的电移到高峰用', '电能费每度只差 4.09 仙，而电池每次充放都有损耗。']
          ],
          note: '我们按官方费率计算，未含 AFA 和税。电池必须顶住当月每一个峰值才省得到，漏掉一次就照收。',
          sources: [RATES.zh]
        },
        {
          h: '购买前先确认',
          rows: [
            ['数据', '峰值的半小时读数，最好有 12 个月。'],
            ['功率与容量', 'kW 要盖得住峰值，kWh 要撑得够久。'],
            ['成本', '把省下的钱和电池成本、损耗、更换比较。我们看过数据后报价。']
          ]
        },
        {
          h: '厂内装电池的规定',
          p: ['能源委员会在 2026 年发布了电池储能安全指南：涉及《电力供应法令》第 9(1) 条活动的须持执照，并由注册电气承包商和合格人员负责。', '建议装在室外。装在室内须有灭火系统，并符合消防与拯救局的要求。指南没有列明最小容量，请向能源委员会确认适用于您系统的要求。'],
          sources: [BESS.zh]
        },
        {
          h: '哪些情况必须装，或影响税务',
          rows: [
            ['超过 1 MWac 的 SELCO', '每 MWac 至少 1 MWh 储能。'],
            ['2027 年 1 月 1 日起的 GITA', '2027 年预算案列入太阳能加储能，津贴 100%。单独太阳能和单独电池不在名单上。属预算案建议，请确认最终条例。']
          ],
          links: [['2027 年太阳能 GITA', '/zh/answers/gita-solar-2027']],
          sources: [SRC.selco.zh, SRC.budget.zh]
        }
      ],
      qa: [['停电时电池能让工厂继续运作吗？', '只有按备用电源设计、配合适的逆变器和切换装置才行。为削峰而配的电池通常撑不起整个工厂。']]
    }
  }
];

module.exports = { BUSINESS, ANSWERS };
