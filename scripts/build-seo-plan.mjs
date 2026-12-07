#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const SETTINGS = [
  "Arizona BLM desert campsite with red rock horizon",
  "Utah canyonlands dispersed camp at sunrise",
  "Pacific Northwest evergreen forest clearing",
  "Colorado mountain pass camp with pine trees",
  "Coastal Oregon boondocking turnout overlooking ocean mist",
  "Montana open prairie campsite under wide sky",
  "Nevada high-desert playa camp at golden hour",
  "New Mexico mesa boondocking spot in crisp morning light",
];

const LIGHTINGS = [
  "warm golden hour side lighting",
  "crisp morning daylight with soft shadows",
  "clean overcast diffused natural light",
  "late afternoon low-angle sunlight",
  "bright midday desert sun with natural contrast",
];

const PALETTES = [
  "warm desert ochre, matte black, brushed aluminum",
  "deep pine green, slate gray, solar amber",
  "sandstone cream, charcoal, copper accents",
  "forest moss, anodized silver, lithium blue",
];

const ANGLES = [
  "eye-level three-quarter editorial shot",
  "slightly elevated 45-degree technical view",
  "low-angle outdoor camp perspective",
  "clean close-up environmental detail shot",
];

function makeVisualBrief(index, subject, action) {
  return {
    subject,
    action,
    setting: SETTINGS[index % SETTINGS.length],
    lighting: LIGHTINGS[(index * 3) % LIGHTINGS.length],
    palette: PALETTES[(index * 5) % PALETTES.length],
    cameraAngle: ANGLES[(index * 7) % ANGLES.length],
  };
}

