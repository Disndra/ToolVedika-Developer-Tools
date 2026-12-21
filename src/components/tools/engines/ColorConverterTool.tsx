"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import {
  parseColorString,
  RgbaColor,
  rgbaToHex,
  rgbaToHsl,
} from "@/lib/dev-tools/color";
import { trackEvent } from "@/lib/analytics";
import { recordRecentTool } from "@/lib/recent-tools";

export function ColorConverterTool({ tool }: { tool: ToolDefinition }) {
  const [rgba, setRgba] = useState<RgbaColor>({ r: 37, g: 99, b: 235, a: 1 });
  const [textInput, setTextInput] = useState("#2563EB");
  const [error, setError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const hex6 = rgbaToHex(rgba, false);
  const hex8 = rgbaToHex(rgba, true);
  const hsl = rgbaToHsl(rgba);

  const formats = [
    { key: "hex", label: "HEX", value: rgba.a < 1 ? hex8 : hex6 },
    { key: "rgb", label: "RGB", value: `rgb(${rgba.r}, ${rgba.g}, ${rgba.b})` },
    {
      key: "rgba",
      label: "RGBA",
      value: `rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, ${rgba.a})`,
    },
    {
      key: "hsl",
      label: "HSL / HSLA",
      value:
        rgba.a < 1
          ? `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${rgba.a})`
          : `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    },
  ];

  const handleTextChange = (val: string) => {
    setTextInput(val);
    const parsed = parseColorString(val);
    if (parsed) {
      setRgba(parsed);
      setError(null);
      recordRecentTool(tool.slug);
    } else if (val.trim()) {
      setError("Unrecognized color format. Try #2563EB, rgb(37, 99, 235), or hsl(221, 83%, 53%).");
    } else {
      setError(null);
    }
  };

  const copyFormat = async (key: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedKey(key);
    trackEvent("output_copied", { tool_slug: tool.slug, tool_category: tool.category });
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div
          className="h-20 w-full shrink-0 rounded-2xl border border-slate-200 shadow-inner sm:w-28 dark:border-slate-700"
          style={{
            backgroundColor: `rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, ${rgba.a})`,
          }}
        />
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="color"
              aria-label="Color Picker"
              value={hex6.slice(0, 7)}
              onChange={(e) => {
                const parsed = parseColorString(e.target.value);
                if (parsed) {
                  setRgba({ ...parsed, a: rgba.a });
                  setTextInput(e.target.value.toUpperCase());
                  setError(null);
                  recordRecentTool(tool.slug);
                }
              }}
              className="h-10 w-14 cursor-pointer rounded-lg border border-slate-200 bg-transparent p-0.5"
            />
            <input
              type="text"
              value={textInput}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder="#2563EB or rgb(37, 99, 235) or hsl(221, 83%, 53%)"
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 font-mono text-sm"
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Alpha ({rgba.a}):
            </label>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={rgba.a}
              onChange={(e) => setRgba((prev) => ({ ...prev, a: Number(e.target.value) }))}
              className="flex-1 accent-blue-600"
            />
          </div>
        </div>
      </div>

      {error && (
        <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {formats.map((f) => (
          <div
            key={f.key}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {f.label}
              </p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 dark:text-white">
                {f.value}
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyFormat(f.key, f.value)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {copiedKey === f.key ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              Copy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
