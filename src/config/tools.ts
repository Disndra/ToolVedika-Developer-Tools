export type ToolCategory =
  | "json"
  | "code-formatting"
  | "minification"
  | "encoding"
  | "generators"
  | "utilities";

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolSEO {
  title: string;
  description: string;
  keywords: string[];
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortDescription: string;
  category: ToolCategory;
  icon: string;
  badge?: "Popular" | "New" | "Essential";
  relatedSlugs: string[];
  howTo: string[];
  faqs: ToolFAQ[];
  seo: ToolSEO;
}

export const CATEGORY_LABELS: Record<
  ToolCategory,
  { label: string; description: string }
> = {
  json: {
    label: "JSON Tools",
    description: "Format, validate, minify, and convert JSON to XML, CSV, or YAML.",
  },
  "code-formatting": {
    label: "Code Formatting",
    description: "Beautify and indent XML, HTML, CSS, JavaScript, and SQL queries.",
  },
  minification: {
    label: "Code Minification",
    description: "Compress HTML, CSS, JavaScript, and SQL for faster delivery.",
  },
  encoding: {
    label: "Encoding & Decoding",
    description: "Encode and decode Base64, URLs, HTML entities, and inspect JWTs.",
  },
  generators: {
    label: "Generators",
    description: "Generate v4 UUIDs, cryptographic hashes, and strong passwords.",
  },
  utilities: {
    label: "Developer Utilities",
    description: "Test regex, convert timestamps and colors, diff text, preview Markdown & validate YAML.",
  },
};

