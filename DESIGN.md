# Design System — Healthy Vignettes

**Last updated:** 2026-06-18  
**Status:** Approved  
**Preview:** `design-system/preview.html` (open in browser to see all components live)

---

## Product Context

| Field | Value |
|-------|-------|
| **Product** | Healthy Vignettes — HIPAA-aligned medical AI scribe + EHR management platform |
| **Target users** | Physicians, nurses, hospital administrators, practice managers |
| **Products marketed** | EHR Platform · Data Migration (EHR-to-EHR porting) · Healthcare Hiring |
| **Site type** | Marketing site + documentation portal (Astro 6.4.7 + React + Tailwind v4) |
| **App type** | Clinical web application (React + shadcn/ui + Tailwind v3) |

**Memorable thing:** *"This is serious clinical software."* — every design decision reinforces precision, trust, and HIPAA-grade competence. Not cold. Not corporate. Warm precision.

---

## Aesthetic Direction

**Direction:** Clinical Precision with Organic Warmth  
**Decoration:** Intentional — product UI mockups are the primary hero element. No stock photography of doctors.  
**Mood:** Like a well-designed medical instrument — a Littmann stethoscope, not a startup pitch deck. Precise and purposeful, warmed by an organic green palette.

**Competitive positioning:** Every clinical AI competitor (Abridge, Canvas, Nabla, Nuance) uses dark navy/corporate blue. Healthy Vignettes' forest green is a deliberate category differentiator — green signals clinical life, not enterprise software. This palette is unique in the clinical AI market.

---

## Typography

### Font stack

| Role | Font | Weight | Notes |
|------|------|--------|-------|
| **Hero headline** | Sora | 800 | Site headlines only — large, tight tracking |
| **Section heading** | Sora | 700 | h2, h3 across all pages |
| **UI labels / nav** | Sora | 600 | Card titles, nav items, form section headers |
| **Body copy** | Instrument Sans | 400–600 | Replaces Lato (overused in category). More precise, same warmth. |
| **UI body / descriptions** | Instrument Sans | 400 | All paragraphs, form hints, card descriptions |
| **Clinical data / IDs** | Geist Mono | 400–600 | Patient IDs, timestamps, lab values, code. Always use `tabular-nums`. |
| **Code** | Geist Mono | 400 | API docs, code blocks |

