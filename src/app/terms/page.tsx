import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for using ToolVedika Developer Tools at dev.toolvedika.com.",
  alternates: { canonical: `${siteConfig.url}/terms` },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>
        </header>

        <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing and using {siteConfig.siteName} ({siteConfig.domain}), you agree
            to comply with these Terms &amp; Conditions and all applicable laws.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. Disclaimer of Warranties
          </h2>
          <p>
            All tools are provided &ldquo;as is&rdquo; without warranty of any kind.
            Always verify formatted, minified, or converted code and decoded tokens in
            your own development and testing environments before deploying to
            production.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. Acceptable Use
          </h2>
          <p>
            You agree not to attempt to disrupt, scrape abusively, or interfere with the
            availability of {siteConfig.domain} or its underlying infrastructure.
          </p>
        </section>
      </article>
    </div>
  );
}
