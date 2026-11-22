import { pgTable, text, timestamp, boolean, integer, jsonb, uniqueIndex, date } from "drizzle-orm/pg-core";
import type { Report, Submission } from "@/lib/types";

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expiresAt").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId").notNull().references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow(),
});

export const playerResults = pgTable("player_results", {
  id: text("id").primaryKey(),
  userId: text("userId").notNull(),
  scenarioId: text("scenarioId").notNull(),
  score: integer("score").notNull(),
  submission: jsonb("submission").$type<Submission>().notNull(),
  report: jsonb("report").$type<Report>().notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
}, (table) => [uniqueIndex("player_results_userId_scenarioId_key").on(table.userId, table.scenarioId)]);

export const dailyChallenges = pgTable("daily_challenges", {
  challengeDate: date("challenge_date").primaryKey(),
  scenarioId: text("scenario_id").notNull(),
  scenarioSnapshot: jsonb("scenario_snapshot").notNull(),
  truthSnapshot: jsonb("truth_snapshot").notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
});

export const worldParcels = pgTable("world_parcels", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  biome: text("biome").notNull(),
  status: text("status").notNull(),
  conditions: jsonb("conditions").notNull(),
  severity: text("severity").notNull(),
  protectedUntil: timestamp("protected_until", { withTimezone: true }),
  recoveryStage: text("recovery_stage").notNull().default("stable"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const parcelEvents = pgTable("parcel_events", {
  id: text("id").primaryKey(),
  parcelId: text("parcel_id").notNull(),
  eventType: text("event_type").notNull(),
  eventData: jsonb("event_data").notNull(),
  occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
});

export const scenarioDrafts = pgTable("scenario_drafts", {
  id: text("id").primaryKey(),
  candidate: jsonb("candidate").notNull(),
  truth: jsonb("truth").notNull(),
  status: text("status").notNull().default("pending_review"),
  version: integer("version").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
});

export const playerResources = pgTable("player_resources", {
  userId: text("user_id").primaryKey(),
  credits: integer("credits").notNull().default(100),
  researchPoints: integer("research_points").notNull().default(12),
  materials: jsonb("materials").$type<Record<string, number>>().notNull().default({}),
  seedStock: jsonb("seed_stock").$type<Record<string, number>>().notNull().default({}),
  labor: integer("labor").notNull().default(0),
  equipment: jsonb("equipment").$type<string[]>().notNull().default([]),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
