// Answer pages: /answers/{slug}, /ms/answers/{slug} and /zh/answers/{slug}.
// The short answer comes first. No system prices (owner's decision, 23 December 2026).
const { SRC } = require('./guide-sources');
const { STATES } = require('./state-pages');

// kWh a year for 1 kWp, and how far the weakest month is below the best. Global Solar Atlas, one city per state.
const SUN = [
  ['kedah', '1,489', '24%'], ['perlis', '1,464', '27%'], ['kelantan', '1,445', '36%'], ['terengganu', '1,441', '37%'],
  ['pahang', '1,425', '33%'], ['penang', '1,417', '22%'], ['melaka', '1,409', '22%'], ['perak', '1,400', '22%'],
  ['selangor', '1,326', '19%'], ['negeri-sembilan', '1,324', '20%'], ['kuala-lumpur', '1,318', '20%'], ['johor', '1,280', '20%']
];
const sunRows = (lang) => SUN.map(([slug, year, gap]) => {
  const s = STATES.find((x) => x.slug === slug) || { name: {}, city: {} };
  const state = s.name[lang] || s.name.en || slug;
  const city = s.city[lang] || s.city.en || '';
  return [city && city !== state ? `${state} (${city})` : state, year, gap];
});

const ANSWERS = [
  {
    slug: 'solar-for-rm500-bill', related: ['solar-price-malaysia', 'solar-size-limit', 'solar-credit-rollover', 'suria-rebate'],
    en: {
      title: 'Is Solar Worth It for a RM500 TNB Bill? | Eternalgy',
      desc: 'For many homes, yes. A worked example: RM504.67 drops to RM143.09 a month with 10.4 kWp on three-phase supply. See where each ringgit comes from.',
      h1: 'Is solar worth it for a RM500 TNB bill?',
      answer: 'For many homes, yes. In our worked example, a three-phase home with 10.4 kWp of panels goes from RM504.67 to RM143.09, about RM361 less a month. A single-phase home saves less, because its system is smaller.',
      sections: [
        {
          h: 'Where the saving comes from',
          p: ['The system makes 1,061 kWh a month. The home uses 30% of it in the daytime and exports the rest.'],
          head: ['Solar power', 'Units a month', 'Worth about'],
          rows: [['Used at home, at 44.43 sen', '318 kWh', 'RM141'], ['Exported, at 27.03 sen', '743 kWh', 'RM201'], ['Less tax and other charges', '', 'RM19']],
          note: 'Eternalgy Solar Simulator, 16 panels, October 2026 tariff, before the monthly fuel adjustment (AFA). Split worked out from the official rates.',
          sources: [SRC.tariff.en, SRC.seda.en]
        },
        {
          h: 'What changes your result',
          rows: [
            ['Daytime use', 'Power you use yourself is worth about 1.6 times what you export. A home that is empty all day saves less.'],
            ['Your supply', 'Single-phase homes can have up to 5 kW without a connection check, three-phase homes 15 kW.'],
            ['Your roof', 'Shade and direction change the output.'],
            ['Your state', 'The same panels make 16% more in Alor Setar than in Johor Bahru.']
          ]
        }
      ],
      qa: [['Can solar bring my bill to zero?', 'Rarely. Export credit only offsets the energy charge. The capacity and network charges on the power you still take from TNB remain, and credit can\'t be turned into cash.']]
    },
    ms: {
      title: 'Bil TNB RM500: Berbaloikah Pasang Solar? | Eternalgy',
      desc: 'Bagi banyak rumah, ya. Contoh kiraan: RM504.67 turun kepada RM143.09 sebulan dengan 10.4 kWp dan bekalan tiga fasa. Lihat dari mana penjimatannya.',
      h1: 'Bil TNB RM500: berbaloikah pasang solar?',
      answer: 'Bagi banyak rumah, ya. Dalam contoh kiraan kami, bil rumah tiga fasa dengan panel 10.4 kWp turun daripada RM504.67 kepada RM143.09, iaitu kurang kira-kira RM361 sebulan. Penjimatan rumah satu fasa lebih rendah kerana sistemnya lebih kecil.',
      sections: [
        {
          h: 'Dari mana penjimatan ini datang',
          p: ['Sistem ini menjana 1,061 kWh sebulan. Rumah menggunakan 30% pada waktu siang dan mengeksport selebihnya.'],
          head: ['Tenaga solar', 'Unit sebulan', 'Nilai lebih kurang'],
          rows: [['Digunakan di rumah, pada 44.43 sen', '318 kWh', 'RM141'], ['Dieksport, pada 27.03 sen', '743 kWh', 'RM201'], ['Cukai dan caj lain berkurang', '', 'RM19']],
          note: 'Simulator Solar Eternalgy, 16 panel, tarif Oktober 2026, sebelum pelarasan bahan api bulanan (AFA). Pecahan dikira daripada kadar rasmi.',
          sources: [SRC.tariff.ms, SRC.seda.ms]
        },
        {
          h: 'Apa yang mengubah hasil anda',
          rows: [
            ['Penggunaan siang', 'Tenaga yang anda gunakan sendiri bernilai kira-kira 1.6 kali tenaga yang dieksport. Penjimatan lebih rendah jika rumah kosong sepanjang hari.'],
            ['Bekalan anda', 'Rumah satu fasa boleh memasang sehingga 5 kW tanpa pemeriksaan sambungan, rumah tiga fasa 15 kW.'],
            ['Bumbung anda', 'Bayang dan arah bumbung mengubah penjanaan.'],
            ['Negeri anda', 'Panel yang sama menjana 16% lebih banyak elektrik di Alor Setar berbanding di Johor Bahru.']
          ]
        }
      ],
      qa: [['Bolehkah solar menjadikan bil saya sifar?', 'Jarang. Kredit eksport hanya menolak caj tenaga. Caj kapasiti dan rangkaian untuk elektrik yang masih diambil daripada TNB kekal, dan kredit tidak boleh ditukar kepada wang tunai.']]
    },
    zh: {
      title: 'TNB 电费 RM500，装太阳能划算吗？ | Eternalgy',
      desc: '对很多家庭来说划算。实例：三相供电、10.4 kWp，电费从每月 RM504.67 降到 RM143.09。看看每一笔钱从哪里省下来。',
      h1: 'TNB 电费 RM500，装太阳能划算吗？',
      answer: '对很多家庭来说，划算。在我们的例子里，三相住宅装 10.4 kWp，每月电费从 RM504.67 降到 RM143.09，约省 RM361。单相住宅的系统较小，省得也较少。',
      sections: [
        {
          h: '钱从哪里省下来',
          p: ['这套系统每月发电 1,061 度，家里白天用掉 30%，其余输出。'],
          head: ['太阳能电', '每月度数', '价值约'],
          rows: [['在家用掉，每度 44.43 仙', '318 度', 'RM141'], ['输出，每度 27.03 仙', '743 度', 'RM201'], ['少付的税和其他收费', '', 'RM19']],
          note: 'Eternalgy 太阳能模拟器，16 片板，2026 年 10 月电价，未计每月燃料调整（AFA）。各项按官方电价推算。',
          sources: [SRC.tariff.zh, SRC.seda.zh]
        },
        {
          h: '哪些因素会改变结果',
          rows: [
            ['白天用电', '自己用掉的电，价值约是输出的 1.6 倍。整天没人在家，省得较少。'],
            ['供电类型', '不需要接驳检查的上限：单相 5 kW，三相 15 kW。'],
            ['屋顶', '遮阴和朝向会影响发电量。'],
            ['州属', '同样的板，在亚罗士打比在新山多发 16% 的电。']
          ]
        }
      ],
      qa: [['太阳能可以让电费变成零吗？', '很少会。输出的电只能抵扣电能费。您仍向 TNB 购买的电，还是要付容量费和网络费，抵扣额也不能换成现金。']]
    }
  },
  {
    slug: 'what-is-solar-atap', related: ['solar-size-limit', 'solar-credit-rollover', 'atap-or-selco', 'suria-rebate'],
    en: {
      title: 'What Is Solar ATAP? Malaysia\'s Rooftop Solar Scheme | Eternalgy',
      desc: 'Solar ATAP started on 1 January 2026. Use your own solar first, export the rest for credit on the same bill, for up to 10 years. Who can join and what you earn.',
      h1: 'What is Solar ATAP?',
      answer: 'Solar ATAP is Malaysia\'s rooftop solar programme, which started on 1 January 2026. You use your own solar power first and send the extra to the grid for credit on the same TNB bill, for up to 10 years.',
      sections: [
        {
          h: 'How it works',
          head: ['', 'Home', 'Business'],
          rows: [
            ['Biggest system', '5 kW single-phase, 15 kW three-phase; more needs a connection check', '100% of maximum demand, up to 1 MW'],
            ['Exports earn', 'Your energy charge', 'Last month\'s average daytime market price (SMP)'],
            ['Unused credit', 'Lost at the end of the bill', 'Lost at the end of the bill'],
            ['Length', 'Up to 10 years, then own use only', 'Up to 10 years, then own use only']
          ],
          sources: [SRC.seda.en, SRC.tnbAtap.en]
        },
        {
          h: 'Who can join',
          p: ['Any existing TNB customer with a suitable roof, except multi-tenant properties and customers who also run a generator that feeds the supply, such as co-generation. If you are on NEM or SELCO, that arrangement must end first.', 'The application must go through a Registered PV Service Provider. You can\'t send it in yourself.']
        },
        {
          h: 'From application to switch-on',
          rows: [
            ['Before you apply', 'A home above 5 kW (single-phase) or 15 kW (three-phase), and a business above 72 kW, needs a TNB check first. The result is valid for one year.'],
            ['Application fee', 'RM7.50 per kW, paid to SEDA. It is not refunded, even if the application is rejected.'],
            ['Decision', 'SEDA gives its answer within two months.'],
            ['Time to build', 'The system must be running within 18 months of approval, or the approval is cancelled.'],
            ['Contract', 'You sign the Solar ATAP contract with TNB before the start date.'],
            ['If you sell the house', 'The new owner can apply to continue for the years that are left.']
          ],
          links: [['See the size limits and check fees', '/answers/solar-size-limit']],
          sources: [SRC.sedaGuide.en]
        }
      ],
      qa: [
        ['What is the difference between NEM and Solar ATAP?', 'The biggest one is credit. NEM 3.0 let you carry unused credit for up to 12 months. Under Solar ATAP it ends with each bill, so the right size matters more.'],
        ['Can I add a battery under Solar ATAP?', 'Yes. The guideline allows a battery as part of the installation.']
      ]
    },
    ms: {
      title: 'Apa Itu Solar ATAP? Skim Solar Bumbung Malaysia | Eternalgy',
      desc: 'Solar ATAP bermula 1 Januari 2026. Gunakan solar sendiri dahulu, eksport selebihnya untuk kredit pada bil yang sama, sehingga 10 tahun.',
      h1: 'Apa itu Solar ATAP?',
      answer: 'Solar ATAP ialah program solar bumbung Malaysia yang bermula pada 1 Januari 2026. Anda menggunakan tenaga solar sendiri dahulu dan menghantar lebihannya ke grid untuk mendapat kredit pada bil TNB yang sama, sehingga 10 tahun.',
      sections: [
        {
          h: 'Cara ia berfungsi',
          head: ['', 'Rumah', 'Perniagaan'],
          rows: [
            ['Sistem paling besar', '5 kW satu fasa, 15 kW tiga fasa; jika lebih, perlu pemeriksaan sambungan', '100% kehendak maksimum, sehingga 1 MW'],
            ['Nilai eksport', 'Caj tenaga anda', 'Purata harga pasaran waktu siang bulan sebelumnya (SMP)'],
            ['Baki kredit', 'Luput pada akhir bil', 'Luput pada akhir bil'],
            ['Tempoh', 'Sehingga 10 tahun, kemudian untuk kegunaan sendiri sahaja', 'Sehingga 10 tahun, kemudian untuk kegunaan sendiri sahaja']
          ],
          sources: [SRC.seda.ms, SRC.tnbAtap.ms]
        },
        {
          h: 'Siapa yang boleh menyertai',
          p: ['Mana-mana pelanggan TNB sedia ada yang mempunyai bumbung yang sesuai, kecuali hartanah berbilang penyewa dan pelanggan yang juga penjana elektrik, seperti penjanaan bersama (co-generation). Jika anda di bawah NEM atau SELCO, pengaturan itu perlu ditamatkan dahulu.', 'Permohonan mesti dibuat melalui Registered PV Service Provider. Anda tidak boleh menghantarnya sendiri.']
        },
        {
          h: 'Daripada permohonan hingga sistem beroperasi',
          rows: [
            ['Sebelum memohon', 'Rumah melebihi 5 kW (satu fasa) atau 15 kW (tiga fasa), dan perniagaan melebihi 72 kW, memerlukan pemeriksaan TNB dahulu. Keputusannya sah selama satu tahun.'],
            ['Fi permohonan', 'RM7.50 bagi setiap kW, dibayar kepada SEDA. Fi tidak dikembalikan walaupun permohonan ditolak.'],
            ['Keputusan', 'SEDA memberi keputusan dalam masa dua bulan.'],
            ['Tempoh pemasangan', 'Sistem mesti mula beroperasi dalam masa 18 bulan selepas kelulusan. Jika tidak, kelulusan dibatalkan.'],
            ['Kontrak', 'Anda menandatangani kontrak Solar ATAP dengan TNB sebelum tarikh mula.'],
            ['Jika rumah dijual', 'Pemilik baharu boleh memohon untuk meneruskan baki tempoh.']
          ],
          links: [['Lihat had saiz dan fi pemeriksaan', '/ms/answers/solar-size-limit']],
          sources: [SRC.sedaGuide.ms]
        }
      ],
      qa: [
        ['Apakah perbezaan antara NEM dan Solar ATAP?', 'Yang paling besar ialah kredit. NEM 3.0 membenarkan baki kredit dibawa sehingga 12 bulan. Di bawah Solar ATAP, baki luput pada setiap bil, jadi saiz yang betul lebih penting.'],
        ['Bolehkah saya menambah bateri di bawah Solar ATAP?', 'Boleh. Garis panduan membenarkan bateri sebagai sebahagian daripada pemasangan.']
      ]
    },
    zh: {
      title: '什么是 Solar ATAP？马来西亚屋顶太阳能计划 | Eternalgy',
      desc: 'Solar ATAP 于 2026 年 1 月 1 日开始。先用自己的太阳能电，多余的输出，在同一期账单抵扣，最长 10 年。谁可以参加、能抵扣多少。',
      h1: '什么是 Solar ATAP？',
      answer: 'Solar ATAP 是马来西亚的屋顶太阳能计划，从 2026 年 1 月 1 日开始。您先用自己发的电，多余的输出到电网，在同一期 TNB 账单抵扣，最长 10 年。',
      sections: [
        {
          h: '怎么运作',
          head: ['', '住宅', '商业'],
          rows: [
            ['系统上限', '单相 5 kW，三相 15 kW；超过需接驳检查', '最高用电需求的 100%，上限 1 MW'],
            ['输出电价', '按您的电能费率', '上个月白天的平均市场电价（SMP）'],
            ['未用完的抵扣额', '该期账单结束时作废', '该期账单结束时作废'],
            ['期限', '最长 10 年，之后只供自用', '最长 10 年，之后只供自用']
          ],
          sources: [SRC.seda.zh, SRC.tnbAtap.zh]
        },
        {
          h: '谁可以参加',
          p: ['现有 TNB 用户，只要屋顶适合都可以申请，但不包括多租户产业，以及本身也是发电方的用户（例如热电联产）。如果您已参加 NEM 或 SELCO，必须先终止原有安排。', '申请必须通过注册光伏服务商（Registered PV Service Provider）提交，不能自己递交。']
        },
        {
          h: '从申请到启用',
          rows: [
            ['申请之前', '住宅超过 5 kW（单相）或 15 kW（三相）、商业超过 72 kW，须先通过 TNB 检查。检查结果有效期一年。'],
            ['申请费', '每 kW RM7.50，付给 SEDA。即使申请被拒也不退还。'],
            ['审批', 'SEDA 在两个月内给答复。'],
            ['安装期限', '批准后 18 个月内必须启用，否则批准会被取消。'],
            ['合约', '启用日期之前，您要和 TNB 签 Solar ATAP 合约。'],
            ['如果卖房子', '新屋主可以申请延续剩下的年限。']
          ],
          links: [['查看系统上限和检查费', '/zh/answers/solar-size-limit']],
          sources: [SRC.sedaGuide.zh]
        }
      ],
      qa: [
        ['NEM 和 Solar ATAP 有什么不同？', '最大的不同是抵扣额。NEM 3.0 可以把未用完的抵扣额保留最多 12 个月；Solar ATAP 每期账单结束就作废，所以选对大小更重要。'],
        ['Solar ATAP 可以加电池吗？', '可以。官方指南允许电池作为安装的一部分。']
      ]
    }
  },
  {
    slug: 'solar-size-limit', related: ['solar-credit-rollover', 'solar-for-rm500-bill', 'what-is-solar-atap', 'best-state-for-solar'],
    en: {
      title: 'How Big Can My Solar System Be? 5 kW, 15 kW or 1 MW | Eternalgy',
      desc: 'Under Solar ATAP: 5 kW on single-phase, 15 kW on three-phase, and up to 1 MW for a business. What the connection check costs, and why bigger is not always better.',
      h1: 'How big can my solar system be?',
      answer: 'Under Solar ATAP, a single-phase home can have up to 5 kW and a three-phase home up to 15 kW. A business can have up to 100% of its maximum demand, capped at 1 MW. A home that wants more needs a TNB connection check, which costs RM1,000.',
      sections: [
        {
          h: 'Limits and check fees',
          head: ['Your supply', 'Size', 'Check fee, up to'],
          rows: [
            ['Home, single-phase', 'Up to 5 kW', 'None'], ['Home, three-phase', 'Up to 15 kW', 'None'], ['Home, above those sizes', 'If TNB\'s check allows it', 'RM1,000'],
            ['Business', '1 to 72 kW', 'None'], ['Business', 'Above 72 to 180 kW', 'RM1,000'], ['Business', 'Above 180 to 425 kW', 'RM5,000'], ['Business', 'Above 425 kW to 1 MW', 'RM8,000']
          ],
          note: 'The limit is measured on the inverter\'s output (kWac). Panels are quoted in kWp, so the two numbers on a quote can differ. The business fees shown are for low and medium voltage supply.',
          sources: [SRC.seda.en, SRC.tnbAtap.en]
        },
        {
          h: 'The biggest allowed is not always the best',
          p: ['Export credit can only offset what you import in the same bill. Past that point, extra panels work for nothing.', 'A good size starts from your bill and your daytime use, not from the space on your roof.']
        }
      ],
      qa: [['How do I know if my home is single-phase or three-phase?', 'Look at your main switch: a single-phase home usually has a two-pole main switch, and a three-phase home a four-pole one. If you are not sure, send us a photo.']]
    },
    ms: {
      title: 'Berapa Besar Sistem Solar yang Boleh Dipasang? 5 kW, 15 kW atau 1 MW | Eternalgy',
      desc: 'Di bawah Solar ATAP: 5 kW untuk satu fasa, 15 kW untuk tiga fasa, dan sehingga 1 MW untuk perniagaan. Fi pemeriksaan dan sebab lebih besar tidak semestinya lebih baik.',
      h1: 'Berapa besar sistem solar yang boleh saya pasang?',
      answer: 'Di bawah Solar ATAP, rumah satu fasa boleh memasang sehingga 5 kW dan rumah tiga fasa sehingga 15 kW. Perniagaan boleh memasang sehingga 100% kehendak maksimum, dengan had 1 MW. Rumah yang mahu sistem lebih besar memerlukan pemeriksaan sambungan TNB dengan fi RM1,000.',
      sections: [
        {
          h: 'Had dan fi pemeriksaan',
          head: ['Bekalan anda', 'Saiz', 'Fi pemeriksaan, sehingga'],
          rows: [
            ['Rumah, satu fasa', 'Sehingga 5 kW', 'Tiada'], ['Rumah, tiga fasa', 'Sehingga 15 kW', 'Tiada'], ['Rumah, melebihi saiz itu', 'Jika pemeriksaan TNB membenarkan', 'RM1,000'],
            ['Perniagaan', '1 hingga 72 kW', 'Tiada'], ['Perniagaan', 'Melebihi 72 hingga 180 kW', 'RM1,000'], ['Perniagaan', 'Melebihi 180 hingga 425 kW', 'RM5,000'], ['Perniagaan', 'Melebihi 425 kW hingga 1 MW', 'RM8,000']
          ],
          note: 'Had ini diukur pada keluaran inverter (kWac). Panel pula dinyatakan dalam kWp, jadi dua angka pada sebut harga boleh berbeza. Fi perniagaan di atas adalah untuk voltan rendah dan sederhana.',
          sources: [SRC.seda.ms, SRC.tnbAtap.ms]
        },
        {
          h: 'Yang paling besar tidak semestinya paling baik',
          p: ['Kredit eksport hanya boleh menolak tenaga yang anda import dalam bil yang sama. Selepas had itu, panel tambahan bekerja tanpa pulangan.', 'Saiz yang baik bermula daripada bil dan penggunaan siang anda, bukan daripada keluasan bumbung.']
        }
      ],
      qa: [['Bagaimana saya tahu rumah saya satu fasa atau tiga fasa?', 'Lihat suis utama: rumah satu fasa biasanya mempunyai suis utama dua kutub, dan rumah tiga fasa empat kutub. Jika tidak pasti, hantar gambar kepada kami.']]
    },
    zh: {
      title: '太阳能系统可以装多大？5 kW、15 kW 还是 1 MW | Eternalgy',
      desc: 'Solar ATAP 上限：单相住宅 5 kW，三相住宅 15 kW，商业最高 1 MW。接驳检查费用是多少，为什么不是越大越好。',
      h1: '太阳能系统可以装多大？',
      answer: '在 Solar ATAP 计划下，单相住宅最多 5 kW，三相住宅最多 15 kW。商业用户最多可装到最高用电需求的 100%，上限 1 MW。住宅想装更大，需要 TNB 接驳检查，费用 RM1,000。',
      sections: [
        {
          h: '上限和检查费',
          head: ['供电类型', '大小', '检查费最高'],
          rows: [
            ['单相住宅', '最多 5 kW', '无'], ['三相住宅', '最多 15 kW', '无'], ['住宅，超过以上大小', '须通过 TNB 检查', 'RM1,000'],
            ['商业', '1 至 72 kW', '无'], ['商业', '超过 72 至 180 kW', 'RM1,000'], ['商业', '超过 180 至 425 kW', 'RM5,000'], ['商业', '超过 425 kW 至 1 MW', 'RM8,000']
          ],
          note: '上限按逆变器输出（kWac）计算，太阳能板则用 kWp 标示，所以报价单上的两个数字可能不同。以上商业费用适用于低压和中压供电。',
          sources: [SRC.seda.zh, SRC.tnbAtap.zh]
        },
        {
          h: '最大不等于最好',
          p: ['输出的抵扣额，只能抵扣同一期账单里从电网买的电。超过这个数，多装的板就白白浪费了。', '合适的大小要从电费单和白天用电量算起，不是看屋顶有多大。']
        }
      ],
      qa: [['怎么知道家里是单相还是三相？', '看总开关：单相住宅通常是两极总开关，三相住宅是四极。不确定的话，拍张照片发给我们。']]
    }
  },
  {
    slug: 'solar-credit-rollover', related: ['solar-size-limit', 'what-is-solar-atap', 'solar-for-rm500-bill', 'solar-cloudy-monsoon'],
    en: {
      title: 'Can I Carry Unused Solar Credit to Next Month? | Eternalgy',
      desc: 'No. Under Solar ATAP, export credit you don\'t use ends with that bill. What that means for system size, and what to look for in a quote.',
      h1: 'Can I carry unused solar credit to next month?',
      answer: 'No. Under Solar ATAP, credit you don\'t use ends with that bill. It is not paid out in cash either. The older NEM 3.0 scheme allowed 12 months, so advice written for NEM no longer fits.',
      sections: [
        {
          h: 'What the guideline says',
          p: ['Exported energy can offset what you import in the same billing period. Anything left over "shall not be carried forward to subsequent billing periods and shall be deemed forfeited".', 'There is also a monthly ceiling on exports: your system size in kWac, times 5 hours, times the days in the bill. For 5 kWac over 30 days, that is 750 kWh.'],
          sources: [SRC.seda.en]
        },
        {
          h: 'What to do about it',
          rows: [
            ['Size for the bill', 'Choose a system that rarely exports more than you import.'],
            ['Move use to daytime', 'Laundry, water heating, pool pumps and car charging are the easy ones.'],
            ['Read the quote', 'If it adds up a full year of exports as savings, ask how it treats months with too much.']
          ]
        }
      ],
      qa: [['Does export credit cover the whole bill?', 'No. It offsets the energy charge only. It can\'t be used against the monthly fuel adjustment (AFA), and if the bill goes below zero it is set to zero.']]
    },
    ms: {
      title: 'Bolehkah Baki Kredit Solar Dibawa ke Bulan Depan? | Eternalgy',
      desc: 'Tidak. Di bawah Solar ATAP, baki kredit eksport luput pada akhir bil itu. Kesannya pada saiz sistem dan apa yang perlu disemak dalam sebut harga.',
      h1: 'Bolehkah baki kredit solar dibawa ke bulan depan?',
      answer: 'Tidak. Di bawah Solar ATAP, kredit yang tidak digunakan luput pada akhir bil itu, dan tidak dibayar secara tunai. Skim lama NEM 3.0 membenarkan 12 bulan, jadi nasihat untuk NEM tidak lagi sesuai.',
      sections: [
        {
          h: 'Apa kata garis panduan',
          p: ['Tenaga yang dieksport boleh menolak tenaga yang anda import dalam tempoh bil yang sama. Lebihannya tidak dibawa ke bil berikutnya dan dianggap luput.', 'Ada juga had eksport bulanan: saiz sistem dalam kWac, darab 5 jam, darab bilangan hari dalam bil. Bagi 5 kWac selama 30 hari, hadnya 750 kWh.'],
          sources: [SRC.seda.ms]
        },
        {
          h: 'Apa yang boleh anda lakukan',
          rows: [
            ['Kira saiz daripada bil', 'Pilih sistem yang jarang mengeksport lebih daripada yang anda import.'],
            ['Alih penggunaan ke waktu siang', 'Mesin basuh, pemanas air, pam kolam dan pengecasan kereta paling mudah dialihkan.'],
            ['Baca sebut harga', 'Jika semua eksport setahun dikira sebagai penjimatan, tanya bagaimana bulan yang mempunyai lebihan eksport dikira.']
          ]
        }
      ],
      qa: [['Adakah kredit eksport menampung keseluruhan bil?', 'Tidak. Ia hanya menolak caj tenaga. Ia tidak boleh digunakan untuk pelarasan bahan api bulanan (AFA), dan jika bil jatuh di bawah sifar, bil ditetapkan kepada sifar.']]
    },
    zh: {
      title: '未用完的太阳能抵扣额可以留到下个月吗？ | Eternalgy',
      desc: '不可以。在 Solar ATAP 计划下，未用完的抵扣额在该期账单结束时作废。这对系统大小有什么影响，看报价时要注意什么。',
      h1: '未用完的太阳能抵扣额可以留到下个月吗？',
      answer: '不可以。在 Solar ATAP 计划下，未用完的抵扣额在该期账单结束时作废，也不会换成现金。旧的 NEM 3.0 可以保留 12 个月，所以针对 NEM 的建议已经不适用。',
      sections: [
        {
          h: '官方指南怎么说',
          p: ['输出的电可以抵扣同一账单期内从电网用的电。剩余的不能带到下一期，视为作废。', '每月输出也有上限：系统大小（kWac）× 5 小时 × 账单天数。5 kWac 的系统，30 天的上限是 750 度。'],
          sources: [SRC.seda.zh]
        },
        {
          h: '可以怎么做',
          rows: [
            ['按电费单选大小', '选一套输出量很少超过向电网购电量的系统。'],
            ['把用电移到白天', '洗衣、开热水器、泳池水泵和电动车充电最容易调整。'],
            ['看清楚报价', '如果把全年输出都算成节省，请问清楚发电过多的月份怎么算。']
          ]
        }
      ],
      qa: [['输出抵扣额可以抵扣整张账单吗？', '不可以，只能抵扣电能费。它不能用来抵扣每月燃料调整（AFA）；如果账单低于零，就按零计算。']]
    }
  },
  {
    slug: 'suria-rebate', related: ['what-is-solar-atap', 'solar-price-malaysia', 'solar-size-limit', 'check-solar-company'],
    en: {
      title: 'How to Get the SuRIA Solar Rebate (Up to RM3,000) | Eternalgy',
      desc: 'SuRIA Home pays RM600 per kWac, up to RM3,000. Apply to SEDA by 31 March 2027 and finish by 30 June 2027. Who qualifies and how the money is paid.',
      h1: 'How do I get the SuRIA solar rebate?',
      answer: 'Install a home system under Solar ATAP and TNB pays you RM600 per kWac, up to RM3,000. Your application must reach SEDA by 31 March 2027, and the installed system must be submitted to TNB by 30 June 2027. It is first come, first served.',
      sections: [
        {
          h: 'Who qualifies',
          rows: [
            ['You', 'A Malaysian citizen with a home-tariff TNB account in your own name. Company accounts don\'t qualify.'],
            ['Your system', 'Approved under Solar ATAP and running.'],
            ['Once only', 'One rebate per customer, even with several houses, and none if you already had the SolaRIS rebate.']
          ],
          sources: [SRC.tnbSuria.en, SRC.sedaSuria.en]
        },
        {
          h: 'Step by step',
          rows: [
            ['1. Apply for Solar ATAP', 'Your installer sends it to SEDA, by 31 March 2027.'],
            ['2. Install and switch on', 'Everything must reach TNB by 30 June 2027. Don\'t leave it to the last weeks.'],
            ['3. Watch your email', 'TNB writes to the email on your TNB account. Check that it is correct, and look in your spam folder.'],
            ['4. Give your bank details', 'The account must be in the TNB customer\'s name. TNB says payment follows within 7 working days of verification.']
          ]
        },
        {
          h: 'How much',
          head: ['System', 'Rebate'],
          rows: [['2.5 kWac', 'RM1,500'], ['5 kWac', 'RM3,000'], ['Above 5 kWac', 'RM3,000']],
          note: 'Counted on the inverter size in your Solar ATAP certificate (kWac), not on the panels (kWp).'
        }
      ],
      qa: [
        ['Is there a rebate for mosques, temples and welfare homes?', 'Yes, SuRIA Bakti: RM1,000 per kWac, up to RM10,000 for each premises, while funds last. It is for registered bodies on a low-voltage business tariff that already get the 10% electricity bill rebate. Apply to SEDA between 1 January and 31 December 2027, and finish by 31 March 2028.'],
        ['Can I also get a council rebate?', 'Some councils have their own, such as Klang and Subang Jaya. See the Solar in Selangor page. Ask your council for the current round.']
      ]
    },
    ms: {
      title: 'Cara Mendapat Rebat Solar SuRIA (Sehingga RM3,000) | Eternalgy',
      desc: 'SuRIA Home membayar RM600 bagi setiap kWac, sehingga RM3,000. Mohon kepada SEDA selewat-lewatnya 31 Mac 2027 dan siap selewat-lewatnya 30 Jun 2027.',
      h1: 'Bagaimanakah cara mendapat rebat solar SuRIA?',
      answer: 'Pasang sistem rumah di bawah Solar ATAP dan TNB membayar RM600 bagi setiap kWac, sehingga RM3,000. Permohonan mesti sampai kepada SEDA selewat-lewatnya 31 Mac 2027, dan permohonan bagi sistem yang siap dipasang mesti sampai kepada TNB selewat-lewatnya 30 Jun 2027. Siapa cepat dia dapat.',
      sections: [
        {
          h: 'Siapa yang layak',
          rows: [
            ['Anda', 'Warganegara Malaysia dengan akaun TNB tarif domestik atas nama sendiri. Akaun syarikat tidak layak.'],
            ['Sistem anda', 'Diluluskan di bawah Solar ATAP dan sudah beroperasi.'],
            ['Sekali sahaja', 'Satu rebat bagi setiap pelanggan walaupun ada beberapa rumah, dan tidak layak jika pernah menerima rebat SolaRIS.']
          ],
          sources: [SRC.tnbSuria.ms, SRC.sedaSuria.ms]
        },
        {
          h: 'Langkah demi langkah',
          rows: [
            ['1. Mohon Solar ATAP', 'Pemasang anda menghantarnya kepada SEDA selewat-lewatnya 31 Mac 2027.'],
            ['2. Pasang dan hidupkan', 'Semuanya mesti sampai kepada TNB selewat-lewatnya 30 Jun 2027. Jangan tunggu minggu terakhir.'],
            ['3. Semak e-mel', 'TNB menghantar e-mel ke alamat dalam akaun TNB anda. Pastikan alamat itu betul, dan semak folder spam.'],
            ['4. Beri butiran bank', 'Akaun bank mesti atas nama pelanggan TNB. Menurut TNB, bayaran dibuat dalam 7 hari bekerja selepas pengesahan.']
          ]
        },
        {
          h: 'Jumlah rebat',
          head: ['Sistem', 'Rebat'],
          rows: [['2.5 kWac', 'RM1,500'], ['5 kWac', 'RM3,000'], ['Melebihi 5 kWac', 'RM3,000']],
          note: 'Dikira pada saiz inverter dalam sijil Solar ATAP anda (kWac), bukan pada panel (kWp).'
        }
      ],
      qa: [
        ['Adakah terdapat rebat untuk masjid, kuil, tokong dan rumah kebajikan?', 'Ada, iaitu SuRIA Bakti: RM1,000 bagi setiap kWac, sehingga RM10,000 bagi setiap premis, selagi peruntukan masih ada. Ia untuk badan berdaftar dengan akaun bukan domestik voltan rendah yang layak menerima rebat bil elektrik 10%. Mohon kepada SEDA antara 1 Januari hingga 31 Disember 2027, dan siapkan selewat-lewatnya 31 Mac 2028.'],
        ['Bolehkah saya mendapat rebat majlis tempatan juga?', 'Sesetengah majlis tempatan ada rebat sendiri, seperti Klang dan Subang Jaya. Lihat halaman solar Selangor. Tanya majlis tempatan anda tentang pusingan semasa.']
      ]
    },
    zh: {
      title: '怎样领取 SuRIA 太阳能回扣（最高 RM3,000） | Eternalgy',
      desc: 'SuRIA Home 每 kWac 发放 RM600，最高 RM3,000。2027 年 3 月 31 日或之前向 SEDA 申请，6 月 30 日或之前完成。谁符合资格，钱怎么发。',
      h1: '怎样领取 SuRIA 太阳能回扣？',
      answer: '在 Solar ATAP 计划下安装住宅系统，TNB 每 kWac 发给您 RM600，最高 RM3,000。申请必须在 2027 年 3 月 31 日或之前提交给 SEDA，系统必须装好，并在 2027 年 6 月 30 日或之前向 TNB 提交申请。先到先得。',
      sections: [
        {
          h: '谁符合资格',
          rows: [
            ['您本人', '马来西亚公民，TNB 户口是住宅电价，并以自己的名字登记。公司户口不符合。'],
            ['您的系统', '已获 Solar ATAP 批准并开始运作。'],
            ['只限一次', '每位用户只有一次，有多间房子也一样；领过 SolaRIS 回扣的不能再领。']
          ],
          sources: [SRC.tnbSuria.zh, SRC.sedaSuria.zh]
        },
        {
          h: '一步一步来',
          rows: [
            ['1. 申请 Solar ATAP', '由安装商提交给 SEDA，2027 年 3 月 31 日截止。'],
            ['2. 安装并启用', '全部资料必须在 2027 年 6 月 30 日或之前送到 TNB，不要拖到最后几个星期。'],
            ['3. 留意电邮', 'TNB 会发到您 TNB 户口登记的电邮。请确认地址正确，也查看垃圾邮件箱。'],
            ['4. 提供银行资料', '银行户口必须是 TNB 用户本人的名字。TNB 表示核实后 7 个工作日内付款。']
          ]
        },
        {
          h: '可以拿多少',
          head: ['系统', '回扣'],
          rows: [['2.5 kWac', 'RM1,500'], ['5 kWac', 'RM3,000'], ['超过 5 kWac', 'RM3,000']],
          note: '按 Solar ATAP 证书上的逆变器大小（kWac）计算，不是按太阳能板（kWp）。'
        }
      ],
      qa: [
        ['清真寺、庙宇和福利院有回扣吗？', '有，叫 SuRIA Bakti：每 kWac RM1,000，每个场所最高 RM10,000，拨款用完为止。对象是已注册、使用低压非住宅电价，并符合 10% 电费回扣资格的机构。2027 年 1 月 1 日至 12 月 31 日向 SEDA 申请，2028 年 3 月 31 日或之前完成。'],
        ['可以同时拿市政厅回扣吗？', '有些市政厅有自己的回扣，例如巴生和梳邦再也，详见雪兰莪太阳能页面。最新一轮请向您的市政厅查询。']
      ]
    }
  },
  {
    slug: 'solar-price-malaysia', related: ['solar-for-rm500-bill', 'check-solar-company', 'suria-rebate', 'solar-size-limit'],
    en: {
      title: 'What Decides the Price of Home Solar in Malaysia? | Eternalgy',
      desc: 'Two homes with the same bill can get different quotes. The things that change the price of a solar system, and how to compare quotes fairly.',
      h1: 'What decides the price of home solar in Malaysia?',
      answer: 'Mostly the size of the system, then your roof, your electricity supply, the brands, and whether you add a battery. We quote after seeing your TNB bill and roof, because a price without them is a guess. The SuRIA rebate can give back up to RM3,000.',
      sections: [
        {
          h: 'What moves the price',
          rows: [
            ['Size', 'More panels cost more, but not in a straight line: the application and wiring are needed for any size.'],
            ['Roof', 'Height, slope, tile or metal, and any repairs needed first.'],
            ['Supply', 'Moving from single-phase to three-phase is separate work.'],
            ['Shade', 'A shaded roof may need micro inverters on some panels.'],
            ['Battery', 'Adds backup and night use. Most homes don\'t need one to save money.']
          ]
        },
        {
          h: 'How to compare two quotes',
          rows: [
            ['Same size?', 'Check both kWp (panels) and kWac (inverter).'],
            ['Which models?', 'The panel and inverter model should be written down, not just the brand.'],
            ['Which warranties?', 'Panel, inverter, workmanship and roof leaks, each in years.'],
            ['Which savings?', 'Ask what daytime use and sunlight figure they assumed, and whether unused credit is counted.'],
            ['Is the rebate already taken off?', 'SuRIA is paid to you later, by TNB. A quote should show the price before it.']
          ],
          sources: [SRC.tnbSuria.en, SRC.seda.en]
        }
      ],
      qa: [['What do you need to give me a quote?', 'A recent TNB bill, your address and a photo of your roof and main switch. Send them on WhatsApp.']]
    },
    ms: {
      title: 'Apa yang Menentukan Harga Solar Rumah di Malaysia? | Eternalgy',
      desc: 'Dua rumah dengan bil yang sama boleh mendapat sebut harga berbeza. Lihat faktor yang mengubah harga solar dan cara membandingkan sebut harga dengan adil.',
      h1: 'Apa yang menentukan harga solar rumah di Malaysia?',
      answer: 'Terutamanya saiz sistem, kemudian bumbung, bekalan elektrik, jenama, dan sama ada anda menambah bateri. Kami memberi sebut harga selepas melihat bil TNB dan bumbung anda, kerana harga tanpa maklumat itu hanyalah tekaan. Rebat SuRIA boleh memulangkan sehingga RM3,000.',
      sections: [
        {
          h: 'Apa yang mengubah harga',
          rows: [
            ['Saiz', 'Lebih banyak panel, lebih tinggi kosnya, tetapi tidak naik sekata: permohonan dan pendawaian diperlukan untuk semua saiz.'],
            ['Bumbung', 'Ketinggian, kecerunan, genting atau logam, dan pembaikan yang perlu dibuat dahulu.'],
            ['Bekalan', 'Menukar satu fasa kepada tiga fasa ialah kerja berasingan.'],
            ['Bayang', 'Bumbung yang terlindung mungkin memerlukan inverter mikro pada sesetengah panel.'],
            ['Bateri', 'Memberi bekalan sandaran dan tenaga waktu malam. Kebanyakan rumah tidak memerlukannya untuk berjimat.']
          ]
        },
        {
          h: 'Cara membandingkan dua sebut harga',
          rows: [
            ['Saiz sama?', 'Semak kWp (panel) dan kWac (inverter).'],
            ['Model apa?', 'Model panel dan inverter perlu ditulis, bukan jenama sahaja.'],
            ['Waranti apa?', 'Panel, inverter, kerja pemasangan dan kebocoran bumbung, dengan tempoh masing-masing dalam tahun.'],
            ['Penjimatan apa?', 'Tanya andaian penggunaan siang dan cahaya matahari, dan sama ada baki kredit turut dikira.'],
            ['Adakah rebat sudah ditolak?', 'SuRIA dibayar kemudian oleh TNB kepada anda. Sebut harga patut menunjukkan harga sebelum rebat.']
          ],
          sources: [SRC.tnbSuria.ms, SRC.seda.ms]
        }
      ],
      qa: [['Apa yang diperlukan untuk sebut harga?', 'Bil TNB terkini, alamat anda, serta gambar bumbung dan suis utama. Hantar melalui WhatsApp.']]
    },
    zh: {
      title: '马来西亚住宅太阳能的价格由什么决定？ | Eternalgy',
      desc: '电费一样的两户人家，报价可能不同。了解影响太阳能价格的因素，以及怎样公平地比较报价。',
      h1: '马来西亚住宅太阳能的价格由什么决定？',
      answer: '主要看系统大小，其次是屋顶、供电类型、品牌，以及要不要加电池。我们看过 TNB 电费单和屋顶才报价，因为没有这些资料的价格只是猜测。SuRIA 回扣最高可以拿回 RM3,000。',
      sections: [
        {
          h: '什么会影响价格',
          rows: [
            ['大小', '板越多越贵，但不是按比例增加：不管多大，都需要申请和布线。'],
            ['屋顶', '高度、斜度、瓦片还是金属，以及是否要先维修。'],
            ['供电', '从单相改成三相，是另外一项工程。'],
            ['遮阴', '有遮阴的屋顶，部分板可能需要微型逆变器。'],
            ['电池', '提供后备电源和晚上用电。大多数家庭不需要电池也能省钱。']
          ]
        },
        {
          h: '怎样比较两份报价',
          rows: [
            ['大小一样吗？', '同时看 kWp（太阳能板）和 kWac（逆变器）。'],
            ['什么型号？', '太阳能板和逆变器都要写明型号，不能只写品牌。'],
            ['保修多久？', '太阳能板、逆变器、安装工艺和屋顶漏水，各多少年。'],
            ['节省怎么算？', '问清楚假设了多少白天用电和日照，有没有把用不完的抵扣额也算进去。'],
            ['回扣已经扣掉了吗？', 'SuRIA 是之后由 TNB 发给您的，报价应该列出回扣前的价格。']
          ],
          sources: [SRC.tnbSuria.zh, SRC.seda.zh]
        }
      ],
      qa: [['索取报价需要什么资料？', '最近的 TNB 电费单、地址，以及屋顶和总开关的照片。用 WhatsApp 发给我们就可以。']]
    }
  },
  {
    slug: 'best-state-for-solar', related: ['solar-cloudy-monsoon', 'solar-size-limit', 'solar-for-rm500-bill', 'solar-credit-rollover'],
    en: {
      title: 'Which Malaysian State Is Best for Solar? 12 Compared | Eternalgy',
      desc: 'Kedah comes first of the 12 places we compared in Peninsular Malaysia, Johor last, with a 16% gap. See yearly output and the seasonal drop for each.',
      h1: 'Which state in Malaysia is best for solar?',
      answer: 'Of the 12 cities we compared in Peninsular Malaysia, Alor Setar in Kedah makes the most: about 1,489 kWh a year for every kWp. Johor Bahru makes the least, about 1,280. Alor Setar is 16% ahead, but solar works in every state.',
      sections: [
        {
          h: 'All 12, from most to least',
          head: ['State (city measured)', 'kWh a year per kWp', 'Weakest month, below the best'],
          rows: sunRows('en'),
          note: 'Global Solar Atlas, long-term average, one city per state. Figures collected 23 December 2026. Sabah and Sarawak are not included.',
          links: [['Global Solar Atlas', 'https://globalsolaratlas.info/']]
        },
        {
          h: 'What the table doesn\'t tell you',
          p: ['More sun means you can buy a smaller system, not that you must buy a big one. Ten panels in Johor do the work of about nine in Kedah.', 'The east coast has strong yearly totals but a deep monsoon drop. Credit can\'t move between months, so that drop shows up on your bill.']
        }
      ]
    },
    ms: {
      title: 'Negeri Mana Paling Sesuai untuk Solar? 12 Dibandingkan | Eternalgy',
      desc: 'Kedah di tempat pertama antara 12 lokasi yang kami bandingkan di Semenanjung, Johor terakhir, dengan beza 16%. Lihat penjanaan setahun dan penurunan bermusim bagi setiap lokasi.',
      h1: 'Negeri mana paling sesuai untuk solar?',
      answer: 'Antara 12 bandar yang kami bandingkan di Semenanjung Malaysia, Alor Setar di Kedah menjana paling banyak: kira-kira 1,489 kWh setahun bagi setiap kWp. Johor Bahru paling rendah, kira-kira 1,280. Alor Setar 16% lebih tinggi, tetapi solar berkesan di semua negeri.',
      sections: [
        {
          h: 'Kesemua 12, dari tertinggi ke terendah',
          head: ['Negeri (bandar yang diukur)', 'kWh setahun bagi setiap kWp', 'Bulan terendah, di bawah bulan terbaik'],
          rows: sunRows('ms'),
          note: 'Global Solar Atlas, purata jangka panjang, satu bandar bagi setiap negeri. Angka dikumpul pada 23 Disember 2026. Sabah dan Sarawak tidak termasuk.',
          links: [['Global Solar Atlas', 'https://globalsolaratlas.info/']]
        },
        {
          h: 'Apa yang tidak ditunjukkan oleh jadual ini',
          p: ['Lebih banyak cahaya matahari bermakna anda boleh membeli sistem yang lebih kecil, bukannya mesti membeli yang besar. Sepuluh panel di Johor menjana sama banyak dengan kira-kira sembilan panel di Kedah.', 'Jumlah setahun di pantai timur tinggi, tetapi turun banyak semasa monsun. Kredit tidak boleh dibawa ke bulan berikutnya, jadi penurunan itu kelihatan pada bil anda.']
        }
      ]
    },
    zh: {
      title: '马来西亚哪个州最适合太阳能？12 地比较 | Eternalgy',
      desc: '在我们比较的 12 个西马地点中，吉打第一，柔佛最后，相差 16%。查看每个州属的全年发电量和季节降幅。',
      h1: '马来西亚哪个州最适合太阳能？',
      answer: '在我们比较的 12 个西马城市中，吉打的亚罗士打发电最多：每 kWp 每年约 1,489 度。新山最少，约 1,280 度。亚罗士打高出 16%，但每个州属都适合装太阳能。',
      sections: [
        {
          h: '12 个地点，从高到低',
          head: ['州属（测量城市）', '每 kWp 每年度数', '最弱月份比最好月份低'],
          rows: sunRows('zh'),
          note: 'Global Solar Atlas 长期平均值，每州一个城市。数据收集于 2026 年 12 月 23 日，不包括沙巴和砂拉越。',
          links: [['Global Solar Atlas', 'https://globalsolaratlas.info/']]
        },
        {
          h: '表格没有告诉您的事',
          p: ['阳光多，代表可以装小一点，不是一定要装大。在柔佛的 10 片板，发电量约等于吉打的 9 片。', '东海岸全年总量高，但季候风期间下降很多。抵扣额不能跨月使用，所以这个降幅会反映在电费单上。']
        }
      ]
    }
  },
  {
    slug: 'solar-roof-leak', related: ['check-solar-company', 'solar-price-malaysia', 'solar-cloudy-monsoon', 'what-is-solar-atap'],
    en: {
      title: 'Will Solar Panels Make My Roof Leak? | Eternalgy',
      desc: 'A roof can leak if brackets are fitted or sealed badly. What to check before installation, what to ask your installer, and what our leak cover includes.',
      h1: 'Will solar panels make my roof leak?',
      answer: 'They can, if the brackets are fitted or sealed badly. Done properly, they shouldn\'t. Ask who does the roof work and what the leak warranty covers. We use our own team and give 1 year of roof leak cover and 3 years on workmanship.',
      sections: [
        {
          h: 'Before the panels go on',
          rows: [
            ['Repair first', 'If the roof is old, cracked or already leaking, fix it before installation. Taking panels off later costs more.'],
            ['Take photos', 'Photos of the roof and the ceiling below, before and after, settle most arguments.'],
            ['Ask about your roof warranty', 'Some roof makers have rules about who may drill or walk on the roof. Check yours.']
          ]
        },
        {
          h: 'Questions for any installer',
          rows: [
            ['Who climbs the roof?', 'Their own team or a subcontractor, and who you call if it leaks.'],
            ['How is each hole sealed?', 'On a tile roof, brackets normally fix to the timber or steel under the tiles, not to the tiles themselves.'],
            ['What does the warranty say?', 'Ask for the leak cover in writing, in years.']
          ]
        }
      ],
      qa: [['What should I do if my roof leaks after installation?', 'Take a photo or video, note the date and WhatsApp your installer. Don\'t climb up or move the panels yourself: they are live in daylight.']]
    },
    ms: {
      title: 'Adakah Panel Solar Menyebabkan Bumbung Bocor? | Eternalgy',
      desc: 'Bumbung boleh bocor jika pendakap dipasang atau dikedap dengan tidak betul. Apa yang perlu diperiksa, soalan untuk pemasang, dan apa yang dilindungi waranti kebocoran kami.',
      h1: 'Adakah panel solar menyebabkan bumbung bocor?',
      answer: 'Boleh, jika pendakap dipasang atau dikedap dengan tidak betul. Jika dipasang dengan baik, bumbung tidak sepatutnya bocor. Tanya siapa yang membuat kerja bumbung dan apa yang dilindungi oleh waranti kebocoran. Kami menggunakan pasukan sendiri dan memberi 1 tahun perlindungan kebocoran bumbung serta 3 tahun untuk kerja pemasangan.',
      sections: [
        {
          h: 'Sebelum panel dipasang',
          rows: [
            ['Baiki dahulu', 'Jika bumbung sudah lama, retak atau bocor, baiki sebelum pemasangan. Menanggalkan panel kemudian lebih mahal.'],
            ['Ambil gambar', 'Gambar bumbung dan siling di bawahnya, sebelum dan selepas, menyelesaikan kebanyakan pertikaian.'],
            ['Semak waranti bumbung', 'Sesetengah pengeluar bumbung menetapkan siapa yang boleh menebuk atau memijak bumbung. Semak waranti anda.']
          ]
        },
        {
          h: 'Soalan untuk mana-mana pemasang',
          rows: [
            ['Siapa yang naik ke bumbung?', 'Pasukan sendiri atau subkontraktor, dan siapa yang perlu dihubungi jika bocor.'],
            ['Bagaimana setiap lubang dikedap?', 'Pada bumbung genting, pendakap biasanya dipasang pada kayu atau besi di bawah genting, bukan pada genting itu sendiri.'],
            ['Apa kandungan waranti?', 'Minta perlindungan kebocoran secara bertulis, dengan tempoh dalam tahun.']
          ]
        }
      ],
      qa: [['Apa perlu dibuat jika bumbung bocor selepas pemasangan?', 'Ambil gambar atau video, catat tarikh dan WhatsApp pemasang anda. Jangan naik atau mengalihkan panel sendiri: panel mempunyai arus elektrik pada waktu siang.']]
    },
    zh: {
      title: '装太阳能板会导致屋顶漏水吗？ | Eternalgy',
      desc: '支架安装或密封不当，屋顶就可能漏水。安装前要检查什么、要问安装商什么，以及我们的漏水保障。',
      h1: '装太阳能板会导致屋顶漏水吗？',
      answer: '如果支架装得不好或密封不当，就可能漏水。做得好就不应该漏。请问清楚屋顶工程由谁做、漏水保修包括什么。我们用自己的团队，提供 1 年屋顶漏水保障和 3 年安装工艺保修。',
      sections: [
        {
          h: '装板之前',
          rows: [
            ['先维修', '屋顶老旧、有裂缝或已经漏水，先修好再装。以后拆板再修更贵。'],
            ['拍照', '安装前后都拍下屋顶和下面的天花板，大部分争议都能说清楚。'],
            ['查看屋顶保修', '有些屋顶厂商规定谁可以在屋顶钻孔或行走，请查看您的保修条款。']
          ]
        },
        {
          h: '应该问安装商的问题',
          rows: [
            ['谁上屋顶？', '是自己的团队还是分包商，漏水时找谁。'],
            ['每个孔怎么密封？', '瓦片屋顶的支架通常固定在瓦片下面的木梁或钢架上，不是固定在瓦片上。'],
            ['保修写了什么？', '要求以书面写明漏水保障，以及多少年。']
          ]
        }
      ],
      qa: [['安装后屋顶漏水怎么办？', '拍照或录影，记下日期，WhatsApp 您的安装商。不要自己爬上去或移动太阳能板：白天板上有电。']]
    }
  },
  {
    slug: 'solar-cloudy-monsoon', related: ['best-state-for-solar', 'solar-credit-rollover', 'solar-size-limit', 'solar-for-rm500-bill'],
    en: {
      title: 'Do Solar Panels Work on Cloudy Days and in the Monsoon? | Eternalgy',
      desc: 'Yes, but they make less. In Kota Bharu, December is about 36% below the best month; in Shah Alam only 19%. What that means for your bill.',
      h1: 'Do solar panels work on cloudy days and in the monsoon?',
      answer: 'Yes, but they make less. Panels use light, not heat. In Kota Bharu, December output is about 36% below March. In Shah Alam the gap is only 19%. Ask your installer for all 12 months, not one average.',
      sections: [
        {
          h: 'Best and weakest months, for 10 kWp',
          head: ['City', 'Best month', 'Weakest month'],
          rows: [['Shah Alam', '1,247 kWh, March', '1,009 kWh, December'], ['Johor Bahru', '1,214 kWh, March', '977 kWh, November'], ['George Town', '1,389 kWh, March', '1,077 kWh, June'], ['Kuantan', '1,402 kWh, March', '937 kWh, December'], ['Kota Bharu', '1,444 kWh, March', '925 kWh, December']],
          note: 'Global Solar Atlas, long-term average. Figures collected 23 December 2026. One bad week can be far lower than these averages.',
          links: [['Global Solar Atlas', 'https://globalsolaratlas.info/']]
        },
        {
          h: 'What to expect on your bill',
          p: ['Your bill rises in the wet months, even when nothing is broken. Judge the saving over a full year.', 'A home battery won\'t fix this. It moves power from day to night, not from March to December.']
        }
      ],
      qa: [['Does rain clean the panels?', 'It washes off light dust. Bird droppings, leaves and oily dirt can stay, so have the panels checked if output drops when the weather hasn\'t changed.']]
    },
    ms: {
      title: 'Adakah Solar Berfungsi Semasa Mendung dan Monsun? | Eternalgy',
      desc: 'Ya, tetapi kurang. Di Kota Bharu, Disember kira-kira 36% di bawah bulan terbaik; di Shah Alam hanya 19%. Lihat kesannya pada bil anda.',
      h1: 'Adakah panel solar berfungsi semasa mendung dan musim monsun?',
      answer: 'Ya, tetapi penjanaannya berkurang. Panel menggunakan cahaya, bukan haba. Di Kota Bharu, penjanaan Disember kira-kira 36% di bawah Mac. Di Shah Alam, bezanya hanya 19%. Minta angka untuk kesemua 12 bulan daripada pemasang, bukan satu purata.',
      sections: [
        {
          h: 'Bulan terbaik dan terendah, bagi 10 kWp',
          head: ['Bandar', 'Bulan terbaik', 'Bulan terendah'],
          rows: [['Shah Alam', '1,247 kWh, Mac', '1,009 kWh, Disember'], ['Johor Bahru', '1,214 kWh, Mac', '977 kWh, November'], ['George Town', '1,389 kWh, Mac', '1,077 kWh, Jun'], ['Kuantan', '1,402 kWh, Mac', '937 kWh, Disember'], ['Kota Bharu', '1,444 kWh, Mac', '925 kWh, Disember']],
          note: 'Global Solar Atlas, purata jangka panjang. Angka dikumpul pada 23 Disember 2026. Penjanaan dalam seminggu cuaca buruk boleh jadi jauh lebih rendah daripada purata ini.',
          links: [['Global Solar Atlas', 'https://globalsolaratlas.info/']]
        },
        {
          h: 'Apa yang akan kelihatan pada bil',
          p: ['Bil anda naik pada bulan-bulan hujan walaupun tiada kerosakan. Nilaikan penjimatan untuk setahun penuh.', 'Bateri rumah tidak menyelesaikan perkara ini. Bateri memindahkan tenaga dari siang ke malam, bukan dari Mac ke Disember.']
        }
      ],
      qa: [['Adakah hujan membersihkan panel?', 'Hujan membasuh habuk ringan. Najis burung, daun dan kotoran berminyak boleh kekal, jadi minta panel diperiksa jika penjanaan turun sedangkan cuaca tidak berubah.']]
    },
    zh: {
      title: '阴天和季候风期间，太阳能还能发电吗？ | Eternalgy',
      desc: '可以，但会减少。哥打峇鲁十二月比最好的月份低约 36%，莎阿南只低 19%。看看这对电费有什么影响。',
      h1: '阴天和季候风期间，太阳能还能发电吗？',
      answer: '可以，但会减少。太阳能板靠光线发电，不是靠热量。哥打峇鲁十二月的发电量比三月低约 36%，莎阿南只低 19%。请安装商给您全部 12 个月的数据，而不是一个平均数。',
      sections: [
        {
          h: '10 kWp 系统的最好和最弱月份',
          head: ['城市', '最好的月份', '最弱的月份'],
          rows: [['莎阿南', '三月，1,247 度', '十二月，1,009 度'], ['新山', '三月，1,214 度', '十一月，977 度'], ['乔治市', '三月，1,389 度', '六月，1,077 度'], ['关丹', '三月，1,402 度', '十二月，937 度'], ['哥打峇鲁', '三月，1,444 度', '十二月，925 度']],
          note: 'Global Solar Atlas 长期平均值，数据收集于 2026 年 12 月 23 日。天气特别差的一周，可能远低于这些平均值。',
          links: [['Global Solar Atlas', 'https://globalsolaratlas.info/']]
        },
        {
          h: '电费单会怎样',
          p: ['雨季的电费会高一些，不代表系统坏了。节省多少，要看全年。', '家用电池解决不了这个问题。它把白天的电留到晚上，不是把三月的电留到十二月。']
        }
      ],
      qa: [['下雨会把太阳能板洗干净吗？', '雨水能冲走轻微灰尘。鸟粪、树叶和油污可能留下来，所以如果天气没变而发电量下降，就应该检查太阳能板。']]
    }
  }
];

module.exports = { ANSWERS: ANSWERS.concat(require('./answers-business'), require('./answers-more'), require('./answers-care')) };