// 1. EXACT 100 TRANSACTIONAL SPECS (14+14+12+10+10+10+8+6+8+8 = 100)
const TRANSACTIONAL_SPECS = {
  "rv-batteries": [
    ["best-12v-100ah-lifepo4-rv-battery", "best 12v 100ah lifepo4 rv battery", "Best 12V 100Ah LiFePO4 RV Batteries for Boondocking", "12V 100Ah LiFePO4 battery"],
    ["best-200ah-lifepo4-rv-battery", "best 200ah lifepo4 rv battery", "Best 200Ah LiFePO4 RV Batteries for Multi-Day Off-Grid Trips", "200Ah 12V LiFePO4 battery"],
    ["best-self-heating-lifepo4-rv-battery", "best self heating lifepo4 rv battery", "Best Self-Heating LiFePO4 RV Batteries for Winter Camping", "self-heating LiFePO4 RV battery"],
    ["best-300ah-lifepo4-rv-battery-bank", "best 300ah lifepo4 rv battery", "Best 300Ah+ High-Capacity LiFePO4 RV Batteries", "300Ah LiFePO4 battery"],
    ["best-group-24-rv-deep-cycle-battery", "best group 24 rv battery", "Best Group 24 RV Deep Cycle Batteries (LiFePO4 & AGM)", "Group 24 RV battery"],
    ["best-group-27-rv-battery", "best group 27 rv battery", "Best Group 27 RV Auxiliary Batteries for Travel Trailers", "Group 27 RV battery"],
    ["best-group-31-rv-battery", "best group 31 rv battery", "Best Group 31 RV Batteries for High-Draw Boondocking", "Group 31 RV battery"],
    ["best-24v-lifepo4-rv-battery", "best 24v lifepo4 rv battery", "Best 24V LiFePO4 RV Batteries for Heavy Inverter Systems", "24V LiFePO4 RV battery"],
    ["best-agm-rv-battery-for-boondocking", "best agm rv battery", "Best AGM RV Deep Cycle Batteries on a Budget", "12V AGM RV battery"],
    ["best-dual-6v-gc2-rv-batteries", "best 6v gc2 rv batteries", "Best 6V GC2 Golf Cart Batteries for RV Boondocking", "6V GC2 RV battery"],
    ["best-bluetooth-lifepo4-rv-battery", "best bluetooth lifepo4 rv battery", "Best Bluetooth Smart LiFePO4 RV Batteries with App Monitoring", "Bluetooth LiFePO4 battery"],
    ["best-mini-100ah-lifepo4-battery-camper-van", "best mini 100ah lifepo4 battery", "Best Mini 100Ah LiFePO4 Batteries for Tight Camper Van Spaces", "mini 100Ah LiFePO4 battery"],
    ["best-low-temp-cutoff-rv-lithium-battery", "best low temp cutoff lifepo4 rv battery", "Best RV Lithium Batteries with Low-Temp Charge Protection", "low-temp cutoff LiFePO4 battery"],
    ["best-budget-lifepo4-rv-battery-under-250", "best budget lifepo4 rv battery", "Best Budget 12V LiFePO4 RV Batteries Under $250", "budget LiFePO4 100Ah battery"],
  ],
  "rv-solar-panels": [
    ["best-200w-portable-solar-panel-for-rv", "best 200w portable solar panel rv", "Best 200W Portable Solar Panels for RV Boondocking", "200W folding portable solar panel"],
    ["best-400w-rv-rooftop-solar-kit", "best 400w rv solar panel kit", "Best 400W RV Rooftop Solar Panel Kits with MPPT", "400W RV rooftop solar kit"],
    ["best-100w-portable-solar-suitcase-rv", "best 100w portable solar suitcase", "Best 100W Portable Solar Suitcases for Weekend Campers", "100W portable solar suitcase"],
    ["best-400w-portable-solar-panel-rv", "best 400w portable solar panel", "Best 400W Foldable Portable Solar Panels for Big Rigs", "400W foldable solar panel"],
    ["best-flexible-rv-solar-panels", "best flexible rv solar panels", "Best Flexible Solar Panels for Curved Camper Van Roofs", "flexible monocrystalline RV solar panel"],
    ["best-bifacial-rv-solar-panels", "best bifacial rv solar panels", "Best Bifacial Solar Panels for RV Roofs and Ground Mounts", "bifacial RV solar panel"],
    ["best-mppt-solar-charge-controller-rv", "best mppt solar charge controller rv", "Best MPPT Solar Charge Controllers for RV Lithium Banks", "40A MPPT solar charge controller"],
    ["best-800w-rv-solar-kit-off-grid", "best 800w rv solar kit", "Best 800W Complete RV Solar Kits for Full-Time Boondocking", "800W RV solar kit"],
    ["best-200w-rigid-rooftop-rv-solar-panel", "best 200w rigid rv solar panel", "Best 200W Rigid Rooftop Solar Panels for Travel Trailers", "200W rigid RV solar panel"],
    ["best-solar-extension-cables-for-portable-rv-panels", "best rv solar extension cable", "Best Solar Extension Cables (MC4 & Anderson) for Portable RV Panels", "10AWG MC4 solar extension cable"],
    ["best-tilt-mounts-for-rv-solar-panels", "best rv solar panel tilt mounts", "Best RV Solar Panel Tilt Mounts for Winter Sun Angles", "RV solar panel tilt mount brackets"],
    ["best-pwm-vs-mppt-rv-solar-kits", "best entry level rv solar kit", "Best Entry-Level 200W Rooftop RV Solar Kits for Beginners", "200W RV solar kit"],
    ["best-portable-solar-panel-for-power-stations", "best solar panel for rv power station", "Best Portable Solar Panels Compatible with RV Power Stations", "portable solar panel for power station"],
    ["best-300w-portable-solar-panel-rv", "best 300w portable solar panel", "Best 300W Portable Solar Panels for Remote Work RVs", "300W portable solar panel"],
  ],
  "portable-power-stations": [
    ["best-30a-rv-portable-power-station", "best 30a rv portable power station", "Best 30A Portable Power Stations for Plug-and-Play RV Shore Power", "2048Wh 30A RV portable power station"],
    ["best-2000wh-portable-power-station-rv", "best 2000wh portable power station rv", "Best 2000Wh LiFePO4 Power Stations for Boondocking", "2000Wh LiFePO4 power station"],
    ["best-1000wh-portable-power-station-camping", "best 1000wh portable power station", "Best 1000Wh Portable Power Stations for Weekend RV Trips", "1000Wh portable power station"],
    ["best-3000wh-power-station-for-rv-ac", "best 3000wh portable power station rv", "Best 3000Wh+ High-Output Power Stations for Running RV A/C", "3600Wh portable power station"],
    ["best-500wh-portable-power-station-cpap-rv", "best 500wh power station cpap", "Best 500Wh Compact Power Stations for CPAP & Laptops in an RV", "500Wh portable power station"],
    ["best-expandable-portable-power-station-rv", "best expandable power station rv", "Best Expandable Modular Power Stations for Full-Time RVers", "expandable RV power station with extra battery"],
    ["best-fast-charging-rv-power-station", "best fast charging power station", "Best Fast-Charging RV Power Stations (1-Hour AC & High Solar Input)", "fast-charging LiFePO4 power station"],
    ["best-portable-power-station-for-starlink-rv", "best power station for starlink rv", "Best Portable Power Stations for Running Starlink Off-Grid", "portable power station for Starlink"],
    ["best-power-station-with-alternator-charger", "best power station with alternator charger", "Best RV Power Stations with High-Speed Alternator Charging", "power station with 800W alternator charger"],
    ["best-budget-lifepo4-power-station-under-500", "best budget lifepo4 power station", "Best Budget LiFePO4 Power Stations Under $500 for Campers", "budget LiFePO4 power station"],
    ["best-1500wh-portable-power-station-rv", "best 1500wh portable power station", "Best 1500Wh Mid-Size Power Stations for Travel Trailers", "1500Wh portable power station"],
    ["best-weatherproof-portable-power-station-camping", "best rugged outdoor power station", "Best Rugged Outdoor Power Stations for Dusty BLM Boondocking", "rugged outdoor portable power station"],
  ],
  "power-monitors": [
    ["best-500a-rv-battery-monitor-shunt", "best 500a rv battery monitor shunt", "Best 500A RV Battery Monitors & Bluetooth Shunts", "500A Bluetooth battery shunt monitor"],
    ["best-bluetooth-rv-battery-monitor", "best bluetooth rv battery monitor", "Best Bluetooth Battery Monitors for LiFePO4 & AGM RV Banks", "Bluetooth RV battery monitor"],
    ["best-wired-panel-rv-battery-monitor", "best wired rv battery monitor", "Best Wired Flush-Mount RV Battery Monitors for Wall Panels", "flush-mount RV battery monitor screen"],
    ["best-dc-watt-meter-for-rv-solar", "best dc watt meter rv solar", "Best Inline DC Watt Meters for Portable RV Solar Panels", "inline DC watt meter"],
    ["best-dc-clamp-meter-for-rv-diagnostics", "best dc clamp meter rv", "Best True-RMS DC Clamp Meters for RV Electrical Troubleshooting", "DC clamp multimeter"],
    ["best-12v-battery-voltage-gauge-rv", "best 12v rv voltage gauge", "Best 12V Digital Voltmeters & USB Panels for Camper Vans", "12V digital voltmeter gauge"],
    ["best-rv-power-usage-monitor-30a-50a", "best 30a 50a rv power monitor", "Best 30A & 50A Shore Power Wattage Monitors for RVs", "30A RV inline power meter"],
    ["best-smart-shunt-for-dual-battery-banks", "best dual battery bank monitor rv", "Best Battery Monitors for Dual Starter + House RV Banks", "dual-bank RV battery monitor"],
    ["best-hall-effect-rv-battery-monitor", "best hall effect battery monitor rv", "Best Hall-Effect Wireless Battery Monitors for Easy RV Install", "wireless Hall-effect battery monitor"],
    ["best-solar-system-telemetry-hub-rv", "best rv solar monitoring system", "Best All-in-One RV Solar & Battery Telemetry Displays", "RV solar telemetry display"],
  ],
  "inverters-chargers": [
    ["best-2000w-pure-sine-wave-inverter-rv", "best 2000w pure sine wave inverter rv", "Best 2000W Pure Sine Wave Inverters for RV Kitchens", "2000W pure sine wave RV inverter"],
    ["best-3000w-pure-sine-inverter-charger-rv", "best 3000w inverter charger rv", "Best 3000W Pure Sine Inverter-Chargers for 50A/30A RVs", "3000W RV inverter charger"],
    ["best-1000w-pure-sine-inverter-camper-van", "best 1000w pure sine inverter rv", "Best 1000W Pure Sine Wave Inverters for Camper Vans & Laptops", "1000W pure sine wave inverter"],
    ["best-40a-dc-to-dc-rv-battery-charger", "best 40a dc to dc charger rv", "Best 40A DC-to-DC Alternator Chargers for RV Lithium Banks", "40A DC-to-DC RV battery charger"],
    ["best-60a-dc-dc-charger-for-campers", "best 60a dc to dc charger", "Best 60A High-Output DC-to-DC Chargers for Sprinter & Transit Vans", "60A DC-to-DC charger"],
    ["best-rv-lithium-converter-charger", "best rv lithium converter charger", "Best RV Power Converters with Dedicated LiFePO4 14.6V Profile", "RV lithium power converter"],
    ["best-automatic-transfer-switch-rv-inverter", "best rv automatic transfer switch", "Best 30A & 50A Automatic Transfer Switches for RV Inverters", "30A RV automatic transfer switch"],
    ["best-portable-lifepo4-battery-charger-rv", "best portable lifepo4 battery charger", "Best 20A–40A Portable Smart Chargers for 12V LiFePO4 RV Batteries", "20A LiFePO4 smart battery charger"],
    ["best-1500w-inverter-for-travel-trailer", "best 1500w rv inverter", "Best 1500W Pure Sine Inverters for Coffee Makers & Microwaves", "1500W pure sine inverter"],
    ["best-mppt-dcdc-combo-charger-rv", "best mppt dc dc combo charger", "Best Dual-Input MPPT + DC-to-DC Chargers for Compact Rigs", "MPPT DC-DC combo charger"],
  ],
  "appliance-runtime": [
    ["best-12v-compressor-fridge-for-rv-boondocking", "best 12v rv compressor fridge", "Best 12V Compressor Fridges for Low-Draw RV Boondocking", "12V RV compressor refrigerator"],
    ["best-12v-portable-fridge-freezer-for-campers", "best 12v portable fridge freezer", "Best 12V Portable Fridge-Freezers for Overlanding & Van Life", "12V portable car fridge freezer"],
    ["best-12v-dc-cpap-converter-for-rv", "best 12v dc cpap power cord rv", "Best 12V DC CPAP Power Cords & Battery Adapters for RVs", "12V DC CPAP adapter"],
    ["best-12v-starlink-conversion-kit-rv", "best 12v starlink conversion kit rv", "Best 12V PoE Starlink Conversion Kits to Cut Inverter Draw", "12V Starlink PoE conversion kit"],
    ["best-soft-start-for-rv-air-conditioner", "best rv ac soft start", "Best Soft Starters for Running RV Air Conditioners on 2000W Inverters", "RV air conditioner soft start kit"],
    ["best-12v-roof-vent-fan-for-boondocking", "best 12v rv roof vent fan", "Best Low-Wattage 12V RV Roof Vent Fans for Hot Nights", "12V RV roof vent fan"],
    ["best-low-wattage-coffee-maker-for-rv", "best low wattage rv coffee maker", "Best Low-Wattage Coffee Makers & 12V Kettles for Off-Grid RVs", "compact RV coffee maker"],
    ["best-single-burner-induction-cooktop-rv", "best rv induction cooktop", "Best Portable Induction Cooktops for Lithium-Powered RVs", "portable induction cooktop"],
    ["best-12v-smart-tv-for-rv-boondocking", "best 12v rv smart tv", "Best 12V DC Smart TVs for Direct-Wire RV Entertainment", "12V RV smart TV"],
    ["best-12v-diesel-air-heater-for-rv", "best 12v diesel heater rv", "Best Low-Power 12V Diesel Air Heaters for Winter Boondocking", "12V diesel air heater"],
  ],
  "boondocking-setups": [
    ["best-solar-kit-for-class-b-camper-van", "best solar kit class b camper van", "Best Solar & Lithium Kits for Class B Camper Vans", "Class B camper van rooftop solar kit"],
    ["best-battery-setup-for-travel-trailer", "best travel trailer battery setup", "Best Auxiliary Battery & Solar Setups for Travel Trailers", "travel trailer LiFePO4 battery bank"],
    ["best-off-grid-power-system-for-fifth-wheel", "best fifth wheel off grid solar system", "Best Off-Grid Lithium & Inverter Systems for Fifth Wheels", "fifth wheel off-grid solar inverter system"],
    ["best-power-setup-for-class-c-motorhome", "best class c rv solar battery setup", "Best Battery & Solar Upgrades for Class C Motorhomes", "Class C motorhome solar battery setup"],
    ["best-solar-setup-for-teardrop-camper", "best teardrop trailer solar setup", "Best Lightweight Solar & Battery Kits for Teardrop Campers", "teardrop camper portable solar setup"],
    ["best-power-system-for-truck-camper", "best truck camper battery solar setup", "Best Compact LiFePO4 & DC-DC Setups for Truck Campers", "truck camper LiFePO4 setup"],
    ["best-class-a-motorhome-lithium-upgrade-kit", "best class a rv lithium upgrade", "Best Class A Motorhome Lithium & Solar Upgrade Packages", "Class A motorhome lithium battery bank"],
    ["best-pop-up-camper-battery-solar-kit", "best pop up camper solar kit", "Best Portable Power & Solar Kits for Pop-Up Tent Campers", "pop-up camper portable solar kit"],
  ],
  "us-boondocking-regions": [
    ["best-solar-setup-for-arizona-blm-winter", "best solar setup arizona blm", "Best RV Solar & Battery Setups for Arizona BLM Winter Boondocking", "RV solar setup in Arizona desert"],
    ["best-rv-power-gear-for-pacific-northwest-shade", "best rv solar pacific northwest shade", "Best RV Power Gear for Shaded Pacific Northwest Boondocking", "portable solar panel in Pacific Northwest forest"],
    ["best-cold-weather-rv-battery-gear-for-rockies", "best winter rv power gear rockies", "Best Cold-Weather RV Battery & Heating Gear for the Rockies", "winter RV battery compartment gear"],
    ["best-off-grid-ac-power-setup-for-desert-summer", "best off grid rv ac power setup", "Best Off-Grid RV Power Setups for Desert Summer Heat", "high-capacity RV lithium bank for AC"],
    ["best-rv-solar-setup-for-utah-boondocking", "best rv solar setup utah", "Best RV Solar & Starlink Setups for Utah Canyonlands", "RV with solar panels in Utah canyon"],
    ["best-rv-power-gear-for-east-coast-forest-camping", "best rv power setup east coast forest", "Best RV Power Upgrades for Shaded East Coast State Forests", "DC-DC charger and portable solar in forest"],
  ],
  "upgrade-roi-cost": [
    ["second-100ah-battery-vs-200w-solar-panel", "2nd battery vs 200w solar panel", "2nd 100Ah LiFePO4 Battery vs. 200W Solar Panel: Cost Per Night ROI", "100Ah LiFePO4 battery next to 200W solar panel"],
    ["lifepo4-bank-vs-portable-power-station-rv", "lifepo4 battery vs power station rv", "Built-In LiFePO4 Bank vs. Portable Power Station for RVs: Full Cost Comparison", "RV LiFePO4 battery vs portable power station"],
    ["400w-rooftop-solar-vs-40a-dcdc-charger", "rooftop solar vs dc dc charger", "400W Rooftop Solar vs. 40A DC-DC Charger: Which Adds More Autonomy?", "rooftop solar vs DC-DC charger"],
    ["solar-lithium-vs-inverter-generator-cost", "rv solar vs generator cost", "RV Solar + Lithium vs. Inverter Generator: 5-Year Cost & Noise ROI", "RV solar array vs inverter generator"],
    ["200ah-lifepo4-vs-dual-100ah-batteries", "200ah vs dual 100ah lifepo4", "Single 200Ah LiFePO4 vs. Dual 100Ah Batteries: Wiring & Cost Guide", "single 200Ah vs two 100Ah batteries"],
    ["portable-solar-vs-rooftop-solar-rv-cost", "portable solar vs rooftop solar rv", "Portable Solar Suitcase vs. Rooftop RV Solar: Price & Harvest ROI", "portable suitcase solar vs rooftop panel"],
    ["agm-to-lifepo4-upgrade-cost-breakdown", "agm to lifepo4 rv upgrade cost", "AGM to LiFePO4 RV Upgrade Cost Breakdown: Is the Swap Worth It?", "LiFePO4 replacing AGM battery in RV"],
    ["mppt-upgrade-vs-adding-another-solar-panel", "mppt upgrade vs extra solar panel", "Upgrading PWM to MPPT vs. Adding Another 100W Solar Panel", "MPPT solar charge controller upgrade"],
  ],
  "electrical-troubleshooting": [
    ["best-30a-50a-rv-ems-surge-protector", "best rv ems surge protector", "Best 30A & 50A RV EMS Surge Protectors for Safe Power", "30A RV EMS surge protector"],
    ["best-anl-and-class-t-fuses-for-rv-lithium", "best class t fuse rv lithium", "Best Class T & ANL Fuse Kits for High-Amp RV Lithium Banks", "Class T fuse block for RV lithium"],
    ["best-awg-battery-cables-and-lugs-for-rv", "best rv battery cables awg", "Best 2/0 & 4/0 AWG Pure Copper RV Battery Cables & Crimpers", "2/0 AWG copper RV battery cables"],
    ["best-battery-disconnect-switch-for-rv", "best rv battery disconnect switch", "Best Heavy-Duty 300A+ Battery Disconnect Switches for RVs", "heavy-duty RV battery disconnect switch"],
    ["best-busbars-for-rv-solar-wiring", "best rv battery busbar", "Best 300A–600A Copper Busbars for Clean RV Power Distribution", "copper power distribution busbar"],
    ["best-12v-inline-circuit-breakers-for-rv", "best 12v circuit breaker rv", "Best 12V Resettable Circuit Breakers for RV Solar & Inverters", "12V DC circuit breaker"],
    ["best-hydraulic-crimper-for-rv-battery-cables", "best battery cable crimper rv", "Best Hydraulic Lug Crimpers for DIY RV Battery & Inverter Wiring", "hydraulic battery cable crimper"],
    ["best-lithium-battery-heater-pads-for-rv", "best rv battery heater pad", "Best 12V Thermostatic Battery Heating Pads for Sub-Zero RVs", "12V RV battery heating pad"],
  ],
};

