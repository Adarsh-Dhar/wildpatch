import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) return NextResponse.json({ error: "Sign in to view field resources." }, { status: 401 });

  await db.execute(sql`
    INSERT INTO public.player_resources (user_id)
    VALUES (${session.user.id})
    ON CONFLICT (user_id) DO NOTHING
  `);
  const result = await db.execute(sql`
    SELECT credits, research_points AS "researchPoints", materials, seed_stock AS "seedStock",
      labor, equipment, updated_at AS "updatedAt"
    FROM public.player_resources
    WHERE user_id = ${session.user.id}
    LIMIT 1
  `);
  const resources = result.rows[0];
  if (!resources) return NextResponse.json({ error: "Unable to load player resources." }, { status: 503 });
  return NextResponse.json(resources);
}
