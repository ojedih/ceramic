import { pgTable, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { organizations } from "./organizations";
import { vehicleClassEnum } from "./vehicles";
import { createId } from "../utils";

export const services = pgTable("services", {
  id: text("id").primaryKey().$defaultFn(createId),
  organizationId: text("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  durationMinutes: integer("duration_minutes").notNull(),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Price per service varies by vehicle class
export const servicePricing = pgTable("service_pricing", {
  id: text("id").primaryKey().$defaultFn(createId),
  serviceId: text("service_id")
    .notNull()
    .references(() => services.id, { onDelete: "cascade" }),
  vehicleClass: vehicleClassEnum("vehicle_class").notNull(),
  priceCents: integer("price_cents").notNull(),
});
