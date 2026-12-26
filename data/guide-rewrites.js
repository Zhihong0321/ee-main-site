// New text for old product guides whose stored text was broken or had claims without a source.
// "had" is a phrase only the old text contains, so each rewrite is applied once and later edits are kept.
// Facts: makers' own pages and data sheets, opened 26 December 2026.
const GUIDE_REWRITES = [
  {
    slug: 'saj-inverter-brand-global-market-research',
    had: 'Shenzhen IPO Withdrawal',
    title: 'SAJ Inverters and Home Batteries in Malaysia: The Range Explained',
    summary: 'Which SAJ inverter or battery fits which home: R5 and R6 for solar only, H2 for solar plus a separate battery, HS2 and HS3 for everything in one tower. Sizes and warranty terms from SAJ.',
    meta: 'SAJ R5, R6, H2, HS2 and HS3 compared: size, what each is for, and what the SAJ warranty really covers. Figures from SAJ, checked 26 December 2026.',
    tags: 'saj, inverter, battery storage, hybrid inverter, hs2, hs3',
    content: `**For solar without a battery, SAJ's home inverters are the R5 (0.7 to 8 kW) and the R6 (5 to 50 kW). If you want a battery, choose the H2 with a separate battery, or the HS2 or HS3, which put the inverter and battery in one tower.** Figures are from SAJ's Malaysia website, checked 26 December 2026.

## Which SAJ model is for what

| Model | What it is | Size on SAJ's Malaysia page | Good for |
| --- | --- | --- | --- |
| R5 | Solar inverter | 0.7 to 8 kW | Homes with solar only |
| R6 | Solar inverter | 5 to 50 kW | Larger homes, shops and small factories |
| H2 | Hybrid inverter, works with a separate battery | 3 to 30 kW, depending on the model | Homes that want a battery now or later |
| HS2 | Inverter and battery in one tower | 3 to 10 kW, battery up to 25 kWh | Homes that want a battery in one tidy unit |
| HS3 | Newer tower, with a car charger built in | Battery 5 to 40 kWh | Homes that need more storage |

![Inverter and battery storage room at the PETRONAS Pengerang off-grid site](/images/b2b/real/petronas-pengerang-bess.webp)

*An inverter with a separate battery, at our PETRONAS Pengerang project. The model shown may differ from the ones on this page.*

## What stands out

- **R6:** up to 98.8% peak efficiency, 16 A per string for high-power panels, and built-in surge protection on both the AC and DC side. Arc-fault protection (AFCI) is optional, so ask for it by name.
- **H2:** 10 A or 20 A solar input, depending on the model, and backup power when the supply fails.
- **HS2:** switches to backup in 10 milliseconds or less, and is rated IP65 for outdoor use. More in our [HS2 guide](/product-spotlight-saj-hs2-all-in-one-smart-energy-storage-system-ess-for-malaysian-homes).
- **HS3:** 17 cm thin, with a built-in DC/DC optimiser and a 7 or 11 kW car charger.

## What the SAJ warranty covers

These are SAJ's own global terms. Your contract may give you more.

| Item | SAJ's standard terms |
| --- | --- |
| Inverters (R5, R6, C6, H2, HS2, AS2) | 5 years from commissioning, or 5 years 6 months from shipment, whichever is earlier |
| Longer inverter cover | Can be bought, for 10 or 15 years. It must be ordered within 18 months of installation or 30 months of shipment, whichever is earlier |
| Batteries (B1, BU2, B2, AS1, AS2, HS2) | At least 60% of the original capacity for 10 years, or until a set amount of energy has passed through, whichever comes first |

The battery paper we read does not list the HS3. Ask for its warranty in writing before you buy.

The SAJ inverters Eternalgy installs come with 10 years of cover. Check that your contract says so, with the serial number.

## Who sells SAJ in Malaysia

Eternalgy is SAJ's sole distributor in Malaysia, according to our company partner records. We keep parts in Johor and Selangor, so most replacements do not wait for a shipment.

## Before you decide

1. **Do you need a battery?** Under Solar ATAP, spare solar earns credit on your bill. A battery makes most sense if you want backup power or use most of your power at night. See [what Solar ATAP is](/answers/what-is-solar-atap).
2. **Match the inverter to your supply.** Single-phase and three-phase homes have different limits. See [the size limits](/answers/solar-size-limit).
3. **Ask who handles a claim.** See [what happens to your warranty if an installer closes](/answers/solar-warranty-installer-closes).

## Sources

- SAJ Malaysia product pages: [R5](https://asia.saj-electric.com/en-my/r5-series), [R6](https://asia.saj-electric.com/en-my/r6-series), [H2](https://asia.saj-electric.com/en-my/h2-series), [HS2](https://asia.saj-electric.com/en-my/hs2-series), [HS3](https://asia.saj-electric.com/en-my/hs3)
- [SAJ inverter warranty, global (PDF)](https://asia.saj-electric.com/hubfs/crm-properties-file-values/SAJ_Warranty_Policy_Global-1.pdf)
- [SAJ battery warranty, global (PDF)](https://asia.saj-electric.com/hubfs/crm-properties-file-values/SAJ_Limited_Warranty_for_Batteries_energy_storage_devices_Global-1.pdf)

Checked 26 December 2026. This page replaces an earlier version that had unreadable tables and claims we could not trace to a source.`
  },
  {
    slug: 'product-spotlight-saj-hs2-all-in-one-smart-energy-storage-system-ess-for-malaysian-homes',
    had: 'plug-and-play architecture eliminates complicated wiring',
    title: 'SAJ HS2 Home Battery: Size, Backup and Warranty Explained',
    summary: 'The SAJ HS2 puts a 3 to 10 kW solar inverter and up to 25 kWh of battery in one tower. What it does in a blackout, where to put it, and what the warranty really says.',
    meta: 'SAJ HS2 home battery: 3 to 10 kW, up to 25 kWh, backup in 10 ms or less. Where to install it and what the 10-year battery warranty needs. Checked 26 December 2026.',
    tags: 'saj, hs2, home battery, battery storage, backup power',
    content: `**The SAJ HS2 is a home battery and solar inverter in one tower. The inverter is 3 to 10 kW, the battery can grow to 25 kWh, and it switches to backup in 10 milliseconds or less when the supply fails.** Figures are from SAJ, checked 26 December 2026.

## The main facts

| What | SAJ's figure |
| --- | --- |
| Inverter size | 3 to 10 kW, in single-phase (3 to 6 kW) and three-phase (5 to 10 kW) models |
| Battery | Stacked modules, up to 25 kWh in total |
| Switch to backup | 10 milliseconds or less |
| Solar input | Up to 16 A |
| Weather rating | IP65, for outdoor use |
| Existing solar | Can be added to a system you already have |

## What it does in a day

1. In the daytime, your home uses the solar first. What is left fills the battery.
2. When the battery is full, spare solar goes to TNB and earns credit under your Solar ATAP contract.
3. At night, your home uses the battery before it buys from TNB.
4. In a blackout, the battery powers the circuits connected to backup. It does not have to be the whole house, so decide with your installer which circuits matter: usually the fridge, lights, fans and internet.

## How long will it run?

Divide the battery size by what you use. As a simple example, 10 kWh of stored energy runs a steady 500 W for about 20 hours, or a 1,500 W air conditioner for between 6 and 7 hours. Real time is shorter, because a battery is not emptied completely and some energy is lost on the way.

## Where to put it

SAJ's warranty asks for a working temperature between 0 and 50°C and **no direct sunlight**. In Malaysia that means a shaded wall or a car porch with good airflow, not a west-facing wall in the open, even though the tower is rated for outdoor use.

## What the warranty really says

- **Capacity:** the battery keeps at least 60% of its original capacity for 10 years from commissioning, and no more than 10 years 6 months from shipment.
- **Energy limit:** that promise ends earlier once 3.06 MWh has passed through for every kWh of usable size. Charging and emptying it fully once a day reaches that in a little over 8 years.
- **Stay online:** the system must be registered with SAJ and connected to the internet. If not, SAJ may not honour the full 10 years, and promises at least 3 years from shipment. If your internet is down for a month or more, tell your distributor.
- **Install it soon:** the battery must be installed within 6 months of leaving SAJ. Ask for the shipment date.
- **Ask about this line:** SAJ's paper gives the standard warranty as 10 years from commissioning or 5 years 6 months from shipment, *whichever is earlier*. Ask for your end date in writing.
- **The inverter part** has its own standard cover: 5 years from commissioning, or 5 years 6 months from shipment, whichever is earlier. It can be extended.

## Is it worth it?

If you want backup power, yes, it does that job well. If you only want a lower bill, compare first: solar without a battery costs less and already earns credit for spare power. See [how export credit works](/answers/solar-credit-rollover).

Eternalgy supplies and installs the HS2 and is SAJ's sole distributor in Malaysia, according to our company partner records. See the rest of the [SAJ range](/saj-inverter-brand-global-market-research).

## Sources

- [SAJ Malaysia, HS2](https://asia.saj-electric.com/en-my/hs2-series)
- [SAJ battery warranty, global (PDF)](https://asia.saj-electric.com/hubfs/crm-properties-file-values/SAJ_Limited_Warranty_for_Batteries_energy_storage_devices_Global-1.pdf)
- [SAJ inverter warranty, global (PDF)](https://asia.saj-electric.com/hubfs/crm-properties-file-values/SAJ_Warranty_Policy_Global-1.pdf)

Checked 26 December 2026.`
  },
  {
    slug: 'jinko-solar-tiger-neo-malaysia-suitability',
    had: 'Supply Chain Security and Localized Manufacturing Dynamics',
    title: 'Jinko Tiger Neo 3.0 in Malaysia: Heat, Cloud and Warranty Explained',
    summary: 'A 650 to 670 W panel that loses 0.26% of its power for each degree above 25°C. What that means on a Malaysian roof, how much space it needs, and what the 30-year warranty promises.',
    meta: 'Jinko Tiger Neo 3.0 on a Malaysian roof: heat loss worked out, panel size and weight, and the 12 and 30-year warranties. From the data sheet, checked 26 December 2026.',
    tags: 'jinko solar, tiger neo 3.0, topcon, solar panel, heat',
    content: `**The Jinko Tiger Neo 3.0 (650 to 670 W) suits Malaysia because it loses little power in the heat: 0.26% for each degree above 25°C. On a hot roof with the cells at 55°C, that is 7.8% less than the label.** Figures are from Jinko's data sheet, checked 26 December 2026.

## The main facts

| What | Data sheet figure |
| --- | --- |
| Power | 650 to 670 W |
| Efficiency | 24.06% to 24.80% |
| Heat loss | 0.26% for each °C above 25°C |
| Rear side | Also makes power: 85% (plus or minus 5) of the front, if it gets the same light |
| Size and weight | 2,382 × 1,134 × 30 mm, 32.5 kg |
| Build | Glass on both sides, 2 mm each |
| Product warranty | 12 years |
| Power warranty | 30 years, ending at 88.85% of the original power |
| Yearly loss | 1% in the first year, then 0.35% a year |

The data sheet is marked "preliminary", so check the sheet for the exact model in your quotation.

## What the heat figure means

Panels are rated with the cells at 25°C. On a Malaysian roof in the afternoon they run much hotter, so every panel makes less than its label.

| Cell temperature | Loss | A 670 W panel gives about |
| --- | --- | --- |
| 25°C | 0% | 670 W |
| 45°C | 5.2% | 635 W |
| 55°C | 7.8% | 618 W |
| 65°C | 10.4% | 600 W |

This is our own sum from the data sheet figure, in full sun. A gap between the panels and the roof lets air through and keeps the cells cooler.

## Cloudy days

Jinko says panels of this type make 2.26% to 2.49% more in weak light, such as cloud, dawn or dusk. That is the maker's own claim, worked out from a laboratory method, not a promise for your roof. See [what solar does on cloudy and monsoon days](/answers/solar-cloudy-monsoon).

## Will it fit my roof?

One panel covers 2.7 m². Ten of them make 6.7 kWp and cover 27 m², before the space needed around the edges. At 32.5 kg each they are heavy, so have the roof checked first. On an awkward roof, smaller panels can fit better. See [solar and roof leaks](/answers/solar-roof-leak).

The rear side adds little on a normal pitched home roof, because hardly any light reaches it. It helps more on a flat roof with a light surface or on a ground system.

## What to ask before you sign

1. The exact model number, and its data sheet.
2. The serial numbers, listed on your handover papers.
3. Who makes the claim if a panel fails, and who pays for the labour.

See [how long solar panels last](/answers/solar-panel-lifespan) and [solar for your home](/home-solar).

## Sources

- [JinkoSolar, Tiger Neo 3.0](https://jinkosolar.com/en/site/tigerneo_3)
- [JinkoSolar data sheet, 650 to 670 W (PDF)](https://jinkosolarcdn.shwebspace.com/themes/basicen/skin/pdf/JKM650-670N-66QL6-BDV-D1%28P8%29%20CC-EN.pdf)

Checked 26 December 2026. This page replaces an earlier version that had unreadable tables and claims we could not trace to a source.`
  }
];

module.exports = { GUIDE_REWRITES };
