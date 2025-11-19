# Door Quoters - Professional Door Installation Website

## Overview
A complete, professional website for Door Quoters, a door installation and replacement service. Features an advanced quote calculator with lead capture, location-based pricing, and a clean, light traditional aesthetic matching the original doorquoters.com site.

## Recent Changes (November 19, 2025)

### Location-Specific SEO Pages for Montgomery County, PA (Latest)
- **76 geo-targeted location pages** created for Montgomery County, Pennsylvania with comprehensive SEO optimization
- **Hierarchical URL structure**: `/pennsylvania/montgomery-county/{slug}-door-quotes` pattern for maximum SEO value
- **Full schema.org markup**: Combined LocalBusiness + Service schemas with geographic coordinates for each location
- **Complete heading hierarchy**: All pages implement proper H1-H6 tag structure with semantic keywords
- **Hero images generated**: Created 10 professional door installation hero images for major towns (King of Prussia, Gladwyne, Norristown, Lansdale, Ambler, Blue Bell, Ardmore, Conshohocken, Pottstown, Willow Grove)
- **Comprehensive location data**: `shared/locations.ts` with coordinates, ZIP codes, population, service highlights, and geo-metadata
- **Schema markup system**: `shared/schemaMarkup.ts` with helper functions for LocalBusiness and Service JSON-LD generation
- **LocationPage component**: Reusable template with:
  - SEO-optimized hero section with location-specific messaging
  - Full H1-H6 heading hierarchy (Main heading, Why Choose, Services, Service Area, FAQ, CTA)
  - Breadcrumb navigation with schema markup
  - Service area highlights with ZIP code coverage
  - Location-specific FAQ section
  - Geographic targeting metadata
- **Dynamic routing**: LocationDetail page handler with slug-based lookup
- **Sitemap integration**: All 76 location pages automatically included in sitemap.xml with priority 0.85
- **Footer enhancement**: Added "Montgomery County" section with links to 6 major towns
- **Complete SEO properties**: Title tags, meta descriptions, canonical URLs, Open Graph tags, Twitter Cards, and keywords optimized for each location
- **Architect ready for review**: Implementation complete and ready for testing

### Comprehensive SEO Implementation with Absolute URLs (November 6, 2025)
- **Enterprise-level SEO optimization** with absolute URLs for all meta tags, canonical links, Open Graph, and Twitter Cards
- **SEOHead component**: Reusable component dynamically injecting SEO meta tags on all pages
- **Site configuration system**: Centralized domain configuration in `shared/siteConfig.ts` with helper functions for absolute URL generation
- **Complete page coverage**: SEO meta tags added to ALL pages:
  - Main pages: Home, Services, About, Quote Calculator, Contact, FAQ
  - Door categories: DoorsByMaterial, DoorsByDesign, DoorTypes
  - Informational: AboutDoors, SiteMap, PrivacyPolicy, TermsOfService
  - Dynamic pages: DoorTypePage template (50+ door detail pages)
  - 404 page: NotFound with noindex
- **Sitemap.xml generation**: Auto-generated XML sitemap at `/sitemap.xml` with all pages and absolute URLs
- **Robots.txt**: SEO-friendly robots.txt at `/robots.txt` with crawl rules and sitemap reference
- **Meta tag enhancements**:
  - Document title optimization for search engines
  - Meta descriptions for all pages (160 chars or less)
  - Canonical URLs (absolute) preventing duplicate content
  - Keywords targeting for relevant searches
  - Robots meta tags (index/noindex control)
- **Open Graph tags** for social media sharing (Facebook, LinkedIn):
  - og:title, og:description, og:url (absolute), og:image (absolute)
  - og:type, og:site_name, og:locale
- **Twitter Card tags** for Twitter sharing:
  - twitter:card, twitter:title, twitter:description, twitter:image (absolute)
  - twitter:site, twitter:creator
- **Environment variable support**: Server-side configuration via `SITE_URL` environment variable with browser-safe fallback
- **SEO_CONFIGURATION.md**: Comprehensive documentation with:
  - Domain configuration guide
  - Testing instructions (sitemap, robots.txt, social media previews)
  - SPA limitations explained (client-side meta tag injection)
  - Deployment checklist
  - Upgrade path for SSR/SSG if needed
- **Browser compatibility**: Fixed process.env usage with proper typeof checks for browser safety
- **Architect approved**: Full implementation reviewed and approved for production use

### Ad Display Flow Implementation
- **Monetization feature** added to quote calculator with Google AdSense integration
- **AdDisplayModal component**: Shows advertisement with 5-second countdown timer after form submission
- **User flow enhancement**: 
  - User fills out door configuration form
  - Ad modal appears with countdown (cannot proceed until timer completes)
  - "Complete Entry" button appears after 5 seconds
  - User proceeds to lead capture modal
  - Success animation with smile icon displays for 2 seconds
  - Quote breakdown is revealed
