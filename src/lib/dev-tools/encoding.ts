export function encodeBase64(
  input: string,
  urlSafe = false
): { output: string; error?: string } {
  if (!input) return { output: "", error: "Please enter text to encode." };
  try {
    const bytes = new TextEncoder().encode(input);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    let encoded = btoa(binary);
    if (urlSafe) {
      encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    return { output: encoded };
  } catch (err) {
    return {
      output: "",
      error: err instanceof Error ? err.message : "Failed to encode Base64.",
    };
  }
}

export function decodeBase64(input: string): { output: string; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) return { output: "", error: "Please enter a Base64 string to decode." };
  try {
    let normalized = trimmed.replace(/-/g, "+").replace(/_/g, "/").replace(/\s+/g, "");
    while (normalized.length % 4 !== 0) {
      normalized += "=";
    }
    const binary = atob(normalized);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return { output: new TextDecoder().decode(bytes) };
  } catch {
    return {
      output: "",
      error: "Invalid Base64 input. Verify the string contains valid Base64 characters.",
    };
  }
}

export function encodeUrl(
  input: string,
  mode: "component" | "uri" = "component"
): { output: string; error?: string } {
  if (!input) return { output: "", error: "Please enter text or a URL to encode." };
  try {
    return {
      output: mode === "component" ? encodeURIComponent(input) : encodeURI(input),
    };
  } catch (err) {
    return {
      output: "",
      error: err instanceof Error ? err.message : "Failed to encode URL.",
    };
  }
}

export function decodeUrl(
  input: string,
  plusAsSpace = true
): { output: string; error?: string } {
  if (!input) return { output: "", error: "Please enter an encoded URL to decode." };
  try {
    const prepared = plusAsSpace ? input.replace(/\+/g, " ") : input;
    return { output: decodeURIComponent(prepared) };
  } catch {
    return {
      output: "",
      error: "Malformed percent-encoding sequence (e.g. incomplete %XX).",
    };
  }
}

export function encodeHtmlEntities(input: string): { output: string; error?: string } {
  if (!input) return { output: "", error: "Please enter text to encode." };
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return { output: input.replace(/[&<>"']/g, (m) => map[m]) };
}

export function decodeHtmlEntities(input: string): { output: string; error?: string } {
  if (!input) return { output: "", error: "Please enter HTML entities to decode." };
  const named: Record<string, string> = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&apos;": "'",
    "&nbsp;": "\u00A0",
  };
  const decoded = input
    .replace(/&(amp|lt|gt|quot|apos|nbsp|#39);/gi, (m) => named[m.toLowerCase()] ?? m)
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16))
    );
  return { output: decoded };
}

export interface DecodedJwt {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  isExpired?: boolean;
  expiresAt?: string;
  issuedAt?: string;
}

export function decodeJwt(token: string): { data?: DecodedJwt; error?: string } {
  const cleaned = token.trim();
  if (!cleaned) return { error: "Please paste a JWT token." };
  const parts = cleaned.split(".");
  if (parts.length !== 3) {
    return {
      error: "Invalid JWT format. A JWT must have 3 dot-separated parts (header.payload.signature).",
    };
  }
  const h = decodeBase64(parts[0]);
  const p = decodeBase64(parts[1]);
  if (h.error || p.error) {
    return { error: "Failed to Base64Url-decode JWT header or payload." };
  }
  try {
    const header = JSON.parse(h.output) as Record<string, unknown>;
    const payload = JSON.parse(p.output) as Record<string, unknown>;
    const exp = typeof payload.exp === "number" ? payload.exp : undefined;
    const iat = typeof payload.iat === "number" ? payload.iat : undefined;
    return {
      data: {
        header,
        payload,
        signature: parts[2],
        isExpired: exp !== undefined ? Date.now() / 1000 > exp : undefined,
        expiresAt: exp !== undefined ? new Date(exp * 1000).toISOString() : undefined,
        issuedAt: iat !== undefined ? new Date(iat * 1000).toISOString() : undefined,
      },
    };
  } catch {
    return { error: "JWT header or payload is not valid JSON." };
  }
}
