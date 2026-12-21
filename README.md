# ToolVedika Developer Tools (`dev.toolvedika.com`)

30 fast, privacy-first, client-side developer utilities built with Next.js App Router, TypeScript, and Tailwind CSS v4.

## Features

- **30 Fully Functional Client-Side Tools**:
  - **JSON Tools**: JSON Formatter & Beautifier, JSON Validator, JSON Minifier, JSON to XML, JSON to CSV, JSON to YAML
  - **Code Formatting**: XML Formatter, HTML Formatter, CSS Formatter, JavaScript Formatter, SQL Formatter
  - **Code Minification**: HTML Minifier, CSS Minifier, JavaScript Minifier (Terser), SQL Minifier
  - **Encoding & Decoding**: Base64 Encoder, Base64 Decoder, URL Encoder, URL Decoder, JWT Decoder, HTML Entity Encoder & Decoder
  - **Generators**: UUID v4 Generator, Hash Generator (MD5, SHA-1, SHA-256, SHA-512), Secure Password Generator
  - **Utilities**: Regex Tester, Unix Timestamp Converter, Color Converter (HEX/RGB/RGBA/HSL), Text Diff Checker, Markdown Previewer (DOMPurify-sanitized), YAML Validator
- **100% Local Browser Processing**: No server uploads, no backend APIs, no databases.
- **SEO & Structured Data**: Unique metadata, canonical URLs, Open Graph, Twitter cards, `sitemap.xml`, `robots.txt`, `SoftwareApplication` and `BreadcrumbList` JSON-LD.
- **Shared ToolVedika Analytics & AdSense**: Reuses GTM (`GTM-W674VXHR`) and AdSense (`ca-pub-8232118766864640`) with `ads.txt` included.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The static export is generated in the `out/` directory.

## Cloudflare Pages Deployment

1. Push this repository to GitHub/GitLab on the `main` branch.
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Configure build settings:
   - **Framework preset**: Next.js (Static HTML Export)
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Production branch**: `main`
   - **Node version**: `20` (`.nvmrc` is included)
4. Add environment variables in Cloudflare Pages if needed:
   - `NEXT_PUBLIC_SITE_URL=https://dev.toolvedika.com`
   - `NEXT_PUBLIC_GTM_ID=GTM-W674VXHR`
   - `NEXT_PUBLIC_ENABLE_ANALYTICS=true`
   - `NEXT_PUBLIC_ADSENSE_ID=ca-pub-8232118766864640`
   - `NEXT_PUBLIC_ADS_ENABLED=false` (set to `true` and add slot IDs after AdSense approval)
5. Under **Custom domains**, add `dev.toolvedika.com` and configure the CNAME DNS record in Cloudflare DNS.
# ToolVedika-Developer-Tools