const plan = [];
let nextId = 1;

const transactionalSlugsByCluster = {};
for (const [cluster, entries] of Object.entries(TRANSACTIONAL_SPECS)) {
  transactionalSlugsByCluster[cluster] = [];
  for (let i = 0; i < entries.length; i++) {
    const [slug, primaryKeyword, title, focus] = entries[i];
    transactionalSlugsByCluster[cluster].push(slug);
    plan.push({
      id: nextId++,
      type: "transactional",
      cluster,
      slug,
      primaryKeyword,
      searchIntentSummary: `Commercial buyer's guide and comparison for ${primaryKeyword}`,
      title,
      targetTransactionalSlug: slug,
      amazonProductFocus: focus,
      minWords: 1100,
      requiresImage: true,
      uniqueVisualBrief: makeVisualBrief(nextId, focus, "installed cleanly in a real off-grid RV setup"),
      status: "pending",
    });
  }
}

// 2. EXACT 1,500 INFORMATIONAL SPECS (200+200+160+140+150+200+140+130+90+90 = 1,500)
// Each generator produces strictly unique primaryKeywords & slugs via orthogonal dimensions!
const INFO_TARGETS = {
  "rv-batteries": 200,
  "rv-solar-panels": 200,
  "portable-power-stations": 160,
  "power-monitors": 140,
  "inverters-chargers": 150,
  "appliance-runtime": 200,
  "boondocking-setups": 140,
  "us-boondocking-regions": 130,
  "upgrade-roi-cost": 90,
  "electrical-troubleshooting": 90,
};

