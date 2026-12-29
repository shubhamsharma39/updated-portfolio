import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { profile } from "@/lib/portfolio";

export const runtime = "nodejs";
const MAX_BYTES = 24_000;
// A per-process cap bounds mail volume without trusting spoofable forwarding headers.
// For multiple replicas, apply an additional shared rate limit at the reverse proxy.
let windowStart = Date.now();
let acceptedMessages = 0;
const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );

export async function POST(req: Request) {
  try {
    if (!req.headers.get("content-type")?.includes("application/json"))
      return NextResponse.json(
        { error: "Please submit the contact form as JSON." },
        { status: 415 },
      );
    if (Number(req.headers.get("content-length")) > MAX_BYTES)
      return NextResponse.json(
        { error: "Your message is too long." },
        { status: 413 },
      );
    const reader = req.body?.getReader();
    if (!reader)
      return NextResponse.json(
        { error: "Please fill in all fields." },
        { status: 400 },
      );
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BYTES) {
        await reader.cancel();
        return NextResponse.json(
          { error: "Your message is too long." },
          { status: 413 },
        );
      }
      chunks.push(value);
    }
    let data: unknown;
    try {
      data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return NextResponse.json(
        { error: "Invalid form submission." },
        { status: 400 },
      );
    }
    if (!data || typeof data !== "object" || Array.isArray(data))
      return NextResponse.json(
        { error: "Invalid form submission." },
        { status: 400 },
      );
    const fields = data as Record<string, unknown>;
    if (fields.website)
      return NextResponse.json({ message: "Message received." });
    const limits: Record<string, number> = {
      name: 100,
      email: 254,
      subject: 160,
      message: 5000,
    };
    for (const [key, max] of Object.entries(limits)) {
      if (
        typeof fields[key] !== "string" ||
        !fields[key].trim() ||
        fields[key].length > max
      )
        return NextResponse.json(
          { error: `Please enter a valid ${key} (up to ${max} characters).` },
          { status: 400 },
        );
    }
    const name = (fields.name as string).trim();
    const email = (fields.email as string).trim();
    const subject = (fields.subject as string).trim();
    const message = (fields.message as string).trim();
    if (
      !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
      /[\r\n]/.test(name + subject)
    )
      return NextResponse.json(
        { error: "Please check your email address, name, and subject." },
        { status: 400 },
      );
    const emailUser = process.env.EMAIL_USER || process.env.GMAIL_USER;
    const emailPass = process.env.EMAIL_PASS || process.env.GMAIL_PASS;
    if (!emailUser || !emailPass)
      return NextResponse.json(
        {
          error:
            "The contact form is temporarily unavailable. Please use the email link to reach me directly.",
        },
        { status: 503 },
      );
    if (Date.now() - windowStart >= 60_000) {
      windowStart = Date.now();
      acceptedMessages = 0;
    }
    if (acceptedMessages >= 5)
      return NextResponse.json(
        {
          error:
            "The contact form is busy. Please try again in a minute or email me directly.",
        },
        { status: 429, headers: { "Retry-After": "60" } },
      );
    acceptedMessages++;
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: emailUser.trim(), pass: emailPass.replace(/\s+/g, "") },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    try {
      await transporter.sendMail({
        from: { name: "Portfolio contact", address: emailUser.trim() },
        replyTo: { name, address: email },
        to: process.env.EMAIL_TO || profile.email,
        subject: `Portfolio Contact: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `<h2>Portfolio message</h2><p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p><p><strong>Subject:</strong> ${escapeHtml(subject)}</p><div style="white-space:pre-wrap">${escapeHtml(message)}</div>`,
      });
    } finally {
      transporter.close();
    }
    return NextResponse.json({ message: "Message sent successfully." });
  } catch {
    return NextResponse.json(
      {
        error:
          "Your message couldn’t be sent. Please try again or use the direct email link.",
      },
      { status: 500 },
    );
  }
}
