import { pgTable, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createId } from "../utils";

export const businessTypeEnum = pgEnum("business_type", ["mobile", "in_location", "both"]);

export const organizations = pgTable("organizations", {
  id: text("id").primaryKey().$defaultFn(createId),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  businessType: businessTypeEnum("business_type").notNull().default("in_location"),
  address: text("address"),
  phone: text("phone"),
  logoUrl: text("logo_url"),
  appointmentBufferMinutes: text("appointment_buffer_minutes").notNull().default("30"),
  stripeCustomerId: text("stripe_customer_id"),
  stripeConnectAccountId: text("stripe_connect_account_id"),
  stripeConnectOnboarded: text("stripe_connect_onboarded").notNull().default("false"),
  subscriptionId: text("subscription_id"),
  subscriptionStatus: text("subscription_status"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