- **Smooth transitions**: Modal state management ensures clean flow between ad display, lead capture, success animation, and quote display
- **Testing validated**: Comprehensive end-to-end testing confirmed all modal transitions and API integrations work correctly
- **Architect approved**: Clean implementation with proper state management and error handling

### Complete Design Transformation to Light Traditional Aesthetic
- **Major redesign** from dark craftsman to light traditional aesthetic matching the original doorquoters.com site
- **Updated color palette**: Shifted from dark walnut/brown to cream/white backgrounds with blue CTAs (primary color)
- **Navigation transformation**: Lighter cream background, prominent phone number (555) 123-4567, simplified dropdown menus
- **Footer transformation**: Lighter background with multi-column layout and better organization
- **Home page redesign**: 
  - Removed dark hero overlays for cleaner, lighter presentation
  - Added 4 feature cards: Free Quote, Huge Savings, Energy Star, Time Saving
  - Updated stats to match original site: 867 Free Quotes Given, 99.97% Happy Customers, 84% Cheaper Quotes, 100% FREE
  - Simplified testimonials section with Mila Kunis and Mike Sendler reviews
- **Quote Calculator update**: Removed dark hero background, cleaner form presentation
- **DoorTypePage template update**: Lighter hero sections automatically updating all 50+ door detail pages
- **SEO improvements**: Updated document title to "Free Door Quotes - Door Quoters | 100% Free Door Estimates" and enhanced meta description
- **CTA consistency**: All call-to-action buttons now use blue primary color (no green accents)
- **Comprehensive testing**: Passed full end-to-end testing validating quote calculator flow, lead capture, navigation, and all 50+ door pages
- **Architect approved**: Final review confirmed transformation complete and ready for deployment

### Major Door Library Expansion (October 21, 2025)
- Created comprehensive door types library with 50+ individual door pages organized into:
  - **15 Material Types**: Metal, Wood, Fiberglass, Glass, Steel, Plastic, Shower, Vault, Security, Blast-Proof, Art Glass, Wire Cellar, Cold Storage, Cold Room, ICU Doors
  - **18 Design/Location Types**: Front, Back, Side, Patio, Entry, Storm, Garage, Screen, Saloon, Barn, Bathtub, Fire, Revolving, Closet, Bedroom, Basement, Attic, Pantry, Dog Doors
  - **17 Mechanism/Type Categories**: French, Sliding, Pocket, Dutch, Bi-Fold, Pivot, Accordion, Revolving, Tambour, Flush, Louvered, Acoustic, High-Speed, Hidden, Soundproof, Telescoping, Airlock Doors
- Built shared/doorTypes.ts data structure with TypeScript interfaces for type safety
- Created reusable DoorTypePage template component for consistent door page layouts
- Implemented dynamic routing /doors/:id for individual door pages
- Built three category index pages: DoorsByMaterial, DoorsByDesign, DoorTypes
- Added informational pages: AboutDoors, SiteMap, PrivacyPolicy, TermsOfService
- Enhanced Navigation with dropdown menus for door categories (desktop and mobile)
- Updated Footer with comprehensive links organized into 5 columns
- Added test IDs throughout for automated testing
- Passed comprehensive end-to-end testing and architect review

### Initial Build
- Initial project setup with craftsman design system
- Implemented complete schema for leads, quotes, and contact forms
- Built all frontend pages: Home, Services, About, Quote Calculator, Contact, FAQ
- Created reusable Navigation and Footer components
- Developed advanced quote calculator with multi-step form
- Implemented lead capture modal with validation
- Added location-based pricing logic with ZIP code multipliers
- Enhanced hero sections with professional front door background images
- Added loading states and toast notifications for better UX
- Fixed DialogContent to support hideClose prop without React warnings

## Architecture

### Frontend
- **Framework**: React with Vite
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom craftsman color palette
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Shadcn UI components
- **State Management**: React Query for API calls

### Design System
**Color Palette (Light Traditional Aesthetic)**:
- Primary (Blue): `213 94% 45%` - CTAs, interactive elements, branding
- Secondary (Cream): `40 40% 94%` - Card backgrounds, subtle elevation
- Accent (Green): `142 76% 36%` - Success states, positive highlights (minimal use)
- Background: White/Cream tones (`0 0% 100%` / `40 40% 98%`)
- Typography: Playfair Display (serif headings), Inter (body)
- Design philosophy: Clean, light, professional with cream backgrounds and prominent blue CTAs

