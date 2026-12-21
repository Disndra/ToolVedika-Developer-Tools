"use client";

import React, { useState } from "react";
import { GitCompareArrows, Sparkles } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { CodeEditorPane } from "@/components/tools/CodeEditorPane";
import { trackEvent } from "@/lib/analytics";
import { recordRecentTool } from "@/lib/recent-tools";

interface DiffChunk {
  value: string;
  added?: boolean;
  removed?: boolean;
}

export function TextDiffTool({ tool }: { tool: ToolDefinition }) {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const [mode, setMode] = useState<"lines" | "words">("lines");
  const [chunks, setChunks] = useState<DiffChunk[]>([]);

  const compare = async () => {
    const diffLib = await import("diff");
    const result =
      mode === "lines" ? diffLib.diffLines(left, right) : diffLib.diffWords(left, right);
    setChunks(result);
    recordRecentTool(tool.slug);
    trackEvent("tool_used", { tool_slug: tool.slug, tool_category: tool.category });
  };

  const loadSample = () => {
    setLeft(`{\n  "env": "staging",\n  "timeout": 3000,\n  "retries": 2\n}`);
    setRight(`{\n  "env": "production",\n  "timeout": 5000,\n  "retries": 2,\n  "cache": true\n}`);
  };

  const addedCount = chunks.filter((c) => c.added).length;
  const removedCount = chunks.filter((c) => c.removed).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={compare}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <GitCompareArrows className="h-4 w-4" />
            Compare Texts
          </button>
          <button
            type="button"
            onClick={loadSample}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Sample Diff
          </button>
        </div>

        <select
          aria-label="Diff Mode"
          value={mode}
          onChange={(e) => setMode(e.target.value as "lines" | "words")}
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
        >
          <option value="lines">Line-by-Line</option>
          <option value="words">Word-by-Word</option>
        </select>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditorPane
          label="Original Text"
          value={left}
          onChange={setLeft}
          onClear={() => setLeft("")}
          minHeightClass="h-[260px]"
        />
        <CodeEditorPane
          label="Modified Text"
          value={right}
          onChange={setRight}
          onClear={() => setRight("")}
          minHeightClass="h-[260px]"
        />
      </div>

      {chunks.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold">
            <span className="uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Diff Output
            </span>
            <div className="flex gap-3">
              <span className="text-emerald-600 dark:text-emerald-400">
                +{addedCount} added
              </span>
              <span className="text-rose-600 dark:text-rose-400">
                -{removedCount} removed
              </span>
            </div>
          </div>
          <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-white p-3 font-mono text-xs leading-relaxed dark:bg-slate-900">
            {chunks.map((part, idx) => (
              <span
                key={idx}
                className={
                  part.added
                    ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200"
                    : part.removed
                    ? "bg-rose-100 text-rose-900 line-through dark:bg-rose-950/70 dark:text-rose-200"
                    : "text-slate-700 dark:text-slate-300"
                }
              >
                {part.value}
              </span>
            ))}
          </pre>
        </div>
      )}
    </div>
  );
}
