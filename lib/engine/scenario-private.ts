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
      "remove-invasives": {
        role: "primary",
        interventionPoints: 15,
        recoveryPoints: 8,
        effects: { vegetation: 18, biodiversity: 8 },
      },
      "plant-native-grass": {
        role: "supporting",
        interventionPoints: 8,
        recoveryPoints: 5,
        effects: { vegetation: 12, soil: 3 },
      },
      "habitat-corridor": {
        role: "supporting",
        interventionPoints: 5,
        recoveryPoints: 3,
        effects: { biodiversity: 5 },
      },
    },
  },
};

export function getScenarioTruth(scenarioId: string): ScenarioTruth {
  const contentId = scenarioId.split(":", 1)[0];
  const truth = scenarioTruthById[contentId];
  if (!truth) throw new Error(`No private answer key for scenario ${scenarioId}`);
  return truth;
}
