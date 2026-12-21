"use client";

import React, { useState } from "react";
import { ToolDefinition } from "@/config/tools";
import { TwoPaneTool } from "@/components/tools/TwoPaneTool";
import {
  formatJson,
  jsonToCsv,
  jsonToXml,
  jsonToYaml,
  minifyJson,
  validateJson,
} from "@/lib/dev-tools/json";
import {
  formatCss,
  formatHtml,
  formatJavaScript,
  formatSqlQuery,
  formatXml,
  SqlDialect,
} from "@/lib/dev-tools/formatters";
import {
  minifyCss,
  minifyHtml,
  minifyJavaScript,
  minifySql,
} from "@/lib/dev-tools/minifiers";
import {
  decodeBase64,
  decodeHtmlEntities,
  decodeUrl,
  encodeBase64,
  encodeHtmlEntities,
  encodeUrl,
} from "@/lib/dev-tools/encoding";

const SAMPLE_JSON = `{
  "service": "toolvedika-dev",
  "version": "1.0.0",
  "privacy": { "localOnly": true, "uploads": false },
  "tools": ["json-formatter", "sql-formatter", "jwt-decoder"]
}`;

const SAMPLE_JSON_ARRAY = `[
  { "id": 1, "name": "Alice", "role": "Frontend", "location": { "city": "Bengaluru" } },
  { "id": 2, "name": "Bob", "role": "Backend", "location": { "city": "Pune" } }
]`;

export function JsonFormatterTool({ tool }: { tool: ToolDefinition }) {
  const [indent, setIndent] = useState<"2" | "4" | "tab">("2");
  const [sortKeys, setSortKeys] = useState(false);

  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={SAMPLE_JSON}
      inputLabel="Input JSON"
      outputLabel="Formatted JSON"
      acceptFiles=".json,.txt"
      downloadFilename="formatted.json"
      downloadMimeType="application/json"
      actionLabel="Format JSON"
      optionsSlot={
        <>
          <select
            aria-label="Indentation"
            value={indent}
            onChange={(e) => setIndent(e.target.value as "2" | "4" | "tab")}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
          >
            <option value="2">2 Spaces</option>
            <option value="4">4 Spaces</option>
            <option value="tab">Tab</option>
          </select>
          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
              className="rounded border-slate-300"
            />
            Sort Keys
          </label>
        </>
      }
      onProcess={(input) => {
        const res = formatJson(input, indent === "tab" ? "\t" : Number(indent), sortKeys);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "Valid JSON formatted successfully." };
      }}
    />
  );
}

export function JsonValidatorTool({ tool }: { tool: ToolDefinition }) {
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={SAMPLE_JSON}
      inputLabel="JSON to Validate"
      outputLabel="Validation Report"
      acceptFiles=".json,.txt"
      downloadFilename="validation-report.json"
      actionLabel="Validate JSON"
      onProcess={(input) => {
        const res = validateJson(input);
        if (!res.valid) {
          return { output: "", error: res.message };
        }
        return {
          output: JSON.stringify(
            {
              valid: true,
              standard: "RFC 8259",
              ...res.stats,
            },
            null,
            2
          ),
          statusMessage: res.message,
        };
      }}
    />
  );
}

export function JsonMinifierTool({ tool }: { tool: ToolDefinition }) {
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={SAMPLE_JSON}
      inputLabel="Input JSON"
      outputLabel="Minified JSON"
      acceptFiles=".json,.txt"
      downloadFilename="minified.json"
      downloadMimeType="application/json"
      actionLabel="Minify JSON"
      onProcess={(input) => {
        const res = minifyJson(input);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "JSON minified successfully." };
      }}
    />
  );
}

export function JsonToXmlTool({ tool }: { tool: ToolDefinition }) {
  const [rootName, setRootName] = useState("root");
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={SAMPLE_JSON}
      inputLabel="Input JSON"
      outputLabel="XML Output"
      acceptFiles=".json,.txt"
      downloadFilename="converted.xml"
      downloadMimeType="application/xml"
      actionLabel="Convert to XML"
      optionsSlot={
        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
          <span>Root Tag:</span>
          <input
            type="text"
            value={rootName}
            onChange={(e) => setRootName(e.target.value)}
            className="w-24 rounded-lg border border-slate-200 px-2 py-1 text-xs"
          />
        </label>
      }
      onProcess={(input) => {
        const res = jsonToXml(input, rootName);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "Converted JSON to XML." };
      }}
    />
  );
}

