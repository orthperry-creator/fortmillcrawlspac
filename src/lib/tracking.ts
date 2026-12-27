export type Attribution = {
  landingPage: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
};

const STORAGE_KEY = "fmcs-attribution";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function emptyAttribution(): Attribution {
  return {
    landingPage: "",
    referrer: "",
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    utmContent: "",
  };
}

function readStored(): Attribution | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return emptyAttribution();

  const params = new URLSearchParams(window.location.search);
  const incoming = {
    utmSource: params.get("utm_source")?.trim() ?? "",
    utmMedium: params.get("utm_medium")?.trim() ?? "",
    utmCampaign: params.get("utm_campaign")?.trim() ?? "",
    utmTerm: params.get("utm_term")?.trim() ?? "",
    utmContent: params.get("utm_content")?.trim() ?? "",
  };
  const stored = readStored();
  const next: Attribution = {
    landingPage: stored?.landingPage || `${window.location.pathname}${window.location.search}`,
    referrer: stored?.referrer || document.referrer || "",
    utmSource: incoming.utmSource || stored?.utmSource || "",
    utmMedium: incoming.utmMedium || stored?.utmMedium || "",
    utmCampaign: incoming.utmCampaign || stored?.utmCampaign || "",
    utmTerm: incoming.utmTerm || stored?.utmTerm || "",
    utmContent: incoming.utmContent || stored?.utmContent || "",
  };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

export function trackPhoneClick(href: string) {
  trackEvent("phone_click", { link_url: href, page_path: window.location.pathname });
}

export function trackFormSubmit(leadId: string, sourcePage: string) {
  trackEvent("generate_lead", { lead_id: leadId, page_path: sourcePage });
}

export function trackEstimatorUse(squareFeet: number, tier: string) {
  trackEvent("estimator_use", { square_feet: squareFeet, tier, page_path: window.location.pathname });
}
