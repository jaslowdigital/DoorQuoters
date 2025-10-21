# Door Quoters Website - Design Guidelines

## Design Approach
**Reference-Based Approach** inspired by professional home service platforms (Houzz, Thumbtack, Porch) combined with craftsman/artisan aesthetics. This design emphasizes trust, quality craftsmanship, and professional expertise while maintaining warmth and approachability.

## Color Palette

### Primary Colors
- **Deep Walnut Brown**: 25 35% 27% - Primary brand color, navigation, headers, CTAs
- **Warm Oak**: 28 23% 59% - Secondary accents, cards, hover states
- **Copper/Bronze**: 30 50% 45% - Strategic accent for important CTAs and highlights

### Supporting Colors
- **Cream**: 60 56% 94% - Background, light sections
- **Charcoal**: 0 0% 26% - Body text, dark mode elements
- **White**: Pure white for contrast and breathing room

### Functional Colors
- **Success Green**: 142 71% 45% - Form success states
- **Error Red**: 0 84% 60% - Validation errors
- **Warning Amber**: 38 92% 50% - Important notices

## Typography

### Font Families
- **Headings**: Playfair Display or Merriweather (serif) - conveys craftsmanship and tradition
- **Body**: Inter or Open Sans (sans-serif) - modern readability
- **Accents**: Lato for buttons and labels

### Type Scale
- **Hero Headline**: text-5xl md:text-6xl lg:text-7xl, font-bold
- **Page Titles**: text-4xl md:text-5xl, font-bold
- **Section Headings**: text-3xl md:text-4xl, font-semibold
- **Card Titles**: text-xl md:text-2xl, font-semibold
- **Body Text**: text-base md:text-lg, leading-relaxed
- **Small Text**: text-sm, for disclaimers and metadata

## Layout System

### Spacing Units
Primary spacing: **4, 6, 8, 12, 16, 20, 24** (Tailwind units)
- Tight spacing: p-4, gap-4 (cards, form elements)
- Standard spacing: p-8, py-12 (sections)
- Generous spacing: py-16, py-20, py-24 (major sections)

### Container Widths
- **Full-width sections**: w-full with inner max-w-7xl mx-auto px-4 md:px-8
- **Content sections**: max-w-6xl mx-auto
- **Text content**: max-w-4xl mx-auto
- **Form elements**: max-w-2xl mx-auto

### Grid Systems
- **Service cards**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Testimonials**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Gallery**: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- **Two-column layouts**: grid-cols-1 lg:grid-cols-2

## Component Library

### Navigation
- Fixed header with backdrop blur on scroll
- Deep walnut brown background (25 35% 27%)
- Cream text with copper hover states
- Mobile: Hamburger menu with slide-in drawer
- Desktop: Horizontal nav with "Get Free Quote" CTA button (copper background)

### Buttons
- **Primary CTA**: Copper background (30 50% 45%), cream text, rounded-lg, px-8 py-4, shadow-lg, hover:shadow-xl transition
- **Secondary**: Warm oak border (28 23% 59%), transparent bg, walnut text, hover fills with warm oak
- **Outline on Images**: Backdrop blur, white border, white text, no custom hover states

### Cards
- White background with subtle warm shadow: shadow-md hover:shadow-xl
- Rounded corners: rounded-xl
- Border: Thin warm oak border (1px)
- Padding: p-6 md:p-8
- Hover: Slight lift transform: hover:-translate-y-1 transition-transform

### Forms & Inputs
- Clean white backgrounds with warm oak borders
- Focus state: Copper border (30 50% 45%) with subtle glow
- Labels: Charcoal color, font-medium, mb-2
- Inputs: p-3 md:p-4, rounded-lg, border-2
- Error states: Red border with error message below
- Success states: Green border with checkmark

### Modal (Lead Capture)
- Full-screen overlay: backdrop-blur-md bg-charcoal/80
- White modal card: max-w-lg, rounded-2xl, p-8 md:p-10
- Cannot dismiss without completion
- Prominent "Get My Quote" copper button
- Privacy assurance text in small gray text

