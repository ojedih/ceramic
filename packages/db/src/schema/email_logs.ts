import { pgTable, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { organizations } from "./organizations";
import { createId } from "../utils";

export const emailEventEnum = pgEnum("email_event", [
  "appointment_confirmation",
  "appointment_reminder",
  "appointment_completion",
  "invoice_sent",
  "membership_renewal_reminder",
  "new_appointment_staff",
  "appointment_cancellation_staff",
]);

export const emailLogs = pgTable("email_logs", {
  id: text("id").primaryKey().$defaultFn(createId),
  organizationId: text("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  event: emailEventEnum("event").notNull(),
  toEmail: text("to_email").notNull(),
  resendMessageId: text("resend_message_id"),
  sentAt: timestamp("sent_at").notNull().defaultNow(),
});
