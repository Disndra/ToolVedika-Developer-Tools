"use client";

import React, { useCallback, useState } from "react";
import { RefreshCw } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { generateUuidV4 } from "@/lib/dev-tools/crypto";
import { CodeEditorPane } from "@/components/tools/CodeEditorPane";
import { trackEvent } from "@/lib/analytics";
import { recordRecentTool } from "@/lib/recent-tools";

export function UuidGeneratorTool({ tool }: { tool: ToolDefinition }) {
  const [count, setCount] = useState(10);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [braces, setBraces] = useState(false);
  const [output, setOutput] = useState(() =>
    Array.from({ length: 10 }, () => generateUuidV4()).join("\n")
  );

  const generate = useCallback(() => {
    const safeCount = Math.min(500, Math.max(1, Number(count) || 1));
    const list = Array.from({ length: safeCount }, () => {
      let id = generateUuidV4();
      if (!hyphens) id = id.replace(/-/g, "");
      if (uppercase) id = id.toUpperCase();
      if (braces) id = `{${id}}`;
      return id;
    });
    setOutput(list.join("\n"));
    recordRecentTool(tool.slug);
    trackEvent("tool_used", { tool_slug: tool.slug, tool_category: tool.category });
  }, [count, uppercase, hyphens, braces, tool.slug, tool.category]);

  const handleDownload = () => {
    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "uuids.txt";
    a.click();
    URL.revokeObjectURL(url);
    trackEvent("file_downloaded", { tool_slug: tool.slug, tool_category: tool.category });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Quantity:</span>
            <input
              type="number"
              min={1}
              max={500}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-20 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
            />
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} />
            Uppercase
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input type="checkbox" checked={hyphens} onChange={(e) => setHyphens(e.target.checked)} />
            Hyphens
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input type="checkbox" checked={braces} onChange={(e) => setBraces(e.target.checked)} />
            Braces {"{ }"}
          </label>
        </div>

        <button
          type="button"
          onClick={generate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
        >
          <RefreshCw className="h-4 w-4" />
          Generate UUIDs
        </button>
      </div>

      <CodeEditorPane
        label="Generated UUID v4 List"
        value={output}
        readOnly
        onCopy={() => trackEvent("output_copied", { tool_slug: tool.slug, tool_category: tool.category })}
        onDownload={handleDownload}
        minHeightClass="h-[340px]"
      />
    </div>
  );
}
