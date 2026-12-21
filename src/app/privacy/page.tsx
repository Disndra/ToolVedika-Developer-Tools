import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for ToolVedika Developer Tools (dev.toolvedika.com). All developer tools process data locally in your browser.",
  alternates: { canonical: `${siteConfig.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>
        </header>

        <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Local Browser Processing
          </h2>
          <p>
            All tools on {siteConfig.domain} execute entirely within your web browser.
            Your data is processed locally in your browser and is never uploaded to our
            servers. We do not log, inspect, or store JSON payloads, source code, JWT
            tokens, passwords, hashes, or uploaded files.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. Local Storage Preferences
          </h2>
          <p>
            We use browser <code>localStorage</code> solely to remember your theme
            preference (light/dark mode) and your recently used tool slugs for quick
            access on the homepage. No user-entered tool inputs are persisted.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. Analytics &amp; Advertising
          </h2>
          <p>
            We use Google Tag Manager / Google Analytics to understand aggregate usage
            patterns (such as which tool pages are visited). We never send user-entered
            code, tokens, or file contents to analytics. When enabled, Google AdSense
            may use cookies to serve relevant advertisements in accordance with
            Google&apos;s privacy policies.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            4. Contact
          </h2>
          <p>
            If you have any questions about this Privacy Policy, please email us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-blue-600 underline dark:text-blue-400"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
