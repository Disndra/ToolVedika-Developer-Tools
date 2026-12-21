"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";

interface AdSlotProps {
  slotId?: string;
  format?: "horizontal" | "rectangle" | "vertical";
  className?: string;
  label?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({
  slotId,
  format = "horizontal",
  className = "",
  label = "Advertisement",
}: AdSlotProps) {
  const pushedRef = useRef(false);
  const trimmedSlot = slotId?.trim() || "";
  const isAdsEnabled =
    siteConfig.ads.enabled && Boolean(siteConfig.ads.adsensePublisherId);
  const hasSlot = Boolean(trimmedSlot);

  useEffect(() => {
    if (!isAdsEnabled || !hasSlot || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // AdSense script not loaded or blocked by client
    }
  }, [isAdsEnabled, hasSlot]);

  if (!isAdsEnabled) {
    return null;
  }

  const sizeClasses =
    format === "horizontal"
      ? "min-h-[90px] w-full"
      : "min-h-[250px] w-full";

  return (
    <aside
      aria-label={label}
      className={`my-4 flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40 ${sizeClasses} ${className}`}
    >
      <span className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {label}
      </span>
      {hasSlot && (
        <ins
          className="adsbygoogle block w-full"
          style={{ display: "block" }}
          data-ad-client={siteConfig.ads.adsensePublisherId}
          data-ad-slot={trimmedSlot}
          data-ad-format={format === "horizontal" ? "horizontal" : "auto"}
          data-full-width-responsive="true"
        />
      )}
    </aside>
  );
}
