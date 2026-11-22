import type { Biome, CauseId, Conditions, FieldZone, ToolId } from "@/lib/types";

export type ChallengeFormat = "standard" | "emergency" | "audit" | "compound";

export type Scenario = {
  id: string;
  format?: ChallengeFormat;
  challengeDate?: string;
  biome: Biome;
  difficulty: "beginner" | "intermediate" | "advanced";
  credits: number;
  investigationPoints: number;
  conditions: Conditions;
  siteName: string;
  headline: string;
  story: string;
  summary: string;
  hint: string;
  postHint: string;
  fieldNotes: { title: string; detail: string }[];
  evidence: Partial<Record<ToolId, string>>;
};

export const initialConditions: Conditions = {
  water: 35,
  soil: 55,
  waterQuality: 70,
  vegetation: 48,
  biodiversity: 52,
};

export const scenarioCatalog: Scenario[] = [
  {
    id: "willow-fen-drainage-v1",
    biome: "wetland",
    difficulty: "intermediate",
    credits: 100,
    investigationPoints: 12,
    conditions: initialConditions,
    siteName: "Willow Fen",
    headline: "Willow Fen is in trouble.",
    story: "I\u2019ve stirred up a little trouble at Willow Fen. Think you can figure out why?",
    summary: "Something has unsettled this quiet wetland. Follow the clues, find the cause, and help the fen find its way back.",
    hint: "Rainfall is normal. What else could remove water from a marsh?",
    postHint: "Look at which clues rule things out, not just the ones that fit.",
    fieldNotes: [
      { title: "Falling water levels", detail: "The fen sits 42cm below its seasonal norm" },
      { title: "Declining native sedges", detail: "Marsh plants have declined by nearly a third" },
      { title: "Fewer frogs and herons", detail: "The wetland chorus has grown quiet" },
    ],
    evidence: {},
  },
  {
    id: "reedmere-inflow-v1",
    biome: "wetland",
    difficulty: "beginner",
    credits: 100,
    investigationPoints: 12,
    conditions: { water: 42, soil: 58, waterQuality: 72, vegetation: 55, biodiversity: 48 },
    siteName: "Reedmere Marsh",
    headline: "Reedmere has gone quiet.",
    story: "Reedmere’s feeder stream has changed. Follow the evidence before the marsh dries further.",
    summary: "A shrinking stream and stressed marsh edge point to a change upstream. Find the source and restore a healthy flow.",
    hint: "Rainfall is near normal. What could reduce a stream’s flow before it reaches the marsh?",
    postHint: "Compare the feeder-stream readings with rainfall and water-quality records.",
    fieldNotes: [
      { title: "Weak feeder stream", detail: "Flow is 38% below its seasonal baseline" },
      { title: "Drying marsh edge", detail: "Soft-soil habitat has retreated along the eastern bank" },
      { title: "Fewer amphibians", detail: "Spring call counts are down across three survey sites" },
    ],
    evidence: {
      water: "Stream flow is 38% below baseline; water quality remains within range",
      soil: "Moisture declines gradually toward the upstream boundary",
      vegetation: "Native reed cover is reduced near the feeder channel",
      wildlife: "Amphibian calls are scarce near the low-flow inlet",
      historical: "Older maps show a former feeder channel entering from the north",
      terrain: "The feeder stream is intact but carries substantially less water",
      habitat: "Marsh edge contraction is greatest near the northern inlet",
      records: "Rainfall is near seasonal average; upstream flow records show a decline",
      quick: "The streambed is intact, but little water is reaching the marsh.",
    },
  },
  {
    id: "sedgewick-invasive-v1",
    biome: "wetland",
    difficulty: "advanced",
    credits: 100,
    investigationPoints: 12,
    conditions: { water: 62, soil: 51, waterQuality: 68, vegetation: 35, biodiversity: 40 },
    siteName: "Sedgewick Pool",
    headline: "A takeover is underway.",
    story: "Sedgewick Pool still holds water, but its native plants are losing ground. Find out what is displacing them.",
    summary: "The water regime is stable, yet native vegetation and wildlife are declining. Trace the ecological pressure before choosing an intervention.",
    hint: "If water and soil are stable, what could be crowding out native plants?",
    postHint: "Look for a recent change in plant surveys and where wildlife observations have fallen.",
    fieldNotes: [
      { title: "Native cover collapsing", detail: "Native sedges occupy 29% of plots, down from 68%" },
      { title: "Dense unfamiliar growth", detail: "A fast-spreading plant now dominates the western shallows" },
      { title: "Fewer nesting sites", detail: "Wetland bird observations have fallen across the pool" },
    ],
    evidence: {
      water: "Water depth and chemistry are close to seasonal baselines",
      soil: "Soil moisture is stable; nutrient levels are within the normal range",
      vegetation: "Non-native cover has tripled in two seasons while native sedges receded",
      wildlife: "Bird and amphibian observations are lowest in dense non-native patches",
      historical: "A new plant first appears in survey records two years ago",
      terrain: "No new channels or barriers are visible around the pool",
      habitat: "Open-water and native-edge habitat are being crowded out",
      records: "Rainfall and inflow are near seasonal averages",
      quick: "The pool has water. The unfamiliar plants are spreading fast.",
    },
  },
  {
    id: "fern-hollow-drought-v1",
    biome: "forest",
    difficulty: "intermediate",
    credits: 100,
    investigationPoints: 12,
    conditions: { water: 52, soil: 42, waterQuality: 82, vegetation: 38, biodiversity: 45 },
    siteName: "Fern Hollow",
    headline: "Fern Hollow is thinning at the edges.",
    story: "A dry year has left this woodland fragile. Follow the field signs before the canopy loses more ground.",
    summary: "Young trees are struggling, the forest floor is brittle, and wildlife sightings are falling. Find the pressure and help the woodland recover.",
    hint: "The canopy is thinning across several slopes. Check whether this is a local disturbance or a wider water stress.",
    postHint: "Compare soil moisture, spring flow, and the timing of the canopy decline.",
    fieldNotes: [
      { title: "Dry forest floor", detail: "Soil moisture is 34% below the long-term seasonal range" },
      { title: "Sparse new growth", detail: "Seedling survival has fallen across three ridge plots" },
      { title: "Quieter understory", detail: "Bird and small-mammal sightings are down near the driest slopes" },
    ],
    evidence: {
      water: "Spring flow is low across the ridge; no new drainage channel is present",
      soil: "Moisture readings are low at both shallow and deep sample points",
      vegetation: "Young native trees are stressed across multiple slopes, not one clearing",
      wildlife: "Understory sightings fell after the dry season began",
      historical: "Canopy loss follows two years of below-average rainfall",
      terrain: "Slope and soil depth are unchanged from the prior survey",
      habitat: "Forest-edge habitat is fragmenting where seedlings fail to establish",
      records: "Rainfall is 31% below the seasonal average; no recent land-use change is recorded",
      quick: "The forest floor is brittle, even away from the old trail.",
    },
  },
  {
    id: "clover-field-invasive-v1",
    biome: "grassland",
    difficulty: "beginner",
    credits: 100,
    investigationPoints: 12,
    conditions: { water: 58, soil: 48, waterQuality: 76, vegetation: 32, biodiversity: 40 },
    siteName: "Clover Field",
    headline: "Clover Field is losing its native flowers.",
    story: "A familiar green has spread across the meadow, but the pollinators have gone quiet. Find out what is crowding them out.",
    summary: "Native flowers are disappearing while one fast-spreading plant dominates the open ground. Read the evidence before choosing a response.",
    hint: "Water and soil readings are close to normal. Look for a change in what is growing across the meadow.",
    postHint: "Compare old plant surveys with the current plots and pollinator counts.",
    fieldNotes: [
      { title: "Native flowers receding", detail: "Native flowering cover has dropped from 64% to 27%" },
      { title: "One plant spreading", detail: "A non-native grass now dominates the central meadow" },
      { title: "Pollinators missing", detail: "Butterfly and bee counts are down across the affected plots" },
    ],
    evidence: {
      water: "Moisture is within the seasonal range; no irrigation change is recorded",
      soil: "Soil structure and nutrient readings remain near baseline",
      vegetation: "A non-native grass has expanded rapidly as native flowers receded",
      wildlife: "Pollinator counts are lowest in plots dominated by the unfamiliar grass",
      historical: "The grass first appears in survey records three seasons ago",
      terrain: "The meadow has no new grading, drainage, or access roads",
      habitat: "Open flower patches are shrinking across the meadow interior",
      records: "Rainfall and soil moisture are near normal for this season",
      quick: "The ground is healthy, but nearly every plot has the same unfamiliar grass.",
    },
  },
];

