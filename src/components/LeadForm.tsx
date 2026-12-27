"use client";

import { FormEvent, useState } from "react";
import { site } from "@/config/site";
import { captureAttribution, trackFormSubmit } from "@/lib/tracking";

type LeadFormProps = {
  defaultService?: string;
  defaultTown?: string;
  defaultNotes?: string;
  sourcePage?: string;
  estimateLow?: number;
  estimateHigh?: number;
  extraNotes?: string;
};

export function LeadForm({
  defaultService = "Not sure — need an inspection",
  defaultTown = "",
  defaultNotes = "",
  sourcePage = "/contact",
  estimateLow,
  estimateHigh,
  extraNotes = "",
}: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    setMessage("");

    const attribution = captureAttribution();
    const payload = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      town: String(data.get("town") ?? ""),
      zip: String(data.get("zip") ?? ""),
      service: String(data.get("service") ?? ""),
      symptoms: data.getAll("symptoms").map(String),
      notes: [extraNotes, String(data.get("notes") ?? "")].filter(Boolean).join("\n"),
      company: String(data.get("company") ?? ""),
      sourcePage,
      estimateLow,
      estimateHigh,
      ...attribution,
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string; id?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Could not send the request.");
      }
      if (result.id) trackFormSubmit(result.id, sourcePage);
      setStatus("success");
      setMessage(
        result.id
          ? `Request received. Lead ID ${result.id}. We will call to schedule the free moisture inspection.`
          : "Request received. We will call to schedule the free moisture inspection.",
      );
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Could not send the request.");
    }
  }

  return (
    <form className="lead-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" required maxLength={30} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={120} />
        </label>
        <label>
          Town
          <select name="town" required defaultValue={defaultTown}>
            <option value="" disabled>
              Select a town
            </option>
            {site.towns.map((town) => (
              <option key={town} value={town}>
                {town}
              </option>
            ))}
          </select>
        </label>
        <label>
          ZIP
          <input name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={10} />
        </label>
        <label>
          Service needed
          <select name="service" required defaultValue={defaultService}>
            {site.services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>
      </div>
      <fieldset>
        <legend>What are you seeing?</legend>
        <div className="checkbox-grid">
          {site.symptoms.map((symptom) => (
            <label key={symptom} className="checkbox">
              <input type="checkbox" name="symptoms" value={symptom} />
              {symptom}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Notes
        <textarea name="notes" rows={4} maxLength={1500} defaultValue={defaultNotes} />
      </label>
      <label className="hp" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="btn btn-amber" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Book free moisture inspection"}
      </button>
      {message ? (
        <p className={status === "error" ? "form-error" : "form-success"} role="status">
          {message}
        </p>
      ) : null}
      <p className="form-fineprint">
        We use your contact details only to schedule the inspection. See the{" "}
        <a href="/privacy">privacy note</a>.
      </p>
    </form>
  );
}
