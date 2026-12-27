import { site } from "@/config/site";

export type LeadEmail = {
  id: string;
  name: string;
  phone: string;
  email: string;
  town: string;
  zip: string;
  service: string;
  symptoms: string[];
  notes: string;
  sourcePage: string;
  estimateLow: number | null;
  estimateHigh: number | null;
};

function line(label: string, value: string): string {
  return `${label}: ${value || "—"}`;
}

export function leadEmailText(lead: LeadEmail): string {
  const estimate =
    lead.estimateLow != null && lead.estimateHigh != null
      ? `$${lead.estimateLow.toLocaleString("en-US")}–$${lead.estimateHigh.toLocaleString("en-US")}`
      : "";
  return [
    "New crawl space inspection request",
    "",
    line("Name", lead.name),
    line("Phone", lead.phone),
    line("Email", lead.email),
    line("Town", lead.town),
    line("ZIP", lead.zip),
    line("Service", lead.service),
    line("Symptoms", lead.symptoms.join(", ")),
    line("Notes", lead.notes),
    line("Page", lead.sourcePage),
    line("Ballpark", estimate),
    line("Lead ID", lead.id),
  ].join("\n");
}

export async function sendLeadEmail(lead: LeadEmail): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  if (apiKey === "") return false;

  const to = process.env.LEAD_NOTIFY_EMAIL?.trim() || site.leadNotifyEmail;
  const from =
    process.env.LEAD_FROM_EMAIL?.trim() || "Fort Mill Crawl Space <onboarding@resend.dev>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: lead.email,
      subject: `Inspection request: ${lead.town} — ${lead.name}`,
      text: leadEmailText(lead),
    }),
  });

  return response.ok;
}