const usedSlugs = new Set(plan.map((p) => p.slug));
const usedKeywords = new Set(plan.map((p) => p.primaryKeyword.toLowerCase()));

function addInfo(cluster, slug, primaryKeyword, title, searchIntentSummary, amazonProductFocus, idx) {
  if (usedSlugs.has(slug) || usedKeywords.has(primaryKeyword.toLowerCase())) {
    throw new Error(`Collision detected: ${slug} / ${primaryKeyword}`);
  }
  usedSlugs.add(slug);
  usedKeywords.add(primaryKeyword.toLowerCase());
  const targets = transactionalSlugsByCluster[cluster];
  plan.push({
    id: nextId++,
    type: "informational",
    cluster,
    slug,
    primaryKeyword,
    searchIntentSummary,
    title,
    targetTransactionalSlug: targets[idx % targets.length],
    amazonProductFocus,
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
    status: "pending",
  });
}

// Cluster 1: rv-batteries (200) -> 10 capacities x 5 chemistries x 4 topics = 200
{
  const caps = ["50ah", "100ah", "150ah", "200ah", "280ah", "300ah", "400ah", "460ah", "600ah", "800ah"];
  const chems = ["12v lifepo4", "24v lifepo4", "12v agm", "6v gc2 pair", "self heating lifepo4"];
  const topics = [
    ["usable watt hours", "Usable Watt-Hours & Safe Depth of Discharge", "Calculate exact usable Wh and safe DoD"],
    ["boondocking nights estimate", "How Many Off-Grid Boondocking Nights Can It Power?", "Estimate off-grid nights under typical RV loads"],
    ["parallel and series wiring", "Series vs. Parallel Wiring & Terminal Balancing", "Wire configuration and current balancing guide"],
    ["charging amps and time", "Recommended Charge Rate & Shore/Solar Recharge Time", "Calculate recharge hours by charger amperage"],
  ];
  let i = 0;
  for (const c of caps) {
    for (const ch of chems) {
      for (const [kwTopic, titleTopic, intentPrefix] of topics) {
        const kw = `${c} ${ch} rv battery ${kwTopic}`;
        const slug = slugify(kw);
        const title = `${c.toUpperCase()} ${ch.toUpperCase()} RV Battery: ${titleTopic}`;
        addInfo("rv-batteries", slug, kw, title, `${intentPrefix} for a ${c} ${ch} RV battery bank`, `${c} ${ch} RV battery`, i++);
      }
    }
  }
}

