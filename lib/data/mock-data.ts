import type { Biome, Parcel, Stage } from "@/lib/types";

export const stages: Stage[] = [
  "Briefing",
  "Investigate",
  "Diagnose",
  "Restore",
  "Report",
];

const conditions = [
  { water: 72, soil: 81, waterQuality: 88, vegetation: 78, biodiversity: 74 },
  { water: 35, soil: 55, waterQuality: 70, vegetation: 48, biodiversity: 52 },
  { water: 61, soil: 67, waterQuality: 76, vegetation: 69, biodiversity: 63 },
  { water: 48, soil: 58, waterQuality: 67, vegetation: 51, biodiversity: 49 },
];
const statuses: Parcel["status"][] = [
  "healthy",
  "healthy",
  "recovering",
  "degraded",
  "healthy",
  "protected",
  "healthy",
  "degraded",
  "recovering",
  "healthy",
  "healthy",
  "degraded",
  "healthy",
  "under-restoration",
  "recovering",
  "healthy",
  "degraded",
  "healthy",
  "healthy",
  "protected",
  "recovering",
  "healthy",
  "degraded",
  "healthy",
];
const parcelNames = [
  "Fern Hollow",
  "Mosswood Creek",
  "Cattail Reach",
  "Reedbank",
  "Foxglove Meadow",
  "Heron Watch",
  "Alder Run",
  "Sedge Point",
  "Otter Bend",
  "Juniper Rise",
  "Willow North",
  "Willow Fen",
  "Birch Flats",
  "Bluebell Marsh",
  "Silver Stream",
  "Pinewater",
  "Clover Field",
  "Rush Pool",
  "Elder Grove",
  "Quiet Bay",
  "Lily Crossing",
  "Thistle Downs",
  "Marshlight",
  "Stonecap",
];

export const parcels: Parcel[] = parcelNames.map((name, index) => {
  const today = index === 11;
  const biome: Biome =
    index < 8
      ? "forest"
      : index < 16
        ? "wetland"
        : index < 22
          ? "grassland"
          : "mountain";
  return {
    id: today
      ? "W-04"
      : `${biome.slice(0, 1).toUpperCase()}-${String(index + 1).padStart(2, "0")}`,
    name,
    biome,
    status: today ? "degraded" : statuses[index],
    conditions: conditions[index % conditions.length],
    severity: today || statuses[index] === "degraded" ? "moderate" : "mild",
    today,
    history: [
      {
        day: 1,
        title: "Field survey completed",
        note: "Baseline habitat conditions recorded.",
      },
      {
        day: 4,
        title: today ? "Drainage concerns noted" : "Community observation",
        note: today
          ? "Water levels are below seasonal range."
          : "Neighbors shared a field note.",
      },
      {
        day: 7,
        title: "Restoration check-in",
        note: "The next field assessment is scheduled.",
      },
    ],
  };
});

export const milestones = [
  {
    target: 50,
    label: "restorations",
    title: "Otter Habitat",
    detail: "A quiet backwater and sheltered bank for otters.",
    icon: "otter",
  },
  {
    target: 100,
    label: "wetland projects",
    title: "Rare Orchid",
    detail: "A protected patch for a native wetland orchid.",
    icon: "flower",
  },
  {
    target: 250,
    label: "projects",
    title: "Old-Growth Grove",
    detail: "Mature trees create shade, cover, and nesting sites.",
    icon: "tree",
  },
  {
    target: 500,
    label: "projects",
    title: "Heron Rookery",
    detail: "A safe nesting place above the marsh.",
    icon: "heron",
  },
];

export const achievements = [
  {
    id: "first-restoration",
    title: "First successful restoration",
    description: "Complete your first field plan.",
  },
  {
    id: "ten-ecosystems",
    title: "Ten ecosystems restored",
    description: "Help ten habitat parcels recover.",
  },
  {
    id: "daily-streak",
    title: "Five consecutive daily challenges",
    description: "Return to the field for five days.",
  },
  {
    id: "perfect-diagnosis",
    title: "Perfect diagnosis",
    description: "Identify the cause and its affected components.",
  },
  {
    id: "three-biomes",
    title: "Three biomes restored",
    description: "Restore a parcel in three different biomes.",
  },
  {
    id: "hydrologist",
    title: "Hydrologist",
    description: "Restore water flow before planting.",
  },
  {
    id: "frugal-field-worker",
    title: "Frugal field worker",
    description: "Make a high-scoring plan for 70 credits or less.",
  },
];

export const species = [
  {
    name: "Great blue heron",
    discovered: true,
    habitat: "Quiet marsh edges and shallow water.",
    action: "Restore water-flow pathways",
  },
  {
    name: "Marsh frog",
    discovered: true,
    habitat: "Clean, connected pools with native sedges.",
    action: "Plant native sedges",
  },
  {
    name: "Green darner",
    discovered: true,
    habitat: "Still water and healthy emergent plants.",
    action: "Monitor water conditions",
  },
  {
    name: "River otter",
    discovered: false,
    habitat: "Sheltered streams with abundant fish.",
    action: "Re-establish water-flow pathways",
  },
  {
    name: "Red fox",
    discovered: false,
    habitat: "Woodland margins and connected meadows.",
    action: "Plant a habitat grove",
  },
  {
    name: "Bumblebee",
    discovered: false,
    habitat: "Flower-rich grassland edges.",
    action: "Plant native sedges",
  },
  {
    name: "Spotted salamander",
    discovered: false,
    habitat: "Shaded vernal pools and leaf litter.",
    action: "Protect wetland edges",
  },
  {
    name: "White-tailed deer",
    discovered: false,
    habitat: "Mixed woodland and open meadow.",
    action: "Restore habitat corridors",
  },
];
