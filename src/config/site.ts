const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://quiiktool.com";

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "QuiikTool",
  url: rawUrl.replace(/\/$/, ""),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@quiiktool.com",
  description: "QuiikTool offers free browser-first online image, PDF, developer, YouTube, Instagram, Facebook, and everyday productivity utilities with local processing where supported.",
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "",
  allowIndexing: process.env.NEXT_PUBLIC_VERCEL_ENV !== "preview" && (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" || (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false" && process.env.NODE_ENV === "production")),
  enableMediaDownloaders: false,
  socialLinks: {
    x: process.env.NEXT_PUBLIC_X_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
  },
} as const;