// Cluster 2: rv-solar-panels (200) -> 10 wattages x 4 types x 5 topics = 200
{
  const watts = ["100w", "200w", "300w", "400w", "500w", "600w", "800w", "1000w", "1200w", "1600w"];
  const types = ["portable suitcase", "rooftop rigid", "flexible roof", "bifacial"];
  const topics = [
    ["daily watt hours output", "Realistic Daily Watt-Hour Output Across US Seasons", "Estimate real daily Wh harvest"],
    ["mppt controller amp sizing", "What Size MPPT Charge Controller Do You Need?", "Size MPPT amperage for 12V and 24V banks"],
    ["wire gauge and fuse size", "Correct AWG Wire Gauge & Inline Fuse Rating", "Prevent voltage drop with proper wire sizing"],
    ["amps output in winter sun", "Real Amp Output in Winter vs. Summer Sun", "Compare winter vs summer amp production"],
    ["how many batteries can it charge", "How Much Battery Capacity Can It Recharge Daily?", "Match solar array watts to battery Ah"],
  ];
  let i = 0;
  for (const w of watts) {
    for (const t of types) {
      for (const [kwTopic, titleTopic, intentPrefix] of topics) {
        const kw = `${w} ${t} rv solar panel ${kwTopic}`;
        const slug = slugify(kw);
        const title = `${w.toUpperCase()} ${t.replace(/\b\w/g, (l) => l.toUpperCase())} RV Solar: ${titleTopic}`;
        addInfo("rv-solar-panels", slug, kw, title, `${intentPrefix} for a ${w} ${t} RV solar setup`, `${w} ${t} RV solar panel`, i++);
      }
    }
  }
}