export function JsonToCsvTool({ tool }: { tool: ToolDefinition }) {
  const [delimiter, setDelimiter] = useState(",");
  const [includeHeader, setIncludeHeader] = useState(true);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={SAMPLE_JSON_ARRAY}
      inputLabel="Input JSON Array"
      outputLabel="CSV Output"
      acceptFiles=".json,.txt"
      downloadFilename="export.csv"
      downloadMimeType="text/csv;charset=utf-8"
      actionLabel="Convert to CSV"
      optionsSlot={
        <>
          <select
            aria-label="CSV Delimiter"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value={"\t"}>Tab (\t)</option>
          </select>
          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={includeHeader}
              onChange={(e) => setIncludeHeader(e.target.checked)}
            />
            Header Row
          </label>
        </>
      }
      onProcess={(input) => {
        const res = jsonToCsv(input, delimiter, includeHeader);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "Converted JSON to CSV." };
      }}
    />
  );
}

export function JsonToYamlTool({ tool }: { tool: ToolDefinition }) {
  const [indent, setIndent] = useState(2);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={SAMPLE_JSON}
      inputLabel="Input JSON"
      outputLabel="YAML Output"
      acceptFiles=".json,.txt"
      downloadFilename="config.yaml"
      downloadMimeType="text/yaml"
      actionLabel="Convert to YAML"
      optionsSlot={
        <select
          aria-label="YAML Indentation"
          value={indent}
          onChange={(e) => setIndent(Number(e.target.value))}
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
        >
          <option value={2}>2 Spaces</option>
          <option value={4}>4 Spaces</option>
        </select>
      }
      onProcess={async (input) => {
        const res = await jsonToYaml(input, indent);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "Converted JSON to YAML." };
      }}
    />
  );
}

export function XmlFormatterTool({ tool }: { tool: ToolDefinition }) {
  const [indent, setIndent] = useState(2);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`<project><name>ToolVedika</name><tools><tool id="1">XML Formatter</tool></tools></project>`}
      inputLabel="Input XML"
      outputLabel="Formatted XML"
      acceptFiles=".xml,.svg,.txt"
      downloadFilename="formatted.xml"
      downloadMimeType="application/xml"
      actionLabel="Format XML"
      optionsSlot={
        <select
          aria-label="Indentation"
          value={indent}
          onChange={(e) => setIndent(Number(e.target.value))}
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
        >
          <option value={2}>2 Spaces</option>
          <option value={4}>4 Spaces</option>
        </select>
      }
      onProcess={(input) => {
        const res = formatXml(input, indent);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "XML formatted and validated." };
      }}
    />
  );
}

export function HtmlFormatterTool({ tool }: { tool: ToolDefinition }) {
  const [indent, setIndent] = useState(2);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`<!DOCTYPE html><html><head><title>ToolVedika</title></head><body><main><h1>Hello World</h1><p>Clean HTML.</p></main></body></html>`}
      inputLabel="Input HTML"
      outputLabel="Formatted HTML"
      acceptFiles=".html,.htm,.txt"
      downloadFilename="formatted.html"
      downloadMimeType="text/html"
      actionLabel="Format HTML"
      optionsSlot={
        <select
          aria-label="Indentation"
          value={indent}
          onChange={(e) => setIndent(Number(e.target.value))}
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
        >
          <option value={2}>2 Spaces</option>
          <option value={4}>4 Spaces</option>
        </select>
      }
      onProcess={async (input) => {
        const res = await formatHtml(input, indent);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "HTML formatted successfully." };
      }}
    />
  );
}

export function CssFormatterTool({ tool }: { tool: ToolDefinition }) {
  const [indent, setIndent] = useState(2);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`.card{display:flex;gap:12px;padding:16px;background:#fff;border-radius:12px}@media(max-width:640px){.card{flex-direction:column}}`}
      inputLabel="Input CSS"
      outputLabel="Formatted CSS"
      acceptFiles=".css,.scss,.txt"
      downloadFilename="formatted.css"
      downloadMimeType="text/css"
      actionLabel="Format CSS"
      optionsSlot={
        <select
          aria-label="Indentation"
          value={indent}
          onChange={(e) => setIndent(Number(e.target.value))}
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
        >
          <option value={2}>2 Spaces</option>
          <option value={4}>4 Spaces</option>
        </select>
      }
      onProcess={async (input) => {
        const res = await formatCss(input, indent);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "CSS formatted successfully." };
      }}
    />
  );
}

export function JsFormatterTool({ tool }: { tool: ToolDefinition }) {
  const [indent, setIndent] = useState(2);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`function greet(name){const msg="Hello, "+name;return{msg,timestamp:Date.now()}}`}
      inputLabel="Input JavaScript"
      outputLabel="Formatted JavaScript"
      acceptFiles=".js,.mjs,.ts,.txt"
      downloadFilename="formatted.js"
      downloadMimeType="application/javascript"
      actionLabel="Format JavaScript"
      optionsSlot={
        <select
          aria-label="Indentation"
          value={indent}
          onChange={(e) => setIndent(Number(e.target.value))}
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
        >
          <option value={2}>2 Spaces</option>
          <option value={4}>4 Spaces</option>
        </select>
      }
      onProcess={async (input) => {
        const res = await formatJavaScript(input, indent);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "JavaScript formatted successfully." };
      }}
    />
  );
}

