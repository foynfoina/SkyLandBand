---
name: Skyland Sonic
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#3e4850'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#6e7881'
  outline-variant: '#bec8d2'
  surface-tint: '#006591'
  primary: '#006591'
  on-primary: '#ffffff'
  primary-container: '#0ea5e9'
  on-primary-container: '#003751'
  inverse-primary: '#89ceff'
  secondary: '#b4136d'
  on-secondary: '#ffffff'
  secondary-container: '#fd56a7'
  on-secondary-container: '#600037'
  tertiary: '#8a5100'
  on-tertiary: '#ffffff'
  tertiary-container: '#de8712'
  on-tertiary-container: '#4d2b00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c9e6ff'
  primary-fixed-dim: '#89ceff'
  on-primary-fixed: '#001e2f'
  on-primary-fixed-variant: '#004c6e'
  secondary-fixed: '#ffd9e4'
  secondary-fixed-dim: '#ffb0cd'
  on-secondary-fixed: '#3e0022'
  on-secondary-fixed-variant: '#8c0053'
  tertiary-fixed: '#ffdcbd'
  tertiary-fixed-dim: '#ffb86e'
  on-tertiary-fixed: '#2c1600'
  on-tertiary-fixed-variant: '#693c00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-xl:
    fontFamily: Sora
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  stack-lg: 80px
  stack-md: 40px
  stack-sm: 16px
---

## Brand & Style

The design system is built to capture the high-energy, soaring essence of modern pop music. It targets a youthful, digitally native audience, evoking feelings of optimism, movement, and professional polish. 

The aesthetic is a hybrid of **Glassmorphism** and **High-Contrast Modernism**. It leverages the airy, translucent qualities of the sky through frosted surfaces and background blurs, anchored by high-energy color hits. The interface should feel weightless yet vibrant, utilizing smooth transitions and "breathable" whitespace to ensure the band's media—photography and video—remains the focal point.

## Colors

The palette is anchored in a clean, expansive white background to represent the "Sky," providing a high-contrast canvas for the energetic accents. 

- **Primary (Sky Blue):** Used for main actions, active states, and brand-heavy structural elements. It represents the core identity.
- **Secondary (Bright Pink):** Reserved for high-energy highlights, "New" tags, call-to-action hover states, and interactive flourishes.
- **Neutral:** A spectrum of cool slates and whites. Backgrounds should remain predominantly white (#FFFFFF) or very light slate (#f8fafc) to maintain a professional, airy feel.
- **Gradients:** Use linear gradients moving from Sky Blue to Bright Pink (45-degree angle) for hero moments and primary buttons to inject maximum energy.

## Typography

This design system utilizes a dual-sans-serif approach to balance impact with legibility.

- **Sora (Headlines):** A geometric, futuristic font with a wide stance. It should be used at heavy weights (700-800) for all major titles. The tight letter-spacing in larger sizes creates a "wall of sound" effect suitable for a band's energetic presence.
- **Hanken Grotesk (Body & Labels):** A sharp, contemporary grotesque that ensures readability in tour dates, biographies, and navigation. 
- **Scale:** High contrast between headline and body sizes is encouraged to create a rhythmic, editorial feel. Use uppercase labels for small metadata to add a touch of professional structure.

## Layout & Spacing

The layout follows a **fluid grid** model with a generous 12-column structure for desktop. 

- **Rhythm:** An 8px base unit governs all spacing. Vertical "stack" spacing should be aggressive (80px+) between major sections to mimic the dynamic peaks and valleys of a pop song.
- **Margins:** Large outer margins (48px on desktop) keep the content centered and "floating" in the center of the viewport.
- **Mobile:** On mobile devices, gutters compress to 16px, and multi-column grids collapse into a single vertical stack, maintaining the bold scale of the typography.

## Elevation & Depth

Depth is achieved through **Glassmorphism** rather than traditional heavy shadows.

- **The Glass Layer:** Elevated elements (cards, navigation bars, modals) use a semi-transparent white background (e.g., `rgba(255, 255, 255, 0.7)`) with a `backdrop-filter: blur(16px)`. 
- **Edge Definition:** Instead of shadows, define the edges of glass elements with a thin, 1px border of high-transparency white or a very light tint of Sky Blue to catch the light.
- **Floating Effect:** Use a singular, very soft, wide-spread ambient shadow (`0 20px 40px rgba(14, 165, 233, 0.1)`) on primary cards to suggest they are floating above a vibrant atmosphere.

## Shapes

The shape language is defined by "generous roundedness" to feel welcoming and youthful.

- **Containers:** All cards and secondary modules use a `2rem` (32px) corner radius.
- **Interactive Elements:** Buttons and input fields should be fully **pill-shaped** (circular ends) to emphasize the playful, energetic nature of the brand.
- **Media:** Photography and video embeds should follow the `rounded-xl` (24px) rule to soften the edges of the high-energy imagery.

## Components

- **Buttons:** Primary buttons use a Sky Blue to Pink gradient. They should scale up slightly (1.05x) on hover with a smooth 300ms transition. Text inside is bold and uppercase.
- **Glass Cards:** Used for tour dates or discography items. Features a blurred background, 1px translucent border, and generous internal padding (32px).
- **Chips/Badges:** Small, pill-shaped elements with a secondary pink background and white text, used for "Sold Out" or "Live" status indicators.
- **Input Fields:** Minimalist pill shapes with a light blue tinted border. On focus, the border glows with the primary Sky Blue.
- **Navigation Bar:** A fixed glass header that blurs the content beneath as the user scrolls, creating a sense of constant depth.
- **Music Player Toggle:** A signature component featuring a floating, frosted glass circle with a high-contrast pink play icon.