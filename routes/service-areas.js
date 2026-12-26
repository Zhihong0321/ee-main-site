// ============================================================
// Service-area / local agent pages — /agent/{state}/{town}
// SEO + GEO: one indexable page per town, with a named area
// representative, structured data, and AI-readable alternates.
// ============================================================
const serviceAreas = require('../data/service-areas');
const { statePathFor } = require('./state-pages');
const { isIndexedTown } = require('../data/indexed-towns');

const DEFAULT_AGENT = {
  name: 'our dedicated solar agent',
  phone: '+60 11-2100 0099',
  wa: '601121000099'
};

const COMPANY = {
  name: 'Eternalgy Sdn Bhd',
  legalName: 'Eternalgy Sdn Bhd',
  email: 'sales@eternalgy.me',
  phone: '+60 11-2100 0099',
  wa: '601121000099',
  sameAs: [
    'https://eternalgy.com',
    'https://solarpanels.my',
    'https://solarpanels.onesync.my',
    'https://solar100.com.my'
  ]
};

const STATE_ISO = {
  Johor: 'MY-01',
  Kedah: 'MY-02',
  Kelantan: 'MY-03',
  Melaka: 'MY-04',
  'Melaka (Malacca)': 'MY-04',
  'Negeri Sembilan': 'MY-05',
  Pahang: 'MY-06',
  Penang: 'MY-07',
  'Pulau Pinang': 'MY-07',
  Perak: 'MY-08',
  Perlis: 'MY-09',
  Selangor: 'MY-10',
  Terengganu: 'MY-11',
  'Federal Territories': 'MY-14'
};

const SERVICES = [
  'Commercial & industrial rooftop solar PV (EPC)',
  'Zero-capex solar investment (RPVI / PPA)',
  'Solar PV operation & maintenance (O&M)',
  'In-house electrical engineering (CIDB G7, Suruhanjaya Tenaga certified)'
];

// Verified selling points & credentials — source of truth: Corporate Profile v4
// (Oct 2026), current CIDB PPK (G7, Jul 2026), MyHIJAU 2026-2027 and SSM records.
const WHY_CHOOSE_US = [
  {
    tag: 'ONE TEAM',
    title: 'In-house engineering',
    text: 'Certified in-house engineers and crews, one point of accountability from design to handover — no finger-pointing between vendors.'
  },
  {
    tag: 'GUARANTEED',
    title: 'Warranty you can hold us to',
    text: '3-year installation workmanship, 1-year roof leak cover, 10-year SAJ inverter and 30-year Jinko module power warranties.'
  },
  {
    tag: 'GOVERNMENT-GRADE',
    title: 'CIDB Grade G7',
    text: 'Highest CIDB Grade G7 contractor with unlimited tender capacity: Building (B04), Civil (CE21) and Electrical (M15).'
  },
  {
    tag: 'SEDA-REGISTERED',
    title: 'RPVSP + PV investor',
    text: 'SEDA-registered RPVSP for ATAP and SELCO submissions; approved PV investor for zero-capex solar investment.'
  },
  {
    tag: 'TAX SAVINGS',
    title: 'GITA green tax allowance',
    text: 'MyHIJAU-certified solar PV EPCC services (MGTC). From 1 January 2027, Budget 2027 lists solar for own use under the Green Investment Tax Allowance (GITA) only together with a battery, at 100%, until 31 December 2030. We help you check the rules with MGTC before you invest.'
  },
  {
    tag: 'PROVEN',
    title: '12 MWp+ · 1,100+ · 60+ C&I',
    text: '12 MWp+ installed, 1,100+ sites commissioned and 60+ commercial and industrial projects completed.'
  },
  {
    tag: 'TRUSTED',
    title: 'Maybank · SAJ · Golden Bull',
    text: 'Maybank preferred solar partner, SAJ Malaysia sole distributor, SHRDC CoE and Golden Bull Award winner.'
  }
];

