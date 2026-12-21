export function formatXml(
  input: string,
  indentSize = 2
): { output: string; error?: string } {
  if (!input.trim()) return { output: "", error: "Please enter XML to format." };

  if (typeof DOMParser !== "undefined") {
    const parser = new DOMParser();
    const doc = parser.parseFromString(input, "application/xml");
    const parseError = doc.querySelector("parsererror");
    if (parseError) {
      return {
        output: "",
        error: parseError.textContent?.trim() || "Invalid XML syntax.",
      };
    }
  }

  const indent = " ".repeat(indentSize);
  const reg = /(>)(<)(\/*)/g;
  const xml = input.trim().replace(/>\s+</g, "><").replace(reg, "$1\n$2$3");
  let pad = 0;
  const formatted = xml
    .split("\n")
    .map((line) => {
      let indentChange = 0;
      if (line.match(/.+<\/\w[^>]*>$/)) {
        indentChange = 0;
      } else if (line.match(/^<\/\w/) && pad > 0) {
        pad -= 1;
      } else if (line.match(/^<\w([^>]*[^/])?>.*$/)) {
        indentChange = 1;
      }
      const padded = indent.repeat(pad) + line;
      pad += indentChange;
      return padded;
    })
    .join("\n");

  return { output: formatted };
}

export async function formatHtml(
  input: string,
  indentSize = 2
): Promise<{ output: string; error?: string }> {
  if (!input.trim()) return { output: "", error: "Please enter HTML to format." };
  const beautify = await import("js-beautify");
  return {
    output: beautify.html(input, {
      indent_size: indentSize,
      wrap_line_length: 120,
      preserve_newlines: true,
      max_preserve_newlines: 2,
    }),
  };
}

export async function formatCss(
  input: string,
  indentSize = 2
): Promise<{ output: string; error?: string }> {
  if (!input.trim()) return { output: "", error: "Please enter CSS to format." };
  const beautify = await import("js-beautify");
  return {
    output: beautify.css(input, {
      indent_size: indentSize,
      newline_between_rules: true,
    }),
  };
}

export async function formatJavaScript(
  input: string,
  indentSize = 2
): Promise<{ output: string; error?: string }> {
  if (!input.trim()) return { output: "", error: "Please enter JavaScript to format." };
  const beautify = await import("js-beautify");
  return {
    output: beautify.js(input, {
      indent_size: indentSize,
      space_in_empty_paren: false,
      preserve_newlines: true,
      max_preserve_newlines: 2,
    }),
  };
}

export type SqlDialect = "sql" | "postgresql" | "mysql" | "sqlite" | "tsql";

export async function formatSqlQuery(
  input: string,
  dialect: SqlDialect = "sql",
  keywordCase: "upper" | "lower" | "preserve" = "upper"
): Promise<{ output: string; error?: string }> {
  if (!input.trim()) return { output: "", error: "Please enter a SQL query to format." };
  try {
    const { format } = await import("sql-formatter");
    const output = format(input, {
      language: dialect,
      keywordCase,
      tabWidth: 2,
    });
    return { output };
  } catch (err) {
    return {
      output: "",
      error: err instanceof Error ? err.message : "Failed to format SQL.",
    };
  }
}
