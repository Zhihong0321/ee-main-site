// Bahasa Malaysia and 中文 for the state pages whose English text is in data/state-pages.js.
// Figures repeat the English page: Global Solar Atlas, kWh for a 10 kWp system.
// Selangor, Melaka and Perak carry their translations in data/state-pages.js itself.

const IMG = '/images/b2b/real/';

module.exports = {
  johor: {
    name: { ms: 'Johor', zh: '柔佛' }, city: { ms: 'Johor Bahru', zh: '新山' },
    ms: {
      title: 'Pasang Solar Johor: Pejabat di JB & Kluang | Eternalgy',
      desc: 'Syarikat solar Johor dengan pejabat di Johor Bahru dan Kluang. Lihat projek kami: stesen minyak, resort, kilang dan 104 buah rumah.',
      h1: 'Pasang solar di Johor',
      answer: 'Eternalgy bermula di Johor Bahru pada 2023 dan mempunyai dua pejabat di negeri ini: ibu pejabat di Taman Mount Austin dan cawangan di Kluang. Sistem 10 kWp di Johor Bahru menjana kira-kira 1,067 kWh pada bulan biasa.',
      jump: 'Lihat projek kami di Johor',
      jumpTo: 'work',
      sections: [{
        h: 'Cakap jujur tentang cahaya matahari di Johor',
        p: ['Hasil solar di Johor Bahru paling rendah antara 12 bandar yang kami bandingkan: kira-kira 1,280 kWh setahun bagi setiap kWp, 3% di bawah Kuala Lumpur dan 14% di bawah Alor Setar.', 'Solar masih berkesan di sini, tetapi sebut harga yang memakai purata negara akan menjanjikan hasil yang terlalu tinggi. Tanya mana-mana pemasang angka cahaya matahari mana yang mereka guna.']
      }],
      work: [
        { t: 'Stesen minyak BHP, Seri Alam', d: '126.26 kWp, 214 panel, semua tenaga digunakan di tapak', img: IMG + 'bhp-seri-alam.webp', alt: 'Solar di atas bumbung stesen minyak BHP Seri Alam' },
        { t: 'Taman Rinting', d: '104 buah rumah, bersama satu pemaju', img: IMG + 'taman-rinting.webp', alt: 'Pandangan udara perumahan Taman Rinting dengan solar di atas bumbung' },
        { t: 'PETRONAS, Pengerang', d: 'Luar grid: solar 11.16 kWp dengan bateri 48 kWh', img: IMG + 'petronas-pengerang-bess.webp', alt: 'Bilik inverter dan bateri di tapak luar grid PETRONAS Pengerang' },
        { t: 'Resort tepi pantai, Pengerang', d: 'Dibina untuk tapak di tepi laut', img: IMG + 'beach-resort-pengerang.webp', alt: 'Solar di atas bumbung resort tepi pantai di Pengerang' },
        { t: 'Kilang, Kota Tinggi', d: 'Bumbung industri di bawah Solar ATAP', img: IMG + 'industrial-kota-tinggi.webp', alt: 'Solar di atas bumbung kilang di Kota Tinggi, Johor' },
        { t: 'Rumah', d: 'Kluang, Kulai, Yong Peng, Pekan Nanas dan Masai' }
      ],
      qa: [
        ['Berapa banyak tenaga dijana oleh sistem 10 kWp di Johor Bahru?', 'Kira-kira 1,067 kWh pada bulan biasa: 1,214 kWh pada bulan Mac dan 977 kWh pada bulan November.'],
        ['Adakah alat ganti disimpan di Johor?', 'Ya. Kami ada gudang di Johor dan merupakan pengedar tunggal inverter SAJ di Malaysia, jadi kebanyakan penggantian tidak perlu menunggu penghantaran dari luar.'],
        ['Bolehkah solar berfungsi tanpa bekalan TNB?', 'Boleh, dengan bateri. Tapak PETRONAS Pengerang kami menggunakan solar 11.16 kWp dan storan 48 kWh tanpa sambungan grid.']
      ],
      areas: 'Johor Bahru, Iskandar Puteri, Skudai, Masai, Pasir Gudang, Kulai, Senai, Kluang, Batu Pahat, Muar, Segamat, Kota Tinggi, Pengerang, Pontian, Mersing dan kawasan sekitar.'
    },
    zh: {
      title: '柔佛太阳能安装：新山与居銮办事处 | Eternalgy',
      desc: '柔佛本地太阳能公司，在新山和居銮设有办事处。查看我们的油站、度假村、工厂和 104 户住宅项目。',
      h1: '柔佛太阳能',
      answer: 'Eternalgy 于 2023 年在新山成立，在柔佛有两个办事处：总部位于 Taman Mount Austin，分部位于居銮。在新山，10 kWp 的系统平均每月发电约 1,067 度。',
      jump: '查看我们的柔佛项目',
      jumpTo: 'work',
      sections: [{
        h: '关于柔佛的阳光，说句实话',
        p: ['在我们比较的 12 个城市中，新山的太阳能发电量最低：每 kWp 每年约 1,280 度，比吉隆坡低 3%，比亚罗士打低 14%。', '在这里装太阳能依然划算，但用全国平均值做的报价会预估过高。不管找哪一家，都请问清楚用的是哪里的日照数据。']
      }],
      work: [
        { t: 'BHP 油站，Seri Alam', d: '126.26 kWp，214 片太阳能板，所发的电全部自用', img: IMG + 'bhp-seri-alam.webp', alt: 'BHP Seri Alam 油站屋顶的太阳能板' },
        { t: 'Taman Rinting', d: '104 户住宅，与一家发展商合作', img: IMG + 'taman-rinting.webp', alt: 'Taman Rinting 住宅区屋顶太阳能航拍图' },
        { t: 'PETRONAS，边佳兰', d: '离网系统：11.16 kWp 太阳能加 48 kWh 电池', img: IMG + 'petronas-pengerang-bess.webp', alt: 'PETRONAS 边佳兰离网项目的逆变器和电池室' },
        { t: '海滨度假村，边佳兰', d: '为海边环境而建', img: IMG + 'beach-resort-pengerang.webp', alt: '边佳兰海滨度假村的屋顶太阳能' },
        { t: '工厂，哥打丁宜', d: 'Solar ATAP 计划下的工业屋顶', img: IMG + 'industrial-kota-tinggi.webp', alt: '柔佛哥打丁宜的工厂屋顶太阳能' },
        { t: '住宅', d: '居銮、古来、永平、北干那那和马赛' }
      ],
      qa: [
        ['10 kWp 系统在新山能发多少电？', '平均每月约 1,067 度：三月约 1,214 度，十一月约 977 度。'],
        ['你们在柔佛有零件库存吗？', '有。我们在柔佛设有仓库，也是 SAJ 逆变器在马来西亚的独家经销商，所以大部分更换不必等调货。'],
        ['完全没有 TNB 供电，也能用太阳能吗？', '可以，但需要电池。我们的 PETRONAS 边佳兰项目用 11.16 kWp 太阳能和 48 kWh 储能运作，没有接电网。']
      ],
      areas: '新山、依斯干达公主城、士古来、马赛、巴西古当、古来、士乃、居銮、峇株巴辖、麻坡、昔加末、哥打丁宜、边佳兰、笨珍、丰盛港及附近地区。'
    }
  },

  'negeri-sembilan': {
    name: { ms: 'Negeri Sembilan', zh: '森美兰' }, city: { ms: 'Seremban', zh: '芙蓉' },
    ms: {
      title: 'Pasang Solar Negeri Sembilan: Seremban & Nilai | Eternalgy',
      desc: 'Pasang solar dari pejabat kami di Seremban 2 untuk rumah dan perniagaan di Seremban, Nilai, Senawang dan Port Dickson.',
      h1: 'Pasang solar di Negeri Sembilan',
      answer: 'Eternalgy memasang solar di seluruh Negeri Sembilan dari pejabat kami di Uptown Avenue, Seremban 2. Sistem 10 kWp di Seremban menjana kira-kira 1,103 kWh pada bulan biasa, dan bulan paling lemah hanya 20% di bawah bulan terbaik.',
      sections: [{
        h: 'Bawa bil anda ke Seremban 2',
        p: ['Bawa bil TNB terkini ke pejabat kami. Kami boleh mengira saiz sistem daripada bil itu sebelum sesiapa naik ke bumbung anda.', 'Untuk rumah di Seremban, kami guna angka cahaya matahari Seremban, bukan purata negara.']
      }],
      work: [{ t: 'Rumah, Nilai', d: 'Taman Casuarina' }],
      qa: [
        ['Bolehkah saya datang ke pejabat di Seremban?', 'Boleh. Kami di 252 First Floor, Uptown Avenue, Jalan S2 B12, Seremban 2. WhatsApp kami dahulu supaya jurutera ada untuk berjumpa anda.'],
        ['Adakah Seremban sebaik Melaka untuk solar?', 'Kurang sedikit. Seremban menjana kira-kira 1,324 kWh setahun bagi setiap kWp dan Bandaraya Melaka kira-kira 1,409, beza 6%.']
      ],
      areas: 'Seremban, Seremban 2, Senawang, Nilai, Bandar Enstek, Mantin, Port Dickson, Lukut, Rembau, Tampin, Bahau, Kuala Pilah dan kawasan sekitar.'
    },
    zh: {
      title: '森美兰太阳能安装：芙蓉、汝来、波德申 | Eternalgy',
      desc: '我们在芙蓉 2（Seremban 2）设有办事处，为芙蓉、汝来、新那旺和波德申的住宅与商家安装太阳能。',
      h1: '森美兰太阳能',
      answer: 'Eternalgy 在芙蓉 Seremban 2 的 Uptown Avenue 设有办事处，为森美兰各地安装太阳能。在芙蓉，10 kWp 的系统平均每月发电约 1,103 度，最弱的月份只比最好的月份低 20%。',
      sections: [{
        h: '带电费单来 Seremban 2 找我们',
        p: ['带上最近的 TNB 电费单到我们的办事处。不用先上屋顶，我们看电费单就能算出合适的系统大小。', '芙蓉的住宅，我们用芙蓉的日照数据计算，不用全国平均值。']
      }],
      work: [{ t: '住宅，汝来', d: 'Taman Casuarina' }],
      qa: [
        ['可以到芙蓉办事处找你们吗？', '可以。地址是 252 First Floor, Uptown Avenue, Jalan S2 B12, Seremban 2。请先 WhatsApp 我们，好安排工程师在场。'],
        ['芙蓉装太阳能和马六甲一样好吗？', '稍微差一点。芙蓉每 kWp 每年约 1,324 度，马六甲市约 1,409 度，相差 6%。']
      ],
      areas: '芙蓉、Seremban 2、新那旺、汝来、Bandar Enstek、文丁、波德申、芦骨、林茂、淡边、马口、瓜拉庇劳及附近地区。'
    }
  },

  'kuala-lumpur': {
    name: { ms: 'Kuala Lumpur', zh: '吉隆坡' }, city: { ms: 'Kuala Lumpur', zh: '吉隆坡' },
    ms: {
      title: 'Pasang Solar Kuala Lumpur & Putrajaya | Eternalgy',
      desc: 'Solar untuk rumah bertanah, rumah kedai dan pejabat di KL dan Putrajaya. Apa yang perlu tahu tentang bayang, bumbung kecil dan kondominium.',
      h1: 'Pasang solar di Kuala Lumpur',
      answer: 'Eternalgy memasang solar untuk rumah bertanah, rumah kedai dan pejabat di Kuala Lumpur dan Putrajaya. Sistem 10 kWp di KL menjana kira-kira 1,098 kWh pada bulan biasa. Di bandar, bayang dan pemilikan bumbung paling penting, jadi itu yang kami periksa dahulu.',
      sections: [{
        h: 'Bumbung di bandar tidak sama',
        p: ['Tiga perkara menentukan sama ada solar sesuai untuk anda di bandar.'],
        rows: [
          ['Bayang', 'Bangunan tinggi di sebelah boleh membayangi bumbung berjam-jam. Reka bentuk Duo Mix kami memakai inverter mikro pada bahagian yang terlindung dan inverter string pada bahagian lain, supaya satu panel yang terlindung tidak menjejaskan panel lain.'],
          ['Bumbung kecil', 'Satu panel moden menghasilkan 650 W, jadi 8 panel memberi 5.2 kWp.'],
          ['Kondominium dan pangsapuri', 'Bumbung biasanya milik bersama, jadi badan pengurusan mesti bersetuju dahulu. Solar ATAP tidak dibuka kepada hartanah berbilang penyewa.']
        ]
      }],
      work: [],
      qa: [
        ['Bolehkah saya pasang solar di kondominium di KL?', 'Biasanya tidak boleh secara sendiri, kerana bumbung ialah harta bersama. Bincang dengan badan pengurusan. Rumah bertanah dan keseluruhan rumah kedai jauh lebih mudah.'],
        ['Sebahagian bumbung saya terlindung. Masih berbaloi?', 'Selalunya ya. Inverter mikro membolehkan setiap panel bekerja sendiri. Kami tinjau bayang dahulu dan beritahu terus terang jika kiraannya tidak berbaloi.']
      ],
      areas: 'Bangsar, Mont Kiara, Sri Hartamas, Kepong, Segambut, Setapak, Wangsa Maju, Cheras, Bukit Jalil, Kuchai Lama, Sungai Besi, Sentul dan Putrajaya.'
    },
    zh: {
      title: '吉隆坡与布城太阳能安装：有地住宅、店屋 | Eternalgy',
      desc: '为吉隆坡和布城的有地住宅、店屋和办公室安装太阳能。索取报价前，先了解遮阴、小屋顶和公寓的问题。',
      h1: '吉隆坡太阳能',
      answer: 'Eternalgy 为吉隆坡和布城的有地住宅、店屋和办公室安装太阳能。在吉隆坡，10 kWp 的系统平均每月发电约 1,098 度。在市区，遮阴和屋顶归谁所有最关键，所以我们先查这两点。',
      sections: [{
        h: '市区的屋顶不一样',
        p: ['在市区适不适合装太阳能，看三件事。'],
        rows: [
          ['遮阴', '旁边的高楼可能遮住屋顶好几个小时。我们的 Duo Mix 设计在有遮阴的部分用微型逆变器，其余部分用组串式逆变器，一片板被遮住，不会拖累其他板。'],
          ['小屋顶', '现在一片太阳能板有 650 W，8 片就有 5.2 kWp。'],
          ['公寓', '屋顶通常属于全体业主，必须先得到管理机构同意。Solar ATAP 不开放给多租户产业。']
        ]
      }],
      work: [],
      qa: [
        ['吉隆坡的公寓可以装太阳能吗？', '多数情况下不能自己装，因为屋顶是共有产业。请先和管理机构商量。有地住宅和整栋店屋简单得多。'],
        ['屋顶有一部分被遮住，还值得装吗？', '很多时候值得。微型逆变器让每片板独立工作。我们会先勘察遮阴，如果算下来不划算，会直接告诉您。']
      ],
      areas: '孟沙、满家乐、Sri Hartamas、甲洞、泗岩沫、文良港、旺沙玛朱、蕉赖、武吉加里尔、旧古仔、新街场、冼都和布城。'
    }
  },

  penang: {
    name: { ms: 'Pulau Pinang', zh: '槟城' }, city: { ms: 'George Town', zh: '乔治市' },
    ms: {
      title: 'Pasang Solar Pulau Pinang & Seberang Perai | Eternalgy',
      desc: 'Solar untuk rumah, rumah kedai dan kilang di Pulau Pinang. Bulan paling rendah di George Town ialah Jun, bukan Disember. Lihat setahun penuh.',
      h1: 'Pasang solar di Pulau Pinang',
      answer: 'Eternalgy memasang solar untuk rumah dan perniagaan di bahagian pulau dan di Seberang Perai. Sistem 10 kWp di George Town menjana kira-kira 1,181 kWh pada bulan biasa, sekitar 8% lebih tinggi daripada Kuala Lumpur.',
      sections: [{
        h: 'Corak tahunan Pulau Pinang berbeza',
        p: ['Di 11 bandar lain yang kami bandingkan, solar paling lemah pada November atau Disember. Di George Town, bulan paling lemah ialah Jun, kira-kira 1,077 kWh bagi 10 kWp, manakala Januari hingga Mac kuat.', 'Sebut harga yang memakai corak Lembah Klang akan tersilap mengira penjimatan bulanan anda.']
      }, {
        h: 'Siapa yang buat kerja',
        p: ['Kami tiada pejabat di Pulau Pinang. Pasukan kami datang dari Klang, dan setiap sistem dipantau dalam talian.']
      }],
      work: [],
      qa: [
        ['Adakah udara laut merosakkan sistem?', 'Udara masin menghakis logam, jadi tapak di tepi laut memerlukan rangka dan pengikat yang betul serta pemeriksaan berkala. Kami pernah membina untuk resort tepi pantai di Pengerang, Johor, dan memeriksa sistem setiap enam bulan.'],
        ['Bolehkah kilang di Bayan Lepas atau Perai menggunakan solar?', 'Boleh. Solar ATAP membenarkan sehingga 100% kehendak maksimum anda, dengan had 1 MW. Jika perlu lebih, tanya kami tentang sistem guna sendiri.']
      ],
      areas: 'George Town, Bayan Lepas, Tanjung Tokong, Air Itam, Balik Pulau, Butterworth, Bukit Mertajam, Perai, Simpang Ampat, Nibong Tebal dan kawasan sekitar.'
    },
    zh: {
      title: '槟城太阳能安装：槟岛与威省 | Eternalgy',
      desc: '为槟城住宅、店屋和工厂安装太阳能。乔治市发电最少的月份是六月，不是十二月。选大小前先看全年数据。',
      h1: '槟城太阳能',
      answer: 'Eternalgy 为槟岛和威省的住宅与商家安装太阳能。在乔治市，10 kWp 的系统平均每月发电约 1,181 度，比吉隆坡高约 8%。',
      sections: [{
        h: '槟城的全年规律不同',
        p: ['在我们比较的其他 11 个城市，太阳能在十一月或十二月最弱。乔治市却是六月最弱，10 kWp 约 1,077 度，而一月到三月很强。', '用巴生谷的规律来报价，会算错您每个月能省多少。']
      }, {
        h: '谁来施工',
        p: ['我们在槟城没有办事处，团队从巴生出发，每套系统都有线上监控。']
      }],
      work: [],
      qa: [
        ['海风会损坏系统吗？', '含盐的空气会腐蚀金属，所以海边需要合适的支架和配件，并定期检查。我们在柔佛边佳兰做过海滨度假村项目，每六个月检查一次系统。'],
        ['峇六拜或北赖的工厂可以用太阳能吗？', '可以。Solar ATAP 允许装到最高用电需求的 100%，上限 1 MW。如果需要更大，可以向我们了解自用系统。']
      ],
      areas: '乔治市、峇六拜、丹绒道光、亚依淡、浮罗山背、北海、大山脚、北赖、新邦安拔、高渊及附近地区。'
    }
  },

  kedah: {
    name: { ms: 'Kedah', zh: '吉打' }, city: { ms: 'Alor Setar', zh: '亚罗士打' },
    ms: {
      title: 'Pasang Solar Kedah: Alor Setar, Sungai Petani, Kulim | Eternalgy',
      desc: 'Alor Setar paling tinggi antara 12 bandar Semenanjung yang kami bandingkan: 16% lebih daripada Johor Bahru. Lihat kesannya pada saiz sistem.',
      h1: 'Pasang solar di Kedah',
      answer: 'Kedah paling baik untuk solar dalam perbandingan kami bagi 12 bandar di Semenanjung Malaysia. Sistem 10 kWp di Alor Setar menjana kira-kira 1,241 kWh pada bulan biasa, 13% lebih tinggi daripada Kuala Lumpur. Eternalgy memasang untuk rumah, kedai dan kilang di seluruh negeri.',
      sections: [{
        h: 'Di Kedah, sistem yang lebih kecil sudah cukup',
        p: ['Untuk menjana tenaga yang sama seperti 10 kWp di Johor Bahru, anda hanya perlu kira-kira 8.6 kWp di Alor Setar.', 'Solar ATAP tidak membayar eksport yang melebihi import anda pada bulan itu, jadi sistem yang terlalu besar hanya membazir wang.']
      }, {
        h: 'Siapa yang buat kerja',
        p: ['Kami tiada pejabat di Kedah. Pasukan kami datang dari Klang, dan setiap sistem dipantau dalam talian.']
      }],
      work: [],
      qa: [
        ['Berapa panel diperlukan di Alor Setar?', 'Untuk 1,000 kWh sebulan, kira-kira 8.1 kWp, atau 13 panel 650 W. Di Johor Bahru, hasil yang sama memerlukan kira-kira 9.4 kWp, atau 15 panel.'],
        ['Adakah Kulim Hi-Tech Park sesuai untuk solar kilang?', 'Bumbung rata yang luas dan mesin yang berjalan pada waktu siang sesuai dengan solar. Yang paling penting ialah kehendak maksimum dan penutupan operasi hujung minggu kilang anda. Hantar bil 12 bulan dan kami tunjukkan kedua-duanya.']
      ],
      areas: 'Alor Setar, Sungai Petani, Kulim, Jitra, Gurun, Bedong, Langkawi, Baling, Yan dan kawasan sekitar.'
    },
    zh: {
      title: '吉打太阳能安装：亚罗士打、双溪大年、居林 | Eternalgy',
      desc: '在我们比较的 12 个西马城市中，亚罗士打的太阳能发电量最高，比新山高 16%。看看这对系统大小有什么影响。',
      h1: '吉打太阳能',
      answer: '在我们比较的 12 个西马城市中，吉打最适合太阳能。在亚罗士打，10 kWp 的系统平均每月发电约 1,241 度，比吉隆坡高 13%。Eternalgy 为吉打各地的住宅、商店和工厂安装太阳能。',
      sections: [{
        h: '在吉打，可以装小一点',
        p: ['要达到新山 10 kWp 的发电量，在亚罗士打只需约 8.6 kWp。', 'Solar ATAP 不会为超出当月向电网购电量的余电付费，所以系统太大等于浪费钱。']
      }, {
        h: '谁来施工',
        p: ['我们在吉打没有办事处，团队从巴生出发，每套系统都有线上监控。']
      }],
      work: [],
      qa: [
        ['在亚罗士打需要多少片太阳能板？', '每月要发 1,000 度，约需 8.1 kWp，也就是 13 片 650 W 的板。在新山，同样的电量约需 9.4 kWp，即 15 片。'],
        ['居林高科技园适合装工厂太阳能吗？', '大面积平屋顶加上白天运作的机器，很适合太阳能。最关键的是最高用电需求，以及周末是否停工。把 12 个月的电费单发给我们，两项都算给您看。']
      ],
      areas: '亚罗士打、双溪大年、居林、日得拉、莪仑、美农、浮罗交怡、华玲、铅县及附近地区。'
    }
  },

  perlis: {
    name: { ms: 'Perlis', zh: '玻璃市' }, city: { ms: 'Kangar', zh: '加央' },
    ms: {
      title: 'Pasang Solar Perlis: Kangar & Arau | Eternalgy',
      desc: 'Solar untuk rumah dan perniagaan di Perlis. Kangar kedua tertinggi antara 12 bandar yang kami bandingkan. Lihat angka bulanan dan rebat rumah.',
      h1: 'Pasang solar di Perlis',
      answer: 'Perlis kecil, tetapi mataharinya kuat. Sistem 10 kWp di Kangar menjana kira-kira 1,220 kWh pada bulan biasa, kedua selepas Alor Setar dalam perbandingan 12 bandar kami. Eternalgy menerima projek rumah dan perniagaan di Kangar, Arau dan Padang Besar.',
      sections: [{
        h: 'Awal tahun kering, akhir tahun basah',
        p: ['Penjanaan memuncak pada bulan Mac, kira-kira 1,461 kWh bagi 10 kWp, dan turun 27% menjelang November. Kredit bulan Mac tidak boleh disimpan untuk November, jadi kami mengira saiz untuk setahun penuh, bukan untuk bulan terbaik.']
      }, {
        h: 'Siapa yang buat kerja',
        p: ['Perlis antara negeri paling jauh dari pejabat kami. Kami merancang tinjauan dan pemasangan dalam lawatan yang lebih sedikit tetapi lebih lama, dan memantau sistem dalam talian. Minta tarikh lawatan sebelum anda membuat keputusan.']
      }],
      work: [],
      qa: [
        ['Adakah syarikat dari luar Perlis akan membantu selepas pemasangan?', 'Tanya soalan ini kepada setiap pemasang. Kami memantau sistem anda dalam talian, memeriksanya setiap enam bulan dan memberi waranti kerja pemasangan 3 tahun.']
      ],
      areas: 'Kangar, Arau, Padang Besar, Kuala Perlis dan Simpang Empat.'
    },
    zh: {
      title: '玻璃市太阳能安装：加央、亚娄 | Eternalgy',
      desc: '为玻璃市住宅和商家安装太阳能。在我们比较的 12 个城市中，加央的发电量排第二。查看每月数据和住宅回扣。',
      h1: '玻璃市太阳能',
      answer: '玻璃市虽小，阳光却很强。在加央，10 kWp 的系统平均每月发电约 1,220 度，在我们比较的 12 个城市中仅次于亚罗士打。Eternalgy 承接加央、亚娄和巴东勿刹的住宅与商业项目。',
      sections: [{
        h: '年头干燥，年尾多雨',
        p: ['发电量在三月达到高峰，10 kWp 约 1,461 度，到十一月下降 27%。三月的抵扣额不能留到十一月用，所以我们按全年来定大小，不按最好的月份。']
      }, {
        h: '谁来施工',
        p: ['玻璃市是离我们办事处最远的州属之一。我们会减少来回次数、每次多留几天来完成勘察和安装，并在线监控系统。决定之前，请先向我们要勘察日期。']
      }],
      work: [],
      qa: [
        ['外州公司装好以后还会跟进吗？', '不管找哪一家安装商，您都应该问这个问题。我们在线监控您的系统，每六个月检查一次，并提供 3 年安装工艺保修。']
      ],
      areas: '加央、亚娄、巴东勿刹、瓜拉玻璃市和 Simpang Empat。'
    }
  },

  pahang: {
    name: { ms: 'Pahang', zh: '彭亨' }, city: { ms: 'Kuantan', zh: '关丹' },
    ms: {
      title: 'Pasang Solar Pahang: Kuantan, Temerloh & Bentong | Eternalgy',
      desc: 'Solar untuk rumah, resort dan kilang di Pahang. Penjanaan Disember di Kuantan satu pertiga lebih rendah daripada Mac. Lihat cara merancang untuk monsun.',
      h1: 'Pasang solar di Pahang',
      answer: 'Eternalgy memasang solar untuk rumah, resort dan kilang di Pahang. Sistem 10 kWp di Kuantan menjana kira-kira 1,188 kWh pada bulan biasa, 8% lebih tinggi daripada Kuala Lumpur, tetapi monsun menurunkan Disember kepada kira-kira 937 kWh.',
      sections: [{
        h: 'Pantai timur atau sebelah barat banjaran?',
        p: ['Angka ini untuk Kuantan, di tepi pantai. Cuaca di Bentong, Temerloh dan Cameron Highlands berbeza, jadi kami semak angka untuk alamat anda sendiri.']
      }, {
        h: 'Siapa yang buat kerja',
        p: ['Kami tiada pejabat di Pahang, jadi kami tetapkan tarikh tinjauan dengan anda dahulu. Jurutera reka bentuk solar kami, Ahmad Safwan, pernah bekerja untuk ladang solar Gebeng, berhampiran Kuantan.']
      }],
      work: [],
      qa: [
        ['Seteruk mana monsun untuk solar di Kuantan?', 'Disember kira-kira 33% di bawah Mac. Bil anda lebih tinggi pada bulan-bulan itu, jadi nilaikan penjimatan untuk setahun penuh.'],
        ['Bolehkah resort di Pahang menggunakan solar?', 'Sebahagiannya. Resort banyak menggunakan elektrik pada waktu malam, ketika solar tidak menjana. Bateri atau sistem siang yang lebih kecil mungkin lebih sesuai. Kami pernah memasang sistem di resort tepi pantai dan tapak bateri luar grid di Pengerang, Johor.']
      ],
      areas: 'Kuantan, Gebeng, Balok, Pekan, Temerloh, Mentakab, Bentong, Raub, Jerantut, Cameron Highlands dan kawasan sekitar.'
    },
    zh: {
      title: '彭亨太阳能安装：关丹、淡马鲁、文冬 | Eternalgy',
      desc: '为彭亨住宅、度假村和工厂安装太阳能。关丹十二月的发电量比三月少三分之一。看看如何为季候风做准备。',
      h1: '彭亨太阳能',
      answer: 'Eternalgy 为彭亨的住宅、度假村和工厂安装太阳能。在关丹，10 kWp 的系统平均每月发电约 1,188 度，比吉隆坡高 8%，但季候风会让十二月的发电量降到约 937 度。',
      sections: [{
        h: '东海岸，还是山脉以西？',
        p: ['以上是沿海城市关丹的数据。文冬、淡马鲁和金马仑高原的天气不同，所以我们会按您的地址查数据。']
      }, {
        h: '谁来施工',
        p: ['我们在彭亨没有办事处，所以会先和您约定勘察日期。我们的太阳能设计工程师 Ahmad Safwan 曾参与关丹附近的格宾太阳能电站项目。']
      }],
      work: [],
      qa: [
        ['季候风对关丹的太阳能影响多大？', '十二月比三月低约 33%。那几个月的电费会高一些，所以要看全年的节省。'],
        ['彭亨的度假村可以靠太阳能供电吗？', '可以供应一部分。度假村晚上用电多，而太阳能晚上不发电。加电池，或装较小的日间系统，可能更合适。我们在柔佛边佳兰做过海滨度假村和离网电池项目。']
      ],
      areas: '关丹、格宾、Balok、北根、淡马鲁、文德甲、文冬、劳勿、而连突、金马仑高原及附近地区。'
    }
  },

  terengganu: {
    name: { ms: 'Terengganu', zh: '登嘉楼' }, city: { ms: 'Kuala Terengganu', zh: '瓜拉登嘉楼' },
    ms: {
      title: 'Pasang Solar Terengganu: Matahari dan Monsun | Eternalgy',
      desc: 'Penjanaan solar di Terengganu kuat, tetapi beza antara musim paling besar antara 12 bandar yang kami bandingkan: Disember 37% di bawah Mac.',
      h1: 'Pasang solar di Terengganu',
      answer: 'Matahari di Terengganu kuat: sistem 10 kWp di Kuala Terengganu menjana kira-kira 1,201 kWh pada bulan biasa, 9% lebih tinggi daripada Kuala Lumpur. Beza antara bulannya juga paling besar antara 12 bandar yang kami bandingkan, daripada 1,471 kWh pada bulan Mac kepada 930 kWh pada bulan Disember.',
      sections: [{
        h: 'Mengapa perbezaan ini penting',
        p: ['Di bawah Solar ATAP, baki kredit luput pada akhir setiap bil. Hasil besar pada bulan Mac tidak boleh menampung Disember yang basah. Sebut harga yang jujur menunjukkan kesemua 12 bulan, bukan satu purata.']
      }, {
        h: 'Siapa yang buat kerja',
        p: ['Kami tiada pejabat di Terengganu. Kami sahkan tarikh tinjauan sebelum meminta apa-apa, dan memantau sistem dalam talian selepas serahan.']
      }],
      work: [],
      qa: [
        ['Perlukah saya tambah bateri untuk musim monsun?', 'Bukan untuk sebab itu. Bateri rumah memindahkan tenaga dari siang ke malam, bukan dari Mac ke Disember. Bateri berguna jika anda mahu bekalan semasa gangguan elektrik atau banyak menggunakan elektrik pada waktu malam.'],
        ['Adakah solar berfungsi pada hari hujan?', 'Ya, tetapi kurang. Panel menggunakan cahaya siang, bukan haba, jadi masih menjana walaupun mendung. Pada bulan Disember pun, sistem 10 kWp di Kuala Terengganu masih menjana kira-kira 930 kWh.']
      ],
      areas: 'Kuala Terengganu, Kuala Nerus, Kemaman, Kerteh, Dungun, Marang, Besut, Setiu dan kawasan sekitar.'
    },
    zh: {
      title: '登嘉楼太阳能安装：阳光与季候风 | Eternalgy',
      desc: '登嘉楼的太阳能发电量高，但季节差距也是我们比较的 12 个城市中最大的：十二月比三月低 37%。看看怎样选对大小。',
      h1: '登嘉楼太阳能',
      answer: '登嘉楼阳光充足：在瓜拉登嘉楼，10 kWp 的系统平均每月发电约 1,201 度，比吉隆坡高 9%。这里的月份差距也是我们比较的 12 个城市中最大的，从三月的 1,471 度降到十二月的 930 度。',
      sections: [{
        h: '为什么这个差距很重要',
        p: ['在 Solar ATAP 计划下，未用完的抵扣额在每期账单结束时作废。三月发得再多，也补不了多雨的十二月。诚实的报价会列出全部 12 个月，而不是只给一个平均数。']
      }, {
        h: '谁来施工',
        p: ['我们在登嘉楼没有办事处。我们会先确定勘察日期，再谈其他事项；交付后在线监控系统。']
      }],
      work: [],
      qa: [
        ['需要为季候风加装电池吗？', '不必为了这个原因。家用电池是把白天的电留到晚上，不是把三月的电留到十二月。如果您想在停电时有后备电源，或者晚上用电较多，电池才有意义。'],
        ['下雨天太阳能还能发电吗？', '可以，但会减少。太阳能板靠光线发电，不是靠热量，所以阴天仍能发电。即使在十二月，瓜拉登嘉楼的 10 kWp 系统仍能发约 930 度。']
      ],
      areas: '瓜拉登嘉楼、Kuala Nerus、甘马挽、Kerteh、龙运、马江、勿述、士兆及附近地区。'
    }
  },

  kelantan: {
    name: { ms: 'Kelantan', zh: '吉兰丹' }, city: { ms: 'Kota Bharu', zh: '哥打峇鲁' },
    ms: {
      title: 'Pasang Solar Kelantan: Panduan Kota Bharu | Eternalgy',
      desc: 'Berbaloikah solar di Kelantan? Kota Bharu menjana kira-kira 10% lebih setahun daripada Kuala Lumpur, tetapi turun ketara semasa monsun.',
      h1: 'Pasang solar di Kelantan',
      answer: 'Kelantan lebih cerah daripada yang disangka ramai. Sistem 10 kWp di Kota Bharu menjana kira-kira 1,204 kWh pada bulan biasa, 10% lebih tinggi daripada Kuala Lumpur. Eternalgy menerima projek rumah dan perniagaan di Kota Bharu dan bandar berhampiran.',
      sections: [{
        h: 'Dua perkara untuk diperiksa dahulu',
        p: ['Kedua-duanya lebih penting di Kelantan berbanding kebanyakan negeri lain.'],
        rows: [
          ['Paras banjir', 'Letakkan inverter, suis dan bateri di atas paras banjir tertinggi di kawasan anda. Minta perkara ini secara bertulis dalam reka bentuk.'],
          ['Bil Disember anda', 'Penjanaan turun kepada kira-kira 925 kWh bagi 10 kWp, 36% di bawah Mac.']
        ]
      }, {
        h: 'Siapa yang buat kerja',
        p: ['Kami tiada pejabat di Kelantan. Kami sahkan tarikh tinjauan sebelum meminta apa-apa, dan memantau sistem dalam talian selepas serahan.']
      }],
      work: [],
      qa: [
        ['Berbaloikah solar di Kelantan jika ada monsun?', 'Untuk setahun penuh, ya: kira-kira 1,445 kWh bagi setiap kWp, lebih tinggi daripada KL, Selangor dan Johor. Monsun menurunkan November hingga Januari, dan bulan yang cerah menampungnya dalam jumlah setahun. Kredit pula tidak boleh dibawa antara bulan, jadi saiz sistem penting.'],
        ['Bolehkah masjid atau surau di Kelantan mendapat bantuan solar?', 'Boleh. Program persekutuan SuRIA Bakti memberi RM1,000 bagi setiap kWac, sehingga RM10,000, untuk rumah ibadat dan rumah kebajikan berdaftar. Program ini dari 1 Januari hingga 31 Disember 2027.']
      ],
      areas: 'Kota Bharu, Kubang Kerian, Pengkalan Chepa, Pasir Mas, Tumpat, Tanah Merah, Machang, Bachok, Pasir Puteh dan kawasan sekitar.'
    },
    zh: {
      title: '吉兰丹太阳能安装：哥打峇鲁指南 | Eternalgy',
      desc: '在吉兰丹装太阳能值得吗？哥打峇鲁全年发电量比吉隆坡高约 10%，但季候风期间明显下降。查看每个月的数据。',
      h1: '吉兰丹太阳能',
      answer: '吉兰丹的阳光比很多人想象的好。在哥打峇鲁，10 kWp 的系统平均每月发电约 1,204 度，比吉隆坡高 10%。Eternalgy 承接哥打峇鲁及附近城镇的住宅与商业项目。',
      sections: [{
        h: '先查两件事',
        p: ['这两点在吉兰丹比在多数州属更重要。'],
        rows: [
          ['淹水高度', '逆变器、开关和电池都要装在当地最高淹水线以上。请要求在设计书里写明。'],
          ['十二月的电费', '10 kWp 的发电量会降到约 925 度，比三月低 36%。']
        ]
      }, {
        h: '谁来施工',
        p: ['我们在吉兰丹没有办事处。我们会先确定勘察日期，再谈其他事项；交付后在线监控系统。']
      }],
      work: [],
      qa: [
        ['吉兰丹有季候风，装太阳能值得吗？', '看全年是值得的：每 kWp 每年约 1,445 度，高于吉隆坡、雪兰莪和柔佛。季候风让十一月到一月的发电量下降，但全年总量由晴朗的月份补回来。不过抵扣额不能跨月使用，所以系统大小很重要。'],
        ['吉兰丹的清真寺或祈祷室可以获得太阳能资助吗？', '可以。联邦计划 SuRIA Bakti 为注册的宗教场所和福利院提供每 kWac RM1,000 的回扣，最高 RM10,000，期限为 2027 年 1 月 1 日至 12 月 31 日。']
      ],
      areas: '哥打峇鲁、Kubang Kerian、Pengkalan Chepa、巴西马、道北、丹那美拉、马樟、Bachok、巴西富地及附近地区。'
    }
  }
};
