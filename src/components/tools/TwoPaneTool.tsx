"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Play, RotateCcw, Sparkles } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { CodeEditorPane } from "@/components/tools/CodeEditorPane";
import { trackEvent } from "@/lib/analytics";
import { formatBytes, recordRecentTool } from "@/lib/recent-tools";

export interface ProcessResult {
  output: string;
  error?: string;
  statusMessage?: string;
}

interface TwoPaneToolProps {
  tool: ToolDefinition;
  sampleInput: string;
  inputLabel?: string;
  outputLabel?: string;
  inputPlaceholder?: string;
  outputPlaceholder?: string;
  acceptFiles?: string;
  downloadFilename: string;
  downloadMimeType?: string;
  actionLabel: string;
  secondaryActionLabel?: string;
  onProcess: (input: string) => Promise<ProcessResult> | ProcessResult;
  onSecondaryProcess?: (input: string) => Promise<ProcessResult> | ProcessResult;
  optionsSlot?: React.ReactNode;
}

export function TwoPaneTool({
  tool,
  sampleInput,
  inputLabel = "Input",
  outputLabel = "Output",
  inputPlaceholder = "Paste your input here or upload a file...",
  outputPlaceholder = "Processed output will appear here...",
  acceptFiles,
  downloadFilename,
  downloadMimeType = "text/plain;charset=utf-8",
  actionLabel,
  secondaryActionLabel,
  onProcess,
  onSecondaryProcess,
  optionsSlot,
}: TwoPaneToolProps) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const runAction = async (
    fn: (val: string) => Promise<ProcessResult> | ProcessResult,
    actionName: string
  ) => {
    setError(null);
    setStatus(null);
    setBusy(true);
    try {
      const res = await fn(input);
      if (res.error) {
        setError(res.error);
        setOutput(res.output || "");
      } else {
        setOutput(res.output);
        setStatus(res.statusMessage || null);
        recordRecentTool(tool.slug);
        trackEvent("tool_used", {
          tool_slug: tool.slug,
          tool_category: tool.category,
          action: actionName,
        });
        trackEvent("conversion_completed", {
          tool_slug: tool.slug,
          tool_category: tool.category,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Processing failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: downloadMimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadFilename;
    a.click();
    URL.revokeObjectURL(url);
    trackEvent("file_downloaded", {
      tool_slug: tool.slug,
      tool_category: tool.category,
    });
  };

  const handleReset = () => {
    setInput("");
    setOutput("");
    setError(null);
    setStatus(null);
  };

  return (
    <div className="space-y-4">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => runAction(onProcess, "primary")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700 disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            <span>{busy ? "Processing..." : actionLabel}</span>
          </button>

          {secondaryActionLabel && onSecondaryProcess && (
            <button
              type="button"
              disabled={busy}
              onClick={() => runAction(onSecondaryProcess, "secondary")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50 dark:bg-slate-700 dark:hover:bg-slate-600"
            >
              <span>{secondaryActionLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setInput(sampleInput);
              setError(null);
              setStatus(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>Sample Input</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {optionsSlot && (
          <div className="flex flex-wrap items-center gap-2">{optionsSlot}</div>
        )}
      </div>

      {/* Feedback Banner */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <span className="font-mono text-xs sm:text-sm break-words">{error}</span>
        </div>
      )}

      {status && !error && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>{status}</span>
          </div>
          {input && output && (
            <span className="hidden sm:inline font-mono text-[11px]">
              {formatBytes(input)} → {formatBytes(output)}
            </span>
          )}
        </div>
      )}

      {/* Side-by-Side (Desktop) / Stacked (Mobile) Editors */}
      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditorPane
          label={inputLabel}
          value={input}
          onChange={setInput}
          placeholder={inputPlaceholder}
          acceptFiles={acceptFiles}
          onClear={() => {
            setInput("");
            setError(null);
            setStatus(null);
          }}
        />
        <CodeEditorPane
          label={outputLabel}
          value={output}
          readOnly
          placeholder={outputPlaceholder}
          onCopy={() =>
            trackEvent("output_copied", {
              tool_slug: tool.slug,
              tool_category: tool.category,
            })
          }
          onDownload={handleDownload}
        />
      </div>
    </div>
  );
}
