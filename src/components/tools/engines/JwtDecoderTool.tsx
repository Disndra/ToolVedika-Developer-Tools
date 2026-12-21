"use client";

import React, { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Copy, Check, Sparkles, Trash2 } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { decodeJwt } from "@/lib/dev-tools/encoding";
import { trackEvent } from "@/lib/analytics";
import { recordRecentTool } from "@/lib/recent-tools";

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzQyIiwibmFtZSI6IlRvb2xWZWRpa2EgRGV2Iiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzAwMDAwMDAwLCJleHAiOjE5MDAwMDAwMDB9.dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk";

export function JwtDecoderTool({ tool }: { tool: ToolDefinition }) {
  const [token, setToken] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const result = useMemo(() => {
    if (!token.trim()) return null;
    const res = decodeJwt(token);
    if (res.data) {
      recordRecentTool(tool.slug);
      trackEvent("tool_used", { tool_slug: tool.slug, tool_category: tool.category });
    }
    return res;
  }, [token, tool.slug, tool.category]);

  const copyJson = async (key: string, data: unknown) => {
    await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopiedKey(key);
    trackEvent("output_copied", { tool_slug: tool.slug, tool_category: tool.category });
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <span>
          <strong>Inspection only:</strong> This tool decodes Base64Url header and payload claims locally. It does{" "}
          <strong>not</strong> verify cryptographic signatures—always verify JWT signatures on your server.
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor="jwt-input" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
          Encoded JWT Token
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setToken(SAMPLE_JWT)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Sample JWT
          </button>
          <button
            type="button"
            onClick={() => setToken("")}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      <textarea
        id="jwt-input"
        value={token}
        onChange={(e) => setToken(e.target.value)}
        rows={4}
        placeholder="Paste a JWT (header.payload.signature)..."
        spellCheck={false}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
      />

      {result?.error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          {result.error}
        </div>
      )}

      {result?.data && (
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Header */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Header (Algorithm &amp; Type)
              </span>
              <button
                type="button"
                onClick={() => copyJson("header", result.data!.header)}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300"
              >
                {copiedKey === "header" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                Copy
              </button>
            </div>
            <pre className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200">
              {JSON.stringify(result.data.header, null, 2)}
            </pre>
          </div>

          {/* Payload */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                Payload (Claims)
              </span>
              <button
                type="button"
                onClick={() => copyJson("payload", result.data!.payload)}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300"
              >
                {copiedKey === "payload" ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                Copy
              </button>
            </div>
            <pre className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200">
              {JSON.stringify(result.data.payload, null, 2)}
            </pre>

            {(result.data.issuedAt || result.data.expiresAt) && (
              <div className="mt-3 space-y-1 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
                {result.data.issuedAt && (
                  <p className="text-slate-600 dark:text-slate-400">
                    <strong>Issued (iat):</strong> {result.data.issuedAt}
                  </p>
                )}
                {result.data.expiresAt && (
                  <p className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                    <strong>Expires (exp):</strong> {result.data.expiresAt}
                    {result.data.isExpired !== undefined && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          result.data.isExpired
                            ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                            : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {result.data.isExpired ? "Expired" : "Unexpired"}
                      </span>
                    )}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
