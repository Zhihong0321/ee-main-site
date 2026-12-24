// Three more answers, added to the list in data/answers.js: ATAP or SELCO, GITA in 2027, and checking a company.
const { SRC } = require('./guide-sources');

module.exports = [
  {
    slug: 'atap-or-selco', related: ['gita-solar-2027', 'what-is-solar-atap', 'solar-size-limit', 'check-solar-company'],
    en: {
      title: 'Solar ATAP or SELCO: Which Is Right for My Factory? | Eternalgy',
      desc: 'Open seven days and using all your solar? SELCO is simpler. Closed at weekends? Solar ATAP gives credit for exports, up to 1 MW. The rules compared.',
      h1: 'ATAP or SELCO: which is right for my factory?',
      answer: 'It depends on when you use power. If you use nearly all your solar in the daytime, seven days a week, self-use (SELCO) fits and has no size limit for businesses. If you close at weekends, Solar ATAP gives credit for what you export, up to 1 MW.',
      sections: [
        {
          h: 'The two side by side',
          head: ['', 'Solar ATAP', 'SELCO (self-use)'],
          rows: [
            ['Export to the grid', 'Yes, for credit at the average market price (SMP)', 'Not allowed at any time of day'],
            ['Biggest system', '100% of maximum demand, up to 1 MW', 'No limit for businesses'],
            ['Battery', 'Optional', 'Required above 1 MWac, at least one hour of storage'],
            ['Connection study', 'Above 72 kW', 'Above 72 kWac'],
            ['Length', 'Up to 10 years, then self-use', 'No fixed term in the guideline']
          ],
          sources: [SRC.seda.en, SRC.selco.en]
        },
        {
          h: 'What weekends do to the numbers',
          p: ['The same shop with a RM5,000 bill saves RM2,387 a month if it opens daily, and RM1,979 if it closes at weekends. Both are under Solar ATAP.', 'With SELCO, weekend power you can\'t use is simply not produced. Look at 12 months of bills and your Sunday load before you choose.'],
          note: 'Eternalgy Solar Simulator, low-voltage commercial tariff, October 2026.'
        }
      ],
      qa: [['Can I move from SELCO to Solar ATAP later?', 'The Solar ATAP guideline allows it if you end the current arrangement first. The Solar ATAP limits then apply to your system.']]
    },
    ms: {
      title: 'Solar ATAP atau SELCO: Mana Sesuai untuk Kilang? | Eternalgy',
      desc: 'Beroperasi tujuh hari dan menggunakan semua solar? SELCO lebih mudah. Tutup hujung minggu? Solar ATAP memberi kredit untuk eksport, sehingga 1 MW.',
      h1: 'ATAP atau SELCO: yang mana sesuai untuk kilang saya?',
      answer: 'Bergantung pada masa anda menggunakan elektrik. Jika hampir semua solar digunakan pada waktu siang, tujuh hari seminggu, guna sendiri (SELCO) sesuai dan tiada had saiz untuk perniagaan. Jika anda tutup pada hujung minggu, Solar ATAP memberi kredit untuk eksport, sehingga 1 MW.',
      sections: [
        {
          h: 'Perbandingan kedua-duanya',
          head: ['', 'Solar ATAP', 'SELCO (guna sendiri)'],
          rows: [
            ['Eksport ke grid', 'Ya, untuk kredit pada purata harga pasaran (SMP)', 'Tidak dibenarkan pada bila-bila masa'],
            ['Sistem paling besar', '100% kehendak maksimum, sehingga 1 MW', 'Tiada had untuk perniagaan'],
            ['Bateri', 'Pilihan', 'Wajib jika melebihi 1 MWac, sekurang-kurangnya satu jam storan'],
            ['Kajian sambungan', 'Melebihi 72 kW', 'Melebihi 72 kWac'],
            ['Tempoh', 'Sehingga 10 tahun, kemudian guna sendiri', 'Tiada tempoh tetap dalam garis panduan']
          ],
          sources: [SRC.seda.ms, SRC.selco.ms]
        },
        {
          h: 'Kesan hujung minggu pada penjimatan',
          p: ['Kedai yang sama dengan bil RM5,000 menjimatkan RM2,387 sebulan jika dibuka setiap hari, dan RM1,979 jika tutup pada hujung minggu. Kedua-duanya di bawah Solar ATAP.', 'Dengan SELCO, tenaga hujung minggu yang tidak dapat digunakan tidak akan dijana. Lihat bil 12 bulan dan beban hari Ahad anda sebelum memilih.'],
          note: 'Simulator Solar Eternalgy, tarif komersial voltan rendah, Oktober 2026.'
        }
      ],
      qa: [['Bolehkah saya bertukar daripada SELCO kepada Solar ATAP kemudian?', 'Garis panduan Solar ATAP membenarkannya jika anda menamatkan pengaturan semasa dahulu. Selepas itu, had Solar ATAP terpakai pada sistem anda.']]
    },
    zh: {
      title: '工厂该选 Solar ATAP 还是 SELCO？ | Eternalgy',
      desc: '每周开工七天、太阳能电全部用完？SELCO 较简单。周末停工？Solar ATAP 的输出可以抵扣，上限 1 MW。两者条例比较。',
      h1: '工厂该选 ATAP 还是 SELCO？',
      answer: '看您什么时候用电。如果一周七天，白天几乎用完所有太阳能电，自用（SELCO）就合适，而且商业用户没有容量上限。如果周末停工，Solar ATAP 可以把输出的电拿来抵扣，上限 1 MW。',
      sections: [
        {
          h: '两者比较',
          head: ['', 'Solar ATAP', 'SELCO（自用）'],
          rows: [
            ['输出到电网', '可以，按平均市场电价（SMP）抵扣', '任何时段都不允许'],
            ['系统上限', '最高用电需求的 100%，上限 1 MW', '商业用户没有上限'],
            ['电池', '可选', '超过 1 MWac 必须配备，至少一小时储能'],
            ['接驳研究', '超过 72 kW', '超过 72 kWac'],
            ['期限', '最长 10 年，之后自用', '指南没有固定期限']
          ],
          sources: [SRC.seda.zh, SRC.selco.zh]
        },
        {
          h: '周末对省电费的影响',
          p: ['同一家店，电费 RM5,000：每天营业，每月省 RM2,387；周末休息，每月省 RM1,979。两者都在 Solar ATAP 计划下。', '用 SELCO 的话，周末用不完的电根本不会发出来。选择之前，先看 12 个月的电费单和星期天的用电量。'],
          note: 'Eternalgy 太阳能模拟器，低压商业电价，2026 年 10 月。'
        }
      ],
      qa: [['以后可以从 SELCO 转到 Solar ATAP 吗？', 'Solar ATAP 指南允许，但必须先终止现有安排。之后您的系统就要符合 Solar ATAP 的上限。']]
    }
  },
  {
    slug: 'gita-solar-2027', related: ['atap-or-selco', 'what-is-solar-atap', 'solar-size-limit', 'check-solar-company'],
    en: {
      title: 'GITA for Solar in 2027: What Budget 2027 Changes | Eternalgy',
      desc: 'From 1 January 2027, Budget 2027 lists solar for own use under GITA only together with a battery, at 100%. Solar alone is not on the list. See the official table.',
      h1: 'Can my company still claim GITA for solar in 2027?',
      answer: 'Yes, if the solar comes with a battery. Budget 2027 gives solar plus battery storage a 100% allowance, for assets bought from 1 January 2027 to 31 December 2030. Solar without a battery is not on the new list. Until 31 December 2026 it still falls in the 60% group.',
      sections: [
        {
          h: 'Solar for your own use: before and after',
          head: ['Bought', 'Solar alone', 'Solar with a battery'],
          rows: [
            ['By 31 December 2026', '60%', 'Solar 60%, battery 100%'],
            ['From 1 January 2027 to 31 December 2030', 'Not on the list', '100%']
          ],
          note: 'The allowance can be set against up to 70% of statutory income. Source: Budget 2027 tax measures, Appendix 25, "GITA Assets (Own Consumption)".',
          sources: [SRC.budget.en, SRC.mida.en]
        },
        {
          h: 'What is still open',
          p: ['This is the Budget proposal. We have not found the new MGTC guideline yet, so the smallest battery that counts is unconfirmed. Ask MGTC and your tax agent before you sign.', 'The company must apply to MGTC within 24 months of buying the asset.']
        }
      ],
      qa: [
        ['Does this affect solar leasing companies?', 'Yes. Applications for the green income tax exemption for solar leasing (GITE) close on 31 December 2026, and MIDA says that window is not extended.'],
        ['Is GITA the same as a cash rebate?', 'No. It is a tax allowance: it lowers the income your company is taxed on. A company with no taxable income gets no benefit that year.']
      ]
    },
    ms: {
      title: 'GITA untuk Solar pada 2027: Perubahan Belanjawan 2027 | Eternalgy',
      desc: 'Mulai 1 Januari 2027, Belanjawan 2027 menyenaraikan solar guna sendiri di bawah GITA hanya bersama bateri, pada 100%. Solar sahaja tiada dalam senarai.',
      h1: 'Bolehkah syarikat saya menuntut GITA untuk solar pada 2027?',
      answer: 'Boleh, jika solar dipasang bersama bateri. Belanjawan 2027 memberi elaun 100% untuk solar dengan storan bateri, bagi aset yang dibeli dari 1 Januari 2027 hingga 31 Disember 2030. Solar tanpa bateri tiada dalam senarai baharu. Sehingga 31 Disember 2026, ia masih dalam kumpulan 60%.',
      sections: [
        {
          h: 'Solar untuk kegunaan sendiri: sebelum dan selepas',
          head: ['Tarikh beli', 'Solar sahaja', 'Solar dengan bateri'],
          rows: [
            ['Sehingga 31 Disember 2026', '60%', 'Solar 60%, bateri 100%'],
            ['1 Januari 2027 hingga 31 Disember 2030', 'Tiada dalam senarai', '100%']
          ],
          note: 'Elaun boleh ditolak sehingga 70% daripada pendapatan berkanun. Sumber: langkah cukai Belanjawan 2027, Lampiran 25, "GITA Assets (Own Consumption)".',
          sources: [SRC.budget.ms, SRC.mida.ms]
        },
        {
          h: 'Apa yang belum pasti',
          p: ['Ini ialah cadangan Belanjawan. Kami belum menemui garis panduan baharu MGTC, jadi saiz bateri minimum yang layak belum disahkan. Tanya MGTC dan ejen cukai anda sebelum menandatangani kontrak.', 'Syarikat mesti memohon kepada MGTC dalam tempoh 24 bulan selepas membeli aset.']
        }
      ],
      qa: [
        ['Adakah ini menjejaskan syarikat pajakan solar?', 'Ya. Permohonan pengecualian cukai pendapatan hijau untuk pajakan solar (GITE) ditutup pada 31 Disember 2026, dan menurut MIDA tempoh permohonan itu tidak dilanjutkan.'],
        ['Adakah GITA sama dengan rebat tunai?', 'Tidak. GITA ialah elaun cukai: ia mengurangkan pendapatan syarikat yang dikenakan cukai. Syarikat tanpa pendapatan bercukai tidak mendapat manfaat pada tahun itu.']
      ]
    },
    zh: {
      title: '2027 年太阳能 GITA：预算案改了什么 | Eternalgy',
      desc: '从 2027 年 1 月 1 日起，2027 年预算案只把搭配电池的自用太阳能列入 GITA，税务津贴 100%。单独的太阳能不在名单上。查看官方表格。',
      h1: '2027 年，公司装太阳能还能申请 GITA 吗？',
      answer: '可以，但太阳能必须搭配电池。2027 年预算案给太阳能加电池储能 100% 税务津贴，适用于 2027 年 1 月 1 日至 2030 年 12 月 31 日购买的资产。没有电池的太阳能不在新名单上；2026 年 12 月 31 日或之前仍属 60% 组别。',
      sections: [
        {
          h: '自用太阳能：前后对比',
          head: ['购买日期', '只有太阳能', '太阳能加电池'],
          rows: [
            ['2026 年 12 月 31 日或之前', '60%', '太阳能 60%，电池 100%'],
            ['2027 年 1 月 1 日至 2030 年 12 月 31 日', '不在名单上', '100%']
          ],
          note: '税务津贴最多可抵销 70% 的法定收入。来源：2027 年预算案税务措施，附录 25，“GITA Assets (Own Consumption)”。',
          sources: [SRC.budget.zh, SRC.mida.zh]
        },
        {
          h: '还没确定的事',
          p: ['这是预算案的建议。我们还没找到 MGTC 的新指南，所以电池至少要多大才符合资格，目前尚未确定。签约前，请先向 MGTC 和您的税务代理查询。', '公司必须在购买资产后 24 个月内向 MGTC 申请。']
        }
      ],
      qa: [
        ['太阳能租赁公司会受影响吗？', '会。太阳能租赁的绿色所得税豁免（GITE）2026 年 12 月 31 日截止申请，MIDA 表示申请期不会延长。'],
        ['GITA 等于现金回扣吗？', '不是。它是税务津贴，用来减少公司的应税收入。当年没有应税收入的公司就无法受惠。']
      ]
    }
  },
  {
    slug: 'check-solar-company', related: ['solar-price-malaysia', 'solar-roof-leak', 'suria-rebate', 'what-is-solar-atap'],
    en: {
      title: 'How to Check If a Solar Company Is Genuine | Eternalgy',
      desc: 'Four checks you can do yourself before paying a deposit: the SEDA directory, CIDB grade, SSM record and a real project near you.',
      h1: 'How do I check if a solar company is genuine?',
      answer: 'Check four things yourself before paying a deposit: the SEDA directory, the CIDB contractor grade, the SSM company record, and a real project you can visit. Only a Registered PV Service Provider can submit your Solar ATAP application.',
      sections: [
        {
          h: 'The four checks',
          rows: [
            ['SEDA', 'Look for the company in the Registered PV Service Provider directory for this year.'],
            ['CIDB', 'Is it a registered contractor, and what grade? G7 is the highest.'],
            ['SSM', 'How old is the company? Does the registered name match the quote and the bank account?'],
            ['A real project', 'Ask for a site near you that you can drive past.']
          ],
          links: [['SEDA directory', SRC.directory.en[1]], ['CIDB', 'https://www.cidb.gov.my/eng/'], ['SSM e-Search', 'https://www.ssm.com.my/Pages/e-Search.aspx']],
          sources: [SRC.seda.en]
        },
        {
          h: 'Check us too',
          rows: [
            ['SSM', 'Eternalgy Sdn Bhd, 202301029164 (1523087-A)'],
            ['CIDB', 'Grade G7, registration 0120250324-WP152634'],
            ['MyHIJAU', 'Solar PV EPCC services, MyHS00025/25']
          ],
          links: [['Our company page', '/about-solar-pv-epc-company']]
        },
        {
          h: 'Slow down if you see this',
          rows: [
            ['A personal bank account', 'Pay only into an account in the company\'s name.'],
            ['No model numbers', 'A quote should name the panel and the inverter.'],
            ['A promise of zero bills', 'Night-time power still comes from TNB.']
          ]
        }
      ]
    },
    ms: {
      title: 'Cara Menyemak Sama Ada Syarikat Solar Itu Sah | Eternalgy',
      desc: 'Empat semakan yang boleh dibuat sendiri sebelum membayar deposit: direktori SEDA, gred CIDB, rekod SSM dan projek sebenar berhampiran anda.',
      h1: 'Bagaimanakah cara menyemak sama ada syarikat solar itu sah?',
      answer: 'Semak empat perkara sendiri sebelum membayar deposit: direktori SEDA, gred kontraktor CIDB, rekod syarikat SSM, dan projek sebenar yang boleh dilawati. Hanya Registered PV Service Provider boleh menghantar permohonan Solar ATAP anda.',
      sections: [
        {
          h: 'Empat semakan',
          rows: [
            ['SEDA', 'Cari nama syarikat dalam direktori Registered PV Service Provider bagi tahun ini.'],
            ['CIDB', 'Adakah ia kontraktor berdaftar, dan apa grednya? G7 ialah gred tertinggi.'],
            ['SSM', 'Berapa lama usia syarikat? Adakah nama berdaftar sama dengan sebut harga dan akaun bank?'],
            ['Projek sebenar', 'Minta alamat tapak berhampiran yang boleh anda lihat sendiri.']
          ],
          links: [['Direktori SEDA', SRC.directory.ms[1]], ['CIDB', 'https://www.cidb.gov.my/eng/'], ['SSM e-Search', 'https://www.ssm.com.my/Pages/e-Search.aspx']],
          sources: [SRC.seda.ms]
        },
        {
          h: 'Semak kami juga',
          rows: [
            ['SSM', 'Eternalgy Sdn Bhd, 202301029164 (1523087-A)'],
            ['CIDB', 'Gred G7, pendaftaran 0120250324-WP152634'],
            ['MyHIJAU', 'Perkhidmatan EPCC solar PV, MyHS00025/25']
          ],
          links: [['Halaman syarikat kami', '/about-solar-pv-epc-company']]
        },
        {
          h: 'Berhati-hati jika anda nampak ini',
          rows: [
            ['Akaun bank peribadi', 'Bayar hanya ke akaun atas nama syarikat.'],
            ['Tiada nombor model', 'Sebut harga patut menyatakan model panel dan inverter.'],
            ['Janji bil sifar', 'Elektrik waktu malam masih dibekalkan oleh TNB.']
          ]
        }
      ]
    },
    zh: {
      title: '怎样查证太阳能公司是否可靠 | Eternalgy',
      desc: '付订金之前，自己可以做的四项查证：SEDA 名单、CIDB 等级、SSM 记录，以及您附近的真实项目。',
      h1: '怎样查证太阳能公司是否可靠？',
      answer: '付订金之前，先自己查四件事：SEDA 名单、CIDB 承包商等级、SSM 公司记录，以及一个可以去看的真实项目。只有注册光伏服务商（Registered PV Service Provider）才能提交 Solar ATAP 申请。',
      sections: [
        {
          h: '四项查证',
          rows: [
            ['SEDA', '在今年的注册光伏服务商名单里找这家公司。'],
            ['CIDB', '是不是注册承包商？什么等级？G7 最高。'],
            ['SSM', '公司成立多久？注册名称和报价单、银行户口一致吗？'],
            ['真实项目', '要一个您附近、可以开车经过看看的项目地址。']
          ],
          links: [['SEDA 名单', SRC.directory.zh[1]], ['CIDB', 'https://www.cidb.gov.my/eng/'], ['SSM e-Search', 'https://www.ssm.com.my/Pages/e-Search.aspx']],
          sources: [SRC.seda.zh]
        },
        {
          h: '也请查查我们',
          rows: [
            ['SSM', 'Eternalgy Sdn Bhd，202301029164 (1523087-A)'],
            ['CIDB', 'G7 等级，注册号 0120250324-WP152634'],
            ['MyHIJAU', '太阳能 EPCC 服务，MyHS00025/25']
          ],
          links: [['我们的公司页面', '/about-solar-pv-epc-company']]
        },
        {
          h: '看到这些，先别急',
          rows: [
            ['私人银行户口', '只付款到公司名下的户口。'],
            ['没有型号', '报价单应该写明太阳能板和逆变器的型号。'],
            ['承诺电费为零', '晚上的电仍然来自 TNB。']
          ]
        }
      ]
    }
  }
];
