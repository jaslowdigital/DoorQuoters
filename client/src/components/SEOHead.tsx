import { useEffect } from "react";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL, DEFAULT_OG_IMAGE, TWITTER_HANDLE, getAbsoluteUrl, getCanonicalUrl } from "@shared/siteConfig";

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
  keywords?: string[];
}

/**
 * SEO Head Component
 * Manages document title and meta tags for SEO optimization
 * Includes Open Graph and Twitter Card metadata
 */
export function SEOHead({
  title,
  description = SITE_DESCRIPTION,
  canonical,
  ogImage,
  ogType = "website",
  noindex = false,
  keywords = [],
}: SEOHeadProps) {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | 100% Free Door Estimates`;
  const absoluteCanonical = canonical ? getCanonicalUrl(canonical) : SITE_URL;
  const absoluteOgImage = ogImage ? getAbsoluteUrl(ogImage) : getAbsoluteUrl(DEFAULT_OG_IMAGE);

  useEffect(() => {
    // Update document title
    document.title = pageTitle;

    // Update or create meta description
    updateMetaTag("name", "description", description);

    // Update or create canonical link
    updateLinkTag("canonical", absoluteCanonical);

    // Update or create keywords meta tag (if provided)
    if (keywords.length > 0) {
      updateMetaTag("name", "keywords", keywords.join(", "));
    }

    // Robots meta tag
    if (noindex) {
      updateMetaTag("name", "robots", "noindex, nofollow");
    } else {
      updateMetaTag("name", "robots", "index, follow");
    }

    // Open Graph meta tags
    updateMetaTag("property", "og:title", pageTitle);
    updateMetaTag("property", "og:description", description);
    updateMetaTag("property", "og:url", absoluteCanonical);
    updateMetaTag("property", "og:type", ogType);
    updateMetaTag("property", "og:image", absoluteOgImage);
    updateMetaTag("property", "og:site_name", SITE_NAME);
    updateMetaTag("property", "og:locale", "en_US");

    // Twitter Card meta tags
    updateMetaTag("name", "twitter:card", "summary_large_image");
    updateMetaTag("name", "twitter:title", pageTitle);
    updateMetaTag("name", "twitter:description", description);
    updateMetaTag("name", "twitter:image", absoluteOgImage);
    if (TWITTER_HANDLE) {
      updateMetaTag("name", "twitter:site", TWITTER_HANDLE);
      updateMetaTag("name", "twitter:creator", TWITTER_HANDLE);
    }
  }, [pageTitle, description, absoluteCanonical, absoluteOgImage, ogType, noindex, keywords]);

  return null; // This component doesn't render anything
}

/**
 * Helper function to update or create a meta tag
 */
function updateMetaTag(attribute: "name" | "property", value: string, content: string) {
  let element = document.querySelector(`meta[${attribute}="${value}"]`) as HTMLMetaElement;
  
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  
  element.setAttribute("content", content);
}

/**
 * Helper function to update or create a link tag
 */
function updateLinkTag(rel: string, href: string) {
  let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
  
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  
  element.setAttribute("href", href);
}
