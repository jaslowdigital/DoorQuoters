# Door Quoters - Professional Door Installation Website

## Overview
Door Quoters is a professional website for a door installation and replacement service, aiming to provide a comprehensive online presence. The site features an advanced quote calculator with lead capture capabilities, location-based pricing, comprehensive geo-targeted location pages, and a clean, light traditional aesthetic. The project's ambition is to streamline the door quotation process for customers while providing the business with an effective lead generation tool and a strong SEO footprint, particularly through 77 geo-targeted pages (76 individual location pages + 1 county overview).

## User Preferences
None specified yet.

## System Architecture

### Frontend
- **Framework**: React with Vite
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Shadcn UI
- **State Management**: React Query for API calls

### Design System
The website employs a light traditional aesthetic, shifting from a dark craftsman style.
- **Color Palette**: Primary Blue (`213 94% 45%`) for CTAs, Secondary Cream (`40 40% 94%`) for backgrounds, and minimal Accent Green (`142 76% 36%`) for success states. Backgrounds are primarily white/cream tones.
- **Typography**: Playfair Display for headings and Inter for body text.
- **Design Philosophy**: Clean, light, and professional, emphasizing clear calls to action and readability.

### Core Features
- **Quote Calculator**: A multi-step form capturing door specifications (type, size, energy efficiency, windows, locks, ZIP code) to generate a price range. Includes a lead capture modal.
- **Location-Specific SEO Pages**: 77 geo-targeted pages for Montgomery County, PA:
  - **Montgomery County Overview** (`/pennsylvania/montgomery-county`): Searchable directory with all 76 municipalities, alphabetical organization, quick-jump navigation, featured locations, coverage stats, and ItemList schema
  - **76 Individual Town Pages** (`/pennsylvania/montgomery-county/{slug}-door-quotes`): Each with LocalBusiness + Service schema, full H1-H6 heading hierarchy, hero images (10 major towns), ZIP codes, and location-specific content
- **Comprehensive SEO Implementation**: Enterprise-level SEO with absolute URLs for all meta tags, canonical links, Open Graph, and Twitter Cards, managed via an `SEOHead` component and centralized site configuration. Includes sitemap.xml and robots.txt generation.
- **Ad Display Flow**: Integration of Google AdSense into the quote calculator flow, displaying an advertisement with a 5-second countdown timer before lead capture.
- **Door Library Expansion**: Over 50 individual door pages categorized by material, design/location, and mechanism/type, utilizing a reusable `DoorTypePage` template and dynamic routing.
- **Pricing Intelligence**: Logic incorporating base costs, energy efficiency multipliers, window/lock upgrade costs, custom size surcharges, and ZIP code-based location multipliers.

### Pages
- **Informational**: Home, Services, About, Contact, FAQ, AboutDoors, SiteMap, PrivacyPolicy, TermsOfService.
- **Interactive**: Quote Calculator.
- **Dynamic Content**: 
  - Door Detail Pages (`/doors/:id`)
  - Geo-targeted Location Pages (`/pennsylvania/montgomery-county/:slug-door-quotes`) - All 76 pages now feature hero background images with professional styling
  - Montgomery County Overview (`/pennsylvania/montgomery-county`) - Searchable directory of all locations

### API Endpoints
- `POST /api/calculate-quote`: Calculates a quote based on door configuration.
- `POST /api/leads`: Submits lead information with quote details.
- `POST /api/contact`: Submits contact form details.

## External Dependencies
- **Google AdSense**: Integrated for monetization within the quote calculator flow.
- **Vite**: Build tool for frontend development.
- **Wouter**: Client-side router.
- **Tailwind CSS**: Utility-first CSS framework.
- **React Hook Form**: Library for form management.
- **Zod**: Schema declaration and validation library.
- **Shadcn UI**: UI component library.
- **React Query**: Data-fetching library for state management.