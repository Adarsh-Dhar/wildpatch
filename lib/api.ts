import { headers } from "next/headers";
import { desc, eq, sql } from "drizzle-orm";
import { auth } from "./auth";
import { db } from "./db";
import { playerResults, user } from "./db/schema";
import {
  achievements,
  milestones,
  parcels,
  species,
  stages,
} from "./data/mock-data";
import { causes, investigationTools, scenarioCatalog } from "./engine/scenario";
import { getPublishedDailyChallenge } from "./engine/daily-challenge";
import { restorationActions } from "./engine/actions";
import type { Confidence, Report, Tab } from "./types";

const reserveTarget = 5000;
const weeklyGoal = 120;
const dayMilliseconds = 86_400_000;

type ResultRow = {
  userId: string;
  scenarioId: string;
  score: number;
  report: Report;
  submission: { creditsSpent?: number; plan?: { actionId: string }[] };
  createdAt: Date;
};

type PublicResultRow = {
  userId: string;
  userName: string | null;
  scenarioId: string;
  score: number;
  createdAt: Date;
};

type RecentResultRow = {
  userId: string;
  userName: string | null;
  scenarioId: string;
  report: Report;
  createdAt: Date;
};

type LeaderboardRow = {
  name: string;
  handle: string;
  score: number;
  flair: string;
  isYou?: boolean;
};

function scenarioForId(id: string) {
  return scenarioCatalog.find((scenario) => id.startsWith(`${scenario.id}:`));
}

function toHandle(name: string | null | undefined, id: string) {
  const slug = name
    ?.toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  return `u/${slug || `restorer_${id.slice(0, 8)}`}`;
}

function dayKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function consecutiveStreak(dateKeys: Set<string>, today: Date) {
  const cursor = new Date(`${dayKey(today)}T00:00:00.000Z`);
  if (!dateKeys.has(dayKey(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let streak = 0;
  while (dateKeys.has(dayKey(cursor))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

function rewardTotal(rows: ResultRow[], key: "xp" | "restorationPoints" | "communityPoints") {
  return rows.reduce((total, row) => total + (row.report?.rewards?.[key] ?? 0), 0);
}

function relativeTime(date: Date, now: Date) {
  const minutes = Math.max(0, Math.floor((now.getTime() - date.getTime()) / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function rankRows(rows: LeaderboardRow[], currentUserId: string | undefined) {
  const sorted = [...rows].sort((a, b) => b.score - a.score || a.handle.localeCompare(b.handle));
  const visible = sorted.slice(0, 10);
  const ownRow = sorted.find((row) => row.isYou || row.handle === currentUserId);
  if (ownRow && !visible.some((row) => row.isYou)) visible.push(ownRow);
  return visible;
}

export async function getInitialGameData() {
  const [session, challenge] = await Promise.all([
    auth.api.getSession({ headers: await headers() }),
    getPublishedDailyChallenge(),
  ]);
  const { scenario } = challenge;
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setUTCHours(0, 0, 0, 0);
  weekStart.setUTCDate(weekStart.getUTCDate() - ((weekStart.getUTCDay() + 6) % 7));
  const weekEnd = new Date(weekStart.getTime() + 7 * dayMilliseconds);
  const currentUserId = session?.user.id;
  const [rows, currentRows, recentRows] = await Promise.all([
    db
      .select({
        userId: playerResults.userId,
        userName: user.name,
        scenarioId: playerResults.scenarioId,
        score: playerResults.score,
        createdAt: playerResults.createdAt,
      })
      .from(playerResults)
      .leftJoin(user, eq(playerResults.userId, user.id))
      .orderBy(desc(playerResults.createdAt)),
    currentUserId
      ? db
          .select({
            userId: playerResults.userId,
            scenarioId: playerResults.scenarioId,
            score: playerResults.score,
            report: playerResults.report,
            submission: playerResults.submission,
            createdAt: playerResults.createdAt,
          })
          .from(playerResults)
          .where(eq(playerResults.userId, currentUserId))
          .orderBy(desc(playerResults.createdAt))
      : Promise.resolve([]),
    db
      .select({
        userId: playerResults.userId,
        userName: user.name,
        scenarioId: playerResults.scenarioId,
        report: playerResults.report,
        createdAt: playerResults.createdAt,
      })
      .from(playerResults)
      .leftJoin(user, eq(playerResults.userId, user.id))
      .orderBy(desc(playerResults.createdAt))
      .limit(8),
  ]);
  const currentDailyRows = rows.filter((row) => row.scenarioId === scenario.id);
  const currentDailyBest = currentUserId
    ? currentRows.find((row) => row.scenarioId === scenario.id)?.score ?? 0
    : 0;
  const currentName = session?.user.name?.trim() || "Field Restorer";
  const currentHandle = toHandle(session?.user.name, currentUserId ?? "guest");
  const playedDates = new Set(currentRows.map((row) => dayKey(new Date(row.createdAt))));
  const streak = consecutiveStreak(playedDates, now);
  const restorationPoints = rewardTotal(currentRows, "restorationPoints");
  const xp = rewardTotal(currentRows, "xp");
  const weeklyScore = currentRows
    .filter((row) => new Date(row.createdAt) >= weekStart && new Date(row.createdAt) < weekEnd)
    .reduce((total, row) => total + row.score, 0);
  const totalScore = currentRows.reduce((total, row) => total + row.score, 0);
  const level = Math.floor(xp / 250) + 1;
  const biomes = new Set(
    currentRows
      .map((row) => scenarioForId(row.scenarioId)?.biome)
      .filter((biome): biome is NonNullable<typeof biome> => Boolean(biome)),
  );
  const earnedAchievements = new Set<string>();
  if (currentRows.length > 0) earnedAchievements.add("first-restoration");
  if (currentRows.length >= 10) earnedAchievements.add("ten-ecosystems");
  if (streak >= 5) earnedAchievements.add("daily-streak");
  if (biomes.size >= 3) earnedAchievements.add("three-biomes");
  if (currentRows.some((row) => row.report.breakdown.diagnosis >= 20))
    earnedAchievements.add("perfect-diagnosis");
  if (currentRows.some((row) => row.report.unlockedAchievements.includes("Hydrologist")))
    earnedAchievements.add("hydrologist");
  if (currentRows.some((row) => row.score >= 80 && (row.submission.creditsSpent ?? Infinity) <= 70))
    earnedAchievements.add("frugal-field-worker");

  const weeklyRows = rows.filter((row) => {
    const createdAt = new Date(row.createdAt);
    return createdAt >= weekStart && createdAt < weekEnd;
  });
  const communityPoints = rows.reduce(
    (total, row) => total + Math.round(row.score / 4),
    0,
  );
  const profile = {
    sessionKey: currentUserId ?? "guest",
    name: currentName,
    handle: currentHandle,
    title: "Field Restorer",
    level,
    xp,
    xpNext: level * 250,
    streak,
    projects: currentRows.length,
    biomesExplored: biomes.size,
    points: restorationPoints,
    dailyBestScore: currentDailyBest,
    weeklyScore,
    totalScore,
    playedDates: [...playedDates],
    earnedAchievements: [...earnedAchievements],
  };

  const dailyLeaderboard = new Map<string, LeaderboardRow>();
  for (const row of currentDailyRows) {
    const handle = toHandle(row.userName, row.userId);
    dailyLeaderboard.set(row.userId, {
      name: row.userName || "Field Restorer",
      handle,
      score: row.score,
      flair: "Daily restorer",
      isYou: row.userId === currentUserId,
    });
  }
  const aggregateLeaderboard = (source: PublicResultRow[]) => {
    const totals = new Map<string, LeaderboardRow>();
    for (const row of source) {
      const existing = totals.get(row.userId);
      const handle = toHandle(row.userName, row.userId);
      totals.set(row.userId, {
        name: row.userName || "Field Restorer",
        handle,
        score: (existing?.score ?? 0) + row.score,
        flair: "Field restorer",
        isYou: row.userId === currentUserId,
      });
    }
    return [...totals.values()];
  };
  if (currentUserId) {
    const currentRow = {
      name: currentName,
      handle: currentHandle,
      score: 0,
      flair: "Field Restorer",
      isYou: true,
    };
    if (!dailyLeaderboard.has(currentUserId)) dailyLeaderboard.set(currentUserId, currentRow);
  }

  const recentRestorations = recentRows.map((row) => ({
    player: toHandle(row.userName, row.userId),
    parcel: scenarioForId(row.scenarioId)?.siteName ?? "Field site",
    species: row.report.returnedWildlife[0] ?? "Heron",
    time: relativeTime(new Date(row.createdAt), now),
  }));
  const journalEntries = currentRows.slice(0, 10).map((row) => {
    const site = scenarioForId(row.scenarioId);
    return {
      name: site?.siteName ?? "Field site",
      date: dayKey(new Date(row.createdAt)),
      score: row.score,
      outcome: row.report.notes[0]?.text ?? "A field report was saved.",
      biome: site?.biome ?? "wetland",
    };
  });
  const restoredSites = new Map<string, ResultRow>();
  for (const row of currentRows) {
    const site = scenarioForId(row.scenarioId);
    if (site && !restoredSites.has(site.siteName.toLowerCase())) {
      restoredSites.set(site.siteName.toLowerCase(), row);
    }
  }
  const sharedParcelResult = await db.execute(sql`
    SELECT id, status, conditions, severity, updated_at
    FROM public.world_parcels
  `);
  const sharedParcels = new Map(
    sharedParcelResult.rows.map((row) => [String(row.id).toLowerCase(), row]),
  );
  const worldParcels = parcels.map((parcel) => {
    const saved = sharedParcels.get(parcel.name.toLowerCase());
    if (saved) {
      const lastUpdated = new Date(String(saved.updated_at));
      const elapsedDays = Math.max(0, Math.floor((now.getTime() - lastUpdated.getTime()) / dayMilliseconds));
      const savedConditions = saved.conditions as typeof parcel.conditions;
      const conditions = elapsedDays > 0
        ? {
            ...savedConditions,
            water: Math.max(0, savedConditions.water - elapsedDays * 2),
            soil: Math.max(0, savedConditions.soil - elapsedDays),
            vegetation: Math.max(0, savedConditions.vegetation - elapsedDays),
            biodiversity: Math.max(0, savedConditions.biodiversity - elapsedDays),
          }
        : savedConditions;
      return {
        ...parcel,
        status: String(saved.status) as typeof parcel.status,
        conditions,
        severity: String(saved.severity) as typeof parcel.severity,
      };
    }
    const result = restoredSites.get(parcel.name.toLowerCase());
    if (!result) return parcel;
    return {
      ...parcel,
      status: result.score >= 80 ? ("recovering" as const) : ("under-restoration" as const),
      conditions: result.report.finalConditions,
      severity: result.score >= 80 ? ("mild" as const) : ("moderate" as const),
      history: [
        {
          day: 1,
          title: `Restoration verified · ${result.score}/100`,
          note: result.report.notes[0]?.text ?? "The field report is saved.",
        },
        ...parcel.history,
      ],
    };
  });

  const specializationProgress = (count: number) => Math.min(100, count * 20);
  const specializations = [
    {
      name: "Wetland Specialist",
      value: specializationProgress(currentRows.filter((row) => scenarioForId(row.scenarioId)?.biome === "wetland").length),
      icon: "water",
    },
    {
      name: "Forest Restorer",
      value: specializationProgress(currentRows.filter((row) => scenarioForId(row.scenarioId)?.biome === "forest").length),
      icon: "tree",
    },
    {
      name: "Soil Conservationist",
      value: specializationProgress(currentRows.filter((row) => {
        const site = scenarioForId(row.scenarioId);
        return site && row.report.finalConditions.soil > site.conditions.soil;
      }).length),
      icon: "soil",
    },
    {
      name: "Water Quality Expert",
      value: specializationProgress(currentRows.filter((row) => {
        const site = scenarioForId(row.scenarioId);
        return site && row.report.finalConditions.waterQuality > site.conditions.waterQuality;
      }).length),
      icon: "drop",
    },
  ];

  const scenarioTools = investigationTools.map((tool) => ({
    ...tool,
    note: scenario.evidence[tool.id] ?? tool.note,
  }));
  const daily = rankRows([...dailyLeaderboard.values()], currentUserId);
  const weekly = rankRows(aggregateLeaderboard(weeklyRows), currentUserId);
  const community = rankRows(aggregateLeaderboard(rows), currentUserId);
  if (currentUserId && !weekly.some((row) => row.isYou)) {
    weekly.push({ name: currentName, handle: currentHandle, score: 0, flair: "Field Restorer", isYou: true });
  }
  if (currentUserId && !community.some((row) => row.isYou)) {
    community.push({ name: currentName, handle: currentHandle, score: 0, flair: "Field Restorer", isYou: true });
  }

  return {
    scenario,
    isAuthenticated: Boolean(currentUserId),
    causes,
    investigationTools: scenarioTools,
    restorationActions,
    stages,
    leaderboard: { daily, weekly, community },
    reserve: {
      points: communityPoints,
      target: reserveTarget,
      progress: Math.min(100, Math.round((communityPoints / reserveTarget) * 100)),
      weeklyRestorations: weeklyRows.length,
      weeklyTarget: weeklyGoal,
      weeklyGoalEndsAt: weekEnd.toISOString(),
      contributors: new Set(weeklyRows.map((row) => row.userId)).size,
      parcels: worldParcels,
    },
    profile,
    recentRestorations,
    dailyPlayerCount: currentDailyRows.length,
    parcels: worldParcels,
    milestones,
    achievements,
    specializations,
    species,
    journalEntries,
  };
}

export async function getProfile() {
  return (await getInitialGameData()).profile;
}

export const defaultConfidence: Confidence = "medium";
export const supportedTabs: Tab[] = ["Map", "Today", "Reserve", "Profile"];
