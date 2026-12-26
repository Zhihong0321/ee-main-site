// Official pages quoted on the guide pages: [label, address] in each language.
const all = (label, url) => ({ en: [label.en, url], ms: [label.ms || label.en, url], zh: [label.zh || label.en, url] });

const SRC = {
  seda: all({ en: 'SEDA Malaysia, Solar ATAP' }, 'https://www.seda.gov.my/reportal/?p=3262'),
  sedaSuria: all({ en: 'SEDA Malaysia, SuRIA extension', ms: 'SEDA Malaysia, lanjutan SuRIA', zh: 'SEDA Malaysia，SuRIA 延长公告' },
    'https://www.seda.gov.my/new-announcement-government-extends-suria-home-rebate-and-introduces-suria-bakti-for-places-of-worship-and-welfare-organisations/'),
  tnbSuria: all({ en: 'TNB, SuRIA Home questions (PDF)', ms: 'TNB, soalan lazim SuRIA Home (PDF)', zh: 'TNB，SuRIA Home 常见问题（PDF）' },
    'https://www.mytnb.com.my/-/media/Project/TNB/myTNBportal/Renewable-Energy/SOLAR-ATAP/SuRIA_Home_FAQ_EN_BM.pdf'),
  tariff: all({ en: 'Energy Commission, TNB tariff table', ms: 'Suruhanjaya Tenaga, jadual tarif TNB', zh: '能源委员会，TNB 电价表' },
    'https://myenergystats.st.gov.my/documents/d/guest/jadual-tarif-tnb-terkini'),
  tnbAtap: all({ en: 'TNB, Solar ATAP' }, 'https://www.mytnb.com.my/renewable-energy/solar-accelerated-transition-action-programme'),
  selco: all({ en: 'Energy Commission, self-consumption guideline (June 2026)', ms: 'Suruhanjaya Tenaga, garis panduan guna sendiri (Jun 2026)', zh: '能源委员会，自用太阳能指南（2026 年 6 月）' },
    'https://www.st.gov.my/sites/default/files/2026-07/Guidelines-for-Solar-Photovoltaic-for-Self-Consumption-In-Peninsular-Malaysia.pdf'),
  budget: all({ en: 'Ministry of Finance, Budget 2027 tax measures (PDF)', ms: 'Kementerian Kewangan, langkah cukai Belanjawan 2027 (PDF)', zh: '财政部，2027 年预算案税务措施（PDF）' },
    'https://belanjawan.mof.gov.my/pdf/belanjawan2027/ucapan/tax-measures.pdf'),
  mida: all({ en: 'MIDA, Budget 2027', ms: 'MIDA, Belanjawan 2027', zh: 'MIDA，2027 年预算案' },
    'https://www.mida.gov.my/budget-2027-unlocking-investment-opportunities-in-green-technology-and-global-services/'),
  directory: all({ en: 'SEDA, Registered PV Service Provider directory', ms: 'SEDA, direktori Registered PV Service Provider', zh: 'SEDA，注册光伏服务商名单' },
    'https://www.seda.gov.my/directory/registered-pv-service-provider-directory/'),
  sedaGuide: all({ en: 'SEDA Malaysia, Solar ATAP guidelines (PDF)', ms: 'SEDA Malaysia, garis panduan Solar ATAP (PDF)', zh: 'SEDA Malaysia，Solar ATAP 指南（PDF）' },
    'https://www.seda.gov.my/reportal/wp-content/uploads/2025/12/GUIDELINES-FOR-SOLAR-ACCELERATED.pdf'),
  sedaFaq: all({ en: 'SEDA Malaysia, Solar ATAP questions', ms: 'SEDA Malaysia, soalan lazim Solar ATAP', zh: 'SEDA Malaysia，Solar ATAP 常见问题' }, 'https://www.seda.gov.my/reportal/?p=3338'),
  utpDirt: all({ en: 'Universiti Teknologi PETRONAS, dirt on solar panels in Malaysia, 2018', ms: 'Universiti Teknologi PETRONAS, kotoran pada panel solar di Malaysia, 2018', zh: 'Universiti Teknologi PETRONAS，马来西亚太阳能板污垢研究，2018' }, 'https://khub.utp.edu.my/cris/display/n31973'),
  ieaDirt: all({ en: 'IEA-PVPS, soiling losses', ms: 'IEA-PVPS, kehilangan akibat kotoran', zh: 'IEA-PVPS，污垢造成的损失' }, 'https://iea-pvps.org/key-topics/soiling-losses/'),
  fade2012: all({ en: 'Jordan and Kurtz, review of panel ageing, 2012', ms: 'Jordan dan Kurtz, semakan penuaan panel, 2012', zh: 'Jordan 与 Kurtz，太阳能板老化综述，2012' }, 'https://www.osti.gov/biblio/1045052'),
  fade2022: all({ en: 'Jordan and others, 1,700-site study, 2022', ms: 'Jordan dan rakan-rakan, kajian 1,700 tapak, 2022', zh: 'Jordan 等人，1,700 个站点的研究，2022' }, 'https://www.osti.gov/biblio/1864619'),
  segmentAfa: all({ en: 'Ministry statement on AFA, 24 December 2026 (The Star)', ms: 'Kenyataan kementerian tentang AFA, 24 Disember 2026 (The Star)', zh: '能源部 AFA 声明，2026 年 12 月 24 日（The Star）' },
    'https://www.thestar.com.my/starpicks/2026/12/24/government-enhances-afa-mechanism-strengthens-protection-for-rakyat-and-industry'),
  tnb800: all({ en: 'TNB, 800 kWh protection', ms: 'TNB, perlindungan 800 kWj', zh: 'TNB，800 度保护' },
    'https://www.tnb.com.my/announcements/aras-perlindungan-bil-elektrik-diperluas-kepada-800-kwj-untuk-pelanggan-dom'),
  afa: all({ en: 'Energy Commission, monthly AFA rate', ms: 'Suruhanjaya Tenaga, kadar AFA bulanan', zh: '能源委员会，每月 AFA 费率' }, 'https://www.st.gov.my/AFA'),
  jinkoSingle: all({ en: 'JinkoSolar data sheet, 595 to 615 W (PDF)', ms: 'Helaian data JinkoSolar, 595 hingga 615 W (PDF)', zh: 'JinkoSolar 规格书，595 至 615 W（PDF）' },
    'https://www.jinkosolar.com/uploads/JKM595-615N-78HL4-(V)-F1-EN%20(IEC%202016).pdf'),
  jinkoDouble: all({ en: 'JinkoSolar data sheet, 590 to 610 W (PDF)', ms: 'Helaian data JinkoSolar, 590 hingga 610 W (PDF)', zh: 'JinkoSolar 规格书，590 至 610 W（PDF）' },
    'https://www.jinkosolar.com/uploads/61a0507f/JKM590-610N-78HL4-BDV-F1-EN.pdf'),
  strataRules: all({ en: 'Strata Management Regulations 2015, Third Schedule (PDF, copy from Kuala Lumpur City Hall)', ms: 'Peraturan Pengurusan Strata 2015, Jadual Ketiga (PDF, salinan DBKL)', zh: '2015 年分层管理条例，第三附表（PDF，吉隆坡市政局副本）' },
    'https://www.dbkl.gov.my/files/senarai-perundangan/subsidiari/2-peraturan-107.pdf'),
  atlas: all({ en: 'Global Solar Atlas' }, 'https://globalsolaratlas.info/')
};

module.exports = { SRC };
