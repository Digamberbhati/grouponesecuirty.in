# Group One Security Website - Design Guidelines

## Design Approach & Philosophy

**Selected Approach:** Reference-Based with professional service industry standards
**Primary References:** Professional corporate sites like Shopify's professional tier, LinkedIn's business pages, and high-end B2B service platforms
**Core Principle:** Authoritative professionalism with accessible warmth - conveying trust, reliability, and human connection

## Color Palette

### Primary Colors
- **Background:** Pure white (0 0% 100%)
- **Text Primary:** Rich black (0 0% 10%)
- **Text Secondary:** Charcoal gray (0 0% 35%)

### Accent Colors
- **Brown Primary:** Espresso brown (25 35% 25%) - for primary buttons, key headings, navigation highlights
- **Brown Secondary:** Warm taupe (30 15% 50%) - for secondary elements, borders, subtle backgrounds
- **Black Accent:** Deep charcoal (0 0% 15%) - for strong emphasis, footer background
- **Neutral Warm:** Cream (30 20% 95%) - for section backgrounds, alternating content areas

### Interactive States
- **Hover Brown:** Darker espresso (25 40% 20%)
- **Success Green:** Forest green (145 40% 35%) - for form success states
- **Border Subtle:** Light taupe (30 10% 85%)

## Typography

**Font Families:**
- **Headings:** 'Montserrat', sans-serif (bold, authoritative)
- **Body:** 'Inter', sans-serif (clean, highly readable)
- **Accent/Numbers:** 'Poppins', sans-serif (for statistics, badges)

**Type Scale:**
- Hero Headline: text-6xl md:text-7xl lg:text-8xl, font-bold
- Section Headings: text-4xl md:text-5xl, font-bold
- Subsection Headings: text-2xl md:text-3xl, font-semibold
- Body Large: text-lg md:text-xl
- Body Regular: text-base md:text-lg
- Small/Meta: text-sm

**Line Heights:** Leading-relaxed (1.75) for body text, leading-tight (1.25) for headings

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24, 32
- **Micro spacing:** p-2, gap-4 (within components)
- **Component padding:** p-6, p-8 (cards, sections)
- **Section spacing:** py-16 md:py-24 lg:py-32 (vertical rhythm)
- **Container margins:** mx-8 md:mx-16 lg:mx-24

**Grid System:**
- Desktop: 3-4 column grids for services/testimonials
- Tablet: 2 columns
- Mobile: Single column, full-width
- Max container width: max-w-7xl with px-6 lg:px-8

**Vertical Rhythm:**
- Hero: 85vh minimum with proper content centering
- Content sections: Natural height with py-20 to py-32
- Alternating section backgrounds (white/cream) for visual separation

## Component Library

### Navigation Header (Sticky)
- White background with subtle shadow on scroll
- Logo (left), navigation links (center), CTA button (right)
- Mobile: Hamburger menu with slide-in panel
- Height: h-20, sticky top-0, z-50
- Phone numbers visible on desktop: text-sm in brown-secondary

### Hero Section (Home)
- **Background:** Professional security team image with dark gradient overlay (gradient from transparent to black at 60% opacity)
- **Height:** min-h-[85vh] with centered content
- **Content:** Large headline, subheadline, dual CTA buttons (primary brown, secondary outline with backdrop-blur-md bg-white/10)
- **Trust Indicators:** Small badges below CTAs ("24/7 Available", "500+ Clients Protected", "15+ Years Experience")

### Service Cards
- White background with hover shadow transition
- Brown icon circle (w-16 h-16) at top
- Title (text-2xl, font-semibold)
- Description (text-gray-600, 3-4 lines)
- "Learn More" link in brown
- Border: border border-brown-secondary/20, rounded-xl
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-8

### Testimonial Cards
- Cream background (bg-cream)
- Client photo: rounded-full w-20 h-20 with brown border
- 5-star rating display (brown filled stars)
- Quote text in italic, text-lg
- Client name (font-semibold), designation, company (text-sm, gray)
- Padding: p-8, rounded-2xl

### Gallery Grid
- Masonry-style grid using columns-2 md:columns-3 lg:columns-4
- Images: rounded-lg, hover scale transform
- Lightbox: Full-screen overlay with dark background, navigation arrows, close button
- Categories filter tabs above grid (All, Security Staff, Events, Client Sites)

### Contact Form
- Two-column layout on desktop (form left, info/map right)
- Input fields: White bg, brown border on focus, rounded-lg, p-4
- Labels: text-sm, font-medium, mb-2
- Submit button: Full-width brown button with hover state
- Contact info cards with icons (phone, email, location) in brown circles

### Footer
- Dark background (bg-black-accent, text-white)
- Four columns: About, Quick Links, Services, Contact
- Social media icons: Brown on hover
- Bottom bar: Copyright, policy links
- Padding: pt-16 pb-8

### CTA Sections
- Full-width brown background sections
- White text, large headline
- Dual buttons (white with brown text, outline white)
- Centered content with max-w-4xl

## Images

### Required Images with Descriptions

**Hero Section (Home):**
- Large hero image showing professional security guards in uniform standing alert at a corporate building entrance, daytime, well-lit, conveying professionalism and vigilance

**About Us Page:**
- Team photo showing diverse security staff in Group One uniforms, professional group shot, warm and approachable yet authoritative

**Services Page (5 Images):**
1. Security Guard: Professional guard at building entrance with clipboard
2. Gun Man: Armed security personnel in tactical stance, professional setting
3. PSO: Personal security officer escorting VIP, discrete protection
4. Housekeeping: Well-groomed cleaning staff in professional uniforms
5. Bouncers: Strong security team at event entrance, professional event setting

**Gallery Page (12-15 Images):**
- Security staff at various client locations
- Event security teams managing crowds
- Corporate office security setups
- Training sessions and team briefings
- Client facilities being protected

**Testimonials:**
- 3-5 professional headshots of clients (business attire, corporate setting)

## Animations & Interactions

**Minimal, Purpose-Driven:**
- Smooth scroll behavior (scroll-behavior: smooth)
- Card hover: subtle shadow increase, scale-105 transform
- Button hover: Darker shade, no complex animations
- Image gallery: Smooth fade-in lightbox
- Testimonial carousel: Slide transition, 5-second auto-advance
- Intersection animations: Fade-up on scroll for section headings (opacity + translateY)

**No Distracting Animations:** Avoid parallax, excessive transitions, or animated backgrounds

## Accessibility & Performance

- All images lazy-loaded (loading="lazy")
- Alt text for all images describing security context
- ARIA labels on navigation, forms, interactive elements
- Focus visible states: ring-2 ring-brown-primary on keyboard navigation
- Minimum 4.5:1 contrast ratio for all text
- Touch targets: minimum 44x44px for mobile
- Semantic HTML: header, nav, main, section, footer

## Page-Specific Layouts

**Home:** Hero → Why Choose (3 columns) → Services Preview (grid) → Testimonials Carousel → CTA Section
**Services:** Header → Service Cards Grid → Detailed descriptions → Comparison table → CTA
**Gallery:** Filter tabs → Masonry grid → Lightbox functionality
**Contact:** Two-column (form + map/info) → FAQ accordion below
**Policies:** Clean single-column, prose-style max-w-4xl, clear section headings

This design conveys professional authority while remaining approachable, using brown/black accents to create warmth and trustworthiness essential for a security services brand.