const additionalScenarios: Scenario[] = [
  {
    id: "cedar-basin-nutrients-v1", format: "audit", biome: "wetland", difficulty: "advanced", credits: 115, investigationPoints: 14,
    conditions: { water: 66, soil: 39, waterQuality: 24, vegetation: 45, biodiversity: 34 }, siteName: "Cedar Basin",
    headline: "The basin fails its water audit.", story: "A persistent algae bloom follows a shift in water chemistry. Trace the source before the next warm spell.",
    summary: "Water quality collapsed near a cultivated edge while rainfall and flow remain stable.", hint: "Compare chemistry at the inlet and outlet, then inspect the land above the inlet.", postHint: "The strongest evidence points to a repeated source, not a one-time spill.",
    fieldNotes: [{ title: "Algae returning", detail: "Two blooms formed after recent rain" }, { title: "Fish under stress", detail: "Dissolved oxygen falls near dawn" }, { title: "Stable water level", detail: "Depth remains close to seasonal norm" }],
    evidence: { water: "Phosphate at inlet is 4× the upstream baseline", soil: "Fertilized soil drains toward the southern inlet", vegetation: "Algae dominates the outlet; native cover is unchanged", wildlife: "Dawn oxygen dips align with bloom intensity", historical: "Blooms began after the adjacent field expanded", terrain: "A shallow runoff swale leads directly to the basin", habitat: "Shallow edge remains intact", records: "Rainfall and inflow are normal", quick: "Green water is thickest by the southern inlet." },
  },
  {
    id: "north-pine-drought-v1", format: "emergency", biome: "forest", difficulty: "beginner", credits: 90, investigationPoints: 12,
    conditions: { water: 28, soil: 31, waterQuality: 83, vegetation: 43, biodiversity: 47 }, siteName: "North Pine Ridge",
    headline: "A ridge-wide dry spell is escalating.", story: "Young trees are wilting across the ridge. Find the scale of the stress and choose a low-impact response.",
    summary: "A fast-moving drought emergency threatens seedling survival across a broad forest block.", hint: "Check rainfall and soil moisture at more than one elevation.", postHint: "Uniform stress across slopes is a clue about the cause.",
    fieldNotes: [{ title: "Seedlings wilting", detail: "New growth is failing across four plots" }, { title: "Dry springs", detail: "Spring discharge is down by half" }, { title: "No fresh clearing", detail: "Canopy thinning is not concentrated near roads" }],
    evidence: { water: "Spring flow is 52% below baseline", soil: "Deep and shallow soil moisture are both low", vegetation: "Seedling loss spans the ridge", wildlife: "Understory activity is reduced", historical: "Two consecutive seasons of low rainfall", terrain: "No new drainage works found", habitat: "Canopy remains connected", records: "Rainfall is 36% below the long-term average", quick: "The ground is dry far from the road." },
  },
  {
    id: "blue-stem-meadow-audit-v1", format: "audit", biome: "grassland", difficulty: "intermediate", credits: 105, investigationPoints: 13,
    conditions: { water: 61, soil: 32, waterQuality: 79, vegetation: 41, biodiversity: 38 }, siteName: "Blue Stem Meadow",
    headline: "The grazing plan is under review.", story: "Native flowers and soil cover have both declined. Review the evidence before renewing the land-use plan.",
    summary: "A management audit finds uneven grazing pressure and expanding bare ground.", hint: "Look for patterns in where plants are missing and how the land is used.", postHint: "The damage is concentrated, not uniform across the meadow.",
    fieldNotes: [{ title: "Bare patches expanding", detail: "Exposed soil has doubled near the western fence" }, { title: "Flowers missing", detail: "Native forb cover is lowest in two paddocks" }, { title: "Pollinators declining", detail: "Counts fell in the heavily grazed plots" }],
    evidence: { water: "Moisture is within seasonal range", soil: "Compaction is highest near the western water point", vegetation: "Native flowers are suppressed in repeatedly grazed plots", wildlife: "Pollinator numbers track flower cover", historical: "Stocking density rose two years ago", terrain: "No grading or drainage change", habitat: "Connected meadow remains outside the paddocks", records: "Rainfall and water quality are normal", quick: "Bare ground clusters around the western trough." },
  },
  {
    id: "willow-reach-inflow-v1", format: "compound", biome: "wetland", difficulty: "intermediate", credits: 110, investigationPoints: 14,
    conditions: { water: 39, soil: 51, waterQuality: 67, vegetation: 44, biodiversity: 41 }, siteName: "Willow Reach",
    headline: "The eastern reach is losing its flow.", story: "A feeder stream weakens as native plants recede. Separate the primary pressure from its downstream effects.",
    summary: "Reduced upstream inflow is driving a connected decline in water, vegetation and wildlife.", hint: "Compare the upstream gauge with local rainfall and the intact streambed.", postHint: "A compound ecological impact can still have one dominant driver.",
    fieldNotes: [{ title: "Low feeder flow", detail: "Discharge is down 41%" }, { title: "Retreating sedges", detail: "Native edge cover is down by a quarter" }, { title: "Quiet inlet", detail: "Amphibian calls are sparse near the stream mouth" }],
    evidence: { water: "Water quality is normal but flow is low", soil: "Moisture falls toward the inlet", vegetation: "Native sedges recede along the low-flow edge", wildlife: "Call counts fell after flow declined", historical: "Upstream diversion began last year", terrain: "No new channel through the reach", habitat: "Edge retreat is concentrated at the inlet", records: "Rainfall is near normal; upstream flow is down", quick: "The channel is intact, but barely carries water." },
  },
  {
    id: "ash-runoff-emergency-v1", format: "emergency", biome: "forest", difficulty: "advanced", credits: 120, investigationPoints: 14,
    conditions: { water: 48, soil: 26, waterQuality: 45, vegetation: 36, biodiversity: 33 }, siteName: "Ash Run Hollow",
    headline: "Storm runoff is cutting into the hollow.", story: "Fresh rills appeared after intense storms and muddy water is reaching the stream. Stabilize the site without blocking natural flow.",
    summary: "An erosion emergency threatens stream quality and the forest floor below a disturbed slope.", hint: "Trace the sediment from the slope to the stream and check for recent ground disturbance.", postHint: "Do not confuse storm timing with a long-term climate trend.",
    fieldNotes: [{ title: "New rills", detail: "Several channels cut into the exposed slope" }, { title: "Cloudy stream", detail: "Sediment spikes follow heavy rain" }, { title: "Roots exposed", detail: "Young trees are losing soil around their bases" }],
    evidence: { water: "Turbidity spikes after storms; chemistry otherwise normal", soil: "Topsoil loss is greatest on the cleared slope", vegetation: "Ground cover was removed along a service track", wildlife: "Stream invertebrates decline after sediment pulses", historical: "Track widening preceded the first rills", terrain: "Steep bare slope drains directly to the stream", habitat: "Riparian corridor remains connected", records: "Rainfall totals are normal; storm intensity rose", quick: "Fresh sediment fans spread below the bare track." },
  },
  {
    id: "prairie-edge-invasive-v1", format: "compound", biome: "grassland", difficulty: "advanced", credits: 115, investigationPoints: 14,
    conditions: { water: 54, soil: 47, waterQuality: 78, vegetation: 29, biodiversity: 35 }, siteName: "Prairie Edge",
    headline: "A tough grass is displacing the prairie.", story: "An introduced grass has spread along the reserve edge, reducing flowers and nesting cover. Plan a staged response.",
    summary: "A compound habitat decline follows an invasive grass expansion into native prairie.", hint: "Compare the edge plots with the interior and check when the unfamiliar grass appeared.", postHint: "Removing the invader without re-establishing native cover can leave bare ground.",
    fieldNotes: [{ title: "Invader at the edge", detail: "Cover is highest beside the service corridor" }, { title: "Flowers suppressed", detail: "Native forb cover has halved" }, { title: "Nesting habitat reduced", detail: "Ground-nesting bird observations are down" }],
    evidence: { water: "Moisture is normal", soil: "Nutrients are near baseline", vegetation: "Introduced grass dominates edge plots", wildlife: "Nesting observations are lowest in dense grass", historical: "First recorded near the corridor three seasons ago", terrain: "No new grading", habitat: "Native patches are fragmented along the edge", records: "No drought signal", quick: "The unfamiliar grass forms a dense strip by the corridor." },
  },
  {
    id: "reedmere-drought-emergency-v1", format: "emergency", biome: "wetland", difficulty: "beginner", credits: 90, investigationPoints: 12,
    conditions: { water: 24, soil: 35, waterQuality: 70, vegetation: 39, biodiversity: 43 }, siteName: "Reedmere South Pool",
    headline: "The shallow pool is at risk.", story: "A hot, rainless stretch is shrinking a seasonal pool. Identify the stress and protect the habitat through the dry spell.",
    summary: "A short-term drought is lowering pool levels and stressing wetland-edge plants.", hint: "Check regional rain records before blaming a local channel.", postHint: "The water quality is stable; the amount of water is not.",
    fieldNotes: [{ title: "Pool shrinking", detail: "Waterline retreated 16 metres in three weeks" }, { title: "Dry edge", detail: "Mud cracks surround the shallow margin" }, { title: "Heat stress", detail: "Sedges wilt on exposed banks" }],
    evidence: { water: "Pool depth is 40% below seasonal level", soil: "Surface soil is dry across the basin", vegetation: "Sedge stress follows the receding waterline", wildlife: "Amphibian activity is lower during hot afternoons", historical: "No new drainage feature on current imagery", terrain: "Pool basin is unchanged", habitat: "Shallow refuge area is shrinking", records: "Rainfall is 44% below normal for six weeks", quick: "The whole pool is retreating under a clear dry spell." },
  },
];

