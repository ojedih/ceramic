import { pgTable, text, timestamp, boolean, pgEnum, integer } from "drizzle-orm/pg-core";
import { organizations } from "./organizations";
import { users } from "./users";
import { createId } from "../utils";

export const resourceTypeEnum = pgEnum("resource_type", ["employee", "bay"]);
export const dayOfWeekEnum = pgEnum("day_of_week", ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]);

export const resources = pgTable("resources", {
  id: text("id").primaryKey().$defaultFn(createId),
  organizationId: text("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  type: resourceTypeEnum("type").notNull(),
  name: text("name").notNull(),
  // Only set when type = 'employee'
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Weekly recurring availability
export const resourceSchedules = pgTable("resource_schedules", {
  id: text("id").primaryKey().$defaultFn(createId),
  resourceId: text("resource_id")
    .notNull()
    .references(() => resources.id, { onDelete: "cascade" }),
  dayOfWeek: dayOfWeekEnum("day_of_week").notNull(),
  startTime: text("start_time").notNull(), // "09:00"
  endTime: text("end_time").notNull(),     // "17:00"
});

// Manual overrides (holidays, sick days, custom blocks)
export const resourceBlocks = pgTable("resource_blocks", {
  id: text("id").primaryKey().$defaultFn(createId),
  resourceId: text("resource_id")
    .notNull()
    .references(() => resources.id, { onDelete: "cascade" }),
  startsAt: timestamp("starts_at").notNull(),
  endsAt: timestamp("ends_at").notNull(),
  reason: text("reason"),
});
