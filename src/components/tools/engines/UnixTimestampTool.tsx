"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Check, Copy, Clock } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { trackEvent } from "@/lib/analytics";
import { recordRecentTool } from "@/lib/recent-tools";

export function UnixTimestampTool({ tool }: { tool: ToolDefinition }) {
  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));
  const [epochInput, setEpochInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [unit, setUnit] = useState<"auto" | "seconds" | "milliseconds">("auto");
  const [dateInput, setDateInput] = useState(() => new Date().toISOString().slice(0, 16));
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNowSec(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const parsedEpoch = useMemo(() => {
    const num = Number(epochInput.trim());
    if (!epochInput.trim() || Number.isNaN(num)) return null;
    const isMs =
      unit === "milliseconds" || (unit === "auto" && Math.abs(num) >= 1e12);
    const ms = isMs ? num : num * 1000;
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return null;
    return {
      date,
      ms,
      sec: Math.floor(ms / 1000),
      utc: date.toUTCString(),
      iso: date.toISOString(),
      local: date.toLocaleString(),
      detectedUnit: isMs ? "milliseconds" : "seconds",
    };
  }, [epochInput, unit]);

  const parsedHumanDate = useMemo(() => {
    if (!dateInput) return null;
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) return null;
    return {
      seconds: Math.floor(d.getTime() / 1000),
      milliseconds: d.getTime(),
      iso: d.toISOString(),
    };
  }, [dateInput]);

  const copyVal = async (key: string, val: string) => {
    await navigator.clipboard.writeText(val);
    setCopiedKey(key);
    recordRecentTool(tool.slug);
    trackEvent("output_copied", { tool_slug: tool.slug, tool_category: tool.category });
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="space-y-6">
      {/* Live Current Epoch */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200/80 bg-blue-50/70 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
        <div className="flex items-center gap-3">
          <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Current Unix Epoch (Seconds)
            </p>
            <p className="font-mono text-xl font-bold text-slate-900 dark:text-white">
              {nowSec}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setEpochInput(String(nowSec))}
            className="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Use Current Time
          </button>
          <button
            type="button"
            onClick={() => copyVal("now", String(nowSec))}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {copiedKey === "now" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            Copy
          </button>
        </div>
      </div>

      {/* Epoch -> Human Date */}
      <div className="space-y-3 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Unix Timestamp to Human Date
        </h2>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={epochInput}
            onChange={(e) => {
              setEpochInput(e.target.value);
              recordRecentTool(tool.slug);
            }}
            placeholder="e.g. 1700000000"
            className="flex-1 rounded-xl border border-slate-200 px-3 py-2 font-mono text-sm"
          />
          <select
            aria-label="Timestamp Unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as "auto" | "seconds" | "milliseconds")}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
          >
            <option value="auto">Auto-detect (s / ms)</option>
            <option value="seconds">Seconds</option>
            <option value="milliseconds">Milliseconds</option>
          </select>
        </div>

        {parsedEpoch ? (
          <div className="grid gap-2.5 pt-2 sm:grid-cols-2">
            {[
              { k: "utc", label: "UTC", v: parsedEpoch.utc },
              { k: "iso", label: "ISO 8601", v: parsedEpoch.iso },
              { k: "local", label: "Local Time", v: parsedEpoch.local },
              { k: "ms", label: `Epoch (${parsedEpoch.detectedUnit})`, v: String(parsedEpoch.ms) },
            ].map((row) => (
              <div
                key={row.k}
                className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-950"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase text-slate-500">
                    {row.label}
                  </p>
                  <p className="truncate font-mono text-xs text-slate-900 dark:text-slate-100">
                    {row.v}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyVal(row.k, row.v)}
                  className="shrink-0 rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                >
                  {copiedKey === row.k ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-rose-600 dark:text-rose-400">
            Enter a valid numeric Unix timestamp.
          </p>
        )}
      </div>

      {/* Human Date -> Epoch */}
      <div className="space-y-3 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Human Date to Unix Timestamp
        </h2>
        <input
          type="datetime-local"
          value={dateInput}
          onChange={(e) => {
            setDateInput(e.target.value);
            recordRecentTool(tool.slug);
          }}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-sm sm:w-auto"
        />
        {parsedHumanDate && (
          <div className="grid gap-2.5 pt-2 sm:grid-cols-2">
            {[
              { k: "hsec", label: "Unix Seconds", v: String(parsedHumanDate.seconds) },
              { k: "hms", label: "Unix Milliseconds", v: String(parsedHumanDate.milliseconds) },
            ].map((row) => (
              <div
                key={row.k}
                className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-950"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase text-slate-500">{row.label}</p>
                  <p className="font-mono text-xs text-slate-900 dark:text-slate-100">{row.v}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyVal(row.k, row.v)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                >
                  {copiedKey === row.k ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
