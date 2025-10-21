# Door Quoters Website - Design Guidelines

## Design Approach
**Legacy Site Replication** - Matching the aesthetic of the original DoorQuoters.com with its light, clean, professional look. Emphasis on accessibility, clear pricing information, and prominent contact methods.

## Color Palette

### Primary Colors
- **Walnut Brown**: 25 35% 35% - Headers, navigation accent, text emphasis
- **Cream/Off-White**: 40 25% 97% - Primary background, light sections
- **White**: 0 0% 100% - Cards, forms, contrast elements
- **Blue CTA**: 210 100% 45% - Primary call-to-action buttons (Get Free Quote)
- **Green Success**: 142 71% 45% - Success states, positive indicators

### Supporting Colors
- **Medium Gray**: 0 0% 45% - Secondary text, labels
- **Light Gray**: 0 0% 92% - Borders, dividers, subtle backgrounds
- **Charcoal**: 0 0% 26% - Body text, headings

### Functional Colors
- **Success Green**: 142 71% 45% - Form success states, checkmarks
- **Error Red**: 0 72% 50% - Validation errors
- **Warning Orange**: 38 92% 50% - Important notices

## Typography

### Font Families
- **Headings**: Georgia or serif system font - traditional, trustworthy
- **Body**: Arial, Helvetica, sans-serif - clean readability
- **Numbers/Stats**: Bold sans-serif for impact

### Type Scale
- **Hero Headline**: text-4xl md:text-5xl lg:text-6xl, font-bold
- **Page Titles**: text-3xl md:text-4xl, font-bold
- **Section Headings**: text-2xl md:text-3xl, font-semibold
- **Card Titles**: text-xl md:text-2xl, font-semibold
- **Body Text**: text-base, leading-relaxed
- **Small Text**: text-sm, for disclaimers and metadata

## Layout System

### Spacing Units
Primary spacing: **4, 6, 8, 12, 16, 20** (Tailwind units)
- Tight spacing: p-4, gap-4 (cards, form elements)
- Standard spacing: p-6, py-8 (sections)
- Generous spacing: py-12, py-16 (major sections)

### Container Widths
- **Full-width sections**: w-full with inner max-w-7xl mx-auto px-4 md:px-8
- **Content sections**: max-w-6xl mx-auto
- **Centered content**: max-w-4xl mx-auto text-center

### Grid Systems
- **Service cards**: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- **Testimonials**: grid-cols-1 md:grid-cols-2
- **Stats**: grid-cols-2 md:grid-cols-4

## Component Library

### Navigation
- Light cream background (40 25% 97%)
- Simple horizontal layout with logo on left
- Prominent phone number displayed (right side on desktop)
- "Get Free Quote" button in blue CTA color
- Clean, minimal design - no heavy styling
- Mobile: Simplified hamburger menu

### Buttons
- **Primary CTA (Blue)**: Blue background (210 100% 45%), white text, rounded-md, px-6 py-3, hover:brightness-110
- **Secondary/Outline**: White background, blue border, blue text, hover fills with light blue
- **Form Submit**: Green success color (142 71% 45%), white text

### Cards
- White background with light gray border
- Subtle shadow: shadow-sm
- Rounded corners: rounded-lg (not too rounded)
- Padding: p-6
- Hover: Slight shadow increase (no transform)

### Forms & Inputs
- White backgrounds with light gray borders
- Focus state: Blue border
- Labels: Charcoal color, font-medium, mb-2
- Inputs: p-3, rounded-md, border
- Clean, simple styling

### Hero Sections
- Light cream background OR white background
- Centered text and CTAs
- NO heavy dark overlays
- Large, bold headlines
- Simple, clean design
- Form integrated into hero when applicable

### Stats Section
- Prominent numbers in large, bold text
- Clean icon or graphic above number
- Short label below
- Light background
- 4-column grid on desktop

### Testimonials
- White cards with customer photo
- Star rating (5 stars)
- Quote text
- Customer name
- Simple, clean layout
- 2-column grid

## Page-Specific Designs

### Homepage
- **Hero Section**: Light background, centered headline "Free Door Quotes", form or CTA buttons front and center
- **Feature Cards**: 4 icons showing Free Quote, Huge Savings, Energy Star, Time Saving
- **Content Section**: "How Our Free Door Quotes Work" with clear explanation
- **Door Types**: Simple list or cards showing door categories
- **Stats**: 867 quotes given, 99.97% happy customers, 84% cheaper quotes, 100% FREE
- **Testimonials**: Customer reviews with 5-star ratings
- **Final CTA**: "Get Your Free Quote Now" section

### Quote Calculator Page
- Simple form layout
- Clear field labels
- Radio buttons or dropdowns for selections
- Prominent "Get Quote" button
- Light, clean design

### Services Page
- Simple list of service categories
- Brief descriptions
- Clear, straightforward layout

### Contact Page
- Contact form
- Business information
- Phone number prominently displayed
- Email and address

## Visual Elements

### Icons
- Simple, clean icons
- Solid color (walnut or blue)
- Consistent style throughout

### Images
- Professional door images
- Before/after examples
- Team photos (if available)
- Light, bright photography
- No heavy filters or overlays

### Animations
- Minimal animations
- Smooth transitions only
- No distracting effects

## Responsive Behavior

### Breakpoints
- **Mobile**: < 768px - Single column, stacked navigation
- **Tablet**: 768px - 1024px - Two columns where appropriate
- **Desktop**: > 1024px - Full multi-column layouts

### Mobile Optimizations
- Touch-friendly buttons (min-height: 44px)
- Larger touch targets
- Simplified navigation
- Full-width forms
- Easy-to-read text sizes

## Key Differences from Previous Design

1. **Much Lighter**: Cream and white backgrounds instead of dark brown
2. **Blue CTAs**: Blue action buttons instead of copper
3. **Simpler**: Less decorative, more functional
4. **Phone Prominent**: Phone number visible in navigation
5. **Stats Section**: Large numbers showing credibility
6. **Cleaner Cards**: Simple white cards with minimal styling
7. **No Dark Overlays**: Light, bright hero sections
8. **Traditional Look**: More classic door company aesthetic

This design prioritizes clarity, accessibility, and conversion optimization with a clean, professional appearance.
