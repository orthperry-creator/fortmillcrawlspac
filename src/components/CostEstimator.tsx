"use client";

import { useMemo, useState } from "react";
import { site } from "@/config/site";
import { estimateCrawlSpaceCost, formatUsd, type PackageTier } from "@/lib/estimate";
import { trackEstimatorUse } from "@/lib/tracking";
import { LeadForm } from "./LeadForm";

const tiers: { id: PackageTier; label: string; detail: string }[] = [
  { id: "vapor", label: "Vapor barrier", detail: "Soil liner, seams, and pier detailing" },
  { id: "encapsulation", label: "Encapsulation", detail: "Liner, sealed vents, wall liner, rim seal" },
  { id: "full", label: "Encapsulation + dehumidifier", detail: "Full seal plus humidity control" },
];

export function CostEstimator() {
  const [squareFeet, setSquareFeet] = useState(1600);
  const [tier, setTier] = useState<PackageTier>("full");
  const [symptoms, setSymptoms] = useState<string[]>([]);

  const result = useMemo(
    () => estimateCrawlSpaceCost({ squareFeet, symptoms, tier }),
    [squareFeet, symptoms, tier],
  );

  function noteEstimatorUse(nextSqft = squareFeet, nextTier = tier) {
    trackEstimatorUse(nextSqft, nextTier);
  }

  function toggleSymptom(symptom: string) {
    setSymptoms((current) =>
      current.includes(symptom)
        ? current.filter((item) => item !== symptom)
        : [...current, symptom],
    );
  }

  const notes = [
    `Ballpark estimator: ${squareFeet} sq ft, ${tier}, symptoms: ${symptoms.join(", ") || "none selected"}.`,
    `Estimated range ${formatUsd(result.low)}–${formatUsd(result.high)}.`,
  ].join(" ");

  return (
    <div className="estimator">
      <div className="estimator-panel">
        <h2>Instant ballpark cost estimator</h2>
        <p>
          This is a planning range, not a quote. Square footage, symptoms, and package tier
          change the number. A moisture inspection is required for a written price.
        </p>
        <label>
          Approximate crawl space square footage
          <input
            type="range"
            min={400}
            max={4000}
            step={50}
            value={squareFeet}
            onChange={(event) => {
              const next = Number(event.target.value);
              setSquareFeet(next);
              noteEstimatorUse(next, tier);
            }}
          />
          <strong>{squareFeet.toLocaleString()} sq ft</strong>
        </label>
        <fieldset>
          <legend>Package tier</legend>
          <div className="tier-grid">
            {tiers.map((item) => (
              <label key={item.id} className={tier === item.id ? "tier active" : "tier"}>
                <input
                  type="radio"
                  name="tier"
                  checked={tier === item.id}
                  onChange={() => {
                    setTier(item.id);
                    noteEstimatorUse(squareFeet, item.id);
                  }}
                />
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Current symptoms</legend>
          <div className="checkbox-grid">
            {site.symptoms.map((symptom) => (
              <label key={symptom} className="checkbox">
                <input
                  type="checkbox"
                  checked={symptoms.includes(symptom)}
                  onChange={() => toggleSymptom(symptom)}
                />
                {symptom}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="estimate-result" aria-live="polite">
          <p>Ballpark range</p>
          <strong>
            {formatUsd(result.low)} – {formatUsd(result.high)}
          </strong>
          {result.notes.length > 0 ? (
            <ul>
              {result.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          ) : (
            <p>No major add-on symptoms selected. Access and drainage can still change the price.</p>
          )}
        </div>
      </div>
      <div className="estimator-form" id="inspection-form">
        <h2>Send this range with a free inspection request</h2>
        <LeadForm
          defaultService={
            tier === "vapor"
              ? "Vapor Barrier Installation"
              : "Crawl Space Encapsulation"
          }
          extraNotes={notes}
          sourcePage="/crawl-space-encapsulation-cost"
          estimateLow={result.low}
          estimateHigh={result.high}
        />
      </div>
    </div>
  );
}
