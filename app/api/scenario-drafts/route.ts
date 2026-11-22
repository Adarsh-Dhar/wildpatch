import { generateText, Output } from "ai";
import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { causes, investigationTools } from "@/lib/engine/scenario";
import { restorationActions } from "@/lib/engine/actions";
import { sql } from "drizzle-orm";

const conditionsSchema = z.object({
  water: z.number().int().min(0).max(100),
  soil: z.number().int().min(0).max(100),
  waterQuality: z.number().int().min(0).max(100),
  vegetation: z.number().int().min(0).max(100),
  biodiversity: z.number().int().min(0).max(100),
});

const scenarioSchema = z.object({
  format: z.enum(["standard", "emergency", "audit", "compound"]),
  biome: z.enum(["wetland", "forest", "grassland", "mountain"]),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  credits: z.number().int().min(50).max(200),
  investigationPoints: z.number().int().min(8).max(24),
  conditions: conditionsSchema,
  siteName: z.string().min(3).max(80),
  headline: z.string().min(8).max(120),
  story: z.string().min(30).max(500),
  summary: z.string().min(30).max(300),
  hint: z.string().min(10).max(200),
  postHint: z.string().min(10).max(200),
  fieldNotes: z.array(z.object({ title: z.string().min(3).max(80), detail: z.string().min(10).max(240) })).min(3).max(5),
  evidence: z.record(z.string(), z.string().min(8).max(240)),
});

const truthSchema = z.object({
  cause: z.enum(causes.map((cause) => cause.id) as [string, ...string[]]),
  components: z.array(z.enum(["hydrology", "soil", "vegetation", "wildlife", "waterQuality"])).min(1).max(5),
  severity: z.enum(["mild", "moderate", "severe"]),
  diagnosisMessage: z.string().min(20).max(240),
  recommendedActions: z.array(z.enum(restorationActions.map((action) => action.id) as [string, ...string[]])).min(1).max(4),
});

const generatedDraftSchema = z.object({ scenario: scenarioSchema, truth: truthSchema });

function validateDraft(draft: z.infer<typeof generatedDraftSchema>) {
  const evidenceKeys = Object.keys(draft.scenario.evidence);
  const validTools = new Set(investigationTools.map((tool) => tool.id));
  const unknownEvidence = evidenceKeys.some((key) => !validTools.has(key as (typeof investigationTools)[number]["id"]));
  const distinctComponents = new Set(draft.truth.components).size === draft.truth.components.length;
  const hasEvidence = evidenceKeys.length >= 6 && !unknownEvidence;
  const hasFieldNotes = draft.scenario.fieldNotes.length >= 3;
  const keyCauseAvailable = causes.some((cause) => cause.id === draft.truth.cause);
  const nonContradictory = !(
    draft.truth.cause === "drought" && draft.scenario.conditions.waterQuality < 15 && draft.scenario.evidence.records?.toLowerCase().includes("rainfall is normal")
  );
  return { valid: hasEvidence && hasFieldNotes && keyCauseAvailable && distinctComponents && nonContradictory, checks: { evidenceCoverage: hasEvidence, fieldNotes: hasFieldNotes, answerKeyValid: keyCauseAvailable && distinctComponents, consistency: nonContradictory } };
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) return NextResponse.json({ error: "Sign in to request a scenario draft." }, { status: 401 });

  let requestBody: unknown;
  try {
    requestBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const format = z.enum(["standard", "emergency", "audit", "compound"]).safeParse(
    typeof requestBody === "object" && requestBody !== null && "format" in requestBody ? requestBody.format : "standard",
  );
  if (!format.success) return NextResponse.json({ error: "Unsupported scenario format." }, { status: 400 });

  try {
    const { output } = await generateText({
      model: "openai/o3-mini",
      output: Output.object({ schema: generatedDraftSchema }),
      prompt: `Create one original, scientifically plausible Wildpatch restoration case in the ${format.data} format. Use realistic field evidence that distinguishes the true cause from plausible alternatives. Never put the answer key in player-facing text. Use only known evidence tool IDs: ${investigationTools.map((tool) => tool.id).join(", ")}. Use only available restoration action IDs: ${restorationActions.map((action) => action.id).join(", ")}. The returned format must be ${format.data}. Include a private truth key with one cause, affected components, severity, and recommended action IDs.`,
    });
    const draft = generatedDraftSchema.parse(output);
    if (draft.scenario.format !== format.data) {
      return NextResponse.json({ error: "Generated scenario did not pass format validation." }, { status: 422 });
    }
    const validation = validateDraft(draft);
    if (!validation.valid) {
      return NextResponse.json({ error: "Generated scenario failed quality validation.", validation }, { status: 422 });
    }

    const id = `ai-${crypto.randomUUID()}`;
    await db.execute(sql`
      INSERT INTO public.scenario_drafts (id, candidate, truth, status)
      VALUES (${id}, ${JSON.stringify({ ...draft.scenario, id })}::jsonb, ${JSON.stringify(draft.truth)}::jsonb, 'pending_review')
    `);
    return NextResponse.json({ id, status: "pending_review", scenario: { ...draft.scenario, id }, validation }, { status: 201 });
  } catch (error) {
    console.error("[v0] Scenario generation failed:", error);
    return NextResponse.json({ error: "Scenario generation is temporarily unavailable." }, { status: 503 });
  }
}
