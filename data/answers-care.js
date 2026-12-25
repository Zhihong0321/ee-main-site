// Answer pages about looking after a system: washing, panel life, low output and warranty.
const { SRC } = require('./guide-sources');

const CHECKED = '2026-12-25';

module.exports = [
  {
    slug: 'washing-solar-panels', checked: CHECKED, related: ['solar-low-output', 'solar-panel-lifespan', 'solar-cloudy-monsoon', 'solar-roof-leak'],
    en: {
      title: 'Do I Need to Wash My Solar Panels? | Eternalgy',
      desc: 'What a Malaysian test measured on dirty panels, when cleaning is worth it, what rain leaves behind, and why you should not climb up yourself.',
      h1: 'Do I need to wash my solar panels?',
      answer: 'Sometimes. Rain washes loose dust off tilted panels, but bird droppings, leaves, moss and factory dust can stay. In one Malaysian test, dirty panels gave 4.53% less. Check your output first, and clean when it drops without a change in the weather.',
      sections: [
        {
          h: 'What tests have measured',
          rows: [
            ['Malaysia, 2018', 'On a building roof, dirty panels performed 4.53% worse than clean ones in the monthly test. The researchers suggested cleaning every two and a half months for the most output.'],
            ['Worldwide, 2022', 'Dirt costs about 3% to 5% of a year\'s output, according to the International Energy Agency\'s solar programme.'],
            ['What that means for you', 'Compare the output you would win back with the price of a wash. On a small home system, a wash that often may cost more than it returns.']
          ],
          sources: [SRC.utpDirt.en, SRC.ieaDirt.en]
        },
        {
          h: 'When cleaning is worth it',
          rows: [
            ['Bird droppings or leaves', 'They cover part of a panel for weeks. Rain may not move them.'],
            ['Nearly flat roofs', 'Water stays at the lower edge and leaves a line of dirt.'],
            ['Near a quarry, main road or factory', 'Dust and oily film build up faster.'],
            ['After a long dry spell', 'Check your app before you pay for a wash. The next rain may do it.']
          ]
        },
        {
          h: 'How to clean them safely',
          rows: [
            ['Don\'t climb up', 'Wet roofs are slippery, and panels make electricity whenever there is light.'],
            ['Use plain water and a soft brush', 'No pressure washer, no harsh detergent, no scraper. They can damage the glass coating and the seals.'],
            ['Early morning or evening', 'Cold water on hot glass is bad for it.'],
            ['Leave cracked panels alone', 'Don\'t wet them. Call your installer.']
          ]
        }
      ],
      qa: [['How do I know if dirt is the problem?', 'Compare this month with the same month last year in your app. If it is clearly lower and the weather was similar, have the panels looked at. We inspect the systems we look after every six months.']]
    },
    ms: {
      title: 'Perlukah Panel Solar Dibasuh? | Eternalgy',
      desc: 'Hasil ujian di Malaysia ke atas panel kotor. Bila pembersihan berbaloi, apa yang tidak hilang dengan hujan, dan sebab anda tidak patut naik ke bumbung sendiri.',
      h1: 'Perlukah saya membasuh panel solar?',
      answer: 'Kadang-kadang. Hujan membersihkan habuk yang longgar pada panel yang condong, tetapi najis burung, daun, lumut dan habuk kilang mungkin tertinggal. Dalam satu ujian di Malaysia, panel kotor menjana 4.53% kurang. Semak penjanaan dahulu, dan bersihkan apabila ia menurun sedangkan cuaca tidak berubah.',
      sections: [
        {
          h: 'Apa yang telah diukur',
          rows: [
            ['Malaysia, 2018', 'Di atas bumbung sebuah bangunan, prestasi panel kotor 4.53% lebih rendah daripada panel bersih dalam ujian bulanan. Penyelidik mencadangkan pembersihan setiap dua bulan setengah untuk penjanaan maksimum.'],
            ['Seluruh dunia, 2022', 'Kotoran mengurangkan kira-kira 3% hingga 5% penjanaan setahun, menurut program solar Agensi Tenaga Antarabangsa.'],
            ['Maknanya untuk anda', 'Bandingkan penjanaan yang boleh diperoleh semula dengan harga cucian. Bagi sistem rumah yang kecil, cucian sekerap itu mungkin lebih mahal daripada pulangannya.']
          ],
          sources: [SRC.utpDirt.ms, SRC.ieaDirt.ms]
        },
        {
          h: 'Bila pembersihan berbaloi',
          rows: [
            ['Najis burung atau daun', 'Kotoran ini menutup sebahagian panel selama berminggu-minggu. Hujan mungkin tidak dapat menghilangkannya.'],
            ['Bumbung hampir rata', 'Air bertakung di tepi bawah dan meninggalkan garisan kotoran.'],
            ['Berhampiran kuari, jalan utama atau kilang', 'Habuk dan lapisan berminyak terkumpul lebih cepat.'],
            ['Selepas kemarau panjang', 'Semak aplikasi anda sebelum membayar khidmat cucian. Hujan berikutnya mungkin membersihkannya.']
          ]
        },
        {
          h: 'Cara membersihkan dengan selamat',
          rows: [
            ['Jangan naik ke bumbung', 'Bumbung basah licin, dan panel menjana elektrik selagi ada cahaya.'],
            ['Gunakan air biasa dan berus lembut', 'Jangan guna jet air bertekanan tinggi, bahan pencuci kuat atau pengikis. Semua ini boleh merosakkan salutan kaca dan pengedap panel.'],
            ['Awal pagi atau petang', 'Air sejuk pada kaca yang panas tidak baik untuk panel.'],
            ['Jangan sentuh panel yang retak', 'Jangan basahkannya. Hubungi pemasang anda.']
          ]
        }
      ],
      qa: [['Bagaimana saya tahu puncanya ialah kotoran?', 'Bandingkan bulan ini dengan bulan yang sama tahun lepas dalam aplikasi anda. Jika jelas lebih rendah sedangkan cuaca hampir sama, minta panel diperiksa. Kami memeriksa sistem yang kami jaga setiap enam bulan.']]
    },
    zh: {
      title: '太阳能板需要清洗吗？ | Eternalgy',
      desc: '马来西亚的测试中，脏了的太阳能板少发多少电。什么时候值得清洗，哪些污垢雨水冲不掉，为什么不要自己爬上屋顶。',
      h1: '太阳能板需要清洗吗？',
      answer: '有时需要。太阳能板有倾斜，雨水会冲走松散的灰尘，但鸟粪、树叶、青苔和工厂粉尘可能留下来。马来西亚的一项测试中，脏了的太阳能板少发 4.53% 的电。先看发电量，天气没变却下降时就清洗。',
      sections: [
        {
          h: '测试量到的结果',
          rows: [
            ['马来西亚，2018 年', '在一栋建筑的屋顶上，按月测试中，脏的太阳能板比干净的表现低 4.53%。研究人员建议每两个半月清洗一次，以取得最高发电量。'],
            ['全球，2022 年', '国际能源署的太阳能项目估计，污垢每年减少约 3% 至 5% 的发电量。'],
            ['对您来说', '把能多发的电和清洗费用比一比。小型住宅系统洗得这么勤，花的钱可能比省下的多。']
          ],
          sources: [SRC.utpDirt.zh, SRC.ieaDirt.zh]
        },
        {
          h: '什么时候值得清洗',
          rows: [
            ['鸟粪或树叶', '会连续好几个星期遮住部分太阳能板，雨水不一定冲得走。'],
            ['几乎平的屋顶', '水积在太阳能板的下缘，留下一条污垢。'],
            ['靠近采石场、大路或工厂', '灰尘和油污累积得更快。'],
            ['长时间没下雨之后', '花钱清洗之前先看手机应用。下一场雨可能就洗干净了。']
          ]
        },
        {
          h: '怎样安全清洗',
          rows: [
            ['不要自己爬上去', '湿屋顶很滑，而且只要有光，太阳能板就在发电。'],
            ['用清水和软刷', '不要用高压水枪、强力清洁剂或刮刀，会损坏玻璃涂层和密封胶。'],
            ['清晨或傍晚清洗', '冷水泼在热玻璃上，对板不好。'],
            ['太阳能板有裂痕就别碰', '不要弄湿，请联络安装商。']
          ]
        }
      ],
      qa: [['怎么知道是不是脏了？', '在手机应用里，把这个月和去年同月比较。如果天气差不多，发电量却明显偏低，就请人检查。由我们维护的系统，每六个月检查一次。']]
    }
  },
  {
    slug: 'solar-panel-lifespan', checked: CHECKED, related: ['solar-warranty-installer-closes', 'solar-low-output', 'washing-solar-panels', 'solar-price-malaysia'],
    en: {
      title: 'How Long Do Solar Panels Last? 30 Years and the Fine Print | Eternalgy',
      desc: 'A Jinko Tiger Neo panel is guaranteed to give at least 87.4% of its rated power after 30 years. How fast panels fade, and what each warranty covers.',
      h1: 'How long do solar panels last?',
      answer: 'Plan for about 30 years. Panels fade slowly instead of stopping, by about 0.5% a year in a review of field tests. The Jinko Tiger Neo panels in our example are guaranteed to give at least 87.4% of their rated power after 30 years. The inverter\'s warranty is shorter, so set aside money to replace it.',
      sections: [
        {
          h: 'What a panel is guaranteed to give',
          head: ['After', 'At least'],
          rows: [['1 year', '99%'], ['10 years', '95.4%'], ['20 years', '91.4%'], ['30 years', '87.4%']],
          note: 'Jinko Tiger Neo 595 to 615 W data sheet: at most 1% in the first year, then 0.4% a year. The 10 and 20 year figures are worked out from those rates. The warranty\'s own terms and test conditions apply.',
          sources: [SRC.jinkoSingle.en]
        },
        {
          h: 'What panels lose in real use',
          rows: [
            ['0.5% a year', 'The middle value of nearly 2,000 measurements over 40 years, in a 2012 review.'],
            ['0.88% a year', 'The middle value for whole systems in hotter climates, in a 2022 study of 1,700 sites. It counts the full system, not just the panels.']
          ],
          sources: [SRC.fade2012.en, SRC.fade2022.en]
        },
        {
          h: 'Three warranties, three lengths',
          rows: [
            ['Panel output', '30 years, from the panel maker'],
            ['Panel product', '12 years on this data sheet, for faults in materials or build'],
            ['Inverter', '10 years on the SAJ inverters we install']
          ],
          note: 'Always read the warranty for the exact model on your quote.'
        },
        {
          h: 'What shortens a system\'s life',
          rows: [
            ['Poor cable work', 'Loose connectors heat up.'],
            ['Water', 'It gets into badly sealed boxes and old connectors.'],
            ['No checks', 'Small faults go unnoticed for months.']
          ]
        }
      ],
      qa: [['Solar ATAP lasts 10 years. What happens after that?', 'The panels keep working. After the 10-year contract your solar is for your own use only, so export credit stops.']]
    },
    ms: {
      title: 'Berapa Lamakah Panel Solar Bertahan? | Eternalgy',
      desc: 'Panel Jinko Tiger Neo dijamin memberi sekurang-kurangnya 87.4% kuasa terkadarnya selepas 30 tahun. Kadar penurunan kuasanya, dan apa yang dilindungi setiap waranti.',
      h1: 'Berapa lamakah panel solar bertahan?',
      answer: 'Rancang untuk kira-kira 30 tahun. Kuasa panel berkurang perlahan-lahan, bukan terus berhenti, iaitu kira-kira 0.5% setahun dalam satu semakan ujian lapangan. Panel Jinko Tiger Neo dalam contoh kami dijamin memberi sekurang-kurangnya 87.4% kuasa terkadarnya selepas 30 tahun. Waranti inverter lebih pendek, jadi sediakan bajet untuk menggantikannya.',
      sections: [
        {
          h: 'Kuasa panel yang dijamin',
          head: ['Selepas', 'Sekurang-kurangnya'],
          rows: [['1 tahun', '99%'], ['10 tahun', '95.4%'], ['20 tahun', '91.4%'], ['30 tahun', '87.4%']],
          note: 'Helaian data Jinko Tiger Neo 595 hingga 615 W: maksimum 1% pada tahun pertama, kemudian 0.4% setahun. Angka 10 dan 20 tahun dikira daripada kadar ini. Tertakluk kepada syarat waranti dan keadaan ujian pengeluar.',
          sources: [SRC.jinkoSingle.ms]
        },
        {
          h: 'Penurunan kuasa dalam penggunaan sebenar',
          rows: [
            ['0.5% setahun', 'Nilai median hampir 2,000 ukuran sepanjang 40 tahun, dalam semakan tahun 2012.'],
            ['0.88% setahun', 'Nilai median bagi seluruh sistem di kawasan beriklim lebih panas, dalam kajian 1,700 tapak pada tahun 2022. Ia mengambil kira seluruh sistem, bukan panel sahaja.']
          ],
          sources: [SRC.fade2012.ms, SRC.fade2022.ms]
        },
        {
          h: 'Tiga waranti, tiga tempoh',
          rows: [
            ['Output kuasa panel', '30 tahun, daripada pengeluar panel'],
            ['Produk panel', '12 tahun dalam helaian data ini, untuk kerosakan bahan atau pembuatan'],
            ['Inverter', '10 tahun bagi inverter SAJ yang kami pasang']
          ],
          note: 'Sentiasa baca waranti bagi model sebenar dalam sebut harga anda.'
        },
        {
          h: 'Apa yang memendekkan hayat sistem',
          rows: [
            ['Kerja kabel yang tidak kemas', 'Penyambung yang longgar menjadi panas.'],
            ['Air', 'Air masuk ke dalam kotak yang tidak dikedap dengan baik dan penyambung lama.'],
            ['Tiada pemeriksaan', 'Kerosakan kecil tidak disedari selama berbulan-bulan.']
          ]
        }
      ],
      qa: [['Tempoh Solar ATAP ialah 10 tahun. Apa yang berlaku selepas itu?', 'Panel terus berfungsi. Selepas kontrak 10 tahun, solar anda untuk kegunaan sendiri sahaja, jadi kredit eksport tamat.']]
    },
    zh: {
      title: '太阳能板可以用多久？ | Eternalgy',
      desc: 'Jinko Tiger Neo 太阳能板保证 30 年后仍有至少 87.4% 的额定功率。每年减弱多少，每一种保修包括什么。',
      h1: '太阳能板可以用多久？',
      answer: '可以按 30 年左右来规划。太阳能板是慢慢减弱，不是突然停止，一项实地测试综述得出每年约减 0.5%。我们例子中的 Jinko Tiger Neo 太阳能板，保证 30 年后仍有至少 87.4% 的额定功率。逆变器的保修期较短，请预留更换的费用。',
      sections: [
        {
          h: '厂商保证的功率',
          head: ['使用', '至少有'],
          rows: [['1 年后', '99%'], ['10 年后', '95.4%'], ['20 年后', '91.4%'], ['30 年后', '87.4%']],
          note: 'Jinko Tiger Neo 595 至 615 W 规格书：第一年最多减 1%，之后每年 0.4%。10 年和 20 年的数字按这个比率计算。以厂商的保修条款和测试条件为准。',
          sources: [SRC.jinkoSingle.zh]
        },
        {
          h: '实际使用中减少多少',
          rows: [
            ['每年 0.5%', '2012 年的综述，40 年来近 2,000 个测量结果的中位数。'],
            ['每年 0.88%', '2022 年对 1,700 个站点的研究，较热气候下整套系统的中位数。这是整套系统，不只是太阳能板。']
          ],
          sources: [SRC.fade2012.zh, SRC.fade2022.zh]
        },
        {
          h: '三种保修，三个年限',
          rows: [
            ['太阳能板输出功率', '30 年，由太阳能板厂商提供'],
            ['太阳能板产品', '这份规格书是 12 年，保材料或制造上的问题'],
            ['逆变器', '我们安装的 SAJ 逆变器是 10 年']
          ],
          note: '请查看报价单上那个型号的保修条款。'
        },
        {
          h: '什么会缩短系统寿命',
          rows: [
            ['接线做得差', '接头松了会发热。'],
            ['进水', '水会渗进密封不好的接线盒和旧接头。'],
            ['没有检查', '小毛病几个月都没人发现。']
          ]
        }
      ],
      qa: [['Solar ATAP 只有 10 年，之后怎么办？', '太阳能板会继续发电。10 年合约结束后，太阳能只供自用，不再有输出抵扣额。']]
    }
  },
  {
    slug: 'solar-low-output', checked: CHECKED, related: ['washing-solar-panels', 'solar-cloudy-monsoon', 'solar-panel-lifespan', 'solar-warranty-installer-closes'],
    en: {
      title: 'Solar Output Lower Than Promised? What to Check | Eternalgy',
      desc: 'First compare the right month, then check the inverter, shade and dirt. What to send your installer, and what to ask for in the contract.',
      h1: 'My solar system makes less than expected. What should I do?',
      answer: 'Compare the month with the forecast for that same month, not with the yearly average: in Malaysia the weakest month can be 19% to 37% below the best. If it is still low, check the inverter for an error, then shade, then dirt, and send your installer the readings.',
      sections: [
        {
          h: 'Check in this order',
          rows: [
            ['1. The month', 'Rainy months are weaker. Look up your state\'s monthly figures on our state pages.'],
            ['2. The inverter', 'Look for a warning light, an error code or hours of zero output in daylight. It can be a fault, or the inverter waiting for TNB\'s supply to return.'],
            ['3. The daily curve', 'A dip at the same hour every day usually means shade. A flat top can mean the inverter has reached its limit, or an export limit is set.'],
            ['4. The panels', 'Look from the ground for leaves, droppings or a new tree or building.'],
            ['5. The internet', 'If the app shows nothing, read the inverter\'s own screen. If that looks normal, the connection may be down.']
          ],
          links: [['Solar in your state', '/home-solar#states']]
        },
        {
          h: 'What to send your installer',
          rows: [
            ['Screenshots', 'The daily curve and the monthly total from your app.'],
            ['The error code', 'A photo of the inverter screen.'],
            ['Two TNB bills', 'One before and one after the drop.']
          ]
        },
        {
          h: 'Low output, or just a high bill?',
          p: ['They are different problems. If the system makes what it should but the bill is still high, you may be using more power at night or exporting more than the bill can offset.']
        }
      ],
      qa: [['What should the contract say about output?', 'Ask for the expected kWh for each month, not only for the year, and for who pays for the visit if the system falls short. Then you have a number to compare with.']]
    },
    ms: {
      title: 'Penjanaan Solar Lebih Rendah daripada Jangkaan? | Eternalgy',
      desc: 'Bandingkan bulan yang betul dahulu, kemudian semak inverter, bayang dan kotoran. Apa yang perlu dihantar kepada pemasang, dan apa yang perlu ada dalam kontrak.',
      h1: 'Penjanaan solar saya lebih rendah daripada jangkaan. Apa yang perlu dibuat?',
      answer: 'Bandingkan dengan ramalan bagi bulan yang sama, bukan dengan purata tahunan: di Malaysia, bulan dengan penjanaan paling rendah boleh 19% hingga 37% lebih rendah daripada bulan terbaik. Jika masih rendah, semak ralat pada inverter, kemudian bayang, kemudian kotoran, dan hantar bacaan kepada pemasang anda.',
      sections: [
        {
          h: 'Semak mengikut urutan ini',
          rows: [
            ['1. Bulan', 'Penjanaan lebih rendah pada bulan hujan. Lihat angka bulanan negeri anda di halaman negeri kami.'],
            ['2. Inverter', 'Lihat jika ada lampu amaran, kod ralat atau penjanaan sifar berjam-jam pada waktu siang. Ini mungkin kerosakan, atau inverter sedang menunggu bekalan TNB pulih.'],
            ['3. Graf harian', 'Penurunan pada jam yang sama setiap hari biasanya disebabkan bayang. Puncak yang rata boleh bermaksud inverter sudah mencapai hadnya, atau had eksport telah ditetapkan.'],
            ['4. Panel', 'Lihat dari bawah sama ada terdapat daun, najis burung, atau pokok atau bangunan baharu.'],
            ['5. Internet', 'Jika aplikasi tidak memaparkan apa-apa, baca skrin inverter. Jika bacaannya normal, mungkin sambungan internet yang terputus.']
          ],
          links: [['Solar di negeri anda', '/ms/home-solar#states']]
        },
        {
          h: 'Apa yang perlu dihantar kepada pemasang',
          rows: [
            ['Tangkapan skrin', 'Graf harian dan jumlah bulanan daripada aplikasi.'],
            ['Kod ralat', 'Gambar skrin inverter.'],
            ['Dua bil TNB', 'Satu sebelum dan satu selepas penurunan.']
          ]
        },
        {
          h: 'Penjanaan rendah, atau bil yang tinggi?',
          p: ['Kedua-duanya masalah yang berbeza. Jika sistem menjana seperti sepatutnya tetapi bil masih tinggi, mungkin anda menggunakan lebih banyak elektrik pada waktu malam, atau mengeksport lebih daripada yang boleh ditolak daripada bil.']
        }
      ],
      qa: [['Apa yang perlu dinyatakan dalam kontrak tentang penjanaan?', 'Minta anggaran kWh bagi setiap bulan, bukan jumlah tahunan sahaja, dan nyatakan siapa yang menanggung kos lawatan jika penjanaan kurang daripada anggaran. Barulah anda ada angka untuk dibandingkan.']]
    },
    zh: {
      title: '太阳能发电量低于预期，怎么办？ | Eternalgy',
      desc: '先比对正确的月份，再查逆变器、遮阴和污垢。要发什么资料给安装商，合约里又该写明什么。',
      h1: '如果系统发电量低于预期，怎么办？',
      answer: '先和同一个月份的预测比较，不要和全年平均比较：在马来西亚，最弱的月份可以比最好的月份低 19% 至 37%。如果还是偏低，先看逆变器有没有报错，再查遮阴，然后查污垢，并把读数发给安装商。',
      sections: [
        {
          h: '按这个顺序检查',
          rows: [
            ['1. 月份', '雨季的发电量较低。您可以在我们的州属页面查看每月数字。'],
            ['2. 逆变器', '看看有没有警示灯、错误代码，或白天连续几小时发电量为零。可能是故障，也可能是逆变器在等 TNB 恢复供电。'],
            ['3. 每日曲线', '每天同一时间下降，通常是遮阴。顶部变平，可能是逆变器已到上限，或设了输出限制。'],
            ['4. 太阳能板', '从地面看看有没有树叶、鸟粪，或新长高的树、新建的楼。'],
            ['5. 网络', '应用没有数据时，先看逆变器上的读数。如果正常，可能只是网络断了。']
          ],
          links: [['您所在州属的太阳能', '/zh/home-solar#states']]
        },
        {
          h: '要发给安装商的资料',
          rows: [
            ['截图', '应用里的每日曲线和每月总量。'],
            ['错误代码', '拍下逆变器的屏幕。'],
            ['两张 TNB 电费单', '发电量下降之前和之后各一张。']
          ]
        },
        {
          h: '是发电少，还是电费高？',
          p: ['这是两个不同的问题。如果发电量正常但电费还是高，可能是晚上用电多了，或输出的电超过了账单可以抵扣的数额。']
        }
      ],
      qa: [['合约里应该怎样写发电量？', '要求写明每个月的预计度数，不只是全年总数，也要写明发电不足时由谁承担上门检查的费用。这样您才有数字可以比较。']]
    }
  },
  {
    slug: 'solar-warranty-installer-closes', checked: CHECKED, related: ['check-solar-company', 'solar-panel-lifespan', 'solar-low-output', 'solar-roof-leak'],
    en: {
      title: 'What If My Solar Installer Closes Down? Warranty Guide | Eternalgy',
      desc: 'Maker warranties on panels and inverters can continue. The installer\'s workmanship and leak cover usually ends with the company. Papers to keep, and what to do.',
      h1: 'What happens to my warranty if the installer closes?',
      answer: 'The makers\' warranties on your panels and inverter can stay valid, but you need the papers to claim. Ask each maker to confirm. The installer\'s own cover, for workmanship and roof leaks, usually ends with the company. A closed installer doesn\'t switch your system off.',
      sections: [
        {
          h: 'Who stands behind what',
          head: ['Cover', 'Who gives it', 'If the installer closes'],
          rows: [
            ['Panel product and output', 'The panel maker', 'Claim through the maker or its Malaysian distributor'],
            ['Inverter and battery', 'The maker of each one', 'Claim through the maker or its Malaysian distributor'],
            ['Workmanship', 'The installer', 'Usually lost'],
            ['Roof leaks', 'The installer', 'Usually lost']
          ],
          note: 'General guide. The wording of your own warranty decides. Labour and transport are often not included in a maker\'s warranty.'
        },
        {
          h: 'Keep these from day one',
          rows: [
            ['Serial numbers', 'Every panel, the inverter and the battery.'],
            ['Invoice and warranty certificates', 'In your name, with model numbers and dates.'],
            ['Drawings and test certificates', 'The single line diagram, Form G and Form H.'],
            ['App access', 'You should own the monitoring account, not only the installer.'],
            ['SEDA and TNB papers', 'The approval and the Solar ATAP contract.']
          ],
          sources: [SRC.selco.en]
        },
        {
          h: 'If it has already happened',
          rows: [
            ['1. Look up the makers', 'Give them the serial numbers and ask what is still covered.'],
            ['2. Find another registered company', 'Use the SEDA directory. Ask for an inspection before you sign a service plan.'],
            ['3. Move the app account', 'Ask the inverter maker to transfer the monitoring to you.']
          ],
          links: [['How to check a solar company', '/answers/check-solar-company']],
          sources: [SRC.directory.en]
        }
      ],
      qa: [['What does Eternalgy cover?', 'Workmanship for 3 years and roof leaks for 1 year, by us. The SAJ inverter has 10 years and the Jinko panel output 30 years, from the makers.']]
    },
    ms: {
      title: 'Bagaimana Jika Pemasang Solar Tutup? Panduan Waranti | Eternalgy',
      desc: 'Waranti pengeluar untuk panel dan inverter boleh diteruskan. Waranti kerja dan kebocoran daripada pemasang biasanya tamat bersama syarikat. Dokumen untuk disimpan dan langkah seterusnya.',
      h1: 'Apa yang berlaku pada waranti jika pemasang solar tutup?',
      answer: 'Waranti pengeluar untuk panel dan inverter boleh kekal sah, tetapi anda memerlukan dokumen untuk membuat tuntutan. Dapatkan pengesahan daripada setiap pengeluar. Waranti daripada pemasang sendiri, untuk kerja pemasangan dan kebocoran bumbung, biasanya tamat bersama syarikat. Penutupan syarikat pemasang tidak mematikan sistem anda.',
      sections: [
        {
          h: 'Siapa yang bertanggungjawab',
          head: ['Perlindungan', 'Diberi oleh', 'Jika pemasang tutup'],
          rows: [
            ['Produk dan output kuasa panel', 'Pengeluar panel', 'Tuntut melalui pengeluar atau pengedarnya di Malaysia'],
            ['Inverter dan bateri', 'Pengeluar masing-masing', 'Tuntut melalui pengeluar atau pengedarnya di Malaysia'],
            ['Kerja pemasangan', 'Pemasang', 'Biasanya luput'],
            ['Kebocoran bumbung', 'Pemasang', 'Biasanya luput']
          ],
          note: 'Panduan umum. Syarat dalam waranti anda sendiri yang menentukan. Kos upah dan pengangkutan selalunya tidak termasuk dalam waranti pengeluar.'
        },
        {
          h: 'Simpan sejak hari pertama',
          rows: [
            ['Nombor siri', 'Setiap panel, inverter dan bateri.'],
            ['Invois dan sijil waranti', 'Atas nama anda, dengan nombor model dan tarikh.'],
            ['Lukisan dan sijil ujian', 'Rajah garisan tunggal (single line diagram), Borang G dan Borang H.'],
            ['Akses aplikasi', 'Akaun pemantauan patut menjadi milik anda, bukan pemasang sahaja.'],
            ['Dokumen SEDA dan TNB', 'Surat kelulusan dan kontrak Solar ATAP.']
          ],
          sources: [SRC.selco.ms]
        },
        {
          h: 'Jika pemasang sudah tutup',
          rows: [
            ['1. Hubungi pengeluar', 'Beri nombor siri dan tanya apa yang masih dilindungi.'],
            ['2. Cari syarikat berdaftar yang lain', 'Gunakan direktori SEDA. Minta pemeriksaan sebelum menandatangani pelan servis.'],
            ['3. Pindahkan akaun aplikasi', 'Minta pengeluar inverter memindahkan akaun pemantauan kepada anda.']
          ],
          links: [['Cara menyemak syarikat solar', '/ms/answers/check-solar-company']],
          sources: [SRC.directory.ms]
        }
      ],
      qa: [['Apa yang dilindungi oleh Eternalgy?', 'Kerja pemasangan selama 3 tahun dan kebocoran bumbung selama 1 tahun, oleh kami. Inverter SAJ mempunyai waranti 10 tahun dan output kuasa panel Jinko 30 tahun, daripada pengeluar.']]
    },
    zh: {
      title: '太阳能安装商倒闭了，保修怎么办？ | Eternalgy',
      desc: '太阳能板和逆变器的原厂保修可以继续。安装商自己的工艺和漏水保修通常会随公司倒闭而失效。要保留哪些文件，下一步怎么做。',
      h1: '安装商倒闭了，我的保修怎么办？',
      answer: '太阳能板和逆变器的原厂保修可以继续有效，但索赔时需要文件，请向各厂商确认。安装商自己提供的保修，例如安装工艺和屋顶漏水保修，通常会随公司倒闭而失效。安装商倒闭不会让您的系统停止运作。',
      sections: [
        {
          h: '谁负责哪一部分',
          head: ['保修项目', '由谁提供', '安装商倒闭后'],
          rows: [
            ['太阳能板产品和输出功率', '太阳能板厂商', '向厂商或其马来西亚代理索赔'],
            ['逆变器和电池', '各自的厂商', '向厂商或其马来西亚代理索赔'],
            ['安装工艺', '安装商', '通常失效'],
            ['屋顶漏水', '安装商', '通常失效']
          ],
          note: '以上是一般情况，以您的保修条款为准。原厂保修往往不包括人工和运输费。'
        },
        {
          h: '从第一天就要保留',
          rows: [
            ['序列号', '每片太阳能板、逆变器和电池。'],
            ['发票和保修证书', '写您的名字，注明型号和日期。'],
            ['图纸和测试证书', '单线图、Form G 和 Form H。'],
            ['手机应用权限', '监控账号应该归您所有，而不只是由安装商掌控。'],
            ['SEDA 和 TNB 文件', '批准信和 Solar ATAP 合约。']
          ],
          sources: [SRC.selco.zh]
        },
        {
          h: '如果已经发生了',
          rows: [
            ['1. 联络厂商', '提供序列号，询问哪些还在保修期内。'],
            ['2. 找另一家注册公司', '查 SEDA 名单。签维护合约之前，先要求检查。'],
            ['3. 转移应用账号', '请逆变器厂商把监控账号转给您。']
          ],
          links: [['怎样查证太阳能公司', '/zh/answers/check-solar-company']],
          sources: [SRC.directory.zh]
        }
      ],
      qa: [['Eternalgy 保修什么？', '由我们保修：安装工艺 3 年，屋顶漏水 1 年。由厂商保修：SAJ 逆变器 10 年，Jinko 太阳能板输出功率 30 年。']]
    }
  }
];
