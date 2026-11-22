import { sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { getDailyScenario } from "@/lib/engine/scenario";
import { getScenarioTruth } from "@/lib/engine/scenario-private";
import type { Scenario } from "@/lib/engine/scenario";
import type { ScenarioTruth } from "@/lib/engine/scenario-private";

function dateKey(date: Date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

type ChallengeRow = {
  scenario_snapshot: Scenario;
  truth_snapshot: ScenarioTruth;
};

export async function getPublishedDailyChallenge(date = new Date()) {
  const challengeDate = dateKey(date);
  const candidate = getDailyScenario(date);
  const candidateTruth = getScenarioTruth(candidate.id);

  await db.execute(sql`
    INSERT INTO public.daily_challenges (challenge_date, scenario_id, scenario_snapshot, truth_snapshot)
    VALUES (${challengeDate}::date, ${candidate.id}, ${JSON.stringify(candidate)}::jsonb, ${JSON.stringify(candidateTruth)}::jsonb)
    ON CONFLICT (challenge_date) DO NOTHING
  `);

  const result = await db.execute(sql`
    SELECT scenario_snapshot, truth_snapshot
    FROM public.daily_challenges
    WHERE challenge_date = ${challengeDate}::date
    LIMIT 1
  `);
  const row = result.rows[0] as ChallengeRow | undefined;
  if (!row) throw new Error("Unable to load the published daily challenge.");
  return {
    scenario: row.scenario_snapshot,
    truth: row.truth_snapshot,
  };
}