// Cluster 3: portable-power-stations (160) -> 8 sizes x 4 loads x 5 topics = 160
{
  const sizes = ["300wh", "500wh", "768wh", "1024wh", "1500wh", "2048wh", "3072wh", "3600wh"];
  const loads = ["12v rv fridge", "cpap machine", "starlink internet", "rv shore power"];
  const topics = [
    ["runtime hours calculation", "Exact Runtime Hours & Overnight Math", "Calculate exact runtime hours"],
    ["solar recharge time", "How Fast Does It Recharge With 200W–400W Solar?", "Estimate solar recharge hours"],
    ["ac inverter idle drain", "Inverter Idle Consumption & Usable Capacity Loss", "Account for AC inverter standby loss"],
    ["pass through charging safety", "Pass-Through Charging Limits & Battery Longevity", "Understand pass-through solar charging"],
    ["winter cold temperature limits", "Cold-Weather Charging & Storage Guidelines", "Avoid LiFePO4 freezing damage"],
  ];
  let i = 0;
  for (const s of sizes) {
    for (const l of loads) {
      for (const [kwTopic, titleTopic, intentPrefix] of topics) {
        const kw = `${s} power station ${l} ${kwTopic}`;
        const slug = slugify(kw);
        const title = `${s.toUpperCase()} Power Station for ${l.replace(/\b\w/g, (c) => c.toUpperCase())}: ${titleTopic}`;
        addInfo("portable-power-stations", slug, kw, title, `${intentPrefix} on a ${s} power station running ${l}`, `${s} LiFePO4 portable power station`, i++);
      }
    }
  }
}

