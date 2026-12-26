// More answer pages: strata, factories, washing, panel life, low output, warranty and the 2027 TNB bill.
const { SRC } = require('./guide-sources');

const CHECKED = '2026-12-25';

module.exports = [
  {
    slug: 'tnb-bill-2027', checked: CHECKED, related: ['solar-for-rm500-bill', 'solar-credit-rollover', 'suria-rebate', 'what-is-solar-atap'],
    en: {
      title: 'TNB Bill From January 2027: What Changes? | Eternalgy',
      desc: 'From 1 January 2027 the monthly fuel adjustment (AFA) is set by customer group. What is confirmed, what is not announced yet, and what it means with solar.',
      h1: 'What changes on my TNB bill in January 2027?',
      answer: 'From 1 January 2027, the monthly fuel adjustment (AFA) in Peninsular Malaysia is set separately for four customer groups, and homes get the cheaper power first. The January rate and the new protection limit for homes were not announced yet on 25 December 2026.',
      sections: [
        {
          h: 'What we know, and what we don\'t',
          rows: [
            ['Confirmed', 'AFA is split into four groups from 1 January 2027. Homes are first in line for low-cost power.'],
            ['Ends 31 December 2026', 'The current protection: homes using 800 kWh a month or less are exempt from AFA.'],
            ['Decided, details to come', 'A new protection limit for homes. The ministry says it will announce it.'],
            ['Not announced', 'The AFA rate for January 2027. December 2026 was 3.79 sen per kWh.']
          ],
          sources: [SRC.segmentAfa.en, SRC.tnb800.en, SRC.afa.en]
        },
        {
          h: 'The four groups',
          head: ['Group', 'Who'],
          rows: [['Tier 1', 'Homes'], ['Tier 2', 'Businesses on low voltage'], ['Tier 3', 'Businesses on medium and high voltage'], ['Tier 4', 'Businesses on ultra high voltage']],
          sources: [SRC.segmentAfa.en]
        },
        {
          h: 'What it means if you have solar',
          p: ['AFA is charged on the power you buy from TNB. Solar you use yourself is power you don\'t buy, so no AFA is added to it.', 'Export credit can\'t pay for AFA. So if you are charged AFA and it goes up, using your solar in the daytime is worth more than exporting it.']
        }
      ],
      qa: [['Will my bill go up in January?', 'Nobody can say yet. It depends on the January AFA rate and the new protection limit for homes. We will update this page when they are announced.']]
    },
    ms: {
      title: 'Bil TNB Mulai Januari 2027: Apa yang Berubah? | Eternalgy',
      desc: 'Mulai 1 Januari 2027, pelarasan bahan api bulanan (AFA) ditetapkan mengikut kumpulan pengguna. Apa yang sudah disahkan, apa yang belum diumumkan, dan kesannya jika anda ada solar.',
      h1: 'Apa yang berubah pada bil TNB mulai Januari 2027?',
      answer: 'Mulai 1 Januari 2027, pelarasan bahan api bulanan (AFA) di Semenanjung Malaysia ditetapkan secara berasingan untuk empat kumpulan pengguna, dan rumah diberi keutamaan untuk elektrik kos rendah. Setakat 25 Disember 2026, kadar Januari dan had perlindungan baharu untuk rumah belum diumumkan.',
      sections: [
        {
          h: 'Apa yang sudah dan belum diketahui',
          rows: [
            ['Disahkan', 'AFA dibahagikan kepada empat kumpulan mulai 1 Januari 2027. Rumah mendapat keutamaan untuk elektrik kos rendah.'],
            ['Tamat 31 Disember 2026', 'Perlindungan semasa: rumah yang menggunakan 800 kWh sebulan atau kurang dikecualikan daripada AFA.'],
            ['Sudah diputuskan, butiran menyusul', 'Had perlindungan baharu untuk rumah. Menurut kementerian, had itu akan diumumkan.'],
            ['Belum diumumkan', 'Kadar AFA bagi Januari 2027. Kadar Disember 2026 ialah 3.79 sen setiap kWh.']
          ],
          sources: [SRC.segmentAfa.ms, SRC.tnb800.ms, SRC.afa.ms]
        },
        {
          h: 'Empat kumpulan pengguna',
          head: ['Kumpulan', 'Siapa'],
          rows: [['Tier 1', 'Rumah'], ['Tier 2', 'Perniagaan voltan rendah'], ['Tier 3', 'Perniagaan voltan sederhana dan tinggi'], ['Tier 4', 'Perniagaan voltan ultratinggi']],
          sources: [SRC.segmentAfa.ms]
        },
        {
          h: 'Kesannya jika anda ada solar',
          p: ['AFA dikenakan pada elektrik yang dibeli daripada TNB. Tenaga solar yang anda gunakan sendiri tidak dibeli, jadi tiada AFA dikenakan padanya.', 'Kredit eksport tidak boleh membayar AFA. Jadi jika anda dikenakan AFA dan kadarnya naik, menggunakan solar pada waktu siang lebih bernilai daripada mengeksportnya.']
        }
      ],
      qa: [['Adakah bil saya akan naik pada bulan Januari?', 'Belum dapat dipastikan. Ia bergantung pada kadar AFA Januari dan had perlindungan baharu untuk rumah. Kami akan mengemas kini halaman ini apabila kedua-duanya diumumkan.']]
    },
    zh: {
      title: '2027 年 1 月起 TNB 电费有什么改变？ | Eternalgy',
      desc: '2027 年 1 月 1 日起，每月燃料调整（AFA）按用户类别分开计算。哪些已经确定，哪些还没公布，装了太阳能又有什么影响。',
      h1: '2027 年 1 月起，TNB 电费单有什么改变？',
      answer: '2027 年 1 月 1 日起，马来西亚半岛的每月燃料调整（AFA）分四类用户计算，住宅优先使用低成本电力。截至 2026 年 12 月 25 日，1 月的费率和住宅的新保护门槛都还没有公布。',
      sections: [
        {
          h: '已知和未知',
          rows: [
            ['已确定', '2027 年 1 月 1 日起，AFA 分为四类。住宅优先获配低成本电力。'],
            ['2026 年 12 月 31 日结束', '现有保护：每月用电 800 度或以下的住宅，不必付 AFA。'],
            ['已决定，详情待公布', '住宅的新保护门槛。能源部表示会再公布。'],
            ['还没公布', '2027 年 1 月的 AFA 费率。2026 年 12 月是每度 3.79 仙。']
          ],
          sources: [SRC.segmentAfa.zh, SRC.tnb800.zh, SRC.afa.zh]
        },
        {
          h: '四类用户',
          head: ['类别', '对象'],
          rows: [['第 1 类', '住宅'], ['第 2 类', '低压商业用户'], ['第 3 类', '中压和高压商业用户'], ['第 4 类', '超高压商业用户']],
          sources: [SRC.segmentAfa.zh]
        },
        {
          h: '装了太阳能会怎样',
          p: ['AFA 按您向 TNB 买的电计算。自己用掉的太阳能电不是买来的，所以不会加 AFA。', '输出的抵扣额不能用来付 AFA。如果您需要付 AFA，AFA 越高，白天自己用太阳能就比输出更划算。']
        }
      ],
      qa: [['我 1 月的电费会涨吗？', '现在还不能确定，要看 1 月的 AFA 费率和住宅的新保护门槛。公布后我们会更新这个页面。']]
    }
  },
  {
    slug: 'solar-strata-condo', checked: '2026-12-26', related: ['what-is-solar-atap', 'solar-size-limit', 'check-solar-company', 'solar-roof-leak'],
    en: {
      title: 'Can I Install Solar on a Condo or Strata Home? | Eternalgy',
      desc: 'Condo and apartment owners usually can\'t, because the roof is shared. Strata landed homes sometimes can. What to check first, and who has to agree.',
      h1: 'Can I install solar if I live in a strata property?',
      answer: 'In a condo or apartment, usually not on your own: the roof is normally shared by all owners, so it isn\'t yours alone to use. In a strata landed home with its own TNB meter, it can be possible, but check who controls the roof and get written consent first.',
      sections: [
        {
          h: 'Which one are you?',
          head: ['Your home', 'Solar for your own unit'],
          rows: [
            ['Condo or apartment', 'Usually no. The roof is normally common property, shared by all owners.'],
            ['Strata landed home (gated terrace, semi-D, bungalow)', 'Sometimes. It depends on your strata plan, the by-laws and your management body.'],
            ['Landed home with an individual title', 'Yes, if the roof is suitable.']
          ],
          note: 'The Solar ATAP guidelines exclude multi-tenant premises and tenant sub-meters. They do not mention strata homes by name, so ask SEDA about your case before you pay.',
          sources: [SRC.sedaGuide.en, SRC.sedaFaq.en]
        },
        {
          h: 'Three things to check',
          rows: [
            ['Your meter', 'Do you have your own TNB account? Solar ATAP connects behind your own meter.'],
            ['Your strata plan', 'It shows whether the roof belongs to your unit or to everyone.'],
            ['Your management body', 'Ask the JMB or MC for its rules on roof work, and get the consent in writing before you pay a deposit.']
          ]
        },
        {
          h: 'What the strata by-laws say',
          rows: [
            ['Changing how the outside looks', 'You need written approval from the management first (by-law 11).'],
            ['Fixing something outside your unit', 'You need written approval first if it changes how the building looks or goes onto shared property. Balconies and terraces count (by-law 29).'],
            ['Using shared property for yourself', 'The management may allow it for a set time, through a written agreement with you (by-law 4).']
          ],
          note: 'These are the standard by-laws in the 2015 strata regulations. They do not mention solar by name. Your building can add its own by-laws, so ask for a copy.',
          sources: [SRC.strataRules.en]
        },
        {
          h: 'Solar for the shared areas',
          p: ['A management body can ask about solar for lifts, lighting and pumps, on the building\'s own TNB account. Whether that account qualifies has to be checked case by case.']
        }
      ],
      qa: [['Can I hang panels on my balcony?', 'We don\'t advise it. The outside of the building is usually shared property, loose panels are dangerous at height, and any system connected to your wiring still has to follow the electricity rules.']]
    },
    ms: {
      title: 'Bolehkah Pasang Solar di Kondo atau Rumah Strata? | Eternalgy',
      desc: 'Pemilik kondo dan pangsapuri biasanya tidak boleh kerana bumbung dikongsi. Rumah strata bertanah kadangkala boleh. Apa yang perlu disemak, dan siapa yang perlu bersetuju.',
      h1: 'Bolehkah saya memasang solar di hartanah strata?',
      answer: 'Di kondo atau pangsapuri, biasanya tidak boleh untuk unit anda sendiri: bumbung biasanya dikongsi oleh semua pemilik, jadi ia bukan milik anda seorang. Bagi rumah strata bertanah yang mempunyai meter TNB sendiri, pemasangan mungkin boleh dibuat, tetapi semak siapa yang berkuasa ke atas bumbung dan dapatkan kebenaran bertulis dahulu.',
      sections: [
        {
          h: 'Anda yang mana satu?',
          head: ['Rumah anda', 'Solar untuk unit sendiri'],
          rows: [
            ['Kondo atau pangsapuri', 'Biasanya tidak. Bumbung ialah harta bersama yang dikongsi semua pemilik.'],
            ['Rumah strata bertanah (teres berpagar, semi-D, banglo)', 'Kadangkala boleh. Bergantung pada pelan strata, undang-undang kecil dan badan pengurusan.'],
            ['Rumah bertanah dengan geran individu', 'Boleh, jika bumbungnya sesuai.']
          ],
          note: 'Garis panduan Solar ATAP mengecualikan premis berbilang penyewa dan submeter penyewa. Rumah strata tidak disebut secara khusus, jadi tanya SEDA tentang kes anda sebelum membayar.',
          sources: [SRC.sedaGuide.ms, SRC.sedaFaq.ms]
        },
        {
          h: 'Tiga perkara untuk disemak',
          rows: [
            ['Meter anda', 'Adakah anda mempunyai akaun TNB sendiri? Solar ATAP disambung selepas meter anda sendiri.'],
            ['Pelan strata', 'Ia menunjukkan sama ada bumbung milik unit anda atau milik bersama.'],
            ['Badan pengurusan', 'Tanya JMB atau MC tentang peraturan kerja bumbung, dan dapatkan kebenaran bertulis sebelum membayar deposit.']
          ]
        },
        {
          h: 'Apa kata undang-undang kecil strata',
          rows: [
            ['Mengubah rupa luaran', 'Anda perlukan kelulusan bertulis daripada pihak pengurusan terlebih dahulu (undang-undang kecil 11).'],
            ['Memasang sesuatu di luar unit', 'Kelulusan bertulis diperlukan terlebih dahulu jika ia mengubah rupa bangunan atau memasuki kawasan harta bersama. Ini termasuk balkoni dan teres (undang-undang kecil 29).'],
            ['Menggunakan harta bersama untuk kegunaan sendiri', 'Pihak pengurusan boleh membenarkannya untuk tempoh tertentu, melalui perjanjian bertulis dengan anda (undang-undang kecil 4).']
          ],
          note: 'Ini undang-undang kecil standard dalam peraturan strata 2015. Solar tidak disebut secara khusus. Bangunan anda boleh menambah undang-undang kecil sendiri, jadi minta satu salinan.',
          sources: [SRC.strataRules.ms]
        },
        {
          h: 'Solar untuk kawasan bersama',
          p: ['Badan pengurusan boleh bertanya tentang solar untuk lif, lampu dan pam, menggunakan akaun TNB bangunan itu sendiri. Kelayakan akaun tersebut perlu disemak kes demi kes.']
        }
      ],
      qa: [['Bolehkah saya menggantung panel di balkoni?', 'Kami tidak menggalakkannya. Bahagian luar bangunan biasanya harta bersama, panel yang longgar berbahaya di tempat tinggi, dan sistem yang disambung ke pendawaian anda tetap tertakluk kepada peraturan elektrik.']]
    },
    zh: {
      title: '公寓或分层地契房屋可以装太阳能吗？ | Eternalgy',
      desc: '公寓业主通常不可以自己装，因为屋顶是共有的。分层地契的有地住宅有时可以。先查什么、要谁同意，一次说清楚。',
      h1: '住在分层地契（strata）产业，可以装太阳能吗？',
      answer: '公寓通常不可以自己装：屋顶一般是全体业主共有的，不能由您一个人决定使用。如果是分层地契的有地住宅，并且有自己的 TNB 电表，就有可能，但要先查清楚屋顶由谁管，并取得书面同意。',
      sections: [
        {
          h: '您属于哪一种？',
          head: ['您的房子', '为自己的单位装太阳能'],
          rows: [
            ['公寓', '通常不可以。屋顶是全体业主共有的产业。'],
            ['分层地契的有地住宅（围篱排屋、半独立、独立式）', '有时可以，要看分层图则、附则和管理机构。'],
            ['个别地契的有地住宅', '屋顶适合就可以。']
          ],
          note: 'Solar ATAP 指南排除多租户产业和租户分电表，但没有特别提到分层地契住宅。付款之前，请先向 SEDA 查询您的情况。',
          sources: [SRC.sedaGuide.zh, SRC.sedaFaq.zh]
        },
        {
          h: '三件要先查的事',
          rows: [
            ['电表', '您有自己的 TNB 户口吗？Solar ATAP 是接在您自己电表后面的。'],
            ['分层图则', '上面会显示屋顶属于您的单位，还是大家共有。'],
            ['管理机构', '向 JMB 或 MC 询问屋顶工程的规定，付订金之前先拿到书面同意。']
          ]
        },
        {
          h: '分层附则怎么说',
          rows: [
            ['改变外观', '必须先取得管理机构的书面批准（附则第 11 条）。'],
            ['在单位外面安装东西', '如果会改变建筑外观，或占用共有产业，必须先取得书面批准。阳台和露台也算在内（附则第 29 条）。'],
            ['私人使用共有产业', '管理机构可以和您签书面协议，让您在指定期限内使用（附则第 4 条）。']
          ],
          note: '以上是 2015 年分层管理条例里的标准附则，没有特别提到太阳能。您的大楼可以另外增加附则，请向管理机构索取一份。',
          sources: [SRC.strataRules.zh]
        },
        {
          h: '共用设施的太阳能',
          p: ['管理机构可以询问用大楼本身的 TNB 户口，为电梯、照明和水泵装太阳能。这个户口是否符合资格，须按个案核查。']
        }
      ],
      qa: [['可以在阳台挂太阳能板吗？', '我们不建议。建筑物外墙通常是共有产业，高处的板松脱很危险，而且接到家里电线的系统同样要遵守电力条例。']]
    }
  },
  {
    slug: 'solar-factory-downtime', checked: CHECKED, related: ['factory-roof-strength', 'atap-or-selco', 'gita-solar-2027', 'solar-size-limit'],
    en: {
      title: 'Will Solar Installation Stop My Factory? | Eternalgy',
      desc: 'Most of the work happens on the roof while you keep running. Plan a power cut for the connection to your switchboard. How to plan it around production.',
      h1: 'Will installing solar stop my factory\'s production?',
      answer: 'Not for most of the job. Panels, rails and cables go up while the factory runs. The power has to go off when the system is connected to your main switchboard. Agree on the date and the number of hours in writing, and plan it for a rest day.',
      sections: [
        {
          h: 'What happens when',
          head: ['Stage', 'Is your power off?'],
          rows: [
            ['Survey, design and approvals', 'No'],
            ['Mounting, panels and cables on the roof', 'No. Areas below the work may need to be kept clear.'],
            ['Connection to your main switchboard', 'Yes, for a planned period'],
            ['Testing and start-up', 'Short interruptions are possible']
          ]
        },
        {
          h: 'Settle these before you sign',
          rows: [
            ['Hours without power', 'The number depends on your switchboard. Ask for it after the site survey, not before.'],
            ['Critical loads', 'List the chillers, servers and machines that can\'t stop, and decide who supplies a generator.'],
            ['TNB\'s part', 'If TNB has to do work or switch off the supply, its schedule decides the date.'],
            ['Roof access', 'Agree on lifting times, safety zones and dust control over production lines.']
          ]
        },
        {
          h: 'What the rules ask for',
          p: ['A business system above 72 kW needs a TNB connection study before Solar ATAP approval. Installation, testing and commissioning must be done by registered electrical contractors and competent persons.'],
          sources: [SRC.sedaGuide.en, SRC.selco.en]
        }
      ],
      qa: [['Does solar keep my factory running in a blackout?', 'Not by itself. A normal grid-connected system switches off when TNB\'s supply fails, to protect people working on the lines. Backup needs a battery or generator designed for it.']]
    },
    ms: {
      title: 'Adakah Pemasangan Solar Akan Menghentikan Kilang? | Eternalgy',
      desc: 'Kebanyakan kerja dibuat di atas bumbung ketika kilang beroperasi. Bekalan elektrik perlu diputuskan semasa sambungan ke papan suis utama. Cara merancangnya mengikut pengeluaran.',
      h1: 'Adakah pemasangan solar akan menghentikan pengeluaran kilang saya?',
      answer: 'Tidak bagi kebanyakan kerja. Panel, rel dan kabel dipasang ketika kilang beroperasi. Bekalan elektrik perlu diputuskan semasa sistem disambung ke papan suis utama. Persetujui tarikh dan jumlah jam secara bertulis, dan rancang pada hari rehat kilang.',
      sections: [
        {
          h: 'Apa yang berlaku pada setiap peringkat',
          head: ['Peringkat', 'Adakah bekalan diputuskan?'],
          rows: [
            ['Tinjauan, reka bentuk dan kelulusan', 'Tidak'],
            ['Pemasangan rel, panel dan kabel di bumbung', 'Tidak. Kawasan di bawah tapak kerja mungkin perlu dikosongkan.'],
            ['Sambungan ke papan suis utama', 'Ya, untuk tempoh yang dirancang'],
            ['Ujian dan permulaan operasi', 'Gangguan singkat mungkin berlaku']
          ]
        },
        {
          h: 'Tetapkan sebelum menandatangani kontrak',
          rows: [
            ['Jumlah jam tanpa elektrik', 'Bergantung pada papan suis anda. Minta jumlah jamnya selepas tinjauan tapak, bukan sebelum.'],
            ['Beban kritikal', 'Senaraikan mesin penyejuk, pelayan dan mesin yang tidak boleh berhenti, dan tentukan siapa yang menyediakan penjana.'],
            ['Kerja TNB', 'Jika TNB perlu menjalankan kerja atau memutuskan bekalan, jadual TNB menentukan tarikh.'],
            ['Akses bumbung', 'Persetujui waktu kerja mengangkat, zon keselamatan dan kawalan habuk di atas talian pengeluaran.']
          ]
        },
        {
          h: 'Apa yang ditetapkan oleh peraturan',
          p: ['Sistem solar perniagaan melebihi 72 kW memerlukan kajian sambungan TNB sebelum kelulusan Solar ATAP. Pemasangan, ujian dan pentauliahan mesti dibuat oleh kontraktor elektrik berdaftar dan orang kompeten.'],
          sources: [SRC.sedaGuide.ms, SRC.selco.ms]
        }
      ],
      qa: [['Bolehkah solar menghidupkan kilang ketika bekalan terputus?', 'Tidak dengan sendirinya. Sistem biasa yang bersambung ke grid akan berhenti secara automatik apabila bekalan TNB terputus, demi keselamatan pekerja talian elektrik. Bekalan sandaran memerlukan bateri atau penjana yang direka untuk tujuan itu.']]
    },
    zh: {
      title: '安装太阳能会让工厂停产吗？ | Eternalgy',
      desc: '大部分工程在屋顶进行，工厂照常运作。接到总配电盘时需要断电。怎样配合生产安排时间。',
      h1: '安装太阳能，工厂需要停产吗？',
      answer: '大部分时间不需要。装支架、太阳能板和电缆时，工厂可以照常运作。系统接到总配电盘时才必须断电。请以书面定好日期和断电时数，并安排在工厂休息日。',
      sections: [
        {
          h: '每个阶段会怎样',
          head: ['阶段', '需要断电吗？'],
          rows: [
            ['勘察、设计和审批', '不需要'],
            ['屋顶装支架、板和电缆', '不需要。施工位置下方可能要清空。'],
            ['接到总配电盘', '需要，在预定时段内'],
            ['测试和启用', '可能有短暂停电']
          ]
        },
        {
          h: '签约前先谈好',
          rows: [
            ['断电时数', '要看您的配电盘。勘察之后才问这个时数，不要在勘察前问。'],
            ['不能停的设备', '列出不能停的冷却机、服务器和机器，并决定由谁提供发电机。'],
            ['TNB 的部分', '如果需要 TNB 施工或关闭供电，日期要看 TNB 的安排。'],
            ['屋顶出入', '谈好吊装时间、安全范围，以及生产线上方的防尘措施。']
          ]
        },
        {
          h: '条例的要求',
          p: ['商业系统超过 72 kW，须先通过 TNB 接驳评估，才能获得 Solar ATAP 批准。安装、测试和调试必须由注册电气承包商和合格人员进行。'],
          sources: [SRC.sedaGuide.zh, SRC.selco.zh]
        }
      ],
      qa: [['停电时，太阳能可以让工厂继续运作吗？', '单靠太阳能不行。一般并网系统在 TNB 断电时会自动关闭，以保护维修电线的人员。要有备用电源，需要专门设计的电池或发电机。']]
    }
  },
  {
    slug: 'factory-roof-strength', checked: CHECKED, related: ['solar-factory-downtime', 'solar-roof-leak', 'atap-or-selco', 'solar-size-limit'],
    en: {
      title: 'Is My Factory Roof Strong Enough for Solar? | Eternalgy',
      desc: 'Panels alone weigh about 11 to 12.4 kg per square metre. Why a professional engineer has to check the roof, and which papers to prepare.',
      h1: 'Is my factory roof strong enough for solar?',
      answer: 'Only a structural check can answer that. Panels alone weigh about 11 to 12.4 kg for each square metre, before rails and clamps. A professional engineer compares the total with what your roof was designed to carry, and wind lifting the panels matters too.',
      sections: [
        {
          h: 'What the panels weigh',
          head: ['Panel', 'Weight', 'Per square metre'],
          rows: [['Single glass, 595 to 615 W', '30.6 kg', 'About 10.9 kg'], ['Double glass, 590 to 610 W', '34.6 kg', 'About 12.4 kg']],
          note: 'Two Jinko Tiger Neo panels, each 2,465 by 1,134 mm. Rails, clamps, cables and walkways add more. Weight per square metre is our own calculation from the data sheets.',
          sources: [SRC.jinkoSingle.en, SRC.jinkoDouble.en]
        },
        {
          h: 'What the engineer looks at',
          rows: [
            ['The original design', 'Structural drawings show the load the roof was designed for.'],
            ['Today\'s condition', 'Rust, bent purlins, leaks and old repairs.'],
            ['What is already up there', 'Ducts, fans, water tanks and hanging services.'],
            ['Wind', 'Wind can lift panels, most of all at edges and corners.']
          ]
        },
        {
          h: 'The rule',
          p: ['Under Solar ATAP, the structure that holds the panels must be certified under the Registration of Engineers Act 1967 and the Architects Act 1967, and endorsed civil and structural drawings go in with the application.'],
          sources: [SRC.sedaGuide.en]
        }
      ],
      qa: [
        ['What if the roof is not strong enough?', 'The usual choices are to strengthen it, use only the stronger part, choose a lighter system or put panels over the car park. Solar ATAP allows solar car parks inside the same compound.'],
        ['I can\'t find the building drawings. What now?', 'Ask your local council or the original engineer for a copy. Without drawings, an engineer has to measure the structure on site, which takes longer.']
      ]
    },
    ms: {
      title: 'Adakah Bumbung Kilang Cukup Kuat untuk Solar? | Eternalgy',
      desc: 'Berat panel sahaja kira-kira 11 hingga 12.4 kg bagi setiap meter persegi. Sebab jurutera profesional perlu memeriksa bumbung, dan dokumen yang perlu disediakan.',
      h1: 'Adakah bumbung kilang saya cukup kuat untuk solar?',
      answer: 'Hanya pemeriksaan struktur boleh menjawabnya. Berat panel sahaja kira-kira 11 hingga 12.4 kg bagi setiap meter persegi, belum termasuk rel dan pengapit. Jurutera profesional membandingkan jumlah beban dengan beban reka bentuk bumbung anda, dan daya angkat angin juga penting.',
      sections: [
        {
          h: 'Berat panel',
          head: ['Panel', 'Berat', 'Setiap meter persegi'],
          rows: [['Satu lapisan kaca, 595 hingga 615 W', '30.6 kg', 'Kira-kira 10.9 kg'], ['Dua lapisan kaca, 590 hingga 610 W', '34.6 kg', 'Kira-kira 12.4 kg']],
          note: 'Dua panel Jinko Tiger Neo, setiap satu 2,465 x 1,134 mm. Rel, pengapit, kabel dan laluan penyelenggaraan menambah berat. Berat setiap meter persegi ialah kiraan kami daripada helaian data.',
          sources: [SRC.jinkoSingle.ms, SRC.jinkoDouble.ms]
        },
        {
          h: 'Apa yang diperiksa oleh jurutera',
          rows: [
            ['Reka bentuk asal', 'Lukisan struktur menunjukkan beban reka bentuk bumbung.'],
            ['Keadaan sekarang', 'Karat, purlin bengkok, kebocoran dan pembaikan lama.'],
            ['Apa yang sudah ada di atasnya', 'Saluran udara, kipas, tangki air dan kelengkapan yang tergantung.'],
            ['Angin', 'Angin boleh mengangkat panel, terutamanya di tepi dan sudut bumbung.']
          ]
        },
        {
          h: 'Peraturannya',
          p: ['Di bawah Solar ATAP, struktur yang menyokong panel mesti diperakui di bawah Akta Pendaftaran Jurutera 1967 dan Akta Arkitek 1967, dan lukisan sivil dan struktur yang disahkan dihantar bersama permohonan.'],
          sources: [SRC.sedaGuide.ms]
        }
      ],
      qa: [
        ['Bagaimana jika bumbung tidak cukup kuat?', 'Pilihan biasa ialah menguatkannya, menggunakan bahagian yang lebih kuat sahaja, memilih sistem yang lebih ringan atau memasang panel di atas tempat letak kereta. Solar ATAP membenarkan tempat letak kereta solar di dalam kawasan premis yang sama.'],
        ['Saya tidak menemui lukisan bangunan. Apa perlu dibuat?', 'Minta salinan daripada majlis tempatan atau jurutera asal. Tanpa lukisan, jurutera perlu mengukur struktur di tapak, dan ini mengambil masa lebih lama.']
      ]
    },
    zh: {
      title: '工厂屋顶承受得了太阳能板吗？ | Eternalgy',
      desc: '单是太阳能板，每平方米约重 11 至 12.4 公斤。为什么必须由专业工程师检查屋顶，要准备哪些文件。',
      h1: '工厂屋顶够不够坚固，可以装太阳能吗？',
      answer: '只有做了结构检查才知道。单是太阳能板，每平方米约重 11 至 12.4 公斤，还没算支架和夹具。专业工程师会把总重量和屋顶的设计承重比较，风把板掀起的力量也要计算。',
      sections: [
        {
          h: '太阳能板有多重',
          head: ['太阳能板', '重量', '每平方米'],
          rows: [['单玻，595 至 615 W', '30.6 公斤', '约 10.9 公斤'], ['双玻，590 至 610 W', '34.6 公斤', '约 12.4 公斤']],
          note: '以两款 Jinko Tiger Neo 为例，尺寸都是 2,465 x 1,134 毫米。支架、夹具、电缆和走道会再增加重量。每平方米重量由我们按规格书计算。',
          sources: [SRC.jinkoSingle.zh, SRC.jinkoDouble.zh]
        },
        {
          h: '工程师会看什么',
          rows: [
            ['原来的设计', '结构图会写明屋顶设计时的承重。'],
            ['现在的状况', '生锈、檩条变形、漏水和旧的维修。'],
            ['屋顶上已有的东西', '风管、风扇、水箱和吊挂的设备。'],
            ['风力', '风可能把板掀起，屋顶边缘和角落最明显。']
          ]
        },
        {
          h: '条例规定',
          p: ['在 Solar ATAP 计划下，固定太阳能板的结构必须按 1967 年工程师注册法令和 1967 年建筑师法令认证，申请时要附上经核签的土木与结构图。'],
          sources: [SRC.sedaGuide.zh]
        }
      ],
      qa: [
        ['屋顶不够坚固怎么办？', '常见的选择是加固、只用较坚固的部分、选较轻的系统，或把板装在停车场上方。Solar ATAP 允许在同一范围内建太阳能停车棚。'],
        ['找不到建筑图则怎么办？', '可以向市议会或原来的工程师索取副本。没有图则，工程师就要到现场测量结构，需要更长时间。']
      ]
    }
  }
];
