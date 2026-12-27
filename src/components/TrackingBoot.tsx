"use client";

import { useEffect } from "react";
import { captureAttribution, trackPhoneClick } from "@/lib/tracking";

export function TrackingBoot() {
  useEffect(() => {
    captureAttribution();

    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackPhoneClick(href);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
