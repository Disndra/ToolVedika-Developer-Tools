"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Check,
  ClipboardPaste,
  Copy,
  Download,
  Maximize2,
  Minimize2,
  Trash2,
  Upload,
} from "lucide-react";
import { formatBytes } from "@/lib/recent-tools";

interface CodeEditorPaneProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
  acceptFiles?: string;
  onCopy?: () => void;
  onDownload?: () => void;
  onClear?: () => void;
  onPasteText?: (text: string) => void;
  minHeightClass?: string;
  showLineNumbers?: boolean;
}

export function CodeEditorPane({
  label,
  value,
  onChange,
  readOnly = false,
  placeholder = "",
  acceptFiles = ".txt,.json,.xml,.html,.css,.js,.sql,.yaml,.yml,.md,.csv",
  onCopy,
  onDownload,
  onClear,
  onPasteText,
  minHeightClass = "h-[460px] lg:h-[560px]",
  showLineNumbers = true,
}: CodeEditorPaneProps) {
  const [copied, setCopied] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const lineCount = useMemo(() => {
    if (!value) return 1;
    return value.split("\n").length;
  }, [value]);

  const sizeLabel = useMemo(() => formatBytes(value), [value]);

  const handleScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (readOnly || !onChange) return;
    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = value.substring(0, start) + "  " + value.substring(end);
      onChange(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2;
      });
    }
  };

  const handleCopy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      onCopy?.();
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handlePaste = async () => {
    if (readOnly || !onChange) return;
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
      onPasteText?.(text);
    } catch {
      // Clipboard read permission denied
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onChange) return;
    try {
      const text = await file.text();
      onChange(text);
    } finally {
      e.target.value = "";
    }
  };

  const wrapperClass = fullscreen
    ? "fixed inset-0 z-50 flex flex-col bg-white p-4 dark:bg-slate-950"
    : "flex flex-col rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden dark:border-slate-800 dark:bg-slate-950/60";

  return (
    <div className={wrapperClass}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {label}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {lineCount} {lineCount === 1 ? "line" : "lines"} · {sizeLabel}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {!readOnly && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept={acceptFiles}
                onChange={handleFileChange}
                className="hidden"
                aria-label={`Upload file to ${label}`}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Upload file"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Upload className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Upload</span>
              </button>
              <button
                type="button"
                onClick={handlePaste}
                title="Paste from clipboard"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ClipboardPaste className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Paste</span>
              </button>
              {onClear && (
                <button
                  type="button"
                  onClick={onClear}
                  title="Clear"
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-300 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Clear</span>
                </button>
              )}
            </>
          )}

          <button
            type="button"
            onClick={handleCopy}
            disabled={!value}
            title="Copy to clipboard"
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400">
                  Copied
                </span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>

          {onDownload && (
            <button
              type="button"
              onClick={onDownload}
              disabled={!value}
              title="Download output"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Download</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setFullscreen((prev) => !prev)}
            title={fullscreen ? "Exit fullscreen" : "Fullscreen editor"}
            aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen editor"}
            className="inline-flex items-center rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {fullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div
        className={`relative flex overflow-hidden ${
          fullscreen ? "flex-1 h-full" : minHeightClass
        }`}
      >
        {showLineNumbers && (
          <div
            ref={gutterRef}
            aria-hidden="true"
            className="w-11 shrink-0 select-none overflow-hidden border-r border-slate-200 bg-slate-100/80 py-3 pr-2 text-right font-mono text-xs leading-6 text-slate-400 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-500"
          >
            {Array.from({ length: Math.min(lineCount, 5000) }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
        )}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          readOnly={readOnly}
          placeholder={placeholder}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          aria-label={label}
          className="h-full w-full flex-1 resize-none border-0 bg-transparent p-3 font-mono text-[13px] leading-6 text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
        />
      </div>
    </div>
  );
}
