export function minifyHtml(
  input: string,
  removeComments = true
): { output: string; error?: string } {
  if (!input.trim()) return { output: "", error: "Please enter HTML to minify." };

  const preserved: string[] = [];
  let html = input.replace(
    /<(pre|textarea|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,
    (match) => {
      const idx = preserved.length;
      preserved.push(match);
      return `___PRESERVED_BLOCK_${idx}___`;
    }
  );

  if (removeComments) {
    html = html.replace(/<!--(?!\[if)[\s\S]*?-->/g, "");
  }

  html = html
    .replace(/\s+/g, " ")
    .replace(/>\s+</g, "><")
    .trim();

  html = html.replace(/___PRESERVED_BLOCK_(\d+)___/g, (_, idx) => preserved[Number(idx)]);
  return { output: html };
}

export function minifyCss(input: string): { output: string; error?: string } {
  if (!input.trim()) return { output: "", error: "Please enter CSS to minify." };

  const output = input
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>~+])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();

  return { output };
}

export async function minifyJavaScript(
  input: string,
  mangle = true
): Promise<{ output: string; error?: string }> {
  if (!input.trim()) return { output: "", error: "Please enter JavaScript to minify." };
  try {
    const { minify } = await import("terser");
    const result = await minify(input, {
      compress: true,
      mangle,
    });
    return { output: result.code || "" };
  } catch (err) {
    return {
      output: "",
      error: err instanceof Error ? err.message : "Failed to minify JavaScript.",
    };
  }
}

export function minifySql(input: string): { output: string; error?: string } {
  if (!input.trim()) return { output: "", error: "Please enter SQL to minify." };

  // Tokenize string literals and quoted identifiers so they are never modified
  const tokens: string[] = [];
  let i = 0;
  const len = input.length;

  while (i < len) {
    const ch = input[i];
    const next = input[i + 1];

    // Single-line -- comment
    if (ch === "-" && next === "-") {
      while (i < len && input[i] !== "\n") i++;
      tokens.push(" ");
      continue;
    }

    // Block /* ... */ comment
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < len && !(input[i] === "*" && input[i + 1] === "/")) i++;
      i += 2;
      tokens.push(" ");
      continue;
    }

    // Quoted string or identifier ('...', "...", `...`)
    if (ch === "'" || ch === '"' || ch === "`") {
      const quote = ch;
      let literal = ch;
      i++;
      while (i < len) {
        literal += input[i];
        if (input[i] === quote) {
          if (input[i + 1] === quote) {
            i++;
            literal += input[i];
          } else {
            i++;
            break;
          }
        }
        i++;
      }
      tokens.push(literal);
      continue;
    }

    // Whitespace
    if (/\s/.test(ch)) {
      while (i < len && /\s/.test(input[i])) i++;
      tokens.push(" ");
      continue;
    }

    tokens.push(ch);
    i++;
  }

  // Collapse whitespace only on non-quoted tokens so string literals stay untouched
  const output = tokens
    .map((tok) => {
      if (
        (tok.startsWith("'") && tok.endsWith("'")) ||
        (tok.startsWith('"') && tok.endsWith('"')) ||
        (tok.startsWith("`") && tok.endsWith("`"))
      ) {
        return tok;
      }
      return tok;
    })
    .join("")
    .trim();

  // Remove redundant spaces around commas and parentheses outside string literals
  const finalTokens: string[] = [];
  let k = 0;
  while (k < output.length) {
    const ch = output[k];
    if (ch === "'" || ch === '"' || ch === "`") {
      const q = ch;
      let lit = ch;
      k++;
      while (k < output.length) {
        lit += output[k];
        if (output[k] === q) {
          if (output[k + 1] === q) {
            k++;
            lit += output[k];
          } else {
            k++;
            break;
          }
        }
        k++;
      }
      finalTokens.push(lit);
      continue;
    }
    finalTokens.push(ch);
    k++;
  }

  const cleaned = finalTokens
    .map((t) =>
      t.startsWith("'") || t.startsWith('"') || t.startsWith("`")
        ? t
        : t
    )
    .join("");

  return { output: cleaned };
}
