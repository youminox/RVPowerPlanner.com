export const SITE_NAME = "RVPowerPlanner";
export const SITE_DOMAIN = "RVPowerPlanner.com";
export const SITE_URL = "https://rvpowerplanner.com";
export const SITE_EMAIL = "info@charlielingan.com";
export const SITE_OWNER = "CARLOS LINGAN BORJA";
export const SITE_LOCATION = "Lima, Peru";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  eyebrow: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "rv-batteries",
    name: "RV Auxiliary & LiFePO4 Batteries",
    shortName: "RV Batteries",
    eyebrow: "Battery Banks",
    description: "Deep-dive guides on 12V and 24V LiFePO4, AGM, self-heating lithium banks, Depth of Discharge, and series/parallel wiring for off-grid RVs.",
  },
  {
    slug: "rv-solar-panels",
    name: "Portable & Rooftop RV Solar Panels",
    shortName: "Solar Panels",
    eyebrow: "Solar Harvesting",
    description: "Portable solar suitcases, rigid rooftop monocrystalline arrays, MPPT charge controllers, and seasonal solar tilt calculations across the US.",
  },
  {
    slug: "portable-power-stations",
    name: "Portable Power Stations for RVs",
    shortName: "Power Stations",
    eyebrow: "All-in-One Power",
    description: "1000Wh to 3600Wh LiFePO4 power stations with 30A RV shore-power outlets, solar input specs, and backup autonomy planning.",
  },
  {
    slug: "power-monitors",
    name: "RV Battery Monitors & Shunts",
    shortName: "Power Monitors",
    eyebrow: "Consumption Tracking",
    description: "500A Bluetooth battery shunts, watt-meters, DC clamp meters, SoC calibration, and tracking phantom parasitic loads.",
  },
  {
    slug: "inverters-chargers",
    name: "Inverters, Converters & DC-DC Chargers",
    shortName: "Inverters & Chargers",
    eyebrow: "Power Conversion",
    description: "Pure sine wave inverters (1000W–3000W), alternator DC-DC chargers, lithium-profile converters, and automatic transfer switches.",
  },
  {
    slug: "appliance-runtime",
    name: "RV Appliance Wattage & Runtime",
    shortName: "Appliance Runtime",
    eyebrow: "Load Calculations",
    description: "Real-world watt-hour consumption and boondocking night estimates for 12V fridges, CPAP machines, Starlink, A/C units, and induction cooktops.",
  },
  {
    slug: "boondocking-setups",
    name: "Off-Grid Setups by RV Class",
    shortName: "RV Setups",
    eyebrow: "Rig Blueprints",
    description: "Tailored battery and solar blueprints for Class A, Class B camper vans, Class C motorhomes, travel trailers, fifth wheels, and truck campers.",
  },
  {
    slug: "us-boondocking-regions",
    name: "US Regional & Seasonal Solar Guides",
    shortName: "US Regions",
    eyebrow: "Regional Sun Hours",
    description: "Peak sun hours, winter derating, and boondocking autonomy across Arizona BLM, Utah, the Pacific Northwest, Rockies, and East Coast.",
  },
  {
    slug: "upgrade-roi-cost",
    name: "Upgrade Cost & Autonomy ROI",
    shortName: "Upgrade ROI",
    eyebrow: "Cost Per Night",
    description: "Side-by-side cost-per-extra-night comparisons: adding a second LiFePO4 battery vs. portable solar panels vs. a power station.",
  },
  {
    slug: "electrical-troubleshooting",
    name: "RV Electrical Wiring & Safety",
    shortName: "Wiring & Safety",
    eyebrow: "Troubleshooting",
    description: "AWG wire sizing, ANL fuses, voltage drop prevention, cold-weather BMS charging limits, and 30A/50A EMS surge protection.",
  },
];

export const CLUSTER_MAP = Object.fromEntries(CLUSTERS.map((c) => [c.slug, c]));

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_DOMAIN,
  url: `${SITE_URL}/`,
  email: SITE_EMAIL,
  founder: { "@id": `${SITE_URL}/#owner` },
};

export const personLd = {
  "@type": "Person",
  "@id": `${SITE_URL}/#owner`,
  name: SITE_OWNER,
  homeLocation: { "@type": "Place", name: SITE_LOCATION },
  email: SITE_EMAIL,
};