export const TOOLS: ToolDefinition[] = [
  // 1. JSON Formatter and Beautifier
  {
    slug: "json-formatter",
    name: "JSON Formatter & Beautifier",
    shortDescription:
      "Format, indent, and beautify raw or minified JSON with instant syntax validation.",
    category: "json",
    icon: "Braces",
    badge: "Popular",
    relatedSlugs: ["json-validator", "json-minifier", "json-to-yaml", "json-to-csv"],
    howTo: [
      "Paste raw or minified JSON into the left editor, or upload a .json file.",
      "Choose your preferred indentation (2 spaces, 4 spaces, or tabs) and optional key sorting.",
      "Click Format JSON to beautify and validate your payload, then copy or download the result.",
    ],
    faqs: [
      {
        question: "Is my JSON data sent to any server?",
        answer:
          "No. All JSON parsing and formatting happens locally inside your browser using JavaScript. Nothing is uploaded or stored.",
      },
      {
        question: "Can I sort object keys alphabetically?",
        answer:
          "Yes. Enable the Sort Keys option to recursively sort all JSON object keys alphabetically.",
      },
    ],
    seo: {
      title: "JSON Formatter & Validator Online – Free JSON Beautifier",
      description:
        "Format, indent, and beautify JSON online for free. Validate syntax, sort keys, and inspect line numbers locally in your browser with zero uploads.",
      keywords: ["json formatter", "json beautifier", "format json online", "pretty print json"],
    },
  },
  // 2. JSON Validator
  {
    slug: "json-validator",
    name: "JSON Validator",
    shortDescription:
      "Validate JSON syntax and pinpoint exact line and column numbers for errors.",
    category: "json",
    icon: "CheckCircle2",
    badge: "Popular",
    relatedSlugs: ["json-formatter", "json-minifier", "yaml-validator"],
    howTo: [
      "Paste or upload your JSON payload into the input editor.",
      "Click Validate JSON to check strict RFC 8259 compliance.",
      "Inspect any reported line/column error details or view structural summary stats.",
    ],
    faqs: [
      {
        question: "What JSON errors does this validator catch?",
        answer:
          "It catches trailing commas, single-quoted keys or strings, unquoted keys, missing brackets, and invalid escape sequences with line/column hints.",
      },
      {
        question: "Does it support large JSON payloads?",
        answer:
          "Yes, validation runs directly in your browser's V8/SpiderMonkey engine and handles multi-megabyte JSON files quickly.",
      },
    ],
    seo: {
      title: "JSON Validator Online – Check & Lint JSON Syntax Free",
      description:
        "Validate JSON syntax online with detailed line and column error reporting. Fast, free, and 100% private client-side JSON linter.",
      keywords: ["json validator", "json lint", "validate json online", "check json syntax"],
    },
  },
  // 3. JSON Minifier
  {
    slug: "json-minifier",
    name: "JSON Minifier",
    shortDescription:
      "Strip whitespace and newlines from JSON to produce the smallest valid payload.",
    category: "json",
    icon: "Minimize2",
    relatedSlugs: ["json-formatter", "json-validator", "javascript-minifier"],
    howTo: [
      "Paste formatted JSON into the input editor or load a .json file.",
      "Click Minify JSON to remove all unnecessary whitespace and line breaks.",
      "Review the byte savings and copy or download the minified output.",
    ],
    faqs: [
      {
        question: "Does minifying JSON change my data?",
        answer:
          "No. Only whitespace outside string literals is removed, preserving every key, value, array, and nested structure identically.",
      },
    ],
    seo: {
      title: "JSON Minifier Online – Compress & Compact JSON Free",
      description:
        "Minify JSON online by removing whitespace and line breaks. Reduce API payload size instantly in your browser.",
      keywords: ["json minifier", "minify json", "compress json", "compact json"],
    },
  },
  // 4. JSON to XML Converter
  {
    slug: "json-to-xml",
    name: "JSON to XML Converter",
    shortDescription:
      "Convert JSON objects and arrays into clean, properly indented XML documents.",
    category: "json",
    icon: "FileCode2",
    relatedSlugs: ["xml-formatter", "json-formatter", "json-to-csv", "json-to-yaml"],
    howTo: [
      "Paste valid JSON into the input panel.",
      "Optionally customize the root element tag name.",
      "Click Convert to XML and copy or download the generated .xml file.",
    ],
    faqs: [
      {
        question: "How are JSON arrays represented in XML?",
        answer:
          "Array items are wrapped in clean repeating <item> or parent-derived XML tags with proper XML entity escaping.",
      },
    ],
    seo: {
      title: "JSON to XML Converter Online – Free Browser Tool",
      description:
        "Convert JSON payloads into well-formed, indented XML documents locally in your browser. Free, fast, and secure.",
      keywords: ["json to xml", "convert json to xml", "json xml converter"],
    },
  },
  // 5. JSON to CSV Converter
  {
    slug: "json-to-csv",
    name: "JSON to CSV Converter",
    shortDescription:
      "Flatten JSON arrays of objects into RFC-compliant CSV spreadsheets.",
    category: "json",
    icon: "Table",
    badge: "Popular",
    relatedSlugs: ["json-formatter", "json-to-xml", "json-to-yaml"],
    howTo: [
      "Paste a JSON array of objects (or a single object) into the editor.",
      "Choose your delimiter (comma, semicolon, or tab) and header option.",
      "Click Convert to CSV and download the .csv file for Excel or Google Sheets.",
    ],
    faqs: [
      {
        question: "How are nested objects handled in CSV?",
        answer:
          "Nested objects are automatically flattened using dot-notation column headers (e.g. user.address.city) so no data is lost.",
      },
    ],
    seo: {
      title: "JSON to CSV Converter Online – Export JSON to Excel CSV",
      description:
        "Convert JSON arrays and nested objects into clean CSV files in your browser. Supports custom delimiters and instant .csv download.",
      keywords: ["json to csv", "convert json to csv", "json csv exporter"],
    },
  },
  // 6. JSON to YAML Converter
  {
    slug: "json-to-yaml",
    name: "JSON to YAML Converter",
    shortDescription:
      "Transform JSON configuration and payloads into clean, readable YAML.",
    category: "json",
    icon: "FileJson",
    relatedSlugs: ["yaml-validator", "json-formatter", "json-to-xml"],
    howTo: [
      "Paste valid JSON into the input editor.",
      "Select your preferred YAML indentation width.",
      "Click Convert to YAML and copy or download the .yaml output.",
    ],
    faqs: [
      {
        question: "Is the generated YAML compatible with Kubernetes and Docker Compose?",
        answer:
          "Yes, it outputs standard YAML 1.2 compatible with Kubernetes manifests, GitHub Actions, Docker Compose, and Ansible.",
      },
    ],
    seo: {
      title: "JSON to YAML Converter Online – Free YAML Generator",
      description:
        "Convert JSON to clean YAML online for Kubernetes, CI/CD pipelines, and config files. 100% client-side and private.",
      keywords: ["json to yaml", "convert json to yaml", "json yaml converter"],
    },
  },
  // 7. XML Formatter
  {
    slug: "xml-formatter",
    name: "XML Formatter",
    shortDescription:
      "Beautify, indent, and validate XML markup with clear syntax error messages.",
    category: "code-formatting",
    icon: "Code2",
    relatedSlugs: ["json-to-xml", "html-formatter", "json-formatter"],
    howTo: [
      "Paste raw or single-line XML into the input editor.",
      "Select indentation size (2 or 4 spaces).",
      "Click Format XML to pretty-print and verify well-formedness.",
    ],
    faqs: [
      {
        question: "Does it validate mismatched XML tags?",
        answer:
          "Yes. It uses the browser's native DOMParser to detect unclosed or mismatched XML tags before formatting.",
      },
    ],
    seo: {
      title: "XML Formatter & Beautifier Online – Pretty Print XML",
      description:
        "Format and validate XML documents online with configurable indentation. Fast, free, and processed locally in your browser.",
      keywords: ["xml formatter", "xml beautifier", "pretty print xml", "format xml online"],
    },
  },
  // 8. HTML Formatter
  {
    slug: "html-formatter",
    name: "HTML Formatter",
    shortDescription:
      "Beautify messy or minified HTML into clean, properly nested markup.",
    category: "code-formatting",
    icon: "FileCode",
    relatedSlugs: ["html-minifier", "css-formatter", "javascript-formatter"],
    howTo: [
      "Paste your HTML snippet or full document into the input editor.",
      "Choose your indentation width.",
      "Click Format HTML to beautify tags, attributes, and embedded blocks.",
    ],
    faqs: [
      {
        question: "Does the HTML formatter execute scripts in my HTML?",
        answer:
          "No. The formatter treats your HTML strictly as text and never renders or executes scripts.",
      },
    ],
    seo: {
      title: "HTML Formatter & Beautifier Online – Clean HTML Code",
      description:
        "Beautify and indent HTML code online. Turn minified or messy HTML into clean, readable markup locally in your browser.",
      keywords: ["html formatter", "html beautifier", "format html online", "pretty print html"],
    },
  },
  // 9. CSS Formatter
  {
    slug: "css-formatter",
    name: "CSS Formatter",
    shortDescription:
      "Format and indent minified or unorganized CSS stylesheets cleanly.",
    category: "code-formatting",
    icon: "Palette",
    relatedSlugs: ["css-minifier", "html-formatter", "color-converter"],
    howTo: [
      "Paste your CSS rules into the input editor.",
      "Select indentation size (2 or 4 spaces).",
      "Click Format CSS to organize selectors, properties, and media queries.",
    ],
    faqs: [
      {
        question: "Does it preserve CSS variables and media queries?",
        answer:
          "Yes, custom properties (--var), @media rules, and @keyframes are preserved and neatly indented.",
      },
    ],
    seo: {
      title: "CSS Formatter & Beautifier Online – Unminify CSS Free",
      description:
        "Format and unminify CSS stylesheets online with clean indentation. 100% browser-based with no server uploads.",
      keywords: ["css formatter", "css beautifier", "unminify css", "format css online"],
    },
  },
  // 10. JavaScript Formatter
  {
    slug: "javascript-formatter",
    name: "JavaScript Formatter",
    shortDescription:
      "Beautify and unminify JavaScript code for easier reading and debugging.",
    category: "code-formatting",
    icon: "FileTerminal",
    relatedSlugs: ["javascript-minifier", "json-formatter", "html-formatter"],
    howTo: [
      "Paste minified or unformatted JavaScript into the editor.",
      "Pick your indentation size.",
      "Click Format JavaScript to beautify functions, blocks, and object literals.",
    ],
    faqs: [
      {
        question: "Is any pasted JavaScript code executed?",
        answer:
          "Never. Your JavaScript is parsed purely as static text for formatting and is never evaluated.",
      },
    ],
    seo: {
      title: "JavaScript Formatter & Beautifier Online – Unminify JS",
      description:
        "Beautify and format JavaScript code online safely without executing it. Ideal for reading minified JS bundles.",
      keywords: ["javascript formatter", "js beautifier", "unminify js", "format javascript"],
    },
  },
  // 11. SQL Formatter
  {
    slug: "sql-formatter",
    name: "SQL Formatter",
    shortDescription:
      "Format complex SQL queries with uppercase keywords and clean indentation.",
    category: "code-formatting",
    icon: "Database",
    badge: "Popular",
    relatedSlugs: ["sql-minifier", "json-formatter", "text-diff-checker"],
    howTo: [
      "Paste your SQL query into the input panel.",
      "Select your SQL dialect (Standard SQL, PostgreSQL, MySQL, SQLite, or T-SQL).",
      "Click Format SQL to align clauses, joins, and subqueries.",
    ],
    faqs: [
      {
        question: "Which SQL dialects are supported?",
        answer:
          "Standard SQL, PostgreSQL, MySQL, MariaDB, SQLite, and Transact-SQL (SQL Server) are supported.",
      },
    ],
    seo: {
      title: "SQL Formatter & Beautifier Online – Format SQL Queries",
      description:
        "Format and beautify SQL queries online for PostgreSQL, MySQL, SQLite, and T-SQL. Instant, free, and 100% private.",
      keywords: ["sql formatter", "sql beautifier", "format sql query", "pretty print sql"],
    },
  },
  // 12. HTML Minifier
  {
    slug: "html-minifier",
    name: "HTML Minifier",
    shortDescription:
      "Compress HTML by stripping comments and collapsing redundant whitespace.",
    category: "minification",
    icon: "Minimize",
    relatedSlugs: ["html-formatter", "css-minifier", "javascript-minifier"],
    howTo: [
      "Paste your HTML code into the input editor.",
      "Toggle options like removing HTML comments.",
      "Click Minify HTML and inspect the exact byte reduction.",
    ],
    faqs: [
      {
        question: "Does it preserve whitespace inside <pre> and <textarea> tags?",
        answer:
          "Yes. Content inside <pre>, <textarea>, <script>, and <style> blocks is protected during whitespace collapsing.",
      },
    ],
    seo: {
      title: "HTML Minifier Online – Compress HTML Code Free",
      description:
        "Minify HTML online to reduce page size and improve Core Web Vitals. Fast, safe, and browser-based.",
      keywords: ["html minifier", "minify html", "compress html online"],
    },
  },
  // 13. CSS Minifier
  {
    slug: "css-minifier",
    name: "CSS Minifier",
    shortDescription:
      "Compress CSS stylesheets by removing comments, spaces, and trailing semicolons.",
    category: "minification",
    icon: "Scissors",
    relatedSlugs: ["css-formatter", "html-minifier", "javascript-minifier"],
    howTo: [
      "Paste your CSS stylesheet into the left panel.",
      "Click Minify CSS to strip comments and extra whitespace.",
      "Copy or download the compressed CSS.",
    ],
    faqs: [
      {
        question: "How much smaller will my CSS file get?",
        answer:
          "Typical unminified stylesheets shrink by 20% to 45% depending on comments and formatting.",
      },
    ],
    seo: {
      title: "CSS Minifier Online – Compress CSS Stylesheets Free",
      description:
        "Minify CSS online to strip comments and whitespace for faster website loading. Free and 100% client-side.",
      keywords: ["css minifier", "minify css", "compress css online"],
    },
  },
  // 14. JavaScript Minifier
  {
    slug: "javascript-minifier",
    name: "JavaScript Minifier",
    shortDescription:
      "Minify and compress JavaScript code using Terser directly in your browser.",
    category: "minification",
    icon: "Zap",
    relatedSlugs: ["javascript-formatter", "css-minifier", "html-minifier"],
    howTo: [
      "Paste your JavaScript source code into the input editor.",
      "Choose whether to mangle variable names or keep comments.",
      "Click Minify JavaScript to run Terser locally and download the bundle.",
    ],
    faqs: [
      {
        question: "What engine powers the JavaScript minifier?",
        answer:
          "It uses Terser running locally in your browser to safely parse, compress, and mangle ES6+ JavaScript.",
      },
    ],
    seo: {
      title: "JavaScript Minifier Online – Compress JS with Terser",
      description:
        "Minify ES6+ JavaScript online using Terser directly in your browser. Reduce bundle size with zero server uploads.",
      keywords: ["javascript minifier", "minify js", "compress javascript", "terser online"],
    },
  },
  // 15. SQL Minifier
  {
    slug: "sql-minifier",
    name: "SQL Minifier",
    shortDescription:
      "Compact SQL queries into single-line statements while preserving string literals.",
    category: "minification",
    icon: "DatabaseZap",
    relatedSlugs: ["sql-formatter", "json-minifier"],
    howTo: [
      "Paste a formatted SQL query into the input editor.",
      "Click Minify SQL to strip comments and collapse whitespace.",
      "Copy the compact SQL for logs, configs, or embedded queries.",
    ],
    faqs: [
      {
        question: "Are quoted strings and identifiers kept intact?",
        answer:
          "Yes. String literals and quoted identifiers are tokenized separately so spaces inside quotes are never altered.",
      },
    ],
    seo: {
      title: "SQL Minifier Online – Compress SQL Queries Free",
      description:
        "Minify SQL queries by removing comments and redundant whitespace while keeping string literals intact.",
      keywords: ["sql minifier", "minify sql", "compress sql query"],
    },
  },
  // 16. Base64 Encoder
  {
    slug: "base64-encoder",
    name: "Base64 Encoder",
    shortDescription:
      "Encode UTF-8 text or uploaded files into standard or URL-safe Base64 strings.",
    category: "encoding",
    icon: "Lock",
    badge: "Popular",
    relatedSlugs: ["base64-decoder", "url-encoder", "jwt-decoder"],
    howTo: [
      "Enter text or upload any file to encode.",
      "Optionally toggle URL-safe Base64 (- and _ instead of + and /).",
      "Click Encode to Base64 and copy the resulting string.",
    ],
    faqs: [
      {
        question: "Does this support Unicode and emojis?",
        answer:
          "Yes. Text is encoded as UTF-8 bytes via TextEncoder before Base64 conversion, so international characters and emojis work properly.",
      },
    ],
    seo: {
      title: "Base64 Encoder Online – Encode Text & Files to Base64",
      description:
        "Encode UTF-8 text or files to Base64 or URL-safe Base64 online. Fast, free, and 100% private in your browser.",
      keywords: ["base64 encoder", "encode base64", "text to base64"],
    },
  },
  // 17. Base64 Decoder
  {
    slug: "base64-decoder",
    name: "Base64 Decoder",
    shortDescription:
      "Decode standard or URL-safe Base64 strings back into readable UTF-8 text.",
    category: "encoding",
    icon: "Unlock",
    relatedSlugs: ["base64-encoder", "url-decoder", "jwt-decoder"],
    howTo: [
      "Paste a Base64 or URL-safe Base64 string into the input box.",
      "Click Decode Base64 to convert it back to UTF-8 text.",
      "Copy or download the decoded output.",
    ],
    faqs: [
      {
        question: "What happens if my Base64 string is missing padding (=)?",
        answer:
          "The decoder automatically normalizes URL-safe characters and missing Base64 padding when possible.",
      },
    ],
    seo: {
      title: "Base64 Decoder Online – Decode Base64 to Text Free",
      description:
        "Decode Base64 and URL-safe Base64 strings into UTF-8 text locally in your browser. Instant and private.",
      keywords: ["base64 decoder", "decode base64", "base64 to text"],
    },
  },
  // 18. URL Encoder
  {
    slug: "url-encoder",
    name: "URL Encoder",
    shortDescription:
      "Percent-encode query parameters, URLs, and special characters safely.",
    category: "encoding",
    icon: "Link2",
    relatedSlugs: ["url-decoder", "base64-encoder", "html-entity-encoder-decoder"],
    howTo: [
      "Paste a URL or query string value into the input editor.",
      "Choose between encodeURIComponent (for parameters) or encodeURI (for full URLs).",
      "Copy the percent-encoded result.",
    ],
    faqs: [
      {
        question: "When should I use encodeURIComponent vs encodeURI?",
        answer:
          "Use encodeURIComponent for query parameter values (encodes &, =, ?, /). Use encodeURI when you want to keep URL structure characters intact.",
      },
    ],
    seo: {
      title: "URL Encoder Online – Percent Encode URLs & Query Strings",
      description:
        "Encode URLs and query parameters using encodeURIComponent or encodeURI locally in your browser.",
      keywords: ["url encoder", "encode url", "percent encoding", "encodeuricomponent"],
    },
  },
  // 19. URL Decoder
  {
    slug: "url-decoder",
    name: "URL Decoder",
    shortDescription:
      "Decode percent-encoded URLs and query strings into human-readable text.",
    category: "encoding",
    icon: "Unlink",
    relatedSlugs: ["url-encoder", "base64-decoder", "html-entity-encoder-decoder"],
    howTo: [
      "Paste an encoded URL or query string into the input box.",
      "Click Decode URL to convert %XX sequences back to readable characters.",
      "Copy the decoded output.",
    ],
    faqs: [
      {
        question: "Does it handle + as spaces in query strings?",
        answer:
          "Yes, you can toggle converting '+' characters to spaces for application/x-www-form-urlencoded strings.",
      },
    ],
    seo: {
      title: "URL Decoder Online – Decode Percent-Encoded URLs",
      description:
        "Decode percent-encoded URLs and query parameters online for free. Fast, accurate, and browser-based.",
      keywords: ["url decoder", "decode url", "decodeuricomponent"],
    },
  },
  // 20. JWT Decoder
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    shortDescription:
      "Inspect JSON Web Token headers, payload claims, and expiration timestamps locally.",
    category: "encoding",
    icon: "KeyRound",
    badge: "Popular",
    relatedSlugs: ["base64-decoder", "json-formatter", "unix-timestamp-converter"],
    howTo: [
      "Paste a JWT (header.payload.signature) into the token input.",
      "View the decoded JSON Header, Payload claims, and human-readable iat/exp timestamps.",
      "Note: Signature verification requires your secret/public key and is intentionally not claimed here.",
    ],
    faqs: [
      {
        question: "Does this tool verify JWT signatures?",
        answer:
          "No. Decoding a JWT only reads the Base64Url-encoded header and payload. Never trust unverified tokens in production without verifying the signature on your backend.",
      },
      {
        question: "Is it safe to paste my JWT here?",
        answer:
          "Yes, decoding happens 100% in your browser memory and your token is never transmitted over the network.",
      },
    ],
    seo: {
      title: "JWT Decoder Online – Inspect JSON Web Token Claims",
      description:
        "Decode and inspect JWT headers, payload claims, and expiration timestamps locally in your browser without uploading tokens.",
      keywords: ["jwt decoder", "decode jwt", "json web token inspector"],
    },
  },
  // 21. HTML Entity Encoder and Decoder
  {
    slug: "html-entity-encoder-decoder",
    name: "HTML Entity Encoder & Decoder",
    shortDescription:
      "Convert special characters like <, >, &, and quotes to HTML entities and back.",
    category: "encoding",
    icon: "Code",
    relatedSlugs: ["html-formatter", "url-encoder", "base64-encoder"],
    howTo: [
      "Paste text or HTML-encoded entities into the input editor.",
      "Click Encode Entities or Decode Entities.",
      "Copy the safe output for use in HTML templates or attributes.",
    ],
    faqs: [
      {
        question: "Why encode HTML entities?",
        answer:
          "Encoding characters like <, >, &, and quotes prevents browsers from interpreting user text as HTML tags and helps prevent XSS issues.",
      },
    ],
    seo: {
      title: "HTML Entity Encoder & Decoder Online – Escape HTML",
      description:
        "Encode and decode HTML entities online. Convert special characters to &lt;, &gt;, &amp;, and numeric entities safely.",
      keywords: ["html entity encoder", "html entity decoder", "escape html"],
    },
  },
  // 22. UUID Generator
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    shortDescription:
      "Generate cryptographically random v4 UUIDs in bulk with formatting options.",
    category: "generators",
    icon: "Fingerprint",
    badge: "Popular",
    relatedSlugs: ["password-generator", "hash-generator", "json-formatter"],
    howTo: [
      "Choose how many UUIDs to generate (1 to 500).",
      "Toggle uppercase, hyphens, or braces format.",
      "Click Generate UUIDs and copy or download the list.",
    ],
    faqs: [
      {
        question: "How are the UUIDs generated?",
        answer:
          "They are generated using the browser's cryptographically secure Web Crypto API (crypto.randomUUID / crypto.getRandomValues).",
      },
    ],
    seo: {
      title: "UUID Generator Online – Free Bulk UUID v4 Generator",
      description:
        "Generate cryptographically secure UUID v4 identifiers in bulk using Web Crypto API. Copy or download instantly.",
      keywords: ["uuid generator", "guid generator", "uuid v4 online"],
    },
  },
  // 23. Hash Generator
  {
    slug: "hash-generator",
    name: "Hash Generator",
    shortDescription:
      "Compute MD5, SHA-1, SHA-256, and SHA-512 hashes locally in your browser.",
    category: "generators",
    icon: "ShieldCheck",
    relatedSlugs: ["password-generator", "uuid-generator", "base64-encoder"],
    howTo: [
      "Enter text or upload a file to hash.",
      "View MD5, SHA-1, SHA-256, and SHA-512 digests simultaneously.",
      "Copy any hash in lowercase or uppercase hex format.",
    ],
    faqs: [
      {
        question: "Should I use MD5 or SHA-1 for passwords or security?",
        answer:
          "No. MD5 and SHA-1 are cryptographically broken and unsuitable for security-sensitive applications. Use SHA-256 or SHA-512 for integrity checks, and Argon2/bcrypt for passwords.",
      },
    ],
    seo: {
      title: "Hash Generator Online – MD5, SHA-1, SHA-256 & SHA-512",
      description:
        "Generate MD5, SHA-1, SHA-256, and SHA-512 hashes from text or files locally using Web Crypto API.",
      keywords: ["hash generator", "sha256 generator", "md5 hash online", "sha512"],
    },
  },
  // 24. Secure Password Generator
  {
    slug: "password-generator",
    name: "Secure Password Generator",
    shortDescription:
      "Create strong, high-entropy passwords using cryptographically secure randomness.",
    category: "generators",
    icon: "Key",
    badge: "Essential",
    relatedSlugs: ["uuid-generator", "hash-generator"],
    howTo: [
      "Select password length (8 to 128 characters) and character sets.",
      "Optionally exclude ambiguous characters (0, O, l, 1, I).",
      "Click Generate Password and copy it directly to your clipboard.",
    ],
    faqs: [
      {
        question: "Is Math.random() used?",
        answer:
          "No. Passwords are generated exclusively with window.crypto.getRandomValues() and rejection sampling to avoid modulo bias.",
      },
    ],
    seo: {
      title: "Secure Password Generator Online – Strong Random Passwords",
      description:
        "Generate strong, cryptographically random passwords locally in your browser using Web Crypto API. Never stored or transmitted.",
      keywords: ["password generator", "strong password generator", "random password"],
    },
  },
  // 25. Regex Tester
  {
    slug: "regex-tester",
    name: "Regex Tester",
    shortDescription:
      "Test JavaScript regular expressions with live match highlighting and capture groups.",
    category: "utilities",
    icon: "Regex",
    badge: "Popular",
    relatedSlugs: ["text-diff-checker", "json-validator", "url-encoder"],
    howTo: [
      "Enter your regular expression pattern and toggle flags (g, i, m, s, u).",
      "Paste sample text in the test string area.",
      "Inspect highlighted matches, match indices, and numbered/named capture groups.",
    ],
    faqs: [
      {
        question: "Which regex flavor does this tester use?",
        answer:
          "It uses your browser's native ECMAScript (JavaScript) RegExp engine, supporting lookbehinds, named capture groups, and Unicode property escapes.",
      },
    ],
    seo: {
      title: "Regex Tester Online – Live Regular Expression Debugger",
      description:
        "Test and debug JavaScript regular expressions online with live match highlighting, flags, and capture group inspection.",
      keywords: ["regex tester", "regular expression tester", "regex debugger"],
    },
  },
  // 26. Unix Timestamp Converter
  {
    slug: "unix-timestamp-converter",
    name: "Unix Timestamp Converter",
    shortDescription:
      "Convert Unix epoch seconds/milliseconds to UTC, local time, and ISO 8601.",
    category: "utilities",
    icon: "Clock",
    relatedSlugs: ["jwt-decoder", "uuid-generator"],
    howTo: [
      "Enter a Unix timestamp in seconds or milliseconds, or pick a human date/time.",
      "View instant conversions in UTC, local timezone, ISO 8601, and relative time.",
      "Copy any formatted timestamp with one click.",
    ],
    faqs: [
      {
        question: "Does it auto-detect seconds vs milliseconds?",
        answer:
          "Yes. Timestamps with 13+ digits are automatically treated as milliseconds while 10-digit values are treated as seconds (with manual override).",
      },
    ],
    seo: {
      title: "Unix Timestamp Converter Online – Epoch to Date & ISO 8601",
      description:
        "Convert Unix epoch timestamps to human-readable UTC, local time, and ISO 8601 dates instantly in your browser.",
      keywords: ["unix timestamp converter", "epoch converter", "timestamp to date"],
    },
  },
  // 27. Color Converter
  {
    slug: "color-converter",
    name: "Color Converter",
    shortDescription:
      "Convert colors seamlessly between HEX, RGB, RGBA, and HSL with live preview.",
    category: "utilities",
    icon: "Pipette",
    relatedSlugs: ["css-formatter", "css-minifier"],
    howTo: [
      "Pick a color visually or paste a HEX, RGB, RGBA, or HSL value.",
      "Adjust alpha opacity if needed.",
      "Copy any converted CSS color format immediately.",
    ],
    faqs: [
      {
        question: "Does it support 8-digit HEX with alpha (#RRGGBBAA)?",
        answer:
          "Yes, both 6-digit and 8-digit HEX codes are supported alongside rgb(), rgba(), and hsl() formats.",
      },
    ],
    seo: {
      title: "Color Converter Online – HEX, RGB, RGBA & HSL Converter",
      description:
        "Convert CSS colors between HEX, RGB, RGBA, and HSL with a live swatch preview and one-click copy.",
      keywords: ["color converter", "hex to rgb", "rgb to hsl", "rgba converter"],
    },
  },
  // 28. Text Diff Checker
  {
    slug: "text-diff-checker",
    name: "Text Diff Checker",
    shortDescription:
      "Compare two text or code blocks line-by-line to highlight additions and deletions.",
    category: "utilities",
    icon: "GitCompareArrows",
    relatedSlugs: ["json-formatter", "sql-formatter", "markdown-previewer"],
    howTo: [
      "Paste the original text on the left and the modified text on the right.",
      "Choose line-by-line or word-by-word comparison mode.",
      "Inspect color-coded additions, deletions, and unchanged lines.",
    ],
    faqs: [
      {
        question: "Can I compare JSON or code files?",
        answer:
          "Yes, you can paste or upload any plain text, JSON, SQL, or source code files up to several thousand lines.",
      },
    ],
    seo: {
      title: "Text Diff Checker Online – Compare Text & Code Side by Side",
      description:
        "Compare two texts or code snippets online and highlight differences line-by-line or word-by-word locally in your browser.",
      keywords: ["text diff checker", "diff tool online", "compare text"],
    },
  },
  // 29. Markdown Previewer
  {
    slug: "markdown-previewer",
    name: "Markdown Previewer",
    shortDescription:
      "Write GitHub-flavored Markdown with live sanitized HTML preview and export.",
    category: "utilities",
    icon: "FileText",
    relatedSlugs: ["html-formatter", "html-minifier", "text-diff-checker"],
    howTo: [
      "Type or paste Markdown in the left editor.",
      "View the live sanitized HTML preview on the right.",
      "Copy the rendered HTML or download a .md / .html file.",
    ],
    faqs: [
      {
        question: "Is the Markdown preview protected against XSS?",
        answer:
          "Yes. All rendered HTML is sanitized with DOMPurify before being displayed in the preview pane.",
      },
    ],
    seo: {
      title: "Markdown Previewer & HTML Converter Online – Live GFM Editor",
      description:
        "Preview GitHub-flavored Markdown live with sanitized HTML rendering and export to HTML or Markdown.",
      keywords: ["markdown previewer", "markdown editor online", "markdown to html"],
    },
  },
  // 30. YAML Validator
  {
    slug: "yaml-validator",
    name: "YAML Validator",
    shortDescription:
      "Validate YAML syntax, detect indentation errors, and convert YAML to JSON.",
    category: "utilities",
    icon: "FileCheck2",
    relatedSlugs: ["json-to-yaml", "json-validator", "json-formatter"],
    howTo: [
      "Paste your YAML configuration into the input editor.",
      "Click Validate YAML to check syntax and indentation.",
      "View exact line/column error details or inspect the equivalent JSON output.",
    ],
    faqs: [
      {
        question: "Why do YAML files fail with tab errors?",
        answer:
          "The YAML specification forbids tab characters for indentation. This validator highlights the exact line and column of any tab or syntax error.",
      },
    ],
    seo: {
      title: "YAML Validator Online – Lint YAML & Convert to JSON",
      description:
        "Validate YAML syntax online with line-level error reporting and instant YAML-to-JSON preview.",
      keywords: ["yaml validator", "yaml lint", "validate yaml online", "yaml to json"],
    },
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(slugs: string[]): ToolDefinition[] {
  return slugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));
}
