"use client";

import React, { useCallback, useMemo, useState } from "react";
import { Check, Copy, RefreshCw, ShieldCheck } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { generateSecurePassword } from "@/lib/dev-tools/crypto";
import { trackEvent } from "@/lib/analytics";
import { recordRecentTool } from "@/lib/recent-tools";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{}|;:,.<>?";
const AMBIGUOUS = /[0Ol1I]/g;

export function PasswordGeneratorTool({ tool }: { tool: ToolDefinition }) {
  const [length, setLength] = useState(20);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNums, setUseNums] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [copied, setCopied] = useState(false);

  const charset = useMemo(() => {
    let pool = "";
    if (useUpper) pool += UPPER;
    if (useLower) pool += LOWER;
    if (useNums) pool += NUMS;
    if (useSymbols) pool += SYMBOLS;
    if (excludeAmbiguous) pool = pool.replace(AMBIGUOUS, "");
    return pool;
  }, [useUpper, useLower, useNums, useSymbols, excludeAmbiguous]);

  const [password, setPassword] = useState(() =>
    generateSecurePassword(20, UPPER + LOWER + NUMS + SYMBOLS)
  );

  const regenerate = useCallback(() => {
    if (!charset) return;
    setPassword(generateSecurePassword(length, charset));
    recordRecentTool(tool.slug);
    trackEvent("tool_used", { tool_slug: tool.slug, tool_category: tool.category });
  }, [charset, length, tool.slug, tool.category]);

  const entropyBits = charset.length
    ? Math.round(length * Math.log2(charset.length))
    : 0;

  const strengthLabel =
    entropyBits >= 100
      ? { text: "Very Strong", color: "text-emerald-600 dark:text-emerald-400" }
      : entropyBits >= 64
      ? { text: "Strong", color: "text-blue-600 dark:text-blue-400" }
      : { text: "Moderate", color: "text-amber-600 dark:text-amber-400" };

  const copyPassword = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    trackEvent("output_copied", { tool_slug: tool.slug, tool_category: tool.category });
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="break-all font-mono text-lg font-semibold text-slate-900 dark:text-white">
            {password || "Select at least one character set"}
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={copyPassword}
              disabled={!password}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              onClick={regenerate}
              disabled={!charset}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <RefreshCw className="h-4 w-4" />
              Generate
            </button>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 text-xs">
          <span className={`inline-flex items-center gap-1 font-bold ${strengthLabel.color}`}>
            <ShieldCheck className="h-4 w-4" />
            {strengthLabel.text}
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            ~{entropyBits} bits of entropy (Web Crypto API)
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Password Length</span>
            <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              {length} characters
            </span>
          </div>
          <input
            type="range"
            min={8}
            max={128}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {[
            { label: "Uppercase (A-Z)", checked: useUpper, set: setUseUpper },
            { label: "Lowercase (a-z)", checked: useLower, set: setUseLower },
            { label: "Numbers (0-9)", checked: useNums, set: setUseNums },
            { label: "Symbols (!@#$...)", checked: useSymbols, set: setUseSymbols },
            { label: "Exclude Ambiguous (0, O, l, 1, I)", checked: excludeAmbiguous, set: setExcludeAmbiguous },
          ].map((opt) => (
            <label
              key={opt.label}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 p-3 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300"
            >
              <input
                type="checkbox"
                checked={opt.checked}
                onChange={(e) => opt.set(e.target.checked)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
