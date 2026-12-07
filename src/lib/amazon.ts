export const AMAZON_TAG_US = "rvpowerplanner-20";
export const AMAZON_TAG_ES = "rvpowerplanner-21";

export type AmazonStoreRegion = "US" | "ES";

export type RVProductCategory =
  | "battery"
  | "solar"
  | "power-station"
  | "monitor"
  | "inverter"
  | "protection";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  specs: string[];
  priceEstimateUS: string;
  categoryType: RVProductCategory;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate URL with regional store routing:
 * - USA & Americas (default SSR): amazon.com with tag=rvpowerplanner-20
 * - Spain & Europe: amazon.es with tag=rvpowerplanner-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Builds a dynamic Amazon search affiliate link for any article-specific product query.
 */
export function buildDynamicAmazonSearchUrl(
  queryUS: string,
  queryES: string | undefined,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(queryES || queryUS)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const RV_CATALOG: Record<string, AmazonProductRecommendation> = {
  LIFEPO4_100AH: {
    id: "lifepo4-100ah",
    badge: "Best Value Auxiliary Battery",
    title: "LiTime 12V 100Ah LiFePO4 Deep Cycle RV Battery",
    subtitle: "1,280Wh usable capacity with built-in 100A BMS and 4,000+ cycle lifespan—half the weight of lead-acid.",
    specs: ["1,280Wh total / ~1,088Wh usable (85% DoD)", "100A continuous BMS discharge", "4,000–15,000 cycles, 24.2 lbs"],
    priceEstimateUS: "$230–$290",
    categoryType: "battery",
    queryUS: "LiTime 12V 100Ah LiFePO4 battery RV",
    queryES: "bateria LiFePO4 12V 100Ah autocaravana",
    ctaLabel: "Check Price on Amazon",
  },
  LIFEPO4_SELF_HEATING: {
    id: "lifepo4-self-heating",
    badge: "Cold-Weather Boondocking Pick",
    title: "Self-Heating 12V 100Ah–200Ah LiFePO4 Battery with Low-Temp Cutoff",
    subtitle: "Internal heating pads automatically warm cells above 32°F before accepting solar or alternator charge.",
    specs: ["Automatic low-temperature charge protection", "Built-in internal thermal pad", "Drop-in Group 27/31 footprint"],
    priceEstimateUS: "$320–$420",
    categoryType: "battery",
    queryUS: "12V 100Ah self heating LiFePO4 RV battery",
    queryES: "bateria LiFePO4 12V autocalentable camper",
    ctaLabel: "View Cold-Weather Batteries",
  },
  LIFEPO4_200AH: {
    id: "lifepo4-200ah",
    badge: "Multi-Night Boondocking Upgrade",
    title: "200Ah 12V LiFePO4 Auxiliary Battery Bank (2,560Wh)",
    subtitle: "Doubles your off-grid autonomy for 12V compressor fridges, Starlink, and overnight CPAP setups.",
    specs: ["2,560Wh total / ~2,176Wh usable", "200A BMS supports 2000W+ inverters", "Parallel expandable up to 4S4P"],
    priceEstimateUS: "$450–$580",
    categoryType: "battery",
    queryUS: "12V 200Ah LiFePO4 battery RV",
    queryES: "bateria LiFePO4 12V 200Ah camper",
    ctaLabel: "Check 200Ah Price on Amazon",
  },
  PORTABLE_SOLAR_200W: {
    id: "portable-solar-200w",
    badge: "Top Portable Solar Kit",
    title: "200W Foldable Monocrystalline Portable Solar Suitcase",
    subtitle: "Park in the shade while chasing full sun with a 200W suitcase panel and Anderson/MC4 extension.",
    specs: ["~700–1,000Wh/day in US Southwest sun", "23%+ monocrystalline cell efficiency", "IP67 weather-resistant folding legs"],
    priceEstimateUS: "$250–$360",
    categoryType: "solar",
    queryUS: "200W portable folding solar panel RV",
    queryES: "panel solar portatil plegable 200W camper",
    ctaLabel: "Check 200W Solar on Amazon",
  },
  ROOFTOP_SOLAR_400W: {
    id: "rooftop-solar-400w",
    badge: "Full-Time Rooftop Kit",
    title: "400W RV Rooftop Solar Kit with 40A MPPT Controller",
    subtitle: "Passive daily harvest while driving or parked, paired with a high-efficiency MPPT charge controller.",
    specs: ["4x 100W or 2x 200W rigid panels", "40A Bluetooth MPPT controller included", "1,400–2,000Wh/day peak harvest"],
    priceEstimateUS: "$460–$620",
    categoryType: "solar",
    queryUS: "400W RV solar panel kit MPPT controller",
    queryES: "kit placa solar 400W autocaravana MPPT",
    ctaLabel: "View 400W Kits on Amazon",
  },
  POWER_STATION_2000WH: {
    id: "power-station-2000wh",
    badge: "30A RV-Ready Power Station",
    title: "2048Wh LiFePO4 Portable Power Station with 30A TT-30R Port",
    subtitle: "Plug your RV shore power cord straight in—no rewiring required for weekend or backup boondocking.",
    specs: ["2,048Wh LiFePO4 + 2,400W pure sine AC", "Dedicated 30A RV TT-30R receptacle", "Up to 1,000W solar input"],
    priceEstimateUS: "$1,100–$1,450",
    categoryType: "power-station",
    queryUS: "2000Wh LiFePO4 portable power station 30A RV",
    queryES: "estacion energia portatil 2000Wh LiFePO4",
    ctaLabel: "Check Power Stations",
  },
  POWER_STATION_1000WH: {
    id: "power-station-1000wh",
    badge: "Compact Weekend Backup",
    title: "1024Wh Portable LiFePO4 Power Station (1800W AC)",
    subtitle: "Ideal portable power for Starlink, CPAP, laptops, and coffee makers without draining your house battery.",
    specs: ["1,024Wh LiFePO4 (3,000+ cycles)", "1-hour fast AC recharge", "Lightweight 24–28 lb grab-and-go"],
    priceEstimateUS: "$550–$750",
    categoryType: "power-station",
    queryUS: "1000Wh LiFePO4 portable power station",
    queryES: "estacion energia portatil 1000Wh LiFePO4",
    ctaLabel: "View 1000Wh Models",
  },
  SHUNT_MONITOR_500A: {
    id: "shunt-monitor-500a",
    badge: "Essential Accuracy Upgrade",
    title: "500A Bluetooth RV Battery Shunt Monitor (Victron SmartShunt / AiLi)",
    subtitle: "Stop guessing battery percentage by voltage—measure exact amp-hours, real-time watts, and time remaining.",
    specs: ["500A precision Hall/shunt measurement", "Tracks LiFePO4, AGM & Lead-Acid SoC", "Smartphone Bluetooth app & alarms"],
    priceEstimateUS: "$85–$135",
    categoryType: "monitor",
    queryUS: "500A Bluetooth RV battery monitor shunt",
    queryES: "monitor bateria shunt 500A bluetooth camper",
    ctaLabel: "Check Shunt Monitors",
  },
  INVERTER_2000W: {
    id: "inverter-2000w",
    badge: "Clean AC Power",
    title: "2000W Pure Sine Wave RV Inverter with Remote Switch",
    subtitle: "Safely power espresso makers, microwaves, and workstation chargers off your 12V house battery bank.",
    specs: ["2000W continuous / 4000W surge", "Pure sine wave (<3% THD) safe for electronics", "Low-voltage & thermal shutdown"],
    priceEstimateUS: "$220–$340",
    categoryType: "inverter",
    queryUS: "2000W pure sine wave inverter 12V RV",
    queryES: "inversor onda pura 2000W 12V autocaravana",
    ctaLabel: "View 2000W Inverters",
  },
  DCDC_CHARGER_40A: {
    id: "dcdc-charger-40a",
    badge: "Alternator Fast Charging",
    title: "40A DC-to-DC On-Board Battery Charger (LiFePO4 & AGM)",
    subtitle: "Replenish ~480W per hour of driving safely without overloading your tow vehicle or motorhome alternator.",
    specs: ["40A multi-stage lithium charge profile", "Smart alternator & solar MPPT options", "Isolates starter battery from house bank"],
    priceEstimateUS: "$160–$260",
    categoryType: "inverter",
    queryUS: "40A DC to DC battery charger RV LiFePO4",
    queryES: "cargador DC DC 40A LiFePO4 camper",
    ctaLabel: "Check DC-DC Chargers",
  },
  EMS_SURGE_30A: {
    id: "ems-surge-30a",
    badge: "Pedestal & Inverter Protection",
    title: "30A RV EMS Surge Protector with Voltage & Wiring Diagnostics",
    subtitle: "Protects your RV converter, fridge board, and A/C from campground brownouts, open grounds, and surges.",
    specs: ["2,400–4,200+ Joules surge protection", "Auto shutoff on high/low voltage", "Weatherproof pedestal lock ring"],
    priceEstimateUS: "$140–$240",
    categoryType: "protection",
    queryUS: "30A RV EMS surge protector",
    queryES: "protector sobretension caravana 30A",
    ctaLabel: "View EMS Protectors",
  },
};

export function getClusterDefaultProduct(cluster: string): AmazonProductRecommendation {
  switch (cluster) {
    case "rv-batteries":
      return RV_CATALOG.LIFEPO4_100AH;
    case "rv-solar-panels":
      return RV_CATALOG.PORTABLE_SOLAR_200W;
    case "portable-power-stations":
      return RV_CATALOG.POWER_STATION_2000WH;
    case "power-monitors":
      return RV_CATALOG.SHUNT_MONITOR_500A;
    case "inverters-chargers":
      return RV_CATALOG.INVERTER_2000W;
    case "appliance-runtime":
      return RV_CATALOG.LIFEPO4_200AH;
    case "boondocking-setups":
      return RV_CATALOG.ROOFTOP_SOLAR_400W;
    case "us-boondocking-regions":
      return RV_CATALOG.PORTABLE_SOLAR_200W;
    case "upgrade-roi-cost":
      return RV_CATALOG.LIFEPO4_100AH;
    case "electrical-troubleshooting":
      return RV_CATALOG.EMS_SURGE_30A;
    default:
      return RV_CATALOG.LIFEPO4_100AH;
  }
}
