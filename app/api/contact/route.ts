import {
  buildContactFormEmailHtml,
  buildContactFormEmailSubject,
  buildContactFormEmailText,
  type ContactFormEmailData,
} from "@/lib/emails/contact-form-email";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// trims and caps length so the email can't be flooded
const clean = (value: unknown, max = 200) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const fullName = clean(body.fullName);
    const brand = clean(body.brand);
    const email = clean(body.email);
    const phone = clean(body.phone, 40);
    const locations = clean(body.locations, 40);
    const market = clean(body.market, 60);
    const message = clean(body.message, 5000);
    // which button was pressed: "Book a Consultation" or "Get a Quote"
    const requestType: ContactFormEmailData["requestType"] = body.requestType === "quote" ? "quote" : "consultation";

    if (!fullName || !email || !message) {
      return NextResponse.json({ message: "Name, email, and what you're trying to solve are required." }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ message: "Please provide a valid email address." }, { status: 400 });
    }

    const smtpHost = process.env.NODEMAILER_HOST ?? process.env.SMTP_HOST;
    const smtpPort = Number(process.env.NODEMAILER_PORT ?? process.env.SMTP_PORT ?? 587);
    const smtpUser = process.env.NODEMAILER_USER ?? process.env.SMTP_USER;
    const smtpPass = process.env.NODEMAILER_PASSWORD ?? process.env.SMTP_PASS;
    const secureFromEnv = process.env.NODEMAILER_SECURE;
    const smtpSecure = secureFromEnv ? secureFromEnv.toLowerCase() === "true" : smtpPort === 465;
    const toEmail = process.env.CONTACT_TO_EMAIL ?? smtpUser;
    const fromEmail = process.env.NODEMAILER_FROM ?? process.env.CONTACT_FROM_EMAIL ?? smtpUser;

    if (!smtpHost || !smtpUser || !smtpPass || !toEmail || !fromEmail) {
      return NextResponse.json({ message: "Email service is not configured on the server." }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const emailData: ContactFormEmailData = { requestType, fullName, brand, email, phone, locations, market, message };

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: buildContactFormEmailSubject(emailData),
      text: buildContactFormEmailText(emailData),
      html: buildContactFormEmailHtml(emailData),
    });

    return NextResponse.json({ message: "Thanks! Your message has been sent." }, { status: 200 });
  } catch {
    return NextResponse.json({ message: "Something went wrong while sending your message." }, { status: 500 });
  }
}
