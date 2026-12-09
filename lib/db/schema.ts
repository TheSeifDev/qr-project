import { pgTable, text, timestamp, boolean, integer, jsonb } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const qrCodes = pgTable("qr_codes", {
  id: text("id").primaryKey(),
  slug: text("slug").unique().notNull(),
  type: text("type").notNull(),
  targetUrl: text("target_url").notNull(),
  config: jsonb("config").notNull(),
  manageTokenHash: text("manage_token_hash").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const scans = pgTable("scans", {
  id: text("id").primaryKey(),
  qrId: text("qr_id")
    .notNull()
    .references(() => qrCodes.id, { onDelete: "cascade" }),
  scannedAt: timestamp("scanned_at").defaultNow().notNull(),
  country: text("country"),
  device: text("device").notNull(),
});

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  windowStart: timestamp("window_start").defaultNow().notNull(),
  count: integer("count").default(0).notNull(),
});

export const qrCodesRelations = relations(qrCodes, ({ many }) => ({
  scans: many(scans),
}));

export const scansRelations = relations(scans, ({ one }) => ({
  qrCode: one(qrCodes, { fields: [scans.qrId], references: [qrCodes.id] }),
}));
