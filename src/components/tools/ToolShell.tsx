import Link from "next/link";
import { ChevronRight, ShieldCheck, Lock, Zap } from "lucide-react";
import { ToolDefinition, CATEGORY_LABELS, getRelatedTools } from "@/config/tools";
import { siteConfig } from "@/config/site";
import { AdSlot } from "@/components/layout/AdSlot";
import { ToolIcon } from "@/components/tools/ToolIcon";

interface ToolShellProps {
  tool: ToolDefinition;
  children: React.ReactNode;
}

export function ToolShell({ tool, children }: ToolShellProps) {
  const related = getRelatedTools(tool.relatedSlugs);
  const category = CATEGORY_LABELS[tool.category];
  const toolUrl = `${siteConfig.url}/${tool.slug}`;

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.seo.description,
    url: toolUrl,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.label,
        item: `${siteConfig.url}/#${tool.category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tool.name,
        item: toolUrl,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
      >
        <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/#${tool.category}`}
          className="hover:text-blue-600 dark:hover:text-blue-400"
        >
          {category.label}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-slate-800 dark:text-slate-200">
          {tool.name}
        </span>
      </nav>

      {/* Header */}
      <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            <ToolIcon name={tool.icon} className="h-3.5 w-3.5" />
            <span>{category.label}</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {tool.name}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-300">
            {tool.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Lock className="h-3.5 w-3.5" /> No Uploads
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1.5 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
            <Zap className="h-3.5 w-3.5" /> Instant Results
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <ShieldCheck className="h-3.5 w-3.5" /> 100% Free
          </span>
        </div>
      </div>

      {/* Visible Privacy Notice */}
      <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-2.5 text-xs font-medium text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300">
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
        <span>
          Your data is processed locally in your browser and is never uploaded to our servers.
        </span>
      </div>

      {/* Top Banner Ad */}
      <AdSlot
        slotId={siteConfig.ads.slots.inToolTop}
        format="horizontal"
        label="Top Tool Ad"
        className="mb-6"
      />

      {/* Main Full-Width Tool Workspace */}
      <div className="space-y-8">
        <div className="tool-workspace rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {children}
        </div>

        {/* Bottom Ad */}
        <AdSlot
          slotId={siteConfig.ads.slots.inToolBottom}
          format="horizontal"
          label="In-Article Ad"
        />

        {/* Documentation + Related Tools Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {/* How to Use */}
            {tool.howTo.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  How to Use {tool.name}
                </h2>
                <ol className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  {tool.howTo.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* FAQs */}
            {tool.faqs.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Frequently Asked Questions
                </h2>
                <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                  {tool.faqs.map((faq, idx) => (
                    <div key={idx} className="py-4 first:pt-0 last:pb-0">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {faq.question}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Related Tools & Sidebar Ad */}
          <aside className="space-y-6 lg:col-span-4">
            <AdSlot
              slotId={siteConfig.ads.slots.sidebar}
              format="vertical"
              label="Sidebar Ad"
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Related Developer Tools
              </h3>
              <div className="mt-3 space-y-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/${rel.slug}`}
                    className="flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                      <ToolIcon name={rel.icon} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {rel.name}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {CATEGORY_LABELS[rel.category].label}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href="/"
                className="mt-4 block rounded-xl bg-slate-100 py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                View All 30 Tools →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
