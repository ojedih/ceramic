import { pgTable, text, timestamp, integer, pgEnum } from "drizzle-orm/pg-core";
import { organizations } from "./organizations";
import { customers } from "./customers";
import { services } from "./services";
import { createId } from "../utils";

export const membershipStatusEnum = pgEnum("membership_status", [
  "active",
  "cancelled",
  "past_due",
  "unpaid",
]);

// Plans that an org offers (e.g. "Monthly Full Detail Plan - $99/mo")
export const membershipPlans = pgTable("membership_plans", {
  id: text("id").primaryKey().$defaultFn(createId),
  organizationId: text("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  serviceId: text("service_id")
    .notNull()
    .references(() => services.id),
  name: text("name").notNull(),
  description: text("description"),
  priceCents: integer("price_cents").notNull(),
  intervalMonths: integer("interval_months").notNull().default(1),
  // Stripe price ID for this plan
  stripePriceId: text("stripe_price_id"),
  active: text("active").notNull().default("true"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// A customer's active subscription to a plan
export const customerMemberships = pgTable("customer_memberships", {
  id: text("id").primaryKey().$defaultFn(createId),
  organizationId: text("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  customerId: text("customer_id")
    .notNull()
    .references(() => customers.id),
  planId: text("plan_id")
    .notNull()
    .references(() => membershipPlans.id),
  status: membershipStatusEnum("status").notNull().default("active"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  cancelledAt: timestamp("cancelled_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