### Pages
1. **Home** (`/`) - Light hero section with "Free Door Quotes" heading, 4 feature cards, prominent stats (867 quotes, 99.97% happy customers, 84% cheaper, 100% FREE), testimonials, multiple CTAs
2. **Services** (`/services`) - Detailed door types, features, installation process
3. **About** (`/about`) - Company story, team, values, certifications
4. **Quote Calculator** (`/quote`) - Clean, simple hero section, multi-step form with door configuration and lead capture modal
5. **Contact** (`/contact`) - Contact form, business hours, location info
6. **FAQ** (`/faq`) - Accordion-style frequently asked questions
7. **Door Detail Pages** (`/doors/:id`) - 50+ individual door pages using DoorTypePage template
8. **Location Pages** (`/pennsylvania/montgomery-county/:slug-door-quotes`) - 76 geo-targeted pages for Montgomery County towns with full SEO and schema markup
7. **Door Detail Pages** (`/doors/:id`) - 50+ individual door pages using DoorTypePage template with lighter aesthetic

### Design Approach
- **Lighter aesthetic**: Removed all dark hero backgrounds and heavy overlays for cleaner, more approachable presentation
- **Marketing-focused**: Prominent "Free Door Quotes" messaging, clear stats, and benefit-driven feature cards
- **Blue CTAs**: All call-to-action buttons use blue primary color for consistency and brand recognition
- **Simplified layout**: Clean backgrounds with cream/white tones, better spacing, clearer hierarchy

### Key Features

#### Quote Calculator Flow
1. **Step 1**: Customer fills door specifications
   - Door type (steel, fiberglass, wood, patio, french, storm, custom)
   - Door size (standard single/double or custom dimensions)
   - Energy efficiency rating (Standard, Energy Star, Premium)
   - Windows options (none, half glass, 3/4 glass, full glass, decorative)
   - Lock configuration (standard, handleset, smart, multi-point)
   - ZIP code for location-based pricing

2. **Step 2**: Ad display modal (monetization)
   - Shows Google AdSense advertisement
   - 5-second countdown timer (user must wait)
   - "Complete Entry" button appears after countdown
   - Cannot be dismissed during countdown

3. **Step 3**: Lead capture modal (required before showing quote)
   - First name, last name
   - Phone number (formatted: (XXX) XXX-XXXX)
   - Email address
   - ZIP code (pre-filled)
   - Cannot be dismissed without completing

4. **Step 4**: Success confirmation
   - Smile-themed animation overlay
   - "Success!" message with fade-in/zoom effects
   - Displays for 2 seconds before revealing quote

5. **Step 5**: Quote display with itemized breakdown
   - Door material cost
   - Installation labor
   - Hardware costs
   - Energy efficiency premium
   - Location surcharge (if applicable)
   - Total price range

#### Pricing Intelligence
- Base costs for all door types
- Energy efficiency multipliers (1.0x, 1.175x, 1.3x)
- Window upgrade costs ($200-$500)
- Lock upgrade costs ($100-$400)
- Custom size surcharge ($300-$800)
- ZIP code location multipliers:
  - Urban areas (NYC, LA, Chicago, etc.): 1.15x
  - Suburban areas (default): 1.0x
  - Rural areas: 1.1x

### Data Models

**Lead Schema**:
- firstName, lastName, email, phone, zipCode
- doorType, doorSize, energyEfficiency, windows, locks
- quoteMin, quoteMax, createdAt

**Contact Schema**:
- name, email, phone (optional), message, createdAt

**Door Config Schema**:
- doorType, doorSize, customWidth, customHeight
- energyEfficiency, windows, locks, zipCode

## Project Structure
```
client/
├── src/
│   ├── components/
│   │   ├── ui/ (Shadcn components)
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── LeadCaptureModal.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Services.tsx
│   │   ├── About.tsx
│   │   ├── QuoteCalculator.tsx
│   │   ├── Contact.tsx
│   │   └── FAQ.tsx
│   ├── App.tsx
│   └── index.css
shared/
├── schema.ts (Data models and Zod schemas)
└── pricing.ts (Pricing constants and calculator)
server/
├── routes.ts (API endpoints)
└── storage.ts (In-memory storage)
```

## Development

### Running the App
The application runs on a single port with Vite handling both frontend and backend:
```bash
npm run dev
```

### Design Guidelines
Follow the craftsman aesthetic defined in `design_guidelines.md`:
- Warm wood tones throughout
- Generous spacing for readability
- Card-based layouts with subtle shadows
- Professional typography hierarchy
- Mobile-responsive at all breakpoints

### Form Validation
All forms use React Hook Form with Zod schemas:
- Real-time validation
- Clear error messages
- Phone number auto-formatting
- ZIP code format checking
- Email validation

## API Endpoints (Implemented)
- `POST /api/calculate-quote` - Calculate quote based on door config (returns QuoteBreakdown)
- `POST /api/leads` - Submit lead with quote information (saves to in-memory storage)
- `POST /api/contact` - Submit contact form (saves to in-memory storage)

## Future Enhancements
- Email integration for quote delivery
- PDF generation for downloadable quotes
- Admin dashboard for lead management
- Before/after image gallery
- Interactive service area map
- Customer testimonials management
- Appointment scheduling system

## User Preferences
None specified yet.
