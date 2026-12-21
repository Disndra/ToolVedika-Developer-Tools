"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, Check, Copy, Upload } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { computeHashes } from "@/lib/dev-tools/crypto";
import { trackEvent } from "@/lib/analytics";
import { recordRecentTool } from "@/lib/recent-tools";

export function HashGeneratorTool({ tool }: { tool: ToolDefinition }) {
  const [text, setText] = useState("ToolVedika Developer Tools");
  const [uppercase, setUppercase] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [hashes, setHashes] = useState({ md5: "", sha1: "", sha256: "", sha512: "" });
  const [copiedAlgo, setCopiedAlgo] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const bytes = new TextEncoder().encode(text);
    computeHashes(bytes.buffer).then((res) => {
      if (active) setHashes(res);
    });
    return () => {
      active = false;
    };
  }, [text]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const buffer = await file.arrayBuffer();
    const res = await computeHashes(buffer);
    setHashes(res);
    recordRecentTool(tool.slug);
    trackEvent("tool_used", { tool_slug: tool.slug, tool_category: tool.category });
    e.target.value = "";
  };

  const copyHash = async (algo: string, val: string) => {
    const formatted = uppercase ? val.toUpperCase() : val;
    await navigator.clipboard.writeText(formatted);
    setCopiedAlgo(algo);
    recordRecentTool(tool.slug);
    trackEvent("output_copied", { tool_slug: tool.slug, tool_category: tool.category });
    setTimeout(() => setCopiedAlgo(null), 1500);
  };

  const items = [
    { key: "md5", label: "MD5 (128-bit)", value: hashes.md5, legacy: true },
    { key: "sha1", label: "SHA-1 (160-bit)", value: hashes.sha1, legacy: true },
    { key: "sha256", label: "SHA-256 (256-bit)", value: hashes.sha256, legacy: false },
    { key: "sha512", label: "SHA-512 (512-bit)", value: hashes.sha512, legacy: false },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <span>
          <strong>Security Notice:</strong> MD5 and SHA-1 are cryptographically broken and unsuitable for passwords,
          signatures, or security-sensitive applications. Prefer <strong>SHA-256</strong> or <strong>SHA-512</strong> for integrity checks.
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor="hash-input" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          Input Text {fileName ? `(Showing file hash: ${fileName})` : ""}
        </label>
        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} />
            Uppercase Hex
          </label>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <Upload className="h-3.5 w-3.5" />
            <span>Hash File</span>
            <input type="file" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>
      </div>

      <textarea
        id="hash-input"
        value={text}
        onChange={(e) => {
          setFileName(null);
          setText(e.target.value);
        }}
        rows={4}
        placeholder="Enter text to compute hashes..."
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
      />

      <div className="space-y-3">
        {items.map((item) => {
          const val = uppercase ? item.value.toUpperCase() : item.value;
          return (
            <div
              key={item.key}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {item.label}
                  </span>
                  {item.legacy && (
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      Legacy / Non-security
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => copyHash(item.key, item.value)}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {copiedAlgo === item.key ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  Copy
                </button>
              </div>
              <p className="break-all font-mono text-xs text-slate-700 dark:text-slate-300">
                {val}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
