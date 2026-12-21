function sortJsonKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortJsonKeys);
  }
  if (value !== null && typeof value === "object") {
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      sorted[key] = sortJsonKeys((value as Record<string, unknown>)[key]);
    }
    return sorted;
  }
  return value;
}

export function extractJsonError(err: unknown, input: string): string {
  const msg = err instanceof Error ? err.message : "Invalid JSON";
  const posMatch = msg.match(/position\s+(\d+)/i);
  if (posMatch) {
    const pos = Number(posMatch[1]);
    const before = input.slice(0, pos);
    const lines = before.split("\n");
    const line = lines.length;
    const col = lines[lines.length - 1].length + 1;
    return `${msg} (Line ${line}, Column ${col})`;
  }
  return msg;
}

export function formatJson(
  input: string,
  indent: number | "\t" = 2,
  sortKeys = false
): { output: string; error?: string } {
  if (!input.trim()) return { output: "", error: "Please enter JSON to format." };
  try {
    const parsed = JSON.parse(input);
    const target = sortKeys ? sortJsonKeys(parsed) : parsed;
    return { output: JSON.stringify(target, null, indent) };
  } catch (err) {
    return { output: "", error: extractJsonError(err, input) };
  }
}

export function validateJson(input: string): {
  valid: boolean;
  message: string;
  stats?: { type: string; keys: number; depth: number };
} {
  if (!input.trim()) {
    return { valid: false, message: "Input is empty. Paste JSON to validate." };
  }
  try {
    const parsed = JSON.parse(input);
    let keys = 0;
    const getDepth = (val: unknown): number => {
      if (Array.isArray(val)) {
        return val.length ? 1 + Math.max(...val.map(getDepth)) : 1;
      }
      if (val !== null && typeof val === "object") {
        const entries = Object.values(val as Record<string, unknown>);
        keys += entries.length;
        return entries.length ? 1 + Math.max(...entries.map(getDepth)) : 1;
      }
      return 0;
    };
    const depth = getDepth(parsed);
    const type = Array.isArray(parsed) ? "Array" : typeof parsed;
    return {
      valid: true,
      message: "Valid JSON (RFC 8259 compliant).",
      stats: { type, keys, depth },
    };
  } catch (err) {
    return { valid: false, message: extractJsonError(err, input) };
  }
}

export function minifyJson(input: string): { output: string; error?: string } {
  if (!input.trim()) return { output: "", error: "Please enter JSON to minify." };
  try {
    const parsed = JSON.parse(input);
    return { output: JSON.stringify(parsed) };
  } catch (err) {
    return { output: "", error: extractJsonError(err, input) };
  }
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function sanitizeTagName(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9_.-]/g, "_");
  return /^[a-zA-Z_]/.test(cleaned) ? cleaned : `item_${cleaned}`;
}

function toXmlNode(key: string, value: unknown, indentLevel: number): string {
  const pad = "  ".repeat(indentLevel);
  const tag = sanitizeTagName(key);
  if (value === null || value === undefined) {
    return `${pad}<${tag} />`;
  }
  if (Array.isArray(value)) {
    return value.map((item) => toXmlNode(tag, item, indentLevel)).join("\n");
  }
  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return `${pad}<${tag} />`;
    const children = entries
      .map(([k, v]) => toXmlNode(k, v, indentLevel + 1))
      .join("\n");
    return `${pad}<${tag}>\n${children}\n${pad}</${tag}>`;
  }
  return `${pad}<${tag}>${escapeXml(String(value))}</${tag}>`;
}

export function jsonToXml(
  input: string,
  rootName = "root"
): { output: string; error?: string } {
  if (!input.trim()) return { output: "", error: "Please enter JSON to convert." };
  try {
    const parsed = JSON.parse(input);
    const root = sanitizeTagName(rootName || "root");
    const body = Array.isArray(parsed)
      ? parsed.map((item) => toXmlNode("item", item, 1)).join("\n")
      : typeof parsed === "object" && parsed !== null
      ? Object.entries(parsed as Record<string, unknown>)
          .map(([k, v]) => toXmlNode(k, v, 1))
          .join("\n")
      : `  ${escapeXml(String(parsed))}`;
    return {
      output: `<?xml version="1.0" encoding="UTF-8"?>\n<${root}>\n${body}\n</${root}>`,
    };
  } catch (err) {
    return { output: "", error: extractJsonError(err, input) };
  }
}

function flattenObject(
  obj: Record<string, unknown>,
  prefix = "",
  res: Record<string, string> = {}
): Record<string, string> {
  for (const [key, val] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (val !== null && typeof val === "object" && !Array.isArray(val)) {
      flattenObject(val as Record<string, unknown>, fullKey, res);
    } else if (Array.isArray(val)) {
      res[fullKey] = JSON.stringify(val);
    } else {
      res[fullKey] = val === null || val === undefined ? "" : String(val);
    }
  }
  return res;
}

function escapeCsvCell(value: string, delimiter: string): string {
  if (
    value.includes(delimiter) ||
    value.includes('"') ||
    value.includes("\n") ||
    value.includes("\r")
  ) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function jsonToCsv(
  input: string,
  delimiter = ",",
  includeHeader = true
): { output: string; error?: string } {
  if (!input.trim()) return { output: "", error: "Please enter a JSON array or object." };
  try {
    const parsed = JSON.parse(input);
    const rowsRaw = Array.isArray(parsed) ? parsed : [parsed];
    if (rowsRaw.length === 0) return { output: "", error: "JSON array is empty." };

    const flatRows = rowsRaw.map((row) =>
      row !== null && typeof row === "object" && !Array.isArray(row)
        ? flattenObject(row as Record<string, unknown>)
        : { value: String(row ?? "") }
    );

    const headers: string[] = [];
    const headerSet = new Set<string>();
    for (const row of flatRows) {
      for (const key of Object.keys(row)) {
        if (!headerSet.has(key)) {
          headerSet.add(key);
          headers.push(key);
        }
      }
    }

    const lines: string[] = [];
    if (includeHeader) {
      lines.push(headers.map((h) => escapeCsvCell(h, delimiter)).join(delimiter));
    }
    for (const row of flatRows) {
      lines.push(
        headers.map((h) => escapeCsvCell(row[h] ?? "", delimiter)).join(delimiter)
      );
    }
    return { output: lines.join("\n") };
  } catch (err) {
    return { output: "", error: extractJsonError(err, input) };
  }
}

export async function jsonToYaml(
  input: string,
  indent = 2
): Promise<{ output: string; error?: string }> {
  if (!input.trim()) return { output: "", error: "Please enter JSON to convert." };
  try {
    const parsed = JSON.parse(input);
    const yaml = await import("js-yaml");
    return { output: yaml.dump(parsed, { indent, noRefs: true }) };
  } catch (err) {
    return { output: "", error: extractJsonError(err, input) };
  }
}
