"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Search, ArrowRight, Flame, History, X } from "lucide-react";
import {
  TOOLS,
  CATEGORY_LABELS,
  ToolCategory,
  ToolDefinition,
  getToolBySlug,
} from "@/config/tools";
import { ToolIcon } from "@/components/tools/ToolIcon";
import { getRecentTools } from "@/lib/recent-tools";
import { trackEvent } from "@/lib/analytics";

const CATEGORY_STYLES: Record<
  ToolCategory,
  { badge: string; iconBg: string; borderHover: string }
> = {
  json: {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
    iconBg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
    borderHover: "hover:border-emerald-300 dark:hover:border-emerald-700",
  },
  "code-formatting": {
    badge: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
    iconBg: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 dark:bg-blue-950/60 dark:text-blue-400",
    borderHover: "hover:border-blue-300 dark:hover:border-blue-700",
  },
  minification: {
    badge: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800",
    iconBg: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 dark:bg-violet-950/60 dark:text-violet-400",
    borderHover: "hover:border-violet-300 dark:hover:border-violet-700",
  },
  encoding: {
    badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
    iconBg: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
    borderHover: "hover:border-amber-300 dark:hover:border-amber-700",
  },
  generators: {
    badge: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
    iconBg: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 dark:bg-rose-950/60 dark:text-rose-400",
    borderHover: "hover:border-rose-300 dark:hover:border-rose-700",
  },
  utilities: {
    badge: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800",
    iconBg: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 dark:bg-cyan-950/60 dark:text-cyan-400",
    borderHover: "hover:border-cyan-300 dark:hover:border-cyan-700",
  },
};

const POPULAR_SLUGS = [
  "json-formatter",
  "json-validator",
  "jwt-decoder",
  "sql-formatter",
  "regex-tester",
  "password-generator",
];

function ToolCardItem({ tool }: { tool: ToolDefinition }) {
  const style = CATEGORY_STYLES[tool.category];
  return (
    <Link
      href={`/${tool.slug}`}
      className={`group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 ${style.borderHover}`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition group-hover:text-white ${style.iconBg}`}
      >
        <ToolIcon name={tool.icon} className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-sm font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
            {tool.name}
          </h3>
          {tool.badge && (
            <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              {tool.badge}
            </span>
          )}
        </div>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {tool.shortDescription}
        </p>
      </div>
      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-500 dark:text-slate-600" />
    </Link>
  );
}

const emptySubscribe = () => () => {};

export function ToolsDirectory() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategory | "all">("all");
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const recentTools = useMemo(() => {
    if (!isClient) return [];
    return getRecentTools()
      .map((slug) => getToolBySlug(slug))
      .filter((t): t is ToolDefinition => Boolean(t));
  }, [isClient]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCat = activeCategory === "all" || tool.category === activeCategory;
      const matchesQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.seo.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  const categories = Object.entries(CATEGORY_LABELS) as [
    ToolCategory,
    { label: string; description: string }
  ][];

  const popularTools = useMemo(
    () =>
      POPULAR_SLUGS.map((slug) => getToolBySlug(slug)).filter(
        (t): t is ToolDefinition => Boolean(t)
      ),
    []
  );

  const showGrouped = !query.trim() && activeCategory === "all";

  return (
    <section id="search" className="space-y-8">
      {/* Search + Category Filter Bar */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              if (val.trim().length >= 2) {
                const count = TOOLS.filter(
                  (t) =>
                    t.name.toLowerCase().includes(val.trim().toLowerCase()) ||
                    t.shortDescription
                      .toLowerCase()
                      .includes(val.trim().toLowerCase())
                ).length;
                trackEvent("tool_searched", { results_count: count });
              }
            }}
            placeholder="Search 30 developer tools: JSON, XML, SQL, JWT, Base64, Regex, UUID, Password, Diff..."
            aria-label="Search developer tools"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:bg-slate-950"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              activeCategory === "all"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            All ({TOOLS.length})
          </button>
          {categories.map(([key, val]) => {
            const count = TOOLS.filter((t) => t.category === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveCategory(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeCategory === key
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                {val.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Recently Used Tools (Local Browser Storage) */}
      {showGrouped && recentTools.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Recently Used
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recentTools.map((tool) => (
              <ToolCardItem key={`recent-${tool.slug}`} tool={tool} />
            ))}
          </div>
        </div>
      )}

      {/* Popular Developer Tools */}
      {showGrouped && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Popular Developer Tools
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popularTools.map((tool) => (
              <ToolCardItem key={`pop-${tool.slug}`} tool={tool} />
            ))}
          </div>
        </div>
      )}

      {/* Categorized Sections OR Filtered Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            No tools matched &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="mt-2 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Reset filters
          </button>
        </div>
      ) : showGrouped ? (
        <div className="space-y-10">
          {categories.map(([key, val]) => {
            const catTools = TOOLS.filter((t) => t.category === key);
            if (!catTools.length) return null;
            const style = CATEGORY_STYLES[key];
            return (
              <section key={key} id={key} className="scroll-mt-20 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className={`rounded-lg border px-2.5 py-0.5 text-xs font-bold ${style.badge}`}>
                      {val.label}
                    </span>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {val.description}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                    {catTools.length} tools
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {catTools.map((tool) => (
                    <ToolCardItem key={tool.slug} tool={tool} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCardItem key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </section>
  );
}