### Loading (Google Fonts CDN)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wdth,wght@0,75..100,400..700;1,75..100,400..700&family=Geist+Mono:wght@400;500;600&family=Sora:wght@400;600;700;800&display=swap" rel="stylesheet">
```

### CSS variables

```css
--font-sora:  "Sora", sans-serif;
--font-sans:  "Instrument Sans", "Helvetica Neue", sans-serif;
--font-mono:  "Geist Mono", "Menlo", monospace;
```

### Type scale

| Token | Size | Weight | Line-height | Tracking | Usage |
|-------|------|--------|-------------|----------|-------|
| `--text-hero` | clamp(38px, 5vw, 60px) | 800 | 1.05 | -0.028em | Hero headlines |
| `--text-h1` | clamp(38px, 5vw, 60px) | 800 | 1.05 | -0.028em | Page titles |
| `--text-h2` | clamp(24px, 3vw, 36px) | 700 | 1.1 | -0.025em | Section headings |
| `--text-h3` | 20px | 700 | 1.2 | -0.02em | Card titles, sub-sections |
| `--text-lead` | 17px | 400 | 1.65 | 0 | Hero subtext, feature descriptions |
| `--text-body` | 15px | 400 | 1.65 | 0 | Standard body copy |
| `--text-sm` | 13.5px | 400–600 | 1.5 | 0 | UI labels, descriptions |
| `--text-xs` | 12px | 400 | 1.4 | 0 | Hints, captions, metadata |
| `--text-label` | 11px | 700 | 1 | 0.08em | Section labels, table headers (uppercase) |
| `--text-mono` | 13px | 400 | 1.6 | 0 | Patient IDs, clinical values |
| `--text-mono-sm` | 11.5px | 400 | 1.4 | 0 | Compact data, IDs in tables |

### Blacklisted fonts

Never use as primary: Inter, Roboto, Arial, Helvetica, Open Sans, **Lato** (previously used — overused in SaaS), Montserrat, Poppins, Space Grotesk.

---

## Color System

### Website brand palette (marketing site)

| Token | Hex | HSL | Usage |
|-------|-----|-----|-------|
| `--g` / `--hv-green` | `#2E6B1A` | hsl(107, 61%, 26%) | Primary CTA, links, active states |
| `--g-mid` | `#4A9B22` | hsl(100, 63%, 37%) | Hover states, active indicators |
| `--g-lt` / `--hv-green-light` | `#6CB52D` | hsl(95, 60%, 44%) | Accent, badges, animated dots |
| `--g-bg` | `#E8F0E2` | — | Tag backgrounds, hover fills |
| `--g-bd` | `#C4D9B0` | — | Tag borders, dividers in green context |
| `--dark` | `#141A0E` | — | Near-black text, green-undertoned (not pure black) |
| `--forest` | `#1F3A0E` | — | Dark section backgrounds |
| `--body` | `#5A6352` | — | Body text — sage-tinted gray |
| `--muted` | `#7A8476` | — | Secondary text, metadata |
| `--subtle` | `#9AA092` | — | Placeholder, de-emphasized |
| `--bg` | `#F5F4EF` | — | Page background — warm off-white |
| `--surf` | `#FFFFFF` | — | Card surfaces |
| `--bd` | `#D4D9CE` | — | Borders, dividers |
| `--row` | `#EEF1EB` | — | Table row alternates, section fills |

### App UI palette (HV-CODE-frontend — clinical teal)

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | hsl(173, 58%, 28%) | Primary buttons, focus rings, active states |
| `--primary-foreground` | #FFFFFF | Text on primary |
| `--secondary` | hsl(195, 65%, 90%) | Secondary buttons, tinted fills |
| `--secondary-foreground` | hsl(215, 28%, 18%) | Text on secondary |
| `--accent` | hsl(280, 70%, 93%) | Accent fills (purple tint — used sparingly) |
| `--muted` | hsl(195, 35%, 92%) | Muted backgrounds |
| `--muted-foreground` | hsl(215, 18%, 38%) | Muted text |
| `--background` | hsl(195, 32%, 98%) | App page background |
| `--card` | #FFFFFF | Card background |
| `--border` | hsl(195, 18%, 86%) | All borders |
| `--ring` | hsl(173, 58%, 28%) | Focus ring color |
| `--radius` | 0.625rem (10px) | Default border radius |

### Semantic colors (both palettes)

| Role | Hex | Usage |
|------|-----|-------|
| **Success** | `#2E6B1A` (website green) / hsl(173, 58%, 28%) (app) | Confirmed status, SOAP approved, HIPAA badges |
| **Warning** | `#A86B00` | Pending review, abbreviation conflict, slow connection |
| **Error / Destructive** | `#8B2020` (brand) / hsl(0, 72%, 46%) (app) | Record errors, session failures, delete actions |
| **Info** | `#2C6E9E` | Informational alerts, migration notices |

### Dark mode strategy

Dark mode applies to the app (not the marketing site). The forest green palette inverts gracefully:

| Light token | Dark value |
|-------------|-----------|
| `--background` | hsl(215, 28%, 9%) — soft dark blue-gray |
| `--card` | hsl(215, 26%, 11%) |
| `--foreground` | hsl(210, 25%, 96%) |
| `--primary` | hsl(173, 62%, 58%) — lightened for dark contrast |
| `--primary-foreground` | hsl(215, 35%, 8%) |
| `--muted` | hsl(215, 20%, 18%) |
| `--muted-foreground` | hsl(215, 14%, 72%) |
| `--border` | rgba(255,255,255, 0.08) |

