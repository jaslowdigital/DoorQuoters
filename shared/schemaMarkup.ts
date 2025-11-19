/**
 * Schema.org Markup Generators
 * For LocalBusiness and Service structured data
 */

import type { LocationInfo } from "./locations";
import { SITE_NAME, SITE_PHONE, SITE_EMAIL, SITE_URL, getAbsoluteUrl } from "./siteConfig";
import { getLocationRoute } from "./locations";

/**
 * Generate LocalBusiness + Service Schema for location pages
 */
export function buildLocationSchema(location: LocationInfo) {
  const locationRoute = getLocationRoute(location);
  const canonicalUrl = getAbsoluteUrl(locationRoute);

  // LocalBusiness Schema
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": canonicalUrl,
    "name": `${SITE_NAME} - ${location.name}, ${location.stateAbbr}`,
    "description": `Professional door installation and replacement services in ${location.name}, ${location.county}, Pennsylvania. Free quotes on all door types.`,
    "url": canonicalUrl,
    "telephone": SITE_PHONE,
    "email": SITE_EMAIL,
    "image": getAbsoluteUrl(`/images/locations/pennsylvania/montgomery-county/${location.heroImage.filename}`),
    "address": {
      "@type": "PostalAddress",
      "addressLocality": location.name,
      "addressRegion": location.stateAbbr,
      "addressCountry": "US",
      "postalCode": location.zipCodes[0]
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": location.coordinates.latitude,
      "longitude": location.coordinates.longitude
    },
    "areaServed": {
      "@type": "City",
      "name": location.name,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": location.name,
        "addressRegion": location.stateAbbr,
        "addressCountry": "US"
      }
    },
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "16:00"
      }
    ],
    "sameAs": [
      `https://www.facebook.com/${SITE_NAME.toLowerCase().replace(/\s+/g, '')}`,
      `https://twitter.com/${SITE_NAME.toLowerCase().replace(/\s+/g, '')}`
    ]
  };

  // Service Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Door Installation and Replacement",
    "provider": {
      "@type": "LocalBusiness",
      "name": SITE_NAME,
      "telephone": SITE_PHONE,
      "email": SITE_EMAIL
    },
    "areaServed": {
      "@type": "City",
      "name": location.name,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": location.name,
        "addressRegion": location.stateAbbr,
        "addressCountry": "US",
        "postalCode": location.zipCodes[0]
      }
    },
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": canonicalUrl,
      "serviceSmsNumber": SITE_PHONE,
      "servicePhone": SITE_PHONE
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "description": "Free door installation quote",
      "url": canonicalUrl
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Door Installation Services",
      "itemListElement": [
        {
          "@type": "OfferCatalog",
          "name": "Entry Doors",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Steel Door Installation",
                "description": "Professional steel door installation services"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Fiberglass Door Installation",
                "description": "Expert fiberglass door installation"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Wood Door Installation",
                "description": "Custom wood door installation services"
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Patio & French Doors",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Patio Door Installation",
                "description": "Sliding patio door installation services"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "French Door Installation",
                "description": "Classic french door installation"
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Storm & Screen Doors",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Storm Door Installation",
                "description": "Energy-efficient storm door installation"
              }
            }
          ]
        }
      ]
    }
  };

  return {
    localBusiness: localBusinessSchema,
    service: serviceSchema
  };
}

/**
 * Generate BreadcrumbList Schema
 */
export function buildBreadcrumbSchema(breadcrumbs: Array<{ label: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.label,
      "item": getAbsoluteUrl(crumb.path)
    }))
  };
}

/**
 * Render schema markup as JSON-LD script tags
 */
export function renderSchemaMarkup(...schemas: any[]): string {
  return schemas
    .map(schema => `<script type="application/ld+json">${JSON.stringify(schema, null, 2)}</script>`)
    .join('\n');
}
