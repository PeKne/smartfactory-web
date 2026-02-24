# SmartFactory Website Redesign — Design Document

**Date:** 2026-02-24
**Reference:** https://smartfactory.ie/
**Status:** Approved

---

## Overview

A modern React rebuild of the SmartFactory.ie website. Preserves the original page structure and content hierarchy while applying a clean, corporate-modern visual design. Blog/news content is authored as MDX files in the repository — no CMS or backend required.

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Blog content | MDX files + `gray-matter` + `next-mdx-remote` |
| Blog prose | `@tailwindcss/typography` |
| Icons | Lucide React |

---

## Project Structure

```
smartfactory-web/
├── content/
│   └── blog/
│       └── *.mdx                   # Blog posts (markdown with frontmatter)
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (nav + footer)
│   │   ├── page.tsx                # Homepage
│   │   ├── solutions/page.tsx
│   │   ├── products/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   └── blog/
│   │       ├── page.tsx            # Blog listing
│   │       └── [slug]/page.tsx     # Individual post (dynamic route)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── WhatWeDo.tsx
│   │   │   ├── ClientLogos.tsx
│   │   │   ├── SolutionsOverview.tsx
│   │   │   ├── BlogPreview.tsx
│   │   │   └── CTABanner.tsx
│   │   └── blog/
│   │       ├── PostCard.tsx
│   │       └── PostList.tsx
│   └── lib/
│       └── mdx.ts                  # MDX file reading and parsing utilities
├── public/
│   └── images/
├── tailwind.config.ts
└── next.config.ts
```

---

## Pages

### Homepage
Six sections in order:
1. **Hero** — Full-viewport dark navy gradient. Large headline, animated subtitle, two CTA buttons (Solutions / Contact Us)
2. **What We Do** — 6-card grid: Design · Capture · Analyse · Visualise · Operational Excellence · Products
3. **Client Logos** — Auto-animating horizontal marquee
4. **Solutions Overview** — 3-column feature grid with icons
5. **Blog Preview** — Latest 3 MDX posts, card layout
6. **CTA Banner** — "Ready to transform your factory?" with contact button

### Blog Listing (`/blog`)
Grid of `PostCard` components. Each card shows: cover image, category badge, date, title, excerpt, "Read more" link.

### Blog Post (`/blog/[slug]`)
Full-width prose layout. Title, author, date rendered from frontmatter. Body rendered from MDX.

### Other Pages
- `/solutions` — Solutions overview with detailed cards
- `/products` — Product category grid
- `/about` — Company story, team, partners
- `/contact` — Contact form (static placeholder, no submission backend)

---

## Blog Post Frontmatter Schema

```yaml
---
title: "Post Title Here"
date: "2024-01-15"
author: "SmartFactory Team"
excerpt: "Short description shown in listings and previews."
coverImage: "/images/blog/filename.jpg"
category: "News"          # News | Newsletter | Events
---
```

To add a new post: create a `.mdx` file in `/content/blog/` with this frontmatter, then write the body in markdown below the `---`.

---

## Visual Design

### Color Palette
| Token | Value | Use |
|-------|-------|-----|
| Primary dark | `#0F172A` (slate-900) | Hero, nav background |
| Accent | `#3B82F6` (blue-500) | CTAs, links, highlights |
| Background | `#FFFFFF` / `#F8FAFC` | Alternating sections |
| Text primary | `#1E293B` (slate-800) | Body text |
| Text muted | `#64748B` (slate-500) | Subtitles, metadata |

### Typography
- **Font:** Inter (Google Fonts)
- **Headings:** Bold, tight letter-spacing
- **Blog prose:** `@tailwindcss/typography` prose class

### Animations
- Hero text fade-in on load
- Cards: `hover:shadow-lg hover:-translate-y-1 transition` lift effect
- Logo marquee: continuous CSS scroll animation
- Navbar: transparent over hero, transitions to white/blur on scroll

### Responsive Breakpoints
- Mobile: single column
- Tablet (md): 2-column grids
- Desktop (lg): 3-column grids

---

## shadcn/ui Components Used
- `Button` — CTAs
- `Card` — Feature cards, blog post cards
- `Badge` — Blog category tags
- `Sheet` — Mobile navigation drawer

---

## Navigation
Sticky top navbar. On mobile: hamburger icon opens a `Sheet` drawer. Links:
- Home · Solutions · Products · About · Blog · Contact

---

## Out of Scope (v1)
- Contact form email submission (static placeholder only)
- Authentication / admin panel
- Search functionality
- Comments on blog posts