scenarioCatalog.push(...additionalScenarios);

function utcDay(date: Date) {
  return Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86_400_000);
}

export function getDailyScenario(date = new Date()): Scenario {
  const index = ((utcDay(date) % scenarioCatalog.length) + scenarioCatalog.length) % scenarioCatalog.length;
  const challengeDate = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
  const scenario = scenarioCatalog[index];
  return {
    ...scenario,
    id: `${scenario.id}:${challengeDate}`,
    challengeDate,
  };
}

export const dailyScenario = scenarioCatalog[0];

export const causes: { id: CauseId; title: string; description: string }[] = [
  {
    id: "drainage",
    title: "Drainage ditch altering the water regime",
    description: "A constructed channel may be draining the site."
  },
  {
    id: "inflow",
    title: "Reduced upstream inflow",
    description: "Water may no longer reach the habitat."
  },
  {
    id: "drought",
    title: "Short-term drought",
    description: "A dry spell could be stressing the habitat.",
  },
  {
    id: "nutrient",
    title: "Nutrient pollution",
    description: "Runoff may be changing the water chemistry.",
  },
  {
    id: "invasive",
    title: "Invasive species takeover",
    description: "Non-native plants may be outcompeting native vegetation."
  },
  {
    id: "overgrazing",
    title: "Excessive grazing pressure",
    description: "Repeated or concentrated grazing may be damaging native cover and soil."
  },
  {
    id: "erosion",
    title: "Runoff-driven soil erosion",
    description: "Concentrated runoff may be carrying soil into nearby habitat."
  },
];

