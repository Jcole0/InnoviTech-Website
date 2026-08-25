# InoviTech Design System

Design tokens and UI guidelines for the corporate website and online office platform.

**Theme:** Dark futuristic · glassmorphism · premium SaaS aesthetic  
**Reference mood:** Modern AI/SaaS products, Apple-level clarity, subtle cyber-tech accents

---

## 1. Color Palette

### Primary

| Name | Hex | CSS variable | Usage |
|------|-----|--------------|--------|
| Royal Blue | `#1E3A8A` | `--color-primary` | Headers, primary buttons, links |
| Electric Cyan | `#06B6D4` | `--color-accent` | Highlights, gradients, hover glow |
| Dark Slate | `#0F172A` | `--color-bg` | Page background |

### Accent

| Name | Hex | CSS variable | Usage |
|------|-----|--------------|--------|
| Neon Purple | `#8B5CF6` | `--color-secondary` | Gradients, badges, AI features |
| Soft White | `#F8FAFC` | `--color-text` | Primary text on dark |
| Light Gray | `#E2E8F0` | `--color-text-muted` | Secondary text, borders |

### Semantic

| Role | Hex | Variable |
|------|-----|----------|
| Success | `#10B981` | `--color-success` |
| Warning | `#F59E0B` | `--color-warning` |
| Error | `#EF4444` | `--color-error` |
| Info | `#3B82F6` | `--color-info` |

### Surfaces (dark UI)

| Surface | Hex | Variable |
|---------|-----|----------|
| Elevated card | `rgba(30, 41, 59, 0.6)` | `--surface-card` |
| Glass panel | `rgba(15, 23, 42, 0.72)` | `--surface-glass` |
| Border subtle | `rgba(226, 232, 240, 0.12)` | `--border-subtle` |
| Border focus | `rgba(6, 182, 212, 0.5)` | `--border-focus` |

### Gradients

```css
/* Hero / CTA backgrounds */
--gradient-hero: linear-gradient(135deg, #0F172A 0%, #1E3A8A 45%, #06B6D4 100%);
--gradient-accent: linear-gradient(90deg, #06B6D4 0%, #8B5CF6 100%);
--gradient-glow: radial-gradient(ellipse at 50% 0%, rgba(6, 182, 212, 0.25), transparent 70%);
```

### Light mode (optional sections)

Use for long-form blog or printable invoices only:

| Token | Value |
|-------|--------|
| Background | `#F8FAFC` |
| Text | `#0F172A` |
| Primary | `#1E3A8A` |

---

## 2. Typography

### Font families

| Role | Family | Fallback | Variable |
|------|--------|----------|----------|
| Headings | **Sora** | Poppins, system-ui | `--font-heading` |
| Display (hero) | **Poppins** | Sora | `--font-display` |
| Body | **Inter** | Open Sans, system-ui | `--font-body` |
| Code | **JetBrains Mono** | Consolas | `--font-mono` |

**Google Fonts import (recommended):**

```
Sora, Poppins, Inter
```

### Type scale

| Token | Size | Weight | Line height | Use |
|-------|------|--------|-------------|-----|
| `display-xl` | 3.5rem (56px) | 600 | 1.1 | Hero headline |
| `display-lg` | 2.5rem (40px) | 600 | 1.15 | Page titles |
| `heading-lg` | 2rem (32px) | 600 | 1.2 | Section titles |
| `heading-md` | 1.5rem (24px) | 600 | 1.25 | Card titles |
| `heading-sm` | 1.25rem (20px) | 500 | 1.3 | Subsections |
| `body-lg` | 1.125rem (18px) | 400 | 1.6 | Lead paragraphs |
| `body-md` | 1rem (16px) | 400 | 1.6 | Default body |
| `body-sm` | 0.875rem (14px) | 400 | 1.5 | Captions, labels |
| `overline` | 0.75rem (12px) | 600 | 1.4 | Eyebrows, badges (uppercase, letter-spacing 0.08em) |

---

## 3. Spacing & Layout

### Spacing scale (4px base)

`4, 8, 12, 16, 24, 32, 48, 64, 96, 128` → `--space-1` … `--space-10`

### Container

| Breakpoint | Max width | Padding |
|------------|-----------|---------|
| sm (640px) | 100% | 16px |
| md (768px) | 100% | 24px |
| lg (1024px) | 1024px | 32px |
| xl (1280px) | 1200px | 32px |
| 2xl (1536px) | 1280px | 40px |