export function SqlFormatterTool({ tool }: { tool: ToolDefinition }) {
  const [dialect, setDialect] = useState<SqlDialect>("sql");
  const [keywordCase, setKeywordCase] = useState<"upper" | "lower">("upper");
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`select u.id, u.email, count(o.id) as total_orders from users u left join orders o on o.user_id = u.id where u.active = 1 group by u.id, u.email order by total_orders desc limit 20;`}
      inputLabel="Input SQL"
      outputLabel="Formatted SQL"
      acceptFiles=".sql,.txt"
      downloadFilename="formatted.sql"
      actionLabel="Format SQL"
      optionsSlot={
        <>
          <select
            aria-label="SQL Dialect"
            value={dialect}
            onChange={(e) => setDialect(e.target.value as SqlDialect)}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
          >
            <option value="sql">Standard SQL</option>
            <option value="postgresql">PostgreSQL</option>
            <option value="mysql">MySQL</option>
            <option value="sqlite">SQLite</option>
            <option value="tsql">T-SQL</option>
          </select>
          <select
            aria-label="Keyword Case"
            value={keywordCase}
            onChange={(e) => setKeywordCase(e.target.value as "upper" | "lower")}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
          >
            <option value="upper">UPPERCASE</option>
            <option value="lower">lowercase</option>
          </select>
        </>
      }
      onProcess={async (input) => {
        const res = await formatSqlQuery(input, dialect, keywordCase);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "SQL formatted successfully." };
      }}
    />
  );
}

export function HtmlMinifierTool({ tool }: { tool: ToolDefinition }) {
  const [removeComments, setRemoveComments] = useState(true);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`<!DOCTYPE html>\n<!-- Main page -->\n<html lang="en">\n  <body>\n    <h1>ToolVedika</h1>\n    <p>Fast browser tools.</p>\n  </body>\n</html>`}
      inputLabel="Input HTML"
      outputLabel="Minified HTML"
      acceptFiles=".html,.htm,.txt"
      downloadFilename="minified.html"
      downloadMimeType="text/html"
      actionLabel="Minify HTML"
      optionsSlot={
        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={removeComments}
            onChange={(e) => setRemoveComments(e.target.checked)}
          />
          Strip Comments
        </label>
      }
      onProcess={(input) => {
        const res = minifyHtml(input, removeComments);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "HTML minified successfully." };
      }}
    />
  );
}

export function CssMinifierTool({ tool }: { tool: ToolDefinition }) {
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`/* Primary card */\n.card {\n  display: flex;\n  padding: 16px;\n  color: #0f172a;\n}`}
      inputLabel="Input CSS"
      outputLabel="Minified CSS"
      acceptFiles=".css,.txt"
      downloadFilename="minified.css"
      downloadMimeType="text/css"
      actionLabel="Minify CSS"
      onProcess={(input) => {
        const res = minifyCss(input);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "CSS minified successfully." };
      }}
    />
  );
}

export function JsMinifierTool({ tool }: { tool: ToolDefinition }) {
  const [mangle, setMangle] = useState(true);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`function calculateTotal(items) {\n  // Sum line items\n  return items.reduce((sum, item) => sum + item.price * item.qty, 0);\n}`}
      inputLabel="Input JavaScript"
      outputLabel="Minified JavaScript"
      acceptFiles=".js,.mjs,.txt"
      downloadFilename="minified.min.js"
      downloadMimeType="application/javascript"
      actionLabel="Minify JavaScript"
      optionsSlot={
        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={mangle}
            onChange={(e) => setMangle(e.target.checked)}
          />
          Mangle Names
        </label>
      }
      onProcess={async (input) => {
        const res = await minifyJavaScript(input, mangle);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "JavaScript minified with Terser." };
      }}
    />
  );
}

export function SqlMinifierTool({ tool }: { tool: ToolDefinition }) {
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`-- Active users report\nSELECT id, email\nFROM users\nWHERE status = 'active'\nORDER BY created_at DESC;`}
      inputLabel="Input SQL"
      outputLabel="Minified SQL"
      acceptFiles=".sql,.txt"
      downloadFilename="minified.sql"
      actionLabel="Minify SQL"
      onProcess={(input) => {
        const res = minifySql(input);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "SQL minified successfully." };
      }}
    />
  );
}

