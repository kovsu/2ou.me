# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal website/blog (2ou.me) built with Next.js 16, React 19, and TypeScript. Uses the App Router with server components by default.

## Commands

- **Dev:** `pnpm dev` — runs Velite (content) in watch mode and Next.js dev server concurrently
- **Build:** `pnpm build` — runs `velite && next build`
- **Test:** `pnpm test` — runs Node contract and pure-logic tests
- **Lint:** `pnpm lint` — runs ESLint
- **Unused code detection:** `pnpm knip` — finds unused dependencies and exports

Package manager is **pnpm**. Tests use Node's built-in test runner.

## Architecture

### Content Pipeline

Content lives in `content/` and is processed by **Velite** (configured in `velite.config.ts`):

- **Blog posts:** `content/blog/**/*.mdx` — MDX with frontmatter (title, description, date, tags, slug). Slugs are derived from file paths with `blog/` prefix stripped.
- **Projects:** `content/projects/**/*.md` — Markdown with metadata (title, logo, link, type).

Velite outputs generated types and data to `.velite/` (git-ignored). Content is imported from `.velite` in app code (e.g., `import { blog } from '.velite'`). Rehype plugins handle syntax highlighting (Shiki with "vesper" theme), heading slugs, and autolink headings.

### MDX Components

Blog posts use runtime MDX evaluation. Custom MDX components are in `components/mdx/`: `Callout`, `LinkCard`, `ImageGallery`, `GitHubCard`. These are mapped in `MDXContent.tsx`.

### Styling

- Tailwind CSS 4 via PostCSS (`@tailwindcss/postcss`)
- CSS custom properties for dark/light theming in `app/globals.css`
- `cn()` utility in `lib/utils.ts` combines `clsx` + `tailwind-merge`
- Fonts: Mozilla Text (UI/reading), local Space Grotesk (Troika only), Noto Sans SC (CJK), JetBrains Mono (metadata/code)
- `DESIGN.md` is the single visual source of truth

### Key Patterns

- Path alias: `@/*` maps to project root
- Dark-only theme — CSS custom properties in `app/globals.css` (OKLCH tokens), no light mode
- Smooth scrolling via Lenis (`components/SmoothScroll.tsx`), disabled under `prefers-reduced-motion`
- Header uses a full home state and a compact three-icon subpage state
- First-screen reveal animations via CSS classes in `app/globals.css`
- OG images are generated per-route (`opengraph-image.tsx` files)
- Images are unoptimized (`next.config.ts`) — static export friendly
