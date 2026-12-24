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
  atlas: all({ en: 'Global Solar Atlas' }, 'https://globalsolaratlas.info/')
};

module.exports = { SRC };
