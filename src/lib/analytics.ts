import { siteConfig } from "@/config/site";

export type AnalyticsEventName =
  | "page_view"
  | "tool_opened"
  | "tool_used"
  | "conversion_completed"
  | "output_copied"
  | "file_downloaded"
  | "tool_searched";

export interface AnalyticsEventParams {
  tool_slug?: string;
  tool_category?: string;
  action?: string;
  page_path?: string;
  page_title?: string;
  results_count?: number;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Push non-sensitive analytics events to GTM dataLayer.
 * Never includes user-entered code, JSON, passwords, JWTs, or file contents.
 */
export function trackEvent(
  event: AnalyticsEventName,
  params: AnalyticsEventParams = {}
): void {
  if (typeof window === "undefined") return;
  if (!siteConfig.analytics.enabled) return;

  const payload: Record<string, unknown> = {
    event,
    hostname: window.location.hostname || siteConfig.domain,
    ...params,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}
