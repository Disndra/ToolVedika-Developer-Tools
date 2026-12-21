import { Shield, Zap, Lock, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { TOOLS } from "@/config/tools";
import { AdSlot } from "@/components/layout/AdSlot";
import { ToolsDirectory } from "@/components/home/ToolsDirectory";

const HOME_FAQS = [
  {
    question: "Are ToolVedika Developer Tools completely free?",
    answer:
      "Yes. All 30 developer utilities on dev.toolvedika.com are free to use with no accounts, signups, or usage caps.",
  },
  {
    question: "Is my JSON, SQL, JWT, or password data uploaded to any server?",
    answer:
      "Never. Your data is processed locally in your browser and is never uploaded to our servers.",
  },
  {
    question: "Do these tools work offline or on mobile devices?",
    answer:
      "Yes. Every tool runs client-side in your browser and adapts cleanly to desktop, tablet, and mobile screens.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      {/* Compact Hero Section */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-6 shadow-xs md:flex-row md:items-center dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Free Online Developer Tools
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {TOOLS.length} fast utilities for JSON, SQL, HTML, CSS, JS, JWT, Regex &amp; more —{" "}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              Your data is processed locally in your browser and is never uploaded to our servers.
            </span>
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Shield className="h-3.5 w-3.5" /> No Uploads
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1.5 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
            <Zap className="h-3.5 w-3.5" /> Instant
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            <Lock className="h-3.5 w-3.5" /> Free Forever
          </span>
        </div>
      </section>

      {/* Top Banner Ad */}
      <AdSlot
        slotId={siteConfig.ads.slots.topBanner}
        format="horizontal"
        label="Homepage Banner Ad"
      />

      {/* Searchable & Categorized 30 Tools */}
      <ToolsDirectory />

      {/* Related ToolVedika Websites */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Explore the ToolVedika Ecosystem
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          More privacy-first browser utilities from ToolVedika.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.ecosystem.map((site) => (
            <a
              key={site.href}
              href={site.href}
              className={`flex items-start justify-between gap-2 rounded-xl border p-4 transition ${
                site.current
                  ? "border-blue-300 bg-blue-50/50 dark:border-blue-800 dark:bg-blue-950/30"
                  : "border-slate-200 hover:border-blue-300 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-800/50"
              }`}
            >
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {site.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {site.description}
                </p>
              </div>
              {!site.current && (
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              )}
            </a>
          ))}
        </div>
      </section>

      {/* Homepage FAQs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {HOME_FAQS.map((faq, idx) => (
            <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                {faq.question}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
