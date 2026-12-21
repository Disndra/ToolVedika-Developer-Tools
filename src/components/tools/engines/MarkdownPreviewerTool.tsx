"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { ToolDefinition } from "@/config/tools";
import { CodeEditorPane } from "@/components/tools/CodeEditorPane";
import { trackEvent } from "@/lib/analytics";
import { recordRecentTool } from "@/lib/recent-tools";

const SAMPLE_MD = `# ToolVedika Developer Tools

Write **GitHub-flavored Markdown** on the left and preview sanitized HTML on the right.

## Features
- 100% client-side rendering
- Sanitized with \`DOMPurify\`
- Instant HTML & Markdown export

\`\`\`json
{
  "privacy": "local-only",
  "uploads": false
}
\`\`\`
`;

export function MarkdownPreviewerTool({ tool }: { tool: ToolDefinition }) {
  const [markdown, setMarkdown] = useState(SAMPLE_MD);
  const [sanitizedHtml, setSanitizedHtml] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const [{ marked }, DOMPurifyMod] = await Promise.all([
        import("marked"),
        import("dompurify"),
      ]);
      const rawHtml = await marked.parse(markdown, { gfm: true, breaks: true });
      const DOMPurify = DOMPurifyMod.default;
      const clean = DOMPurify.sanitize(rawHtml);
      if (active) {
        setSanitizedHtml(clean);
      }
    })();
    return () => {
      active = false;
    };
  }, [markdown]);

  const copyHtml = async () => {
    await navigator.clipboard.writeText(sanitizedHtml);
    setCopied(true);
    recordRecentTool(tool.slug);
    trackEvent("output_copied", { tool_slug: tool.slug, tool_category: tool.category });
    setTimeout(() => setCopied(false), 1500);
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    trackEvent("file_downloaded", { tool_slug: tool.slug, tool_category: tool.category });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copyHtml}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied HTML" : "Copy Rendered HTML"}
          </button>
          <button
            type="button"
            onClick={() => downloadFile(sanitizedHtml, "preview.html", "text/html")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Download className="h-3.5 w-3.5" />
            Download .html
          </button>
          <button
            type="button"
            onClick={() => downloadFile(markdown, "document.md", "text/markdown")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Download className="h-3.5 w-3.5" />
            Download .md
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <CodeEditorPane
          label="Markdown Input"
          value={markdown}
          onChange={(val) => {
            setMarkdown(val);
            recordRecentTool(tool.slug);
          }}
          acceptFiles=".md,.markdown,.txt"
          onClear={() => setMarkdown("")}
          minHeightClass="h-[420px]"
        />

        <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 bg-white px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            Sanitized Live Preview
          </div>
          <div
            className="markdown-preview h-[420px] overflow-y-auto p-4 text-sm text-slate-800 dark:text-slate-200"
            dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
          />
        </div>
      </div>
    </div>
  );
}