// Cluster 4: power-monitors (140) -> 7 monitor contexts x 4 topics x 5 scenarios = 140
{
  const contexts = ["victron smartshunt 500a", "aili battery monitor", "renogy 500a shunt", "hall effect monitor", "mppt solar shunt", "dual bank monitor", "bluetooth shunt"];
  const topics = [
    ["zero current calibration", "Zero-Current Calibration Steps"],
    ["peukert exponent settings", "Peukert Exponent & Tail Current Setup"],
    ["soc drift troubleshooting", "Fixing State-of-Charge (SoC) Drift"],
    ["wiring negative terminal", "Negative Busbar & Shunt Wiring Diagram"],
  ];
  const scenarios = ["lifepo4 bank", "agm bank", "24v rv system", "dual inverter setup", "cold weather camping"];
  let i = 0;
  for (const ctx of contexts) {
    for (const [kwTopic, titleTopic] of topics) {
      for (const sc of scenarios) {
        const kw = `${ctx} ${kwTopic} ${sc}`;
        const slug = slugify(kw);
        const title = `${ctx.replace(/\b\w/g, (c) => c.toUpperCase())} for ${sc.toUpperCase()}: ${titleTopic}`;
        addInfo("power-monitors", slug, kw, title, `Step-by-step ${kwTopic} for ${ctx} on a ${sc}`, `${ctx} battery monitor`, i++);
      }
    }
  }
}

// Cluster 5: inverters-chargers (150) -> 10 gear types x 5 topics x 3 rigs = 150
{
  const gears = ["1000w pure sine inverter", "1500w pure sine inverter", "2000w pure sine inverter", "3000w inverter charger", "20a dc dc charger", "40a dc dc charger", "60a dc dc charger", "45a lithium converter", "60a lithium converter", "30a transfer switch"];
  const topics = [
    ["wire gauge and fuse sizing", "AWG Cable & Fuse Sizing"],
    ["idle draw and efficiency", "Standby Draw & Conversion Efficiency"],
    ["battery bank minimum ah", "Minimum Battery Bank Ah Required"],
    ["alternator load safety", "Alternator & Wiring Thermal Limits"],
    ["troubleshooting fault codes", "Common Fault Codes & Low-Voltage Shutdowns"],
  ];
  const rigs = ["travel trailer", "camper van", "class c rv"];
  let i = 0;
  for (const g of gears) {
    for (const [kwTopic, titleTopic] of topics) {
      for (const r of rigs) {
        const kw = `${g} ${r} ${kwTopic}`;
        const slug = slugify(kw);
        const title = `${g.replace(/\b\w/g, (c) => c.toUpperCase())} in a ${r.replace(/\b\w/g, (c) => c.toUpperCase())}: ${titleTopic}`;
        addInfo("inverters-chargers", slug, kw, title, `Technical guide on ${kwTopic} for a ${g} in a ${r}`, g, i++);
      }
    }
  }
}

// Cluster 6: appliance-runtime (200) -> 20 appliances x 5 battery sizes x 2 topics = 200
{
  const apps = [
    "12v compressor fridge", "absorption fridge 12v mode", "starlink standard", "starlink mini", "resmed cpap",
    "keurig coffee maker", "portable induction cooktop", "1000w rv microwave", "13500 btu roof ac", "15000 btu roof ac",
    "maxxair 12v roof fan", "propane furnace blower", "electric water kettle", "gaming laptop workstation", "32 inch 12v tv",
    "12v rv water pump", "12v electric blanket", "portable ice maker", "instant pot pressure cooker", "diesel air heater",
  ];
  const banks = ["100ah lifepo4", "200ah lifepo4", "300ah lifepo4", "100ah agm", "1000wh power station"];
  const topics = [
    ["daily watt hours and nights", "Daily Watt-Hours & Off-Grid Nights"],
    ["solar watts needed to offset", "Solar Panel Watts Needed to Run Continuously"],
  ];
  let i = 0;
  for (const app of apps) {
    for (const b of banks) {
      for (const [kwTopic, titleTopic] of topics) {
        const kw = `${app} on ${b} ${kwTopic}`;
        const slug = slugify(kw);
        const title = `Running a ${app.replace(/\b\w/g, (c) => c.toUpperCase())} on ${b.toUpperCase()}: ${titleTopic}`;
        addInfo("appliance-runtime", slug, kw, title, `Calculate ${kwTopic} when running ${app} on ${b}`, b, i++);
      }
    }
  }
}

// Cluster 7: boondocking-setups (140) -> 7 rig types x 5 trip lengths x 4 load profiles = 140
{
  const rigs = ["class a motorhome", "class b camper van", "class c motorhome", "24ft travel trailer", "fifth wheel rv", "truck camper", "teardrop trailer"];
  const trips = ["2 nights", "4 nights", "7 nights", "14 nights", "full time"];
  const profiles = ["minimalist weekend", "remote work starlink", "cpap and fridge", "heavy ac cooking"];
  let i = 0;
  for (const r of rigs) {
    for (const t of trips) {
      for (const p of profiles) {
        const kw = `${r} ${t} boondocking power setup ${p}`;
        const slug = slugify(kw);
        const title = `${r.replace(/\b\w/g, (c) => c.toUpperCase())} Power Blueprint for ${t.replace(/\b\w/g, (c) => c.toUpperCase())} (${p.replace(/\b\w/g, (c) => c.toUpperCase())})`;
        addInfo("boondocking-setups", slug, kw, title, `Battery and solar sizing for a ${r} boondocking ${t} with ${p} loads`, `${r} LiFePO4 solar setup`, i++);
      }
    }
  }
}

