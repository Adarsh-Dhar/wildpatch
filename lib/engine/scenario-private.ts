import type { ActionId, CauseId, ComponentId, Conditions, Severity } from "@/lib/types";

export type ScenarioTruth = {
  cause: CauseId;
  components: ComponentId[];
  severity: Severity;
  diagnosisMessage: string;
  actionRules?: Partial<
    Record<
      ActionId,
      {
        role: "primary" | "supporting" | "minor" | "irrelevant" | "risky" | "harmful";
        interventionPoints: number;
        recoveryPoints: number;
        effects?: Partial<Conditions>;
      }
    >
  >;
};

export const scenarioTruth: ScenarioTruth = {
  cause: "drainage",
  components: ["hydrology", "soil", "vegetation", "wildlife"],
  severity: "moderate",
  diagnosisMessage: "The drainage channel is the strongest explanation for the evidence.",
};

const scenarioTruthById: Record<string, ScenarioTruth> = {
  "willow-fen-drainage-v1": scenarioTruth,
  "reedmere-inflow-v1": {
    cause: "inflow",
    components: ["hydrology", "vegetation", "wildlife"],
    severity: "moderate",
    diagnosisMessage: "Reduced upstream inflow best explains the stream and habitat evidence.",
    actionRules: {
      "restore-flow": {
        role: "primary",
        interventionPoints: 14,
        recoveryPoints: 7,
        effects: { water: 22, biodiversity: 6 },
      },
      "block-ditch": {
        role: "irrelevant",
        interventionPoints: 0,
        recoveryPoints: 0,
        effects: { water: -3 },
      },
    },
  },
  "sedgewick-invasive-v1": {
    cause: "invasive",
    components: ["vegetation", "wildlife"],
    severity: "severe",
    diagnosisMessage: "The invasive plant takeover best explains the loss of native cover and wildlife.",
    actionRules: {
      "remove-invasives": {
        role: "primary",
        interventionPoints: 14,
        recoveryPoints: 8,
        effects: { vegetation: 20, biodiversity: 5 },
      },
      "block-ditch": {
        role: "irrelevant",
        interventionPoints: 0,
        recoveryPoints: 0,
        effects: { water: -3 },
      },
      "restore-flow": {
        role: "irrelevant",
        interventionPoints: 0,
        recoveryPoints: 0,
        effects: {},
      },
    },
  },
  "fern-hollow-drought-v1": {
    cause: "drought",
    components: ["soil", "vegetation", "wildlife"],
    severity: "moderate",
    diagnosisMessage: "A prolonged rainfall deficit best explains the woodland-wide stress.",
    actionRules: {
      "habitat-corridor": {
        role: "primary",
        interventionPoints: 14,
        recoveryPoints: 8,
        effects: { vegetation: 12, biodiversity: 10 },
      },
      "bank-control": {
        role: "supporting",
        interventionPoints: 6,
        recoveryPoints: 4,
        effects: { soil: 8 },
      },
    },
  },
  "clover-field-invasive-v1": {
    cause: "invasive",
    components: ["vegetation", "soil", "wildlife"],
    severity: "severe",
    diagnosisMessage: "The invasive grass is crowding native flowers and reducing pollinator habitat.",
    actionRules: {
      "remove-invasives": { role: "primary", interventionPoints: 15, recoveryPoints: 8, effects: { vegetation: 18, biodiversity: 8 } },
      "plant-native-grass": { role: "supporting", interventionPoints: 8, recoveryPoints: 5, effects: { vegetation: 12, soil: 3 } },
      "habitat-corridor": { role: "supporting", interventionPoints: 5, recoveryPoints: 3, effects: { biodiversity: 5 } },
    },
  },
  "cedar-basin-nutrients-v1": {
    cause: "nutrient", components: ["waterQuality", "vegetation", "wildlife"], severity: "severe",
    diagnosisMessage: "Runoff-borne nutrients are driving the recurring bloom and low dawn oxygen.",
    actionRules: {
      "monitor-water": { role: "primary", interventionPoints: 12, recoveryPoints: 6, effects: { waterQuality: 18, biodiversity: 5 } },
      "plant-native-grass": { role: "supporting", interventionPoints: 8, recoveryPoints: 5, effects: { waterQuality: 8, soil: 4, vegetation: 5 } },
      fertilizer: { role: "harmful", interventionPoints: 0, recoveryPoints: 0, effects: { waterQuality: -12 } },
    },
  },
  "north-pine-drought-v1": {
    cause: "drought", components: ["hydrology", "soil", "vegetation", "wildlife"], severity: "moderate",
    diagnosisMessage: "A broad rainfall deficit is stressing soil moisture and forest regeneration.",
    actionRules: {
      "bank-control": { role: "primary", interventionPoints: 12, recoveryPoints: 7, effects: { soil: 10, vegetation: 5 } },
      "habitat-corridor": { role: "supporting", interventionPoints: 7, recoveryPoints: 5, effects: { vegetation: 8, biodiversity: 8 } },
      "wind-pump": { role: "harmful", interventionPoints: 0, recoveryPoints: 0, effects: { water: -10 } },
    },
  },
  "blue-stem-meadow-audit-v1": {
    cause: "overgrazing", components: ["soil", "vegetation", "wildlife"], severity: "moderate",
    diagnosisMessage: "Repeated concentrated grazing is degrading soil cover and native flowering habitat.",
    actionRules: {
      "plant-native-grass": { role: "primary", interventionPoints: 13, recoveryPoints: 8, effects: { vegetation: 16, soil: 6, biodiversity: 4 } },
      "habitat-corridor": { role: "supporting", interventionPoints: 6, recoveryPoints: 4, effects: { biodiversity: 6 } },
      "bank-control": { role: "supporting", interventionPoints: 4, recoveryPoints: 3, effects: { soil: 5 } },
    },
  },
  "willow-reach-inflow-v1": {
    cause: "inflow", components: ["hydrology", "vegetation", "wildlife"], severity: "moderate",
    diagnosisMessage: "A change upstream is reducing inflow and driving the reach-wide habitat decline.",
    actionRules: {
      "restore-flow": { role: "primary", interventionPoints: 14, recoveryPoints: 8, effects: { water: 22, biodiversity: 7 } },
      "plant-sedges": { role: "supporting", interventionPoints: 7, recoveryPoints: 5, effects: { vegetation: 12, biodiversity: 3 } },
      "block-ditch": { role: "irrelevant", interventionPoints: 0, recoveryPoints: 0, effects: {} },
    },
  },
  "ash-runoff-emergency-v1": {
    cause: "erosion", components: ["soil", "waterQuality", "vegetation", "wildlife"], severity: "severe",
    diagnosisMessage: "Runoff from the widened track is eroding soil and carrying sediment into the stream.",
    actionRules: {
      "bank-control": { role: "primary", interventionPoints: 14, recoveryPoints: 8, effects: { soil: 14, waterQuality: 8 } },
      "plant-native-grass": { role: "supporting", interventionPoints: 8, recoveryPoints: 5, effects: { soil: 7, vegetation: 8, waterQuality: 4 } },
      "wind-pump": { role: "harmful", interventionPoints: 0, recoveryPoints: 0, effects: { water: -8 } },
    },
  },
  "prairie-edge-invasive-v1": {
    cause: "invasive", components: ["vegetation", "wildlife"], severity: "severe",
    diagnosisMessage: "An introduced grass is replacing native prairie cover and fragmenting nesting habitat.",
    actionRules: {
      "remove-invasives": { role: "primary", interventionPoints: 14, recoveryPoints: 8, effects: { vegetation: 18, biodiversity: 6 } },
      "plant-native-grass": { role: "supporting", interventionPoints: 8, recoveryPoints: 5, effects: { vegetation: 12, soil: 3 } },
    },
  },
  "reedmere-drought-emergency-v1": {
    cause: "drought", components: ["hydrology", "soil", "vegetation", "wildlife"], severity: "severe",
    diagnosisMessage: "A sustained rainfall deficit is shrinking the seasonal pool and stressing its margins.",
    actionRules: {
      "block-ditch": { role: "primary", interventionPoints: 12, recoveryPoints: 7, effects: { water: 12, soil: 4 } },
      "plant-sedges": { role: "supporting", interventionPoints: 7, recoveryPoints: 5, effects: { vegetation: 10, biodiversity: 4 } },
      "wind-pump": { role: "harmful", interventionPoints: 0, recoveryPoints: 0, effects: { water: -10 } },
    },
  },
};

export function getScenarioTruth(scenarioId: string): ScenarioTruth {
  const contentId = scenarioId.split(":", 1)[0];
  const truth = scenarioTruthById[contentId];
  if (!truth) throw new Error(`No private answer key for scenario ${scenarioId}`);
  return truth;
}
