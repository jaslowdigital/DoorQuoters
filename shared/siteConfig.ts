/**
 * Site Configuration
 * 
 * IMPORTANT: Update SITE_URL with your actual domain before deploying to production
 * Examples:
 * - https://doorquoters.com
 * - https://www.doorquoters.com
 * - https://yourdomain-replit-app.replit.app (for Replit deployment)
 */

// UPDATE THIS WITH YOUR ACTUAL DOMAIN
// Note: This file is imported by both client and server code
// Environment variable support for server-side configuration
const getSiteUrl = () => {
  // Check if we're in a server environment (Node.js)
  if (typeof process !== 'undefined' && process.env && process.env.SITE_URL) {
    return process.env.SITE_URL;
  }
  // Default fallback for browser or when env var not set
  return "https://doorquoters.com";
};

export const SITE_URL = getSiteUrl();

// Site metadata
export const SITE_NAME = "Door Quoters";
export const SITE_DESCRIPTION = "Get 100% free door quotes online. Professional door installation and replacement services. Compare prices on entry doors, patio doors, french doors, and more.";
export const SITE_LOGO = "/logo.png"; // Relative path to logo
export const SITE_PHONE = "(215) 986-2170";
export const SITE_EMAIL = "info@doorquoters.com";
export const SITE_ADDRESS = {
  street: "152 S Main St",
  city: "Ambler",
  state: "PA",
  zip: "19002",
  full: "152 S Main St, Ambler, PA 19002"
};

// Social media
export const TWITTER_HANDLE = "@doorquoters";
export const FACEBOOK_PAGE = "doorquoters";

// Default Open Graph image (for pages without specific images)
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

/**
 * Convert a relative path to an absolute URL
 * @param path - Relative path (e.g., "/about", "/doors/steel-door")
 * @returns Absolute URL (e.g., "https://doorquoters.com/about")
 */
export function getAbsoluteUrl(path: string): string {
  // Remove leading slash if present to avoid double slashes
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  // Remove trailing slash from SITE_URL if present
  const cleanBase = SITE_URL.endsWith('/') ? SITE_URL.slice(0, -1) : SITE_URL;
  return `${cleanBase}/${cleanPath}`;
}

/**
 * Get absolute URL for an asset
 * @param assetPath - Path to asset (e.g., "/images/hero.jpg")
 * @returns Absolute URL to asset
 */
export function getAssetUrl(assetPath: string): string {
  return getAbsoluteUrl(assetPath);
}

/**
 * Get canonical URL for current page
 * @param path - Current page path
 * @returns Canonical URL
 */
export function getCanonicalUrl(path: string): string {
  return getAbsoluteUrl(path);
}

/**
 * All site routes for sitemap generation
 */
export const SITE_ROUTES = {
  home: "/",
  services: "/services",
  about: "/about",
  quote: "/quote",
  contact: "/contact",
  faq: "/faq",
  doorsByMaterial: "/doors-by-material",
  doorsByDesign: "/doors-by-design",
  doorTypes: "/door-types",
  aboutDoors: "/about-doors",
  privacyPolicy: "/privacy-policy",
  termsOfService: "/terms-of-service",
  sitemap: "/sitemap",
} as const;
