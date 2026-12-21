/**
 * Central Site, Analytics & Monetization Configuration (ToolVedika Developer Tools)
 * --------------------------------------------------------------------------------
 * Edit this file (or set environment variables in `.env.local`)
 * to customize branding, SEO defaults, Analytics, and Google AdSense / ad slots.
 */

export const siteConfig = {
  name: "ToolVedika",
  siteName: "ToolVedika Developer Tools",
  shortName: "ToolVedika Dev",
  domain: "dev.toolvedika.com",
  tagline: "Free Online Developer Tools — 30+ Fast Browser Utilities",
  description:
    "Free online developer tools on ToolVedika. Format, validate, and minify JSON, XML, HTML, CSS, JS, and SQL, decode JWT & Base64, test regex, generate UUIDs & passwords — 100% private in your browser.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dev.toolvedika.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@toolvedika.com",
  author: "ToolVedika",

  /**
   * Google Tag Manager / Google Analytics
   * Reuses the shared ToolVedika GTM container so traffic can be segmented by hostname.
   */
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-W674VXHR",
    enabled: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS !== "false",
  },

  /**
   * Google AdSense Configuration
   * Publisher script is loaded in <head> for ca-pub-8232118766864640.
   * Manual ad slots stay hidden until NEXT_PUBLIC_ADS_ENABLED="true" and a slot ID is set.
   */
  ads: {
    enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
    showPlaceholdersInDev: false,
    adsensePublisherId:
      process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-8232118766864640",
    slots: {
      topBanner: process.env.NEXT_PUBLIC_AD_SLOT_TOP || "",
      inToolTop: process.env.NEXT_PUBLIC_AD_SLOT_INTOOL_TOP || "",
      inToolBottom: process.env.NEXT_PUBLIC_AD_SLOT_INTOOL_BOTTOM || "",
      sidebar: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR || "",
    },
  },

  ecosystem: [
    {
      name: "ToolVedika Home",
      description: "Central hub for all ToolVedika browser utilities",
      href: "https://toolvedika.com",
      current: false,
    },
    {
      name: "Image Tools",
      description: "Compress, resize, crop, convert & edit images locally",
      href: "https://image.toolvedika.com",
      current: false,
    },
    {
      name: "PDF Tools",
      description: "Merge, split, compress & convert PDF files privately",
      href: "https://pdf.toolvedika.com",
      current: false,
    },
    {
      name: "Developer Tools",
      description: "Formatters, minifiers, encoders, generators & utilities",
      href: "https://dev.toolvedika.com",
      current: true,
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
