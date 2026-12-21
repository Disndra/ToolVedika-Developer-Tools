import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Zap, Lock, Code2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { TOOLS } from "@/config/tools";

export const metadata: Metadata = {
  title: "About ToolVedika Developer Tools",
  description:
    "Learn about ToolVedika Developer Tools — 30+ fast, privacy-first browser utilities for JSON, SQL, HTML, CSS, JavaScript, JWT, Regex, and more.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          About {siteConfig.siteName}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {siteConfig.siteName} is part of the ToolVedika ecosystem, built to give
          software engineers, QA testers, and technical writers a fast, distraction-free
          workspace for everyday formatting, encoding, validation, and conversion tasks.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
              100% Client-Side Processing
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Your JSON payloads, API tokens, SQL queries, and passwords are processed
              locally in your browser and never leave your device.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <Zap className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
              Instant &amp; Zero Signups
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              All {TOOLS.length} developer utilities work immediately with no accounts,
              rate limits, or server queues.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <Lock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
              Secure Web APIs
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Cryptographic tools use the browser&apos;s native Web Crypto API and
              sanitized rendering for HTML and Markdown previews.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <Code2 className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
              Built for Developers
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Keyboard shortcuts, dark mode, line numbers, file upload/download, and
              byte-size reporting across every workspace.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Explore All {TOOLS.length} Tools
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