export const investigationTools: {
  id: ToolId;
  name: string;
  cost: number;
  note: string;
  tag: string;
  visual: string;
}[] = [
  {
    id: "water",
    name: "Water analysis",
    cost: 3,
    note: "Water table −42cm vs norm; nitrate 1.1 mg/L (normal)",
    tag: "HYDROLOGY",
    visual: "water",
  },
  {
    id: "soil",
    name: "Soil analysis",
    cost: 3,
    note: "Soil moisture is 28% below baseline",
    tag: "SOIL",
    visual: "soil",
  },
  {
    id: "vegetation",
    name: "Vegetation survey",
    cost: 2,
    note: "Native sedge cover 41% (baseline 72%); invasive 4%",
    tag: "VEGETATION",
    visual: "vegetation",
  },
  {
    id: "wildlife",
    name: "Wildlife survey",
    cost: 2,
    note: "2 of 7 expected frog calls; heron ×1; otter absent",
    tag: "WILDLIFE",
    visual: "wildlife",
  },
  {
    id: "historical",
    name: "Historical maps",
    cost: 4,
    note: "A straight channel appears between survey maps",
    tag: "LAND USE",
    visual: "historical",
  },
  {
    id: "terrain",
    name: "Terrain survey",
    cost: 3,
    note: "Linear channel 1.2km long, 0.8m deep, drains southeast",
    tag: "TERRAIN",
    visual: "terrain",
  },
  {
    id: "habitat",
    name: "Habitat mapping",
    cost: 3,
    note: "Wetland edge has receded 18 metres",
    tag: "HABITAT",
    visual: "habitat",
  },
  {
    id: "records",
    name: "Rainfall records",
    cost: 2,
    note: "Rainfall within 6% of seasonal average; inflow normal",
    tag: "CLIMATE",
    visual: "records",
  },
  {
    id: "quick",
    name: "Quick observation",
    cost: 0,
    note: "Ground feels dry. Something straight cuts across the east side.",
    tag: "FIELD NOTE",
    visual: "quick",
  },
];

export const investigationToolZones: Record<ToolId, FieldZone[]> = {
  water: ["marsh", "ditch", "stream", "bank", "upland"],
  soil: ["marsh", "bank", "upland"],
  vegetation: ["marsh", "bank", "upland"],
  wildlife: ["marsh", "upland", "bank"],
  historical: ["ditch", "stream", "bank", "upland"],
  terrain: ["ditch", "stream", "bank", "upland"],
  habitat: ["bank", "upland", "marsh"],
  records: ["stream", "ditch", "upland"],
  quick: ["ditch", "stream", "marsh", "bank", "upland"],
};