export function Base64EncoderTool({ tool }: { tool: ToolDefinition }) {
  const [urlSafe, setUrlSafe] = useState(false);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`{"user":"toolvedika","role":"developer","active":true}`}
      inputLabel="Plain Text"
      outputLabel="Base64 Output"
      acceptFiles=".txt,.json,.xml,.csv"
      downloadFilename="encoded-base64.txt"
      actionLabel="Encode to Base64"
      optionsSlot={
        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={urlSafe}
            onChange={(e) => setUrlSafe(e.target.checked)}
          />
          URL-Safe (- and _)
        </label>
      }
      onProcess={(input) => {
        const res = encodeBase64(input, urlSafe);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "Encoded to Base64." };
      }}
    />
  );
}

export function Base64DecoderTool({ tool }: { tool: ToolDefinition }) {
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`eyJ1c2VyIjoidG9vbHZlZGlrYSIsInJvbGUiOiJkZXZlbG9wZXIiLCJhY3RpdmUiOnRydWV9`}
      inputLabel="Base64 Input"
      outputLabel="Decoded Text"
      acceptFiles=".txt"
      downloadFilename="decoded.txt"
      actionLabel="Decode Base64"
      onProcess={(input) => {
        const res = decodeBase64(input);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "Decoded Base64 to UTF-8 text." };
      }}
    />
  );
}

export function UrlEncoderTool({ tool }: { tool: ToolDefinition }) {
  const [mode, setMode] = useState<"component" | "uri">("component");
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`https://dev.toolvedika.com/regex-tester?q=hello world&tag=a+b`}
      inputLabel="Input Text / URL"
      outputLabel="Percent-Encoded Output"
      downloadFilename="url-encoded.txt"
      actionLabel="Encode URL"
      optionsSlot={
        <select
          aria-label="Encoding Mode"
          value={mode}
          onChange={(e) => setMode(e.target.value as "component" | "uri")}
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium"
        >
          <option value="component">encodeURIComponent</option>
          <option value="uri">encodeURI</option>
        </select>
      }
      onProcess={(input) => {
        const res = encodeUrl(input, mode);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "URL encoded successfully." };
      }}
    />
  );
}

export function UrlDecoderTool({ tool }: { tool: ToolDefinition }) {
  const [plusAsSpace, setPlusAsSpace] = useState(true);
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`https%3A%2F%2Fdev.toolvedika.com%2Fregex-tester%3Fq%3Dhello+world%26tag%3Da%2Bb`}
      inputLabel="Encoded URL"
      outputLabel="Decoded Output"
      downloadFilename="url-decoded.txt"
      actionLabel="Decode URL"
      optionsSlot={
        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={plusAsSpace}
            onChange={(e) => setPlusAsSpace(e.target.checked)}
          />
          Convert + to Space
        </label>
      }
      onProcess={(input) => {
        const res = decodeUrl(input, plusAsSpace);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "URL decoded successfully." };
      }}
    />
  );
}

export function HtmlEntityTool({ tool }: { tool: ToolDefinition }) {
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`<div class="alert">Tom & Jerry's "Guide"</div>`}
      inputLabel="Input Text / Entities"
      outputLabel="Converted Output"
      acceptFiles=".html,.txt"
      downloadFilename="entities.txt"
      actionLabel="Encode Entities"
      secondaryActionLabel="Decode Entities"
      onProcess={(input) => {
        const res = encodeHtmlEntities(input);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "HTML entities encoded." };
      }}
      onSecondaryProcess={(input) => {
        const res = decodeHtmlEntities(input);
        return res.error
          ? { output: "", error: res.error }
          : { output: res.output, statusMessage: "HTML entities decoded." };
      }}
    />
  );
}

export function YamlValidatorTool({ tool }: { tool: ToolDefinition }) {
  return (
    <TwoPaneTool
      tool={tool}
      sampleInput={`name: toolvedika-dev\nversion: 1.0.0\nservices:\n  - name: web\n    port: 3000\n    env:\n      NODE_ENV: production`}
      inputLabel="Input YAML"
      outputLabel="Parsed JSON Equivalent"
      acceptFiles=".yaml,.yml,.txt"
      downloadFilename="parsed.json"
      downloadMimeType="application/json"
      actionLabel="Validate YAML"
      onProcess={async (input) => {
        if (!input.trim()) {
          return { output: "", error: "Please enter YAML to validate." };
        }
        try {
          const yaml = await import("js-yaml");
          const parsed = yaml.load(input);
          return {
            output: JSON.stringify(parsed, null, 2),
            statusMessage: "Valid YAML syntax.",
          };
        } catch (err) {
          return {
            output: "",
            error: err instanceof Error ? err.message : "Invalid YAML syntax.",
          };
        }
      }}
    />
  );
}
