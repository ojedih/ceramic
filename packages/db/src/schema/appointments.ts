import { pgTable, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { organizations } from "./organizations";
import { customers } from "./customers";
import { vehicles } from "./vehicles";
import { services } from "./services";
import { resources } from "./resources";
import { createId } from "../utils";

export const appointmentStatusEnum = pgEnum("appointment_status", [
  "scheduled",
  "en_route",
  "arrived",
  "in_progress",
  "completed",
  "cancelled",
]);

export const appointments = pgTable("appointments", {
  id: text("id").primaryKey().$defaultFn(createId),
  organizationId: text("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  customerId: text("customer_id")
    .notNull()
    .references(() => customers.id),
  vehicleId: text("vehicle_id")
    .notNull()
    .references(() => vehicles.id),
  serviceId: text("service_id")
    .notNull()
    .references(() => services.id),
  resourceId: text("resource_id")
    .notNull()
    .references(() => resources.id),
  status: appointmentStatusEnum("status").notNull().default("scheduled"),
  startsAt: timestamp("starts_at").notNull(),
  endsAt: timestamp("ends_at").notNull(),
  // For mobile business type: where to go
  serviceAddress: text("service_address"),
  techNotes: text("tech_notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
