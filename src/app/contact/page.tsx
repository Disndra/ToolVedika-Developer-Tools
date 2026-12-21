import type { Metadata } from "next";
import { Mail, Globe, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ToolVedika Developer Tools for feedback, bug reports, or tool requests.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Contact {siteConfig.siteName}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Have a suggestion for a new developer utility, found a bug, or want to share
          feedback? Reach out to our team directly.
        </p>

        <div className="mt-6 space-y-4">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Email Support
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-semibold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <Globe className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                ToolVedika Hub
              </p>
              <a
                href="https://toolvedika.com"
                className="text-sm font-semibold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
              >
                https://toolvedika.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-emerald-50/70 p-4 text-xs font-medium text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>
              Please never email sensitive API keys, JWTs, or passwords. All tools run
              100% locally in your browser.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
