import { randomBytes } from "node:crypto";
import { site } from "@/config/site";
import { sql } from "@/lib/db";
import { sendLeadEmail } from "@/lib/lead-email";

const hits = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 8;

function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function asString(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value: string): boolean {
  return value.replace(/\D/g, "").length >= 10;
}

function makeLeadId(): string {
  const now = new Date();
  const stamp = [
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
    String(now.getUTCDate()).padStart(2, "0"),
  ].join("");
  return `FMCS-${stamp}-${randomBytes(2).toString("hex").toUpperCase()}`;
}

async function forwardLead(payload: Record<string, unknown>) {
  const webhook = process.env.LEAD_WEBHOOK_URL?.trim() ?? "";
  if (webhook === "") return;
  let url: URL;
  try {
    url = new URL(webhook);
  } catch {
    return;
  }
  if (url.protocol !== "https:") return;
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => undefined);
}

export async function POST(request: Request) {
  if (rateLimited(clientKey(request))) {
    return Response.json({ ok: false, error: "Please wait a few minutes and try again." }, { status: 429 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json({ ok: false, error: "Send the form as JSON." }, { status: 415 });
  }

  const raw = await request.text();
  if (raw.length > 8000) {
    return Response.json({ ok: false, error: "Request is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid form data." }, { status: 400 });
  }

  if (asString(body.company, 80) !== "") {
    return Response.json({ ok: true });
  }

  const name = asString(body.name, 80);
  const phone = asString(body.phone, 30);
  const email = asString(body.email, 120).toLowerCase();
  const town = asString(body.town, 40);
  const zip = asString(body.zip, 10);
  const service = asString(body.service, 80);
  const notes = asString(body.notes, 1500);
  const sourcePage = asString(body.sourcePage, 180);
  const landingPage = asString(body.landingPage, 300);
  const referrer = asString(body.referrer, 300);
  const utmSource = asString(body.utmSource, 120);
  const utmMedium = asString(body.utmMedium, 120);
  const utmCampaign = asString(body.utmCampaign, 120);
  const utmTerm = asString(body.utmTerm, 120);
  const utmContent = asString(body.utmContent, 120);
  const symptoms = Array.isArray(body.symptoms)
    ? body.symptoms.map((item) => asString(item, 40)).filter((item) => site.symptoms.includes(item as (typeof site.symptoms)[number]))
    : [];

  if (name.length < 2 || !isPhone(phone) || !isEmail(email)) {
    return Response.json({ ok: false, error: "Enter a name, a 10-digit phone number, and a valid email." }, { status: 400 });
  }
  if (!site.towns.includes(town as (typeof site.towns)[number])) {
    return Response.json({ ok: false, error: "Select a town from the list." }, { status: 400 });
  }
  if (!site.services.includes(service as (typeof site.services)[number])) {
    return Response.json({ ok: false, error: "Select a service from the list." }, { status: 400 });
  }

  const estimateLow = typeof body.estimateLow === "number" ? Math.round(body.estimateLow) : null;
  const estimateHigh = typeof body.estimateHigh === "number" ? Math.round(body.estimateHigh) : null;
  const id = makeLeadId();
  const submittedAt = new Date().toISOString();

  await sql(
    `insert into leads (id, lead_code, name, phone, email, town, zip, service, symptoms, notes, source_page, estimate_low, estimate_high, landing_page, referrer, utm_source, utm_medium, utm_campaign, utm_term, utm_content)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20)`,
    [
      id,
      id,
      name,
      phone,
      email,
      town,
      zip || null,
      service,
      JSON.stringify(symptoms),
      notes || null,
      sourcePage || null,
      estimateLow,
      estimateHigh,
      landingPage || null,
      referrer || null,
      utmSource || null,
      utmMedium || null,
      utmCampaign || null,
      utmTerm || null,
      utmContent || null,
    ],
  );

  const lead = {
    id,
    name,
    phone,
    email,
    town,
    zip,
    service,
    symptoms,
    notes,
    sourcePage,
    estimateLow,
    estimateHigh,
    landingPage,
    referrer,
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm,
    utmContent,
    submittedAt,
  };

  await forwardLead(lead);
  await sendLeadEmail(lead).catch(() => false);

  return Response.json({ ok: true, id });
}
