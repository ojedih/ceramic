import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = "Ceramic <noreply@ceramic.app>";

export async function sendAppointmentConfirmation(opts: {
  to: string;
  customerName: string;
  orgName: string;
  serviceDate: string;
  serviceName: string;
}) {
  return resend.emails.send({
    from: FROM,
    to: opts.to,
    subject: `Appointment confirmed — ${opts.orgName}`,
    html: `<p>Hi ${opts.customerName}, your ${opts.serviceName} appointment on ${opts.serviceDate} is confirmed.</p>`,
  });
}

export async function sendAppointmentReminder(opts: {
  to: string;
  customerName: string;
  orgName: string;
  serviceDate: string;
  serviceName: string;
}) {
  return resend.emails.send({
    from: FROM,
    to: opts.to,
    subject: `Reminder: appointment tomorrow — ${opts.orgName}`,
    html: `<p>Hi ${opts.customerName}, just a reminder that your ${opts.serviceName} is tomorrow (${opts.serviceDate}).</p>`,
  });
}

export async function sendInvoice(opts: {
  to: string;
  customerName: string;
  orgName: string;
  paymentLink: string;
  totalFormatted: string;
}) {
  return resend.emails.send({
    from: FROM,
    to: opts.to,
    subject: `Invoice from ${opts.orgName}`,
    html: `<p>Hi ${opts.customerName}, your invoice for ${opts.totalFormatted} is ready. <a href="${opts.paymentLink}">Pay now</a></p>`,
  });
}

export async function sendMembershipRenewalReminder(opts: {
  to: string;
  customerName: string;
  orgName: string;
  renewalDate: string;
  planName: string;
}) {
  return resend.emails.send({
    from: FROM,
    to: opts.to,
    subject: `Your ${opts.planName} renews soon — ${opts.orgName}`,
    html: `<p>Hi ${opts.customerName}, your ${opts.planName} membership renews on ${opts.renewalDate}.</p>`,
  });
}