// Cluster 8: us-boondocking-regions (130) -> 10 US regions x 4 seasons x 3 topics + 10 BLM guides = 130
{
  const regions = ["arizona quartzsite", "southern california desert", "utah moab", "colorado rockies", "pacific northwest oregon", "montana glacier", "florida gulf coast", "texas big bend", "michigan upper peninsula", "new england maine"];
  const seasons = ["winter", "spring", "summer", "fall"];
  const topics = [
    ["peak sun hours", "Peak Sun Hours & Solar Harvest"],
    ["battery sizing for climate", "Temperature & Battery Sizing Guide"],
    ["boondocking autonomy nights", "Expected Off-Grid Nights"],
  ];
  let i = 0;
  for (const reg of regions) {
    for (const s of seasons) {
      for (const [kwTopic, titleTopic] of topics) {
        const kw = `${reg} ${s} rv solar ${kwTopic}`;
        const slug = slugify(kw);
        const title = `${reg.replace(/\b\w/g, (c) => c.toUpperCase())} ${s.replace(/\b\w/g, (c) => c.toUpperCase())} RV Boondocking: ${titleTopic}`;
        addInfo("us-boondocking-regions", slug, kw, title, `Regional solar and battery planning for ${reg} in ${s}`, "portable RV solar kit", i++);
      }
    }
  }
  for (let k = 0; k < 10; k++) {
    const reg = regions[k];
    const kw = `${reg} 14 day blm dispersed camping power plan`;
    const slug = slugify(kw);
    const title = `${reg.replace(/\b\w/g, (c) => c.toUpperCase())} 14-Day Dispersed Camping Power Plan`;
    addInfo("us-boondocking-regions", slug, kw, title, `Complete 14-day off-grid power plan for ${reg}`, "400W RV solar kit", i++);
  }
}

// Cluster 9: upgrade-roi-cost (90) -> 6 upgrade pairs x 5 budgets x 3 rig sizes = 90
{
  const pairs = [
    "adding 100ah battery vs 200w solar",
    "adding 200ah lifepo4 vs 2000wh power station",
    "400w rooftop solar vs 40a dc dc charger",
    "switching agm to lifepo4 vs adding solar",
    "portable solar suitcase vs inverter generator",
    "mppt controller vs extra 100w panel",
  ];
  const budgets = ["300 budget", "500 budget", "800 budget", "1200 budget", "2000 budget"];
  const rigs = ["camper van", "travel trailer", "fifth wheel"];
  let i = 0;
  for (const p of pairs) {
    for (const b of budgets) {
      for (const r of rigs) {
        const kw = `${p} ${b} ${r} cost per night`;
        const slug = slugify(kw);
        const title = `${p.replace(/\b\w/g, (c) => c.toUpperCase())} for a ${r.replace(/\b\w/g, (c) => c.toUpperCase())} ($${b.split(" ")[0]} Budget)`;
        addInfo("upgrade-roi-cost", slug, kw, title, `Cost-per-extra-night ROI analysis of ${p} for a ${r}`, p, i++);
      }
    }
  }
}

// Cluster 10: electrical-troubleshooting (90) -> 6 fault categories x 5 symptoms x 3 systems = 90
{
  const faults = ["voltage drop", "bms low temp cutoff", "inverter low voltage alarm", "converter slow charging", "parasitic battery drain", "shore pedestal open ground"];
  const symptoms = ["under heavy load", "overnight in cold weather", "with starlink and fridge", "after lithium swap", "on 30a extension cord"];
  const systems = ["12v rv bank", "24v solar system", "travel trailer wiring"];
  let i = 0;
  for (const f of faults) {
    for (const sy of symptoms) {
      for (const sys of systems) {
        const kw = `fix ${f} ${sy} ${sys}`;
        const slug = slugify(kw);
        const title = `How to Fix ${f.replace(/\b\w/g, (c) => c.toUpperCase())} ${sy.replace(/\b\w/g, (c) => c.toUpperCase())} (${sys.toUpperCase()})`;
        addInfo("electrical-troubleshooting", slug, kw, title, `Diagnostic steps to resolve ${f} ${sy} in a ${sys}`, "500A RV shunt & EMS", i++);
      }
    }
  }
}

// Write compact 1-line-per-object JSON array
const lines = plan.map((item) => JSON.stringify(item));
fs.writeFileSync(path.join(ROOT, "data", "seo-plan.json"), `[\n${lines.join(",\n")}\n]\n`);
console.log(`Generated data/seo-plan.json with ${plan.length} items.`);
