import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOOLS, getToolBySlug } from "@/config/tools";
import { siteConfig } from "@/config/site";
import { ToolShell } from "@/components/tools/ToolShell";
import { ToolRenderer } from "@/components/tools/ToolRenderer";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const canonical = `${siteConfig.url}/${tool.slug}`;

  return {
    title: tool.seo.title,
    description: tool.seo.description,
    keywords: tool.seo.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: siteConfig.siteName,
      title: `${tool.seo.title} | ${siteConfig.name}`,
      description: tool.seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.seo.title} | ${siteConfig.name}`,
      description: tool.seo.description,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  return (
    <ToolShell tool={tool}>
      <ToolRenderer tool={tool} />
    </ToolShell>
  );
}