**Rule:** Never invert to pure black (#000). Use the soft dark blue-gray to reduce eye strain during long clinical sessions.

---

## Spacing

**Base unit:** 8px  
**Density:** Slightly tighter than competitors. Clinicians are data-literate — information density reads as professionalism.

| Token | Value | Usage |
|-------|-------|-------|
| `--sp-1` | 4px | Icon gaps, tight padding |
| `--sp-2` | 8px | Internal component padding |
| `--sp-3` | 12px | Form field gaps |
| `--sp-4` | 16px | Card inner padding, form fields |
| `--sp-5` | 24px | Card padding, section inner |
| `--sp-6` | 32px | Between card groups |
| `--sp-7` | 48px | Section padding (mobile) |
| `--sp-8` | 64px | Between major sections |
| `--sp-9` | 96px | Full section padding (desktop) |
| `--sp-10` | 128px | Hero sections |

---

## Layout

| Property | Value |
|----------|-------|
| **Max content width** | 1180px |
| **Grid columns** | 12-column · 24px gutter |
| **Breakpoints** | sm: 640px · md: 768px · lg: 900px · xl: 1180px |
| **Approach** | Grid-disciplined — strict columns, predictable alignment |
| **Mobile** | Stack all grids to single column below 640px |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--r1` | 4px | Inline chips, tight elements |
| `--r2` | 6px | Small buttons, badges |
| `--r3` | 10px | Form inputs, default buttons |
| `--r4` | 14px | Cards, table containers |
| `--r5` | 20px | Large cards, hero mockup |
| `--rpill` | 999px | Pill buttons, round badges, nav CTAs |

---

## Motion

**Approach:** Intentional — not theatrical. Medical software signals precision by not over-animating.  
**Philosophy:** Every animation should aid comprehension or signal state. Ornamental animations belong on consumer apps, not clinical tools.

| Token | Duration | Easing | Usage |
|-------|----------|--------|-------|
| `--dur-micro` | 80ms | ease | Hover color changes |
| `--dur-fast` | 150ms | ease-out | Button transitions, focus rings |
| `--dur-med` | 250ms | ease-in-out | Panel open/close, tab switch |
| `--dur-long` | 400ms | ease-in-out | Page transitions, drawer open |

| Animation | Spec | Usage |
|-----------|------|-------|
| `hv-fade-up` | opacity 0→1 + translateY 14px→0 · 160ms ease-out | Page element entrance |
| `hv-pulse` | scale 1→0.8 + opacity 1→0.4 · 2s ease infinite | Recording indicator, live status dots |
| `hv-float` | translateY 0→-12px→0 · 7s ease-in-out infinite | Hero UI mockup floating |
| `hv-wave` | scaleY 0.25→1→0.25 · 1.0–1.4s ease infinite | Live transcription waveform bars |

---

## Components (shadcn/ui — HV-CODE-frontend)

All components use shadcn/ui primitives with Radix UI. See `HV-CODE-frontend/src/components/ui/` for source.

### Core components

| Component | File | Notes |
|-----------|------|-------|
| **Button** | `button.tsx` | Variants: default, secondary, outline, ghost, destructive, link. Sizes: sm, default, lg, icon. Website adds: `btn-brand` (pill, forest green). |
| **Badge** | `badge.tsx` | Variants: default, secondary, outline, destructive. Extended: ok (green), warn (amber), info (blue), gray. |
| **Card** | `card.tsx` | Card + CardHeader + CardTitle + CardDescription + CardContent + CardFooter. |
| **Input** | `input.tsx` | Text, email, password, number. States: default, focus (teal ring), error (red border). |
| **Textarea** | `textarea.tsx` | Resizable. Same focus/error states as Input. |
| **Select** | `select.tsx` | Radix Select. Custom chevron via CSS. |
| **Checkbox** | `checkbox.tsx` | Radix Checkbox. Teal fill when checked. |
| **Radio Group** | `radio-group.tsx` | Radix Radio. Teal indicator. |
| **Switch** | `switch.tsx` | 40×22px thumb. Teal when on. |
| **Slider** | `slider.tsx` | Range input. `accent-color: var(--t)`. |
| **Label** | `label.tsx` | 13px / 600 weight / dark color. |
| **Form** | `form.tsx` | react-hook-form integration. Wraps field + label + message. |
| **Alert** | `alert.tsx` | Variants: default, destructive. Extended in app: ok, warn, info. |
| **Alert Dialog** | `alert-dialog.tsx` | Destructive confirmation flow. |
| **Dialog** | `dialog.tsx` | Full modal — title, description, footer actions. |
| **Sheet** | `sheet.tsx` | Slide-over panel. Used for patient add/edit forms. |
| **Drawer** | `drawer.tsx` | Bottom sheet on mobile. |
| **Tabs** | `tabs.tsx` | Scrollable list on mobile (custom scroll logic). Border-bottom active indicator. |
| **Accordion** | `accordion.tsx` | Clinical form sections. Chevron rotation on open. |
| **Progress** | `progress.tsx` | Teal fill. Used for onboarding, file upload, migration. |
| **Skeleton** | `skeleton.tsx` | Shimmer animation. Matches bg/border colors. |
| **Avatar** | `avatar.tsx` | Initials fallback. Sizes: sm(28px), md(36px), lg(48px), xl(64px). |
| **Table** | `table.tsx` | Full table primitives. Always use Geist Mono for IDs/values. |
| **Pagination** | (custom) | Previous/Next + page numbers. Active page: teal fill. |
| **Breadcrumb** | `breadcrumb.tsx` | `/` separator. Current page: dark + bold. |
| **Dropdown Menu** | `dropdown-menu.tsx` | Radix DropdownMenu. Destructive items in `--err` red. |
| **Context Menu** | `context-menu.tsx` | Right-click. Same styles as Dropdown. |
| **Popover** | `popover.tsx` | Used for date pickers, filter panels. |
| **Hover Card** | `hover-card.tsx` | Preview card on hover. |
| **Tooltip** | `tooltip.tsx` | Dark background, white text, bottom-arrow. Max 200px wide. |
| **Command** | `command.tsx` | ⌘K palette. Sections: recent, actions. Keyboard navigable. |
| **Calendar** | `calendar.tsx` | Month grid. Today: teal fill. Selected: teal-light fill. |
| **Date Range Picker** | `date-range-picker.tsx` | Start/end selection. Used for reporting filters. |
| **Navigation Menu** | `navigation-menu.tsx` | Radix NavigationMenu. Used in site nav dropdowns. |
| **Menubar** | `menubar.tsx` | App-level menu bar. |
| **Collapsible** | `collapsible.tsx` | Single section toggle. |
| **Scroll Area** | `scroll-area.tsx` | Custom scrollbar. `thumb: #CBD8BC · track: #F1F3EC`. |
| **Separator** | `separator.tsx` | 1px `--bd` color horizontal/vertical divider. |
| **Resizable** | `resizable.tsx` | Split pane layouts. |
| **Toggle** | `toggle.tsx` | Single toggle button. Teal active state. |
| **Toggle Group** | `toggle-group.tsx` | Multi-toggle (e.g. filter by role). |
| **Toast / Sonner** | `sonner.tsx` | Bottom-center toasts. Success (green), error (red), info (teal). |
| **Input OTP** | `input-otp.tsx` | 6-digit OTP. Individual boxes, 44×48px. Used for staff login. |
| **Aspect Ratio** | `aspect-ratio.tsx` | Used for embedded media. |
| **Carousel** | `carousel.tsx` | Embla-based. Used for testimonial / feature slides. |
| **Chart** | `chart.tsx` | recharts wrapper. Uses palette colors. |
| **Phone Input** | `phone-input.tsx` | Country code + number. |
| **Location Selector** | `location-selector.tsx` | Country/city combo. Used in patient registration. |
| **Async Button** | `async-button.tsx` | Button with loading spinner on click. |
| **Editable Section** | `editable-section.tsx` | Read-only display → form on edit click. Used in patient profile. |
| **Patient Header** | `patient-header.tsx` | Avatar + name + specialty + initials. Shows above all patient forms. |
| **App Version Badge** | `app-version-badge.tsx` | Version string badge in sidebar footer. |

### Sidebar layout

```
SidebarProvider
  ├── Sidebar (200px expanded · 48px icon-only)
  │   ├── SidebarHeader (logo)
  │   ├── SidebarContent
  │   │   ├── SidebarGroup (section label)
  │   │   └── SidebarMenuItem (with SidebarMenuButton)
  │   └── SidebarFooter (user + version badge)
  └── SidebarInset (main content area)
      ├── Header bar
      └── Page content
```

Active item: `border-left: 3px solid var(--t)` + teal-light background.

### Form patterns

All forms use `react-hook-form` + `zod` schemas from `src/schemas/`. Pattern:

```tsx
<Form {...form}>
  <FormField name="fieldName" render={({ field }) => (
    <FormItem>
      <FormLabel>Label</FormLabel>
      <FormControl><Input {...field} /></FormControl>
      <FormDescription>Helper text</FormDescription>
      <FormMessage /> {/* validation error */}
    </FormItem>
  )} />
</Form>
```

---

## Clinical-Specific Patterns

### Patient data display rules

1. **Always use Geist Mono** for: patient IDs, timestamps, lab values, blood pressure, dosages, vitals.
2. **Never truncate** medical record IDs — display in full.
3. **Status badges** follow the semantic color system: confirmed (green) / pending (amber) / error (red) / archived (gray).
4. **SOAP notes** display S/O/A/P as bold single-letter prefixes with body text alongside.
5. **Abbreviation chips** — expanded term in green pill badge inline with transcript text.

### Accessibility rules (WCAG AA minimum, WCAG AAA preferred)

- All text on colored backgrounds must meet 4.5:1 contrast ratio minimum.
- Form error states must not rely on color alone — always include an icon or text message.
- Every interactive element must have a visible focus ring: `box-shadow: 0 0 0 3px hsla(173,58%,28%,.12)`.
- Clinical data must be readable at 150% zoom without horizontal scroll.
- Session timeout warning must give 2-minute advance notice (HIPAA `SessionIdleGuard`).

---

## HIPAA Design Constraints

- **No PHI in URLs** — patient names and IDs must not appear in query strings.
- **No PHI in console logs** — do not `console.log` any form field containing patient data.
- **Audit-visible actions** — all destructive actions (delete, modify, export) require a confirmation dialog.
- **Session idle** — `SessionIdleGuard` shows a warning at 28 minutes, logs out at 30 minutes.
- **Auth gates** — `/features` and `/docs` pages are behind JWT auth. Do not remove `export const prerender = false` from these pages.

---

## Design Decisions Log

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-06-18 | Replace Lato with Instrument Sans for body | Lato is overused in SaaS; Instrument Sans is more precise, same warmth. Both AI voices independently agreed. |
| 2026-06-18 | Deepen primary green #3E7A1E → #2E6B1A | Lighter green read as "garden center" not "clinical authority." |
| 2026-06-18 | Sora Bold for hero (rejected Instrument Serif italic) | Serif italic was too editorial for user preference. Sora is established, distinctive in the category. |
| 2026-06-18 | No blue in brand palette | Every clinical AI competitor uses blue. Forest green is the differentiator — unique in the market. |
| 2026-06-18 | Product UI mockups in hero (no stock photography) | Shows real software → stronger "we actually built this" trust signal than aspirational doctor photos. |
| 2026-06-18 | Slightly tighter spacing than competition | Physicians are data-literate; density reads as professionalism, not crowding. |
| 2026-06-18 | Auth gate on /features and /docs | IP protection — detailed feature docs could be recreated by competitors. |
| 2026-06-18 | Non-httpOnly JWT cookie `hv_token` | Client-side JS needs to decode name/role for nav display without SSR on every static page. |
