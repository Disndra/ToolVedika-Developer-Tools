"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { recordRecentTool } from "@/lib/recent-tools";

interface MatchItem {
  index: number;
  match: string;
  groups: string[];
}

export function RegexTesterTool({ tool }: { tool: ToolDefinition }) {
  const [pattern, setPattern] = useState("([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState(
    "Contact support@toolvedika.com or dev-team@example.org for API keys."
  );

  const toggleFlag = (f: string) => {
    setFlags((prev) => (prev.includes(f) ? prev.replace(f, "") : prev + f));
  };

  const { error, matches, segments } = useMemo(() => {
    if (!pattern) {
      return { error: null, matches: [] as MatchItem[], segments: [{ text, matched: false }] };
    }
    try {
      const safeFlags = flags.includes("g") ? flags : flags + "g";
      const re = new RegExp(pattern, safeFlags);
      const found: MatchItem[] = [];
      const segs: { text: string; matched: boolean }[] = [];
      let lastIndex = 0;

      for (const m of text.matchAll(re)) {
        const idx = m.index ?? 0;
        if (idx > lastIndex) {
          segs.push({ text: text.slice(lastIndex, idx), matched: false });
        }
        if (m[0].length === 0) break;
        segs.push({ text: m[0], matched: true });
        found.push({
          index: idx,
          match: m[0],
          groups: m.slice(1).map((g) => g ?? ""),
        });
        lastIndex = idx + m[0].length;
      }
      if (lastIndex < text.length) {
        segs.push({ text: text.slice(lastIndex), matched: false });
      }
      if (found.length > 0) recordRecentTool(tool.slug);
      return { error: null, matches: found, segments: segs };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : "Invalid regular expression",
        matches: [] as MatchItem[],
        segments: [{ text, matched: false }],
      };
    }
  }, [pattern, flags, text, tool.slug]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950">
          <span className="font-mono text-sm text-slate-400">/</span>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Enter regex pattern..."
            aria-label="Regular expression pattern"
            className="w-full bg-transparent px-1 font-mono text-sm text-slate-900 focus:outline-none dark:text-white"
          />
          <span className="font-mono text-sm text-slate-400">/{flags}</span>
        </div>

        <div className="flex items-center gap-1.5">
          {["g", "i", "m", "s", "u"].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => toggleFlag(f)}
              className={`h-9 w-9 rounded-lg font-mono text-xs font-bold transition ${
                flags.includes(f)
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            Test String
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Highlighted Matches
            </span>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              {matches.length} {matches.length === 1 ? "match" : "matches"}
            </span>
          </div>
          <div className="min-h-[196px] whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
            {segments.map((seg, idx) =>
              seg.matched ? (
                <mark
                  key={idx}
                  className="rounded bg-amber-200/80 px-0.5 text-slate-900 dark:bg-amber-500/40 dark:text-white"
                >
                  {seg.text}
                </mark>
              ) : (
                <React.Fragment key={idx}>{seg.text}</React.Fragment>
              )
            )}
          </div>
        </div>
      </div>

      {matches.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Match Details &amp; Capture Groups
          </h3>
          <div className="space-y-2 max-h-52 overflow-y-auto">
            {matches.map((m, idx) => (
              <div
                key={idx}
                className="flex flex-wrap items-center gap-2 rounded-lg bg-white px-3 py-2 font-mono text-xs dark:bg-slate-900"
              >
                <span className="font-bold text-blue-600 dark:text-blue-400">#{idx + 1}</span>
                <span className="text-slate-500">idx {m.index}:</span>
                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-slate-900 dark:bg-amber-900/40 dark:text-amber-200">
                  {m.match}
                </span>
                {m.groups.map((g, gi) => (
                  <span key={gi} className="text-slate-600 dark:text-slate-400">
                    ${gi + 1}=&ldquo;{g}&rdquo;
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
