"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { ToolDefinition } from "@/config/tools";
import { trackEvent } from "@/lib/analytics";

const LoadingSkeleton = () => (
  <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
    Loading developer workspace...
  </div>
);

const JsonFormatterTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.JsonFormatterTool),
  { loading: LoadingSkeleton }
);
const JsonValidatorTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.JsonValidatorTool),
  { loading: LoadingSkeleton }
);
const JsonMinifierTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.JsonMinifierTool),
  { loading: LoadingSkeleton }
);
const JsonToXmlTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.JsonToXmlTool),
  { loading: LoadingSkeleton }
);
const JsonToCsvTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.JsonToCsvTool),
  { loading: LoadingSkeleton }
);
const JsonToYamlTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.JsonToYamlTool),
  { loading: LoadingSkeleton }
);
const XmlFormatterTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.XmlFormatterTool),
  { loading: LoadingSkeleton }
);
const HtmlFormatterTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.HtmlFormatterTool),
  { loading: LoadingSkeleton }
);
const CssFormatterTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.CssFormatterTool),
  { loading: LoadingSkeleton }
);
const JsFormatterTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.JsFormatterTool),
  { loading: LoadingSkeleton }
);
const SqlFormatterTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.SqlFormatterTool),
  { loading: LoadingSkeleton }
);
const HtmlMinifierTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.HtmlMinifierTool),
  { loading: LoadingSkeleton }
);
const CssMinifierTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.CssMinifierTool),
  { loading: LoadingSkeleton }
);
const JsMinifierTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.JsMinifierTool),
  { loading: LoadingSkeleton }
);
const SqlMinifierTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.SqlMinifierTool),
  { loading: LoadingSkeleton }
);
const Base64EncoderTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.Base64EncoderTool),
  { loading: LoadingSkeleton }
);
const Base64DecoderTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.Base64DecoderTool),
  { loading: LoadingSkeleton }
);
const UrlEncoderTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.UrlEncoderTool),
  { loading: LoadingSkeleton }
);
const UrlDecoderTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.UrlDecoderTool),
  { loading: LoadingSkeleton }
);
const HtmlEntityTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.HtmlEntityTool),
  { loading: LoadingSkeleton }
);
const YamlValidatorTool = dynamic(
  () => import("@/components/tools/engines/TwoPaneEngines").then((m) => m.YamlValidatorTool),
  { loading: LoadingSkeleton }
);

const JwtDecoderTool = dynamic(
  () => import("@/components/tools/engines/JwtDecoderTool").then((m) => m.JwtDecoderTool),
  { loading: LoadingSkeleton }
);
const UuidGeneratorTool = dynamic(
  () => import("@/components/tools/engines/UuidGeneratorTool").then((m) => m.UuidGeneratorTool),
  { loading: LoadingSkeleton }
);
const HashGeneratorTool = dynamic(
  () => import("@/components/tools/engines/HashGeneratorTool").then((m) => m.HashGeneratorTool),
  { loading: LoadingSkeleton }
);
const PasswordGeneratorTool = dynamic(
  () => import("@/components/tools/engines/PasswordGeneratorTool").then((m) => m.PasswordGeneratorTool),
  { loading: LoadingSkeleton }
);
const RegexTesterTool = dynamic(
  () => import("@/components/tools/engines/RegexTesterTool").then((m) => m.RegexTesterTool),
  { loading: LoadingSkeleton }
);
const UnixTimestampTool = dynamic(
  () => import("@/components/tools/engines/UnixTimestampTool").then((m) => m.UnixTimestampTool),
  { loading: LoadingSkeleton }
);
const ColorConverterTool = dynamic(
  () => import("@/components/tools/engines/ColorConverterTool").then((m) => m.ColorConverterTool),
  { loading: LoadingSkeleton }
);
const TextDiffTool = dynamic(
  () => import("@/components/tools/engines/TextDiffTool").then((m) => m.TextDiffTool),
  { loading: LoadingSkeleton }
);
const MarkdownPreviewerTool = dynamic(
  () => import("@/components/tools/engines/MarkdownPreviewerTool").then((m) => m.MarkdownPreviewerTool),
  { loading: LoadingSkeleton }
);

export function ToolRenderer({ tool }: { tool: ToolDefinition }) {
  useEffect(() => {
    trackEvent("tool_opened", {
      tool_slug: tool.slug,
      tool_category: tool.category,
    });
  }, [tool.slug, tool.category]);

  switch (tool.slug) {
    case "json-formatter":
      return <JsonFormatterTool tool={tool} />;
    case "json-validator":
      return <JsonValidatorTool tool={tool} />;
    case "json-minifier":
      return <JsonMinifierTool tool={tool} />;
    case "json-to-xml":
      return <JsonToXmlTool tool={tool} />;
    case "json-to-csv":
      return <JsonToCsvTool tool={tool} />;
    case "json-to-yaml":
      return <JsonToYamlTool tool={tool} />;
    case "xml-formatter":
      return <XmlFormatterTool tool={tool} />;
    case "html-formatter":
      return <HtmlFormatterTool tool={tool} />;
    case "css-formatter":
      return <CssFormatterTool tool={tool} />;
    case "javascript-formatter":
      return <JsFormatterTool tool={tool} />;
    case "sql-formatter":
      return <SqlFormatterTool tool={tool} />;
    case "html-minifier":
      return <HtmlMinifierTool tool={tool} />;
    case "css-minifier":
      return <CssMinifierTool tool={tool} />;
    case "javascript-minifier":
      return <JsMinifierTool tool={tool} />;
    case "sql-minifier":
      return <SqlMinifierTool tool={tool} />;
    case "base64-encoder":
      return <Base64EncoderTool tool={tool} />;
    case "base64-decoder":
      return <Base64DecoderTool tool={tool} />;
    case "url-encoder":
      return <UrlEncoderTool tool={tool} />;
    case "url-decoder":
      return <UrlDecoderTool tool={tool} />;
    case "jwt-decoder":
      return <JwtDecoderTool tool={tool} />;
    case "html-entity-encoder-decoder":
      return <HtmlEntityTool tool={tool} />;
    case "uuid-generator":
      return <UuidGeneratorTool tool={tool} />;
    case "hash-generator":
      return <HashGeneratorTool tool={tool} />;
    case "password-generator":
      return <PasswordGeneratorTool tool={tool} />;
    case "regex-tester":
      return <RegexTesterTool tool={tool} />;
    case "unix-timestamp-converter":
      return <UnixTimestampTool tool={tool} />;
    case "color-converter":
      return <ColorConverterTool tool={tool} />;
    case "text-diff-checker":
      return <TextDiffTool tool={tool} />;
    case "markdown-previewer":
      return <MarkdownPreviewerTool tool={tool} />;
    case "yaml-validator":
      return <YamlValidatorTool tool={tool} />;
    default:
      return null;
  }
}
