import { pgTable, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { customers } from "./customers";
import { organizations } from "./organizations";
import { createId } from "../utils";

export const vehicleClassEnum = pgEnum("vehicle_class", [
  "sedan",
  "suv",
  "truck",
  "van",
  "coupe",
  "convertible",
  "wagon",
  "other",
]);

export const vehicles = pgTable("vehicles", {
  id: text("id").primaryKey().$defaultFn(createId),
  organizationId: text("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  customerId: text("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  year: text("year").notNull(),
  make: text("make").notNull(),
  model: text("model").notNull(),
  licensePlate: text("license_plate"),
  vehicleClass: vehicleClassEnum("vehicle_class").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
