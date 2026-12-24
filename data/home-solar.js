// /home-solar, /ms/home-solar and /zh/home-solar.
// No prices on this page (owner's decision, 23 December 2026). Tariffs, bills and rebates are fine.
const { SRC } = require('./guide-sources');

const HOME = {
  en: {
    title: 'Home Solar Malaysia: Bills, Rules & RM3,000 Rebate | Eternalgy',
    desc: 'What solar does to a TNB bill at home, how Solar ATAP credit works, how big a system can be, and how to get the SuRIA rebate of up to RM3,000. With official sources.',
    h1: 'Solar for your home',
    answer: 'Solar cuts your TNB bill in two ways: you buy less power in the daytime, and you earn credit for what you export. In our example, a RM504.67 bill drops to RM143.09 a month. The government also gives back up to RM3,000 through the SuRIA rebate.',
    bill: true,
    sections: [
      {
        h: 'Power you use is worth more than power you export',
        p: ['Every unit of solar you use at home is a unit you don\'t buy. A unit you export only earns back the energy charge, so running the washing machine or air-conditioner in the daytime pays.'],
        head: ['One unit (kWh) of solar', 'Worth'],
        rows: [['Used at home', '44.43 sen: energy 27.03, capacity 4.55 and network 12.85'], ['Exported to TNB', '27.03 sen, as credit on the same bill']],
        note: 'General home tariff, up to 1,500 kWh a month, before tax and the monthly fuel adjustment (AFA).',
        sources: [SRC.tariff.en, SRC.seda.en]
      },
      {
        h: 'The rules for homes: Solar ATAP',
        rows: [
          ['Biggest system', '5 kW on single-phase supply, 15 kW on three-phase. Above that, TNB must check the connection first, for RM1,000.'],
          ['Credit', 'Comes off the same bill. What you don\'t use is lost; it doesn\'t move to next month.'],
          ['How long', 'Up to 10 years. After that, the system can keep running for your own use.'],
          ['Where', 'On the roof, or over a car park or walkway inside the same compound.']
        ],
        sources: [SRC.seda.en]
      },
      {
        h: 'The SuRIA rebate: up to RM3,000',
        p: ['RM600 for every kWac, so a 5 kWac system reaches the full amount. It is paid in cash after your system is running, not taken off the quote.'],
        rows: [
          ['By 31 March 2027', 'Your Solar ATAP application must reach SEDA.'],
          ['By 30 June 2027', 'The system must be installed and the application sent to TNB.'],
          ['After that', 'TNB emails you for your bank details.']
        ],
        links: [['How to get the rebate, step by step', '/answers/suria-rebate']],
        sources: [SRC.sedaSuria.en, SRC.tnbSuria.en]
      },
      {
        h: 'What you still pay for',
        rows: [
          ['Power at night', 'Solar makes none after dark, so there is still a TNB bill.'],
          ['Checks', 'We inspect every six months and watch the system online.'],
          ['An inverter, one day', 'It usually wears out before the panels do. The SAJ inverters we install carry a 10-year warranty.']
        ]
      },
      {
        h: 'From your bill to a running system',
        rows: [
          ['1. Your bill', 'Send us a TNB bill. We work out a size and show the bill before and after.'],
          ['2. Your roof', 'We check shade, roof condition and your supply: single-phase or three-phase.'],
          ['3. The application', 'We prepare the Solar ATAP application to SEDA. Their timelines apply.'],
          ['4. Installation', 'Our team installs and tests, and TNB sets up the meter.'],
          ['5. The rebate', 'TNB contacts you by email about SuRIA.']
        ]
      }
    ],
    qa: [
      ['Do I need three-phase supply for solar?', 'No. A single-phase home can have up to 5 kW without a connection check. Three-phase raises that to 15 kW, which mostly helps homes with large bills.'],
      ['Will solar keep my lights on in a blackout?', 'Not by itself. A normal grid-connected system switches off when TNB supply fails, to protect the people repairing the line. For backup you need a battery and an inverter made for it.'],
      ['Do I need a battery?', 'Most homes don\'t need one to save money. A battery makes sense if you want backup, or use most of your power at night. Solar ATAP allows one.']
    ]
  },
  ms: {
    title: 'Solar Rumah Malaysia: Bil, Peraturan & Rebat RM3,000 | Eternalgy',
    desc: 'Kesan solar pada bil TNB rumah, cara kredit Solar ATAP dikira, had saiz sistem, dan cara mendapat rebat SuRIA sehingga RM3,000. Dengan sumber rasmi.',
    h1: 'Solar untuk rumah',
    answer: 'Solar mengurangkan bil TNB dengan dua cara: anda membeli kurang elektrik pada waktu siang, dan mendapat kredit untuk tenaga yang dieksport. Dalam contoh kami, bil RM504.67 turun kepada RM143.09 sebulan. Kerajaan juga memberi rebat SuRIA sehingga RM3,000.',
    bill: true,
    sections: [
      {
        h: 'Tenaga yang digunakan lebih bernilai daripada yang dieksport',
        p: ['Setiap unit solar yang anda gunakan di rumah ialah satu unit yang tidak perlu dibeli. Unit yang dieksport hanya mendapat semula caj tenaga. Jadi, lebih untung jika mesin basuh atau penyaman udara dihidupkan pada waktu siang.'],
        head: ['Satu unit (kWh) solar', 'Nilai'],
        rows: [['Digunakan di rumah', '44.43 sen: tenaga 27.03, kapasiti 4.55 dan rangkaian 12.85'], ['Dieksport kepada TNB', '27.03 sen, sebagai kredit pada bil yang sama']],
        note: 'Tarif domestik am, sehingga 1,500 kWh sebulan, sebelum cukai dan pelarasan bahan api bulanan (AFA).',
        sources: [SRC.tariff.ms, SRC.seda.ms]
      },
      {
        h: 'Peraturan untuk rumah: Solar ATAP',
        rows: [
          ['Sistem paling besar', '5 kW untuk bekalan satu fasa, 15 kW untuk tiga fasa. Jika lebih, TNB perlu memeriksa sambungan dahulu dengan fi RM1,000.'],
          ['Kredit', 'Ditolak daripada bil yang sama. Baki yang tidak digunakan luput dan tidak dibawa ke bulan depan.'],
          ['Tempoh', 'Sehingga 10 tahun. Selepas itu, sistem boleh terus digunakan untuk kegunaan sendiri.'],
          ['Lokasi', 'Di atas bumbung, atau di atas tempat letak kereta atau laluan pejalan kaki dalam kawasan yang sama.']
        ],
        sources: [SRC.seda.ms]
      },
      {
        h: 'Rebat SuRIA: sehingga RM3,000',
        p: ['RM600 bagi setiap kWac, jadi sistem 5 kWac mendapat jumlah penuh. Rebat dibayar secara tunai selepas sistem beroperasi, bukan ditolak daripada sebut harga.'],
        rows: [
          ['Selewat-lewatnya 31 Mac 2027', 'Permohonan Solar ATAP mesti dihantar kepada SEDA.'],
          ['Selewat-lewatnya 30 Jun 2027', 'Sistem mesti siap dipasang dan permohonan dihantar kepada TNB.'],
          ['Selepas itu', 'TNB menghantar e-mel untuk mendapatkan butiran bank anda.']
        ],
        links: [['Cara mendapat rebat, langkah demi langkah', '/ms/answers/suria-rebate']],
        sources: [SRC.sedaSuria.ms, SRC.tnbSuria.ms]
      },
      {
        h: 'Apa yang masih perlu dibayar',
        rows: [
          ['Elektrik waktu malam', 'Solar tidak menjana elektrik selepas gelap, jadi bil TNB masih ada.'],
          ['Pemeriksaan', 'Kami memeriksa sistem setiap enam bulan dan memantaunya dalam talian.'],
          ['Inverter, suatu hari nanti', 'Inverter biasanya rosak lebih awal daripada panel. Inverter SAJ yang kami pasang mempunyai waranti 10 tahun.']
        ]
      },
      {
        h: 'Daripada bil hingga sistem beroperasi',
        rows: [
          ['1. Bil anda', 'Hantar bil TNB. Kami mengira saiz dan menunjukkan bil sebelum dan selepas.'],
          ['2. Bumbung anda', 'Kami memeriksa bayang, keadaan bumbung dan bekalan anda: satu fasa atau tiga fasa.'],
          ['3. Permohonan', 'Kami menyediakan permohonan Solar ATAP kepada SEDA. Tempoh kelulusan bergantung pada mereka.'],
          ['4. Pemasangan', 'Pasukan kami memasang dan menguji sistem, dan TNB menyediakan meter.'],
          ['5. Rebat', 'TNB menghubungi anda melalui e-mel tentang SuRIA.']
        ]
      }
    ],
    qa: [
      ['Perlukah bekalan tiga fasa untuk solar?', 'Tidak. Rumah satu fasa boleh memasang sehingga 5 kW tanpa pemeriksaan sambungan. Tiga fasa menaikkan had kepada 15 kW, dan ini paling membantu rumah yang bilnya tinggi.'],
      ['Adakah lampu masih menyala semasa gangguan elektrik?', 'Tidak, jika solar sahaja. Sistem biasa yang bersambung ke grid akan terpadam apabila bekalan TNB terputus, untuk melindungi pekerja yang membaiki talian. Untuk bekalan sandaran, anda perlukan bateri dan inverter yang sesuai.'],
      ['Perlukah saya membeli bateri?', 'Kebanyakan rumah tidak memerlukannya untuk berjimat. Bateri berguna jika anda mahu bekalan sandaran atau banyak menggunakan elektrik pada waktu malam. Solar ATAP membenarkannya.']
    ]
  },
  zh: {
    title: '马来西亚住宅太阳能：电费、条例与 RM3,000 回扣 | Eternalgy',
    desc: '太阳能怎样减少家里的 TNB 电费、Solar ATAP 抵扣怎么算、系统可以装多大，以及怎样领取最高 RM3,000 的 SuRIA 回扣。附官方来源。',
    h1: '住宅太阳能',
    answer: '太阳能从两方面减少 TNB 电费：白天少买电，输出的电可以抵扣账单。在我们的例子里，每月 RM504.67 的电费降到 RM143.09。政府的 SuRIA 回扣还能拿回最高 RM3,000。',
    bill: true,
    sections: [
      {
        h: '自己用掉的电，比输出的电更值钱',
        p: ['家里每用一度太阳能电，就少买一度电；输出的电只能拿回电能费。所以洗衣机、冷气尽量在白天开，比较划算。'],
        head: ['一度（kWh）太阳能电', '价值'],
        rows: [['在家用掉', '44.43 仙：电能费 27.03、容量费 4.55、网络费 12.85'], ['输出给 TNB', '27.03 仙，在同一期账单抵扣']],
        note: '一般住宅电价，每月用电 1,500 度或以下，未计税和每月燃料调整（AFA）。',
        sources: [SRC.tariff.zh, SRC.seda.zh]
      },
      {
        h: '住宅的条例：Solar ATAP',
        rows: [
          ['系统上限', '单相供电 5 kW，三相供电 15 kW。超过的话，TNB 要先检查接驳，费用 RM1,000。'],
          ['抵扣额', '在同一期账单扣除。用不完就作废，不能留到下个月。'],
          ['期限', '最长 10 年。之后系统可以继续发电自用。'],
          ['安装位置', '屋顶，或同一范围内的停车棚、有盖走道上方。']
        ],
        sources: [SRC.seda.zh]
      },
      {
        h: 'SuRIA 回扣：最高 RM3,000',
        p: ['每 kWac RM600，5 kWac 的系统就能拿到最高金额。回扣在系统启用后以现金发放，不是在报价里扣除。'],
        rows: [
          ['2027 年 3 月 31 日或之前', 'Solar ATAP 申请必须提交给 SEDA。'],
          ['2027 年 6 月 30 日或之前', '系统必须装好，并向 TNB 提交申请。'],
          ['之后', 'TNB 会发电邮向您索取银行户口资料。']
        ],
        links: [['一步一步领取回扣', '/zh/answers/suria-rebate']],
        sources: [SRC.sedaSuria.zh, SRC.tnbSuria.zh]
      },
      {
        h: '还需要付什么',
        rows: [
          ['晚上的电', '太阳能晚上不发电，所以仍会有 TNB 电费单。'],
          ['检查', '我们每六个月检查一次，并线上监控系统。'],
          ['将来换逆变器', '逆变器通常比太阳能板先老化。我们安装的 SAJ 逆变器有 10 年保修。']
        ]
      },
      {
        h: '从电费单到开始发电',
        rows: [
          ['1. 电费单', '把 TNB 电费单发给我们。我们计算系统大小，并列出安装前后的电费。'],
          ['2. 屋顶', '我们检查遮阴、屋顶状况，以及供电是单相还是三相。'],
          ['3. 申请', '我们准备 Solar ATAP 申请并提交给 SEDA，审批时间由当局决定。'],
          ['4. 安装', '我们的团队安装和测试，TNB 安装电表。'],
          ['5. 回扣', 'TNB 会就 SuRIA 发电邮联系您。']
        ]
      }
    ],
    qa: [
      ['装太阳能一定要三相供电吗？', '不用。单相住宅可以装到 5 kW，不需要接驳检查。三相的上限是 15 kW，主要对电费高的家庭有帮助。'],
      ['停电时，太阳能还能供电吗？', '单靠太阳能不行。一般并网系统在 TNB 停电时会自动关闭，以保护抢修人员。要有后备电源，需要电池和支持后备供电的逆变器。'],
      ['需要买电池吗？', '大多数家庭不需要电池也能省钱。如果您想要后备电源，或者晚上用电多，电池才有意义。Solar ATAP 允许安装电池。']
    ]
  }
};

module.exports = { HOME };
