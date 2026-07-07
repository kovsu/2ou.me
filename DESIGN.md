# SPEC-2OU Design System

2ou.me is a quiet engineering exhibit: a personal site that reads like a
technical sheet, not a portfolio template. The interface should feel precise,
dark, sparse, and documented. Kami is a reference for typesetting discipline,
not for parchment color, serif hierarchy, or document ornament.

## Principles

1. Content first, spectacle second. WebGL is the home background material, not a
   separate exhibit box.
2. Lines are no longer the main motif. Keep them only for dense status/table
   information.
3. Use black, white, graphite, and one cold blue accent. No gradients.
4. Typography carries hierarchy. Prefer size, spacing, and mono metadata over
   heavy weights.
5. Repeated surfaces should feel like records in a system, not generic cards.

## Tokens

| Token | Role |
| --- | --- |
| `background` | Page canvas |
| `foreground` | Primary ink |
| `muted` | Recessed surface step |
| `surface` | Slightly lifted dark/light panel |
| `muted-foreground` | Secondary copy and metadata |
| `border` | Functional rules and table cells |
| `accent` | Active navigation, section numbers, links, focus |
| `mark` | Fixed sheet furniture and faint axes |

Accent usage should stay below 10% of any viewport. If a section already has an
accent number, links in that section should usually stay monochrome.

## Typography

Space Grotesk is the display and body face. JetBrains Mono is the instrument
face for labels, dates, coordinates, status, and section numbering. Noto Sans SC
covers Chinese copy. Font weights are capped at 500.

| Utility | Use |
| --- | --- |
| `text-label-11` | Dense coordinates, counters |
| `text-label-12` | Labels, nav, dates, tags |
| `text-copy-14` | Compact UI copy |
| `text-copy-16` | Body copy and list titles |
| `text-copy-18` | Lede copy |
| `text-title-24` | Section headings |
| `text-display-48` | Page titles |
| `text-display-72` | Home identity |

Headings balance. Paragraphs use pretty wrapping. Code keeps normal wrapping
rules and dark code surfaces in both themes.

## Layout Recipes

### Site Shell

Every public page uses the same outer rhythm: `px-6 py-10` on mobile,
`md:px-12 md:py-12` on larger screens. The page shell is `w-full max-w-5xl` so
the glass header does not change width between routes. Content pages close with
a title-block footer; home stays as one intro sheet.

### Home

The home page is a single self-introduction sheet: identity, short bio, and
social links over a low-luminance WebGL material field. It does not surface
recent writing or project records; those live behind navigation.

### Writing

Writing is a year-indexed record. Posts are rows with title, description, and
date aligned as metadata. Avoid blog-card grids.

### Article

Articles use a narrow reading measure with a TOC rail on wide screens and a
sticky TOC control on mobile. Article endings close with `■ EOF` and a `cd ../`
style return link.

### Projects

Projects are engineering records. Each project surface shows type, title,
description, repository facts, and outbound direction. Logo color is allowed
only on hover.

## Component Rules

- Header: iOS-like floating glass bar with avatar home link, icon+text nav
  links, and theme toggle. Use blur, translucency, pill states, sans medium
  labels, and soft shadow instead of linework or mono labels.
- Footer: one ruled title block with site, links, coordinates, revision.
- Section label: mono index plus muted uppercase title.
- Cards: use only for project records. Border and background step, no shadow.
- Links: color changes and small arrow movement only.
- Home social links: icon+text pills with sans medium labels, matching header
  control language.
- Motion: entry opacity/translate only; interaction feedback under 200ms.
- WebGL background: homepage only, full-bleed Three.js `ShaderMaterial`, low
  contrast, no grid, no character art.
- Theme switch: circular View Transition from the toggle remains the signature
  micro-interaction.

## Craft Borrowed From UI Skills

- Motion must justify itself. Delete motion on frequent controls; keep first-load
  reveal, route crossfade, and the theme transition only because they orient the
  page.
- Animate compositor properties by default. Avoid `transition-all`, avoid layout
  reveal animations, and avoid scroll-event-driven animation.
- Pressable controls need immediate feedback only when it does not disturb text
  reading. Use subtle scale on icon-like controls; keep prose links still.
- Every interactive control has a native element and an accessible name. Add ARIA
  only when native semantics do not already cover it.
- Metadata is part of the design system: title template, canonical, OG, Twitter,
  theme color, and icon choices must follow the same site language.

## Prompt Guide

- "Create a SPEC-2OU section with a mono `text-label-12` index in `accent`, a
  muted uppercase label, and content in `text-copy-16` inside the standard
  site shell."
- "Create a project record using `bg-surface`, `border-border`, 4px radius,
  mono metadata, and hover only on border color, logo opacity, and arrow
  translate."
- "Create article prose with `text-copy-16` body, `text-title-24` h2, dark code
  surfaces, accent links, and an `■ EOF` closing mark."
