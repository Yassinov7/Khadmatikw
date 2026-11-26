"use client";

import { useEffect } from "react";
import { contactClickDetails } from "@/lib/contact-tracking";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
};

export function ContactAnalytics() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      const details = contactClickDetails(anchor);
      if (details) {
        const analyticsWindow = window as AnalyticsWindow;
        analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
        analyticsWindow.dataLayer.push({ ...details, event: "contact_click" });
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