### Quote Display
- Large card with itemized breakdown
- Line items with label and price right-aligned
- Divider lines between sections
- Total in large, bold text with copper color
- Price range format: "$2,800 - $3,200"
- "Schedule Consultation" CTA below

## Page-Specific Designs

### Homepage
- **Hero Section**: Full-viewport (min-h-screen), high-quality door image background with dark overlay, centered headline and subheadline, dual CTAs (Get Free Quote + Browse Services)
- **Service Cards**: 3-column grid, icons, titles, descriptions, hover effects
- **Why Choose Us**: 4-column stats section with numbers and labels
- **Testimonials**: 3-column cards with customer photos, quotes, names
- **Final CTA**: Full-width copper background section with compelling copy

### Quote Calculator Page
- **Step Indicator**: Progress bar showing current step (1 of 2)
- **Form Layout**: Single column, generous spacing between fields
- **Field Groups**: Visually grouped related inputs
- **Dropdowns**: Custom-styled with warm oak accents
- **Radio Buttons**: Large clickable cards with icons
- **ZIP Code**: Prominent input with validation indicator

### Services Page
- **Hero**: Smaller hero (60vh) with service-specific imagery
- **Service Details**: Alternating left-right layout with images
- **Process Timeline**: Horizontal steps with connector lines
- **Before/After Gallery**: Masonry grid or slider with wood-grain frame effect

### Contact Page
- **Two-column**: Form left, info right (stacks on mobile)
- **Business Hours**: Card with clock icon and hours list
- **Service Area Map**: Placeholder for map integration
- **Contact Methods**: Cards with icons (phone, email, address)

## Visual Elements

### Textures & Backgrounds
- Subtle wood grain texture overlay on headers (10% opacity)
- Cream section backgrounds alternating with white
- Never overwhelming - textures are accents only

### Icons
- Use Heroicons or similar via CDN
- Craftsman-themed where possible (tools, doors, home)
- Consistent stroke-width: 2px
- Color matches context (copper for accents, walnut for primary)

### Images
**Required Images:**
1. **Hero**: High-quality craftsman installing premium door, warm lighting
2. **Service Cards**: Close-ups of different door types (entry, patio, french)
3. **Before/After**: 6-8 installation transformations
4. **Team**: Professional photos of installers/team
5. **Process**: Action shots of measurement, installation, completion
6. **Testimonial Photos**: Customer headshots

**Image Treatment:**
- Rounded corners: rounded-lg to rounded-xl
- Subtle shadow: shadow-md
- Aspect ratios: 16:9 for hero, 4:3 for cards, 1:1 for team

### Animations
Use sparingly:
- Fade-in on scroll for cards (intersection observer)
- Smooth transitions for hover states (duration-300)
- Modal slide-in from bottom on mobile, fade-in on desktop
- NO complex or distracting animations

## Responsive Behavior

### Breakpoints
- **Mobile**: < 768px - Single column, stacked navigation
- **Tablet**: 768px - 1024px - Two columns, condensed spacing
- **Desktop**: > 1024px - Full multi-column layouts, generous spacing

### Mobile Optimizations
- Touch-friendly buttons (min-height: 44px)
- Larger text sizes for readability
- Simplified navigation with hamburger menu
- Full-width forms with reduced padding
- Modal takes full screen for form completion

## Accessibility

### Dark Mode
Not required for this project - maintain consistent craftsman aesthetic with warm tones

### Contrast
- All text meets WCAG AA standards
- Important CTAs have minimum 4.5:1 contrast
- Form labels clearly readable

### Focus States
- Visible focus rings on all interactive elements
- Copper-colored focus indicators (2px solid)
- Logical tab order through forms

This design creates a professional, trustworthy appearance that emphasizes craftsmanship while remaining modern and user-friendly. The warm color palette and subtle textures evoke quality woodwork without being heavy-handed.