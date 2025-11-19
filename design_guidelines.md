# Design Guidelines – E-book Landing Page "Como ter mais Foco e Concentração"

## Design Approach
Sales-focused landing page with strong visual hierarchy, conversion optimization, and professional credibility. Drawing inspiration from high-converting digital product sales pages (Gumroad, ConvertKit landing pages) with emphasis on clear value proposition and friction-free purchase flow.

## Core Design Principles
1. **Conversion-First**: Every element guides toward the PIX purchase action
2. **Trust & Credibility**: Professional design builds confidence in the R$ 19.90 investment
3. **Clarity Over Creativity**: Information hierarchy prioritizes comprehension
4. **Scannability**: Visitors should grasp value in 5 seconds

## Typography System

**Primary Font**: Inter or Poppins (Google Fonts)
- Hero Title: 4xl-6xl (responsive), font-bold, tracking-tight
- "FOCO E CONCENTRAÇÃO" within title: font-extrabold, text-5xl-7xl, distinct treatment
- Subtitle: xl-2xl, font-medium, opacity-90
- Section Headers: 2xl-3xl, font-bold
- Body Text: base-lg, font-normal, leading-relaxed
- Price Text: 3xl-4xl for promotional, xl with line-through for original
- Button Text: lg-xl, font-semibold, uppercase

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistency
- Section padding: py-16 to py-24 (desktop), py-12 to py-16 (mobile)
- Container: max-w-6xl mx-auto px-6
- Component gaps: gap-6 to gap-12
- Card padding: p-6 to p-8

**Page Structure** (Single column, centered flow):

1. **Header** (py-6)
   - Optional simple logo or brand text aligned left
   - Clean, minimal header - no distracting navigation

2. **Hero Section** (py-20 to py-32)
   - Two-column layout (lg:grid-cols-2, gap-12)
   - Left: Title, subtitle, price display, CTA button
   - Right: E-book cover image (/mnt/data/1763498931.png), drop-shadow effect
   - Mobile: Stack image first, then content

3. **Benefits Section** (py-20)
   - Grid layout: md:grid-cols-2 lg:grid-cols-3
   - 6-8 benefit cards with icons (use Heroicons)
   - Each card: icon, bold heading, 1-2 sentence description
   - Cards with subtle border, rounded corners, p-6

4. **E-book Specifications** (py-20, bg-subtle)
   - Single column, max-w-4xl
   - Large heading "O que você vai encontrar"
   - Two-column list (md:grid-cols-2) of specifications:
     * 25 páginas objetivas e práticas
     * Estratégias para melhorar foco
     * Técnicas baseadas em neurociência
     * Exercícios práticos aplicáveis
     * Design profissional
     * Ideal para estudantes, profissionais, empreendedores
   - Checkmark icons beside each item

5. **Final CTA Section** (py-24)
   - Centered content, max-w-3xl
   - Repeat price offer (larger, more prominent)
   - Urgency element: "Oferta por tempo limitado"
   - Large CTA button
   - Trust indicator below: "Pagamento 100% seguro via PIX"

## Component Specifications

**Price Display**:
- Original price: text-xl with line-through decoration, opacity-60
- "De R$ 79,90"
- Promotional price: text-5xl font-extrabold, vibrant accent color
- "Por apenas R$ 19,90"
- Savings badge: "ECONOMIZE R$ 60" in bright accent background

**CTA Button "PAGUE COM O PIX"**:
- Size: Large and commanding (py-4 px-12, text-xl)
- Vibrant accent color background (contrasts with dark blue)
- White text, font-semibold, uppercase
- Rounded-lg border radius
- Shadow effect for depth
- Hover: Slight scale transform (scale-105), increased shadow
- Include PIX icon or payment indicator

**Benefit Cards**:
- White/light background with subtle border
- Rounded corners (rounded-xl)
- Icon at top: 3xl size, accent color
- Heading: font-bold, text-lg
- Description: text-base, opacity-80
- Padding: p-6, hover effect: subtle shadow increase

**E-book Image Treatment**:
- Drop shadow: shadow-2xl
- Slight rotation effect: rotate-2 for visual interest
- Responsive sizing: max-w-sm to max-w-md
- Ensure high quality display of cover

## Images

**Hero E-book Cover**: 
- Path: /mnt/data/1763498931.png
- Placement: Right side of hero section (desktop), top on mobile
- Treatment: Drop shadow, optional subtle rotation, high-quality rendering
- Purpose: Visual proof of product quality and professionalism

**Icons**: 
- Use Heroicons library (outline style)
- Consistent size and weight throughout
- Accent color for visual cohesion

## Visual Hierarchy Rules

1. Eyes land on "FOCO E CONCENTRAÇÃO" first (largest, boldest)
2. Then promotional price "R$ 19,90" (size + color contrast)
3. Then CTA button (position + vibrant color)
4. Supporting content follows natural reading flow
5. Final CTA section reinforces action opportunity

## Responsive Behavior

**Mobile (< 768px)**:
- Single column stack
- Hero image displays first, then content
- Reduce title size to 3xl-4xl
- Full-width CTA buttons
- Benefits: single column grid
- Maintain padding proportions (py-12 vs py-20)

**Desktop (≥ 768px)**:
- Two-column hero layout
- Multi-column benefit grids
- Generous whitespace breathing room
- Larger typography scaling

## Accessibility & Readability

- Minimum font size: 16px (base)
- Line height: leading-relaxed for body text
- High contrast ratios for text
- Touch targets: Minimum 44px for buttons
- Semantic HTML structure
- Alt text for e-book cover image

## Trust & Conversion Elements

- "Pagamento seguro via PIX" reassurance
- "Acesso imediato após pagamento" benefit
- "25 páginas de conteúdo prático" specificity
- Professional design conveys value justification
- Clear, transparent pricing display
- Minimal friction to purchase (single CTA action)