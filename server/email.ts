import nodemailer from "nodemailer";

const NOTIFICATION_RECIPIENT = "info@gingasoccer.ca";

type EmailDetails = {
  subject: string;
  text: string;
  replyTo?: string;
};

type NotificationTransporter = ReturnType<typeof nodemailer.createTransport>;

let transporter: NotificationTransporter | null = null;

function getTransporter(): NotificationTransporter {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT?.trim() || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error(
      "Email is not configured. Required secrets: SMTP_HOST, SMTP_USER, SMTP_PASS"
    );
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: { user, pass },
  });

  return transporter;
}

/**
 * Sends an internal notification. Callers should await this after saving data,
 * so notification problems can be logged without undoing a successful save.
 */
export async function sendNotificationEmail(details: EmailDetails): Promise<void> {
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  if (!from) {
    throw new Error("Email is not configured. Set SMTP_FROM or SMTP_USER");
  }

  await getTransporter().sendMail({
    from,
    to: NOTIFICATION_RECIPIENT,
    replyTo: details.replyTo,
    subject: details.subject,
    text: details.text,
  });
}

export async function verifyNotificationEmailTransport(): Promise<void> {
  await getTransporter().verify();
}

export function logEmailFailure(context: string, error: unknown): void {
  console.error(
    `[email] ${context} notification could not be sent:`,
    error instanceof Error ? error.message : error
  );
}