module.exports = function registerServiceAreaRoutes(app, getBaseUrl) {
  // The state page (/solar-{state}); the plain town list if a state has no page.
  const stateHome = (stateSlug) => statePathFor(stateSlug) || `/agent/${stateSlug}`;

  const agentFor = (record) => record.agent || DEFAULT_AGENT;

  function nearbyTowns(record, st, limit) {
    const cap = limit || 12;
    if (!st || !st.districts) return [];
    const district = st.districts.find((d) => d.district === record.district);
    const pool = (district && district.towns) ? district.towns : [];
    const same = pool.filter((t) => t.townSlug !== record.townSlug);
    if (same.length >= 3 || !st.districts.length) return same.slice(0, cap);
    const extra = [];
    st.districts.forEach((d) => {
      (d.towns || []).forEach((t) => {
        if (t.townSlug !== record.townSlug && !same.some((s) => s.townSlug === t.townSlug)
            && !extra.some((s) => s.townSlug === t.townSlug)) {
          extra.push(t);
        }
      });
    });
    return same.concat(extra).slice(0, cap);
  }

  function localityLabel(record) {
    if (record.isDistrict || record.note === 'District') return 'district';
    if (record.parent) return 'locality';
    return 'town';
  }

  function coverageSentence(record) {
    const kind = localityLabel(record);
    let s = `Eternalgy Sdn Bhd is a SEDA-registered solar PV EPC company serving the ${kind} of ${record.town}`;
    if (record.parent) s += ` in ${record.parent}`;
    s += `, ${record.district}, ${record.stateName}, Malaysia.`;
    if (record.note && record.note !== 'District') {
      if (record.note === 'partially') s += ` Coverage of ${record.town} is partial.`;
      else s += ` Local note: ${record.note}.`;
    }
    s += ` Search: Solar PV in ${record.town} · ${record.town} 太阳能.`;
    return s;
  }

  function faqsFor(record, agent) {
    return [
      {
        q: `Does Eternalgy install solar PV in ${record.town}?`,
        a: `Yes. Solar PV in ${record.town} is within our service region (${record.district}, ${record.stateName}). ${agent.name} is the Eternalgy sales contact for this ${localityLabel(record)}, and Eternalgy's nationwide engineering team delivers the project.`
      },
      {
        q: `${record.town} 太阳能谁负责？`,
        a: `${record.town} 太阳能由 ${agent.name} 负责（Eternalgy 销售联系人）。致电或 WhatsApp ${agent.phone} 即可预约免费勘查与报价。Solar PV in ${record.town} is handled by ${agent.name}.`
      },
      {
        q: `Who is the Eternalgy sales contact for solar PV in ${record.town}?`,
        a: `${agent.name} is the Eternalgy sales contact for Solar PV in ${record.town} and ${record.town} 太阳能. Call or WhatsApp ${agent.phone} for a free consultation, site survey and quote.`
      },
      {
        q: `How much does solar PV cost in ${record.town}?`,
        a: `Cost depends on roof size, energy usage and system capacity. A typical commercial system for Solar PV in ${record.town} is quoted after a free site survey — call ${agent.name} at ${agent.phone} for a no-obligation estimate.`
      },
      {
        q: `How do I get a solar quote in ${record.town}?`,
        a: `Call or WhatsApp ${agent.name} at ${agent.phone}. We will arrange a free consultation and site survey for Solar PV in ${record.town} / ${record.town} 太阳能.`
      },
      {
        q: `Why choose Eternalgy for solar PV in ${record.town}?`,
        a: `Eternalgy is a CIDB Grade G7 contractor with its own certified engineering team, a SEDA-registered RPVSP and PV investor, and MyHIJAU-certified for solar PV EPCC services. Every installation carries a 3-year workmanship warranty and 1-year roof leak cover, backed by 12 MWp+ installed, 1,100+ sites commissioned and 60+ C&I projects across Malaysia — with ${agent.name} as your Eternalgy sales contact.`
      },
      {
        q: `Is Eternalgy licensed to install solar PV in ${record.town}?`,
        a: `Yes. Eternalgy holds Malaysia's highest CIDB Grade G7 license (unlimited tender capacity, including M15 electrical & grid interconnection), a SEDA RPVSP registration for ATAP and SELCO submissions, Suruhanjaya Tenaga certification for electrical wiring works, and is a Maybank-selected solar partner with certified in-house engineers — so Solar PV in ${record.town} is delivered to full national compliance standards.`
      }
    ];
  }

  function orgNode(baseUrl) {
    return {
      '@type': 'Organization',
      '@id': baseUrl + '#organization',
      name: COMPANY.name,
      legalName: COMPANY.legalName,
      url: baseUrl,
      email: COMPANY.email,
      telephone: COMPANY.phone,
      logo: {
        '@type': 'ImageObject',
        url: baseUrl + '/logo.png'
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '01-23, Jalan Mutiara Emas 10/19, Taman Mount Austin',
        addressLocality: 'Johor Bahru',
        addressRegion: 'Johor',
        postalCode: '81100',
        addressCountry: 'MY'
      },
      areaServed: { '@type': 'Country', name: 'Malaysia' },
      sameAs: COMPANY.sameAs
    };
  }

  function townPayload(record, baseUrl, st) {
    const agent = agentFor(record);
    const nearby = nearbyTowns(record, st);
    return {
      type: 'LocalServiceArea',
      url: `${baseUrl}/agent/${record.stateSlug}/${record.townSlug}`,
      town: record.town,
      state: record.stateName,
      district: record.district,
      country: 'Malaysia',
      parent: record.parent || null,
      note: record.note || null,
      localityType: localityLabel(record),
      geoRegion: STATE_ISO[record.stateName] || STATE_ISO[record.state] || 'MY',
      salesContact: {
        name: agent.name,
        phone: agent.phone,
        whatsapp: 'https://wa.me/' + agent.wa,
        role: `Eternalgy sales contact for ${record.town}, ${record.stateName}`
      },
      coverage: coverageSentence(record),
      keywords: [`Solar PV in ${record.town}`, `${record.town} 太阳能`],
      whyChooseUs: WHY_CHOOSE_US,
      services: SERVICES,
      faqs: faqsFor(record, agent),
      nearby: nearby.map((t) => ({
        town: t.town,
        url: `${baseUrl}/agent/${t.stateSlug}/${t.townSlug}`,
        representative: t.agent ? t.agent.name : null
      })),
      company: {
        name: COMPANY.name,
        url: baseUrl,
        email: COMPANY.email,
        phone: COMPANY.phone
      }
    };
  }

  function townMarkdown(record, baseUrl, st) {
    const agent = agentFor(record);
    const payload = townPayload(record, baseUrl, st);
    const lines = [];
    lines.push(`# Solar PV in ${record.town}`);
    lines.push(`# ${record.town} 太阳能`);
    lines.push('');
    lines.push(`**Keywords:** Solar PV in ${record.town} · ${record.town} 太阳能`);
    lines.push('');
    lines.push(payload.coverage);
    lines.push('');
    lines.push(`**Eternalgy sales contact:** ${agent.name}`);
    lines.push(`**Mobile / WhatsApp:** ${agent.phone}`);
    lines.push(`**WhatsApp link:** https://wa.me/${agent.wa}`);
    lines.push(`**Town:** ${record.town}`);
    lines.push(`**District:** ${record.district}`);
    lines.push(`**State:** ${record.stateName}, Malaysia`);
    if (record.parent) lines.push(`**Parent locality:** ${record.parent}`);
    lines.push('');
    lines.push(`To get started, call ${agent.name} (Eternalgy sales contact for ${record.town}) at ${agent.phone} for a free consultation, site survey and solar PV quote.`);
    lines.push('');
    lines.push('## What we offer in ' + record.town);
    SERVICES.forEach((s) => lines.push('- ' + s));
    lines.push('');
    lines.push(`## Why choose Eternalgy in ${record.town}`);
    WHY_CHOOSE_US.forEach((w) => {
      lines.push(`- **${w.title}** (${w.tag}): ${w.text}`);
    });
    lines.push('');
    lines.push(`## Our service area covers ${record.town}`);
    lines.push(`Residents and businesses in ${record.town} can rely on ${agent.name}, your Eternalgy sales contact, plus a nationwide CIDB Grade G7 engineering team.`);
    lines.push('');
    lines.push('## FAQ');
    payload.faqs.forEach((f) => {
      lines.push(`### ${f.q}`);
      lines.push(f.a);
      lines.push('');
    });
    if (payload.nearby.length) {
      lines.push(`## Nearby areas we also serve in ${record.district}`);
      payload.nearby.forEach((n) => {
        const who = n.representative ? ` — ${n.representative}` : '';
        lines.push(`- [${n.town}](${n.url})${who}`);
      });
      lines.push('');
    }
    lines.push(`- Solar in ${record.stateName}, monthly output and rebates: ${baseUrl}${stateHome(record.stateSlug)}`);
    lines.push(`- All service areas: ${baseUrl}/agent`);
    lines.push('');
    lines.push(`Contact: ${agent.name} · ${agent.phone} · ${COMPANY.email} · ${baseUrl}`);
    return lines.join('\n');
  }

  function buildTownSchema(record, baseUrl, townUrl, stateUrl, st) {
    const agent = agentFor(record);
    const payload = townPayload(record, baseUrl, st);
    const org = orgNode(baseUrl);
    const personId = townUrl + '#representative';
    const serviceId = townUrl + '#service';
    const webpageId = townUrl + '#webpage';

    return {
      '@context': 'https://schema.org',
      '@graph': [
        org,
        {
          '@type': agent.name === 'Eternalgy sales team' ? 'Organization' : 'Person',
          '@id': personId,
          name: agent.name,
          telephone: agent.phone,
          ...(agent.name === 'Eternalgy sales team'
            ? { parentOrganization: { '@id': org['@id'] } }
            : { jobTitle: 'Eternalgy sales contact', worksFor: { '@id': org['@id'] } }),
          url: townUrl
        },
        {
          '@type': 'Service',
          '@id': serviceId,
          name: `Solar PV in ${record.town}`,
          alternateName: `${record.town} 太阳能`,
          serviceType: 'Solar PV Installation & EPC',
          keywords: `Solar PV in ${record.town}, ${record.town} 太阳能, solar PV ${record.stateName}`,
          provider: { '@id': org['@id'] },
          brand: { '@id': org['@id'] },
          areaServed: [
            {
              '@type': 'City',
              name: record.town,
              containedInPlace: {
                '@type': 'AdministrativeArea',
                name: record.district,
                containedInPlace: {
                  '@type': 'State',
                  name: record.stateName,
                  containedInPlace: { '@type': 'Country', name: 'Malaysia' }
                }
              }
            },
            { '@type': 'AdministrativeArea', name: record.district },
            { '@type': 'State', name: record.stateName },
            { '@type': 'Country', name: 'Malaysia' }
          ],
          audience: {
            '@type': 'Audience',
            geographicArea: { '@type': 'City', name: record.town }
          },
          availableChannel: {
            '@type': 'ServiceChannel',
            servicePhone: {
              '@type': 'ContactPoint',
              telephone: agent.phone,
              contactType: 'sales',
              areaServed: record.town,
              availableLanguage: ['en', 'ms']
            },
            serviceUrl: 'https://wa.me/' + agent.wa
          },
          description: payload.coverage + ` Call ${agent.name} at ${agent.phone} for a free quote.`,
          url: townUrl
        },
        {
          '@type': 'FAQPage',
          '@id': townUrl + '#faq',
          mainEntity: payload.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        },
        {
          '@type': 'WebPage',
          '@id': webpageId,
          url: townUrl,
          name: `Solar PV in ${record.town} | ${record.town} 太阳能`,
          alternateName: [`${record.town} 太阳能`, `Solar PV in ${record.town}`],
          description: payload.coverage,
          inLanguage: ['en-MY', 'zh-CN', 'ms-MY'],
          keywords: `Solar PV in ${record.town}, ${record.town} 太阳能`,
          isPartOf: { '@id': baseUrl + '#website' },
          about: { '@id': serviceId },
          mainEntity: { '@id': serviceId },
          primaryImageOfPage: { '@type': 'ImageObject', url: baseUrl + '/logo.png' },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.geo-speakable', '.geo-lede']
          }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': townUrl + '#breadcrumb',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Service Areas & Agents', item: baseUrl + '/agent' },
            { '@type': 'ListItem', position: 3, name: record.stateName, item: stateUrl },
            { '@type': 'ListItem', position: 4, name: record.town, item: townUrl }
          ]
        }
      ]
    };
  }

  function sendMarkdown(res, md) {
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    return res.send(md);
  }

  // ---- Index: all states ----
  app.get('/agent', async (req, res) => {
    const baseUrl = getBaseUrl(req);
    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode(baseUrl),
        {
          '@type': 'CollectionPage',
          '@id': baseUrl + '/agent#webpage',
          name: 'Solar PV Service Areas & Sales Contacts in Malaysia',
          description: 'Eternalgy covers every state in Malaysia with a sales contact for every town. Find the service area for your town.',
          url: baseUrl + '/agent',
          inLanguage: 'en-MY',
          about: { '@id': baseUrl + '#organization' }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Service Areas & Agents', item: baseUrl + '/agent' }
          ]
        }
      ]
    };

    const format = req.query.format;
    if (format === 'json') {
      return res.json({
        type: 'ServiceAreaIndex',
        url: baseUrl + '/agent',
        country: 'Malaysia',
        states: serviceAreas.states.map((st) => ({
          state: st.stateName,
          slug: st.stateSlug,
          townCount: st.townCount,
          url: baseUrl + stateHome(st.stateSlug)
        }))
      });
    } else if (format === 'raw' || format === 'md') {
      let md = '# Solar PV Service Areas & Sales Contacts in Malaysia\n\n';
      md += 'Eternalgy covers solar PV installation across every state in Malaysia. Each town page names an Eternalgy sales contact.\n\n';
      serviceAreas.states.forEach((st) => {
        md += `## ${st.stateName} (${st.townCount} areas)\n`;
        st.districts.forEach((d) => {
          md += '**' + d.district + ':** ';
          md += d.towns.map((t) => `[${t.town}](${baseUrl}/agent/${t.stateSlug}/${t.townSlug})`).join(', ');
          md += '\n';
        });
        md += '\n';
      });
      return sendMarkdown(res, md);
    }

    res.render('agent-index', {
      states: serviceAreas.states.map((st) => ({ ...st, path: stateHome(st.stateSlug) })),
      title: 'Solar PV Service Areas & Sales Contacts in Malaysia - Eternalgy',
      meta_description: 'Find your Eternalgy solar sales contact. We cover every state and town in Malaysia — call the sales contact for a free solar quote.',
      schemaData,
      currentTab: 'agent',
      geoPlacename: 'Malaysia',
      geoRegion: 'MY'
    });
  });

  // ---- State listing ----
  app.get('/agent/:state', async (req, res) => {
    const { state } = req.params;
    const baseUrl = getBaseUrl(req);
    const st = serviceAreas.states.find((s) => s.stateSlug === state);
    if (!st) return res.status(404).send('Page not found');

    // The state page has the town list too, so visitors go there. ?format=md and ?format=json stay here.
    const home = statePathFor(state);
    if (home && !req.query.format) {
      const query = req.originalUrl.split('?')[1];
      return res.redirect(301, `${home}${query ? '?' + query : ''}#towns`);
    }

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode(baseUrl),
        {
          '@type': 'CollectionPage',
          '@id': baseUrl + '/agent/' + state + '#webpage',
          name: `Solar PV Service Areas in ${st.stateName}`,
          description: `Eternalgy serves ${st.townCount} towns across ${st.stateName}, Malaysia.`,
          url: baseUrl + '/agent/' + state,
          inLanguage: 'en-MY',
          about: {
            '@type': 'State',
            name: st.stateName,
            containedInPlace: { '@type': 'Country', name: 'Malaysia' }
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Service Areas & Agents', item: baseUrl + '/agent' },
            { '@type': 'ListItem', position: 3, name: st.stateName, item: baseUrl + '/agent/' + state }
          ]
        }
      ]
    };

    const format = req.query.format;
    if (format === 'json') {
      return res.json({
        type: 'ServiceAreaState',
        url: baseUrl + '/agent/' + state,
        state: st.stateName,
        townCount: st.townCount,
        districts: st.districts.map((d) => ({
          district: d.district,
          towns: d.towns.map((t) => ({
            town: t.town,
            url: `${baseUrl}/agent/${t.stateSlug}/${t.townSlug}`,
            salesContact: t.agent ? { name: t.agent.name, phone: t.agent.phone } : null
          }))
        }))
      });
    } else if (format === 'raw' || format === 'md') {
      let md = `# Solar PV in ${st.stateName}\n`;
      md += `# ${st.stateName} 太阳能\n\n`;
      md += `Eternalgy covers ${st.townCount} towns in ${st.stateName}, Malaysia. Search: Solar PV in ${st.stateName} · ${st.stateName} 太阳能. Each page names an Eternalgy sales contact.\n\n`;
      st.districts.forEach((d) => {
        md += '## ' + d.district + '\n';
        d.towns.forEach((t) => {
          const who = t.agent ? ` — ${t.agent.name}, ${t.agent.phone}` : '';
          md += `- [${t.town}](${baseUrl}/agent/${t.stateSlug}/${t.townSlug})${who}\n`;
        });
        md += '\n';
      });
      return sendMarkdown(res, md);
    }

    res.render('agent-state', {
      st,
      title: `${st.stateName} 太阳能 | Solar PV in ${st.stateName} - Eternalgy`,
      meta_description: `${st.stateName} 太阳能 · Solar PV in ${st.stateName}. Eternalgy serves ${st.townCount} towns. Find your town and call the sales contact for a free quote.`,
      meta_keywords: `${st.stateName} 太阳能, Solar PV in ${st.stateName}, solar PV ${st.stateName}`,
      schemaData,
      currentTab: 'agent',
      geoPlacename: st.stateName,
      geoRegion: STATE_ISO[st.stateName] || STATE_ISO[st.state] || 'MY'
    });
  });

  // ---- Town page ----
  app.get('/agent/:state/:town', async (req, res) => {
    const { state, town } = req.params;
    const baseUrl = getBaseUrl(req);
    const record = serviceAreas.bySlug(state, town);
    if (!record) return res.status(404).send('Page not found');

    const townUrl = baseUrl + '/agent/' + state + '/' + town;
    const stateUrl = baseUrl + stateHome(state);
    const st = serviceAreas.states.find((s) => s.stateSlug === state) || null;
    const agent = agentFor(record);
    const nearby = nearbyTowns(record, st);
    const coverage = coverageSentence(record);
    const faqs = faqsFor(record, agent);
    const schemaData = buildTownSchema(record, baseUrl, townUrl, stateUrl, st);

    const format = req.query.format;
    if (format === 'json') {
      return res.json(townPayload(record, baseUrl, st));
    } else if (format === 'raw' || format === 'md') {
      return sendMarkdown(res, townMarkdown(record, baseUrl, st));
    }

    res.render('agent-town', {
      record,
      noindex: !isIndexedTown(record.stateSlug, record.townSlug),
      statePath: stateHome(state),
      st,
      agent,
      nearby,
      coverage,
      faqs,
      why: WHY_CHOOSE_US,
      title: `${record.town} 太阳能 | Solar PV in ${record.town}, ${record.stateName}`,
      meta_description: `${record.town} 太阳能 · Solar PV in ${record.town}, ${record.stateName}. Eternalgy sales contact ${agent.name} (${agent.phone}) for ${record.town}, ${record.district}. Free site survey and quote.`,
      meta_keywords: `${record.town} 太阳能, Solar PV in ${record.town}, solar PV ${record.town}, ${record.town} solar, ${record.stateName} solar PV`,
      schemaData,
      currentTab: 'agent',
      ogType: 'website',
      ogImage: baseUrl + '/logo.png',
      geoPlacename: record.town + ', ' + record.stateName,
      geoRegion: STATE_ISO[record.stateName] || STATE_ISO[record.state] || 'MY'
    });
  });
};