### Grid

- Marketing sections: 12-column grid, gap 24px  
- Service cards: `repeat(auto-fit, minmax(280px, 1fr))`  
- Portfolio: masonry or uniform 3-column on desktop  

---

## 4. Border radius & shadows

| Token | Value | Use |
|-------|-------|-----|
| `--radius-sm` | 6px | Inputs, chips |
| `--radius-md` | 12px | Buttons, small cards |
| `--radius-lg` | 16px | Cards |
| `--radius-xl` | 24px | Hero panels, modals |
| `--radius-full` | 9999px | Pills, avatars |

| Shadow | Value |
|--------|--------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.3)` |
| `--shadow-md` | `0 4px 24px rgba(0,0,0,0.4)` |
| `--shadow-glow-cyan` | `0 0 40px rgba(6, 182, 212, 0.35)` |
| `--shadow-glow-purple` | `0 0 40px rgba(139, 92, 246, 0.3)` |

---

## 5. Components

### Buttons

| Variant | Background | Text | Border |
|---------|------------|------|--------|
| **Primary** | `--gradient-accent` or `#1E3A8A` | `#F8FAFC` | none |
| **Secondary** | transparent | `#06B6D4` | 1px cyan |
| **Ghost** | transparent | `#F8FAFC` | 1px `--border-subtle` |
| **Danger** | `#EF4444` | white | none |

- Height: 44px (default), 48px (large)  
- Padding: 12px 24px  
- Hover: slight scale (1.02), glow shadow on primary  
- Focus: 2px ring `--border-focus`, offset 2px  

### Cards (glass)

```css
background: var(--surface-glass);
backdrop-filter: blur(12px);
border: 1px solid var(--border-subtle);
border-radius: var(--radius-lg);
```

Hover: border brightens, `translateY(-4px)`, `--shadow-md`

### Inputs

- Background: `rgba(15, 23, 42, 0.8)`  
- Border: `--border-subtle`  
- Focus: cyan border + glow  
- Placeholder: `--color-text-muted` at 60% opacity  

### Navigation

- Sticky header, glass background on scroll  
- Logo left; links center or right; CTA button “Start a Project”  
- Mobile: hamburger → full-screen overlay menu  

### Badges

- Pill shape, `--gradient-accent` or solid purple  
- Service tags on portfolio: outline cyan  

---

## 6. Motion

| Pattern | Duration | Easing |
|---------|----------|--------|
| Hover transitions | 200ms | `ease-out` |
| Page section reveal | 500–700ms | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Counter stats | 1.5s | ease-out (on scroll into view) |
| Hero ambient | 8–20s | linear infinite (subtle float) |

**Respect** `prefers-reduced-motion`: disable parallax and infinite loops.

---

## 7. Iconography & imagery

- **Icons:** Lucide React or Heroicons, 1.5px stroke, 24px default  
- **Illustration:** 3D office hero — Blender/WebGL or high-quality static with CSS parallax  
- **Photography:** Team — consistent lighting, rounded `--radius-lg`  
- **Portfolio:** 16:9 thumbnails, lazy-loaded  

---

## 8. Office UI (Phase 3+)

| Area | Pattern |
|------|---------|
| Sidebar | Dark slate, cyan active indicator |
| Top bar | Search, notifications, profile |
| Kanban | Columns: Backlog / In Progress / Review / Done |
| Status colors | Todo gray, progress cyan, blocked red, done green |

Reuse same tokens; increase density (14px body, tighter spacing).

---

## 9. Accessibility

- Contrast: text on `#0F172A` — use `#F8FAFC` or `#E2E8F0` only  
- Cyan on dark for large text/links; avoid cyan alone for small body  
- Focus visible on all interactive elements  
- Alt text on all portfolio and team images  

---

## 10. Logo & wordmark

**Wordmark:** InoviTech — capitalize I and T; optional glow on “Tech”  
**Icon concept:** Abstract node/network or letter “I” with cyan gradient  

Place files in `public/brand/` when ready.

---

## 11. Implementation

Tokens live in `src/styles/tokens.css`. Import in `main.tsx` or global CSS before component styles.

When adopting Tailwind, extend `theme.extend.colors` from these variables.

---

*Version 1.0 — aligned with PRD v1.0*
