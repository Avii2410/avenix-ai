# Design Brief

## Tone

Refined minimalism with warmth—professional, trustworthy, outcome-focused. Not corporate-cold; emphasizes business results over technology.

## Differentiation

Trust-through-clarity aesthetic. Every section builds confidence via outcome-focused messaging and clean visual hierarchy earned through spacing and subtle color separation.

## Color Palette

| Token | Light (L C H) | Dark (L C H) | Purpose |
|-------|---------------|-------------|---------|
| background | 0.98 0 0 | 0.12 0 0 | Page background |
| foreground | 0.20 0 0 | 0.96 0 0 | Primary text |
| primary | 0.48 0.15 264 | 0.62 0.16 264 | CTAs, highlights (professional blue) |
| secondary | 0.88 0.04 264 | 0.25 0.04 264 | Section backgrounds, depth (soft slate) |
| accent | 0.65 0.12 185 | 0.72 0.14 185 | Trust signals, badges (warm teal) |
| card | 1.0 0 0 | 0.16 0 0 | Card surfaces |
| border | 0.92 0.01 264 | 0.24 0.02 264 | Subtle dividers |
| input | 0.96 0.01 264 | 0.22 0.02 264 | Form inputs |
| muted | 0.94 0.02 264 | 0.22 0.02 264 | Secondary UI |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| Display | General Sans | Headlines, section titles, CTA text |
| Body | DM Sans | Body copy, form labels, descriptions |
| Mono | JetBrains Mono | Badges, codes, technical elements |

## Structural Zones

| Zone | Background | Border | Shadow | Purpose |
|------|------------|--------|--------|---------|
| Header | card (white/dark) | border-b subtle | none | Sticky nav, sticky CTA |
| Hero | background | none | none | Primary message, CTAs |
| Section (odd) | background | none | none | Problem, solution, how-it-works |
| Section (even) | secondary | none | none | Visual rhythm break |
| Card | card | border | shadow-card | Features, testimonials, packages |
| Elevated | card | none | shadow-elevated | Highlighted packages, featured items |
| Footer | secondary | border-t subtle | none | Contact, links |

## Spacing & Rhythm

- Base unit: 4px
- Compact (sm): 8px, 12px
- Medium (md): 16px, 24px
- Generous (lg): 32px, 48px
- Sections: 64px vertical spacing

## Component Patterns

- Buttons: primary (filled blue, white text), secondary (outlined blue)
- Forms: input (light border, rounded-lg), labels (bold body font)
- Cards: rounded-lg, shadow-card, p-24px
- Section headers: h2 (display font, 32px), subtext (muted foreground)
- Badges: small pill-shaped, accent color background
- CTA sticky: floating WhatsApp button (bottom-right, primary color)

## Motion

- All transitions: 0.3s cubic-bezier(0.4, 0, 0.2, 1) (smooth easing)
- Hover states: 2% lightness shift on interactive elements
- No entrance animations; focus on interaction feedback

## Constraints

- No generic AI buzzwords; outcome-focused only
- No gradients (except gradient-text utility for headlines)
- No neon or glow effects; soft shadows only
- No bouncy animations; all motion purposeful
- White + blue + teal palette only; no color inflation

## Signature Detail

WhatsApp CTA presence throughout (header sticky, multiple sections, footer) reinforces lead-gen purpose. Trust built through clarity: clean spacing, high-contrast text, transparent hierarchy—visual honesty.
