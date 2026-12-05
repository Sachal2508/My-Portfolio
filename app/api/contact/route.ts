import { NextResponse } from "next/server";

export const runtime = "nodejs";

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "sachalm58@gmail.com";
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

const LIMITS = { name: 80, email: 160, message: 4000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = clean(payload.name, LIMITS.name);
  const email = clean(payload.email, LIMITS.email);
  const message = clean(payload.message, LIMITS.message);
  const honeypot = clean(payload.company, 200);

  // Bots fill hidden fields; pretend success so they move on.
  if (honeypot) return NextResponse.json({ ok: true });

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Please fill in your name, email and message." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set, so the message was not sent.");
    return NextResponse.json(
      { error: "Email sending isn't configured on this site yet." },
      { status: 503 },
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
        html: `<div style="font-family:system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.6;color:#111">
  <p style="margin:0 0 20px">${safeMessage}</p>
  <hr style="border:none;border-top:1px solid #e5e5e5;margin:20px 0" />
  <p style="margin:0;font-size:14px;color:#555">
    Sent from the portfolio contact form by <strong>${safeName}</strong>
    &lt;<a href="mailto:${safeEmail}">${safeEmail}</a>&gt;
  </p>
</div>`,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Contact form: Resend rejected the email", response.status, detail);
      return NextResponse.json({ error: "The message couldn't be sent. Please try again." }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: request to Resend failed", error);
    return NextResponse.json({ error: "The message couldn't be sent. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
