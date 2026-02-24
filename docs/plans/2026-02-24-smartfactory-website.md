# SmartFactory Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a modern Next.js 14 React website for SmartFactory.ie with MDX-powered editable blog, matching the original site's page structure with a clean corporate-modern redesign.

**Architecture:** Next.js 14 App Router with static site generation. Blog content lives as `.mdx` files in `/content/blog/` and is read at build time via `gray-matter` + `next-mdx-remote`. All pages are statically generated — no backend required.

**Tech Stack:** Next.js 14 · TypeScript · Tailwind CSS · shadcn/ui · gray-matter · next-mdx-remote · @tailwindcss/typography · lucide-react · Inter font (next/font)

---

### Task 1: Bootstrap Next.js project

**Files:**
- Creates: `package.json`, `next.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx`

**Step 1: Scaffold the project**

Run from `/Users/pe.kne/git/smartfactory-web/`:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack
```
Answer all prompts with defaults (it will use existing directory).

**Step 2: Verify it runs**
```bash
npm run dev
```
Expected: Server starts on http://localhost:3000, default Next.js page visible.

**Step 3: Commit**
```bash
git add -A
git commit -m "feat: bootstrap Next.js 14 project with TypeScript and Tailwind"
```

---

### Task 2: Install dependencies

**Step 1: Install shadcn/ui**
```bash
npx shadcn@latest init
```
When prompted:
- Style: Default
- Base color: Slate
- CSS variables: Yes

**Step 2: Install shadcn components**
```bash
npx shadcn@latest add button card badge sheet
```

**Step 3: Install content + icon dependencies**
```bash
npm install gray-matter next-mdx-remote lucide-react @tailwindcss/typography
npm install -D @types/mdx
```

**Step 4: Verify no errors**
```bash
npm run build
```
Expected: Build succeeds.

**Step 5: Commit**
```bash
git add -A
git commit -m "feat: add shadcn/ui, mdx, typography, and icon dependencies"
```

---

### Task 3: Configure Tailwind and global styles

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`

**Step 1: Update tailwind.config.ts**

Replace the full file content with:
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: "#0F172A",
          DEFAULT: "#1E293B",
        },
        accent: {
          DEFAULT: "#3B82F6",
          hover: "#2563EB",
        },
        muted: "#64748B",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "fade-in-delay": "fade-in 0.6s ease-out 0.2s forwards",
        "fade-in-delay-2": "fade-in 0.6s ease-out 0.4s forwards",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
```

**Step 2: Update src/app/globals.css**

Replace full content with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
    --radius: 0.5rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

html {
  scroll-behavior: smooth;
}
```

**Step 3: Verify build**
```bash
npm run build
```
Expected: Build succeeds with no errors.

**Step 4: Commit**
```bash
git add -A
git commit -m "feat: configure tailwind with custom colors, animations, and typography plugin"
```

---

### Task 4: Update root layout with Inter font

**Files:**
- Modify: `src/app/layout.tsx`

**Step 1: Replace src/app/layout.tsx**
```typescript
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SmartFactory — Empowering Digital Transformation",
  description:
    "SmartFactory helps manufacturers accelerate smart manufacturing initiatives through data capture, analysis, and visualisation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
```

**Step 2: Verify**
```bash
npm run dev
```
Expected: App loads, Inter font applied.

**Step 3: Commit**
```bash
git add src/app/layout.tsx
git commit -m "feat: configure Inter font in root layout"
```

---

### Task 5: Create Navbar component

**Files:**
- Create: `src/components/layout/Navbar.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: Create src/components/layout/Navbar.tsx**
```typescript
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-200"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Factory
              className={`h-6 w-6 transition-colors ${
                scrolled ? "text-blue-500" : "text-blue-400"
              }`}
            />
            <span
              className={`font-bold text-lg tracking-tight transition-colors ${
                scrolled ? "text-slate-900" : "text-white"
              }`}
            >
              SmartFactory
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  scrolled
                    ? "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    : "text-slate-200 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              size="sm"
              className="ml-4 bg-blue-500 hover:bg-blue-600 text-white"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>

          {/* Mobile nav */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className={scrolled ? "text-slate-900" : "text-white"}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex items-center gap-2 mb-8 mt-2">
                <Factory className="h-6 w-6 text-blue-500" />
                <span className="font-bold text-lg text-slate-900">
                  SmartFactory
                </span>
              </div>
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="px-3 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button
                    asChild
                    className="mt-4 bg-blue-500 hover:bg-blue-600"
                  >
                    <Link href="/contact">Get in Touch</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
```

**Step 2: Add Navbar to layout — modify src/app/layout.tsx**

Replace children section:
```typescript
import { Navbar } from "@/components/layout/Navbar";

// In the body:
<body className="font-sans antialiased">
  <Navbar />
  {children}
</body>
```

**Step 3: Verify**
```bash
npm run dev
```
Expected: Sticky nav visible, transparent on top, turns white on scroll.

**Step 4: Commit**
```bash
git add -A
git commit -m "feat: add sticky navbar with scroll transition and mobile sheet drawer"
```

---

### Task 6: Create Footer component

**Files:**
- Create: `src/components/layout/Footer.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: Create src/components/layout/Footer.tsx**
```typescript
import Link from "next/link";
import { Factory, Twitter, Youtube, Linkedin } from "lucide-react";

const footerLinks = {
  Solutions: [
    { label: "Smart Factory Systems", href: "/solutions" },
    { label: "Data Capture", href: "/solutions" },
    { label: "Visualisation", href: "/solutions" },
    { label: "Video Analysis", href: "/solutions" },
  ],
  Products: [
    { label: "Industrial PCs", href: "/products" },
    { label: "Tablets", href: "/products" },
    { label: "Touchscreens & HMIs", href: "/products" },
    { label: "Wireless Products", href: "/products" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Factory className="h-6 w-6 text-blue-400" />
              <span className="font-bold text-lg text-white">SmartFactory</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Empowering digital transformation in manufacturing through smart
              data capture, analysis, and visualisation.
            </p>
            <div className="flex gap-3">
              <a
                href="https://twitter.com"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} SmartFactory. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Limerick, Ireland
          </p>
        </div>
      </div>
    </footer>
  );
}
```

**Step 2: Add Footer to layout — modify src/app/layout.tsx**
```typescript
import { Footer } from "@/components/layout/Footer";

// In the body:
<body className="font-sans antialiased">
  <Navbar />
  {children}
  <Footer />
</body>
```

**Step 3: Commit**
```bash
git add -A
git commit -m "feat: add footer with links, social icons, and branding"
```

---

### Task 7: Create Hero section

**Files:**
- Create: `src/components/home/Hero.tsx`

**Step 1: Create src/components/home/Hero.tsx**
```typescript
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0F172A]">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Blue glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="opacity-0 animate-fade-in">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6 uppercase tracking-widest">
            Industry 4.0 Solutions
          </span>
        </div>

        <h1 className="opacity-0 animate-fade-in-delay text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
          Empowering Digital
          <span className="block text-blue-400">Transformation</span>
          in Manufacturing
        </h1>

        <p className="opacity-0 animate-fade-in-delay-2 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
          Move beyond paper and spreadsheets. We help manufacturers accelerate
          smart factory initiatives through intelligent data capture, real-time
          analysis, and powerful visualisation.
        </p>

        <div className="opacity-0 animate-fade-in-delay-2 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 h-12 text-base"
          >
            <Link href="/solutions">
              Explore Solutions
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-slate-600 text-slate-200 hover:bg-white/10 hover:text-white h-12 text-base bg-transparent"
          >
            <Link href="/contact">Talk to Us</Link>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#what-we-do"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-slate-300 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  );
}
```

**Step 2: Commit**
```bash
git add src/components/home/Hero.tsx
git commit -m "feat: add Hero section with animated headline and CTAs"
```

---

### Task 8: Create WhatWeDo section

**Files:**
- Create: `src/components/home/WhatWeDo.tsx`

**Step 1: Create src/components/home/WhatWeDo.tsx**
```typescript
import {
  Pencil,
  Camera,
  BarChart2,
  Monitor,
  TrendingUp,
  Package,
} from "lucide-react";

const steps = [
  {
    icon: Pencil,
    title: "Design",
    description:
      "We work with you to design smart manufacturing solutions tailored to your specific production environment and goals.",
  },
  {
    icon: Camera,
    title: "Capture",
    description:
      "Deploy wireless sensors, barcode scanners, and IoT devices to capture real-time production data at every touchpoint.",
  },
  {
    icon: BarChart2,
    title: Analyse,
    description:
      "Transform raw data into actionable insights with automated analysis, trend detection, and anomaly identification.",
  },
  {
    icon: Monitor,
    title: "Visualise",
    description:
      "Present data through intuitive dashboards and HMI displays that give operators and managers instant clarity.",
  },
  {
    icon: TrendingUp,
    title: "Operational Excellence",
    description:
      "Drive continuous improvement and knowledge transfer with data-backed decisions and lean manufacturing principles.",
  },
  {
    icon: Package,
    title: "Products",
    description:
      "Rugged industrial hardware — PCs, tablets, touchscreens, and wireless systems — built for the factory floor.",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-500 uppercase tracking-widest">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Your end-to-end smart factory partner
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            From initial design through to ongoing operational excellence, we
            support every stage of your digital transformation journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="group bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-blue-500 transition-colors duration-200">
                  <step.icon className="h-6 w-6 text-blue-500 group-hover:text-white transition-colors duration-200" />
                </div>
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Commit**
```bash
git add src/components/home/WhatWeDo.tsx
git commit -m "feat: add WhatWeDo 6-card grid section"
```

---

### Task 9: Create ClientLogos section

**Files:**
- Create: `src/components/home/ClientLogos.tsx`

**Step 1: Create src/components/home/ClientLogos.tsx**
```typescript
const clients = [
  "Johnson Controls",
  "Limerick Institute of Technology",
  "Regeneron",
  "Cook Medical",
  "Analog Devices",
  "Kerry Group",
  "Liebherr",
  "Boston Scientific",
];

export function ClientLogos() {
  // Duplicate for seamless loop
  const doubled = [...clients, ...clients];

  return (
    <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest">
          Trusted by world-class manufacturers
        </p>
      </div>
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((client, index) => (
            <div
              key={`${client}-${index}`}
              className="flex items-center justify-center mx-12 text-slate-400 font-semibold text-sm tracking-wide hover:text-slate-600 transition-colors cursor-default whitespace-nowrap"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Commit**
```bash
git add src/components/home/ClientLogos.tsx
git commit -m "feat: add auto-scrolling client logos marquee"
```

---

### Task 10: Create SolutionsOverview section

**Files:**
- Create: `src/components/home/SolutionsOverview.tsx`

**Step 1: Create src/components/home/SolutionsOverview.tsx**
```typescript
import Link from "next/link";
import {
  Wifi,
  Eye,
  Smartphone,
  Layers,
  Activity,
  Database,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const solutions = [
  {
    icon: Database,
    title: "Smart Data Entry",
    description:
      "Replace paper-based processes with digital data capture at the point of work.",
  },
  {
    icon: Wifi,
    title: "Wireless Capturing",
    description:
      "Real-time data collection from production lines using wireless IoT sensors.",
  },
  {
    icon: Eye,
    title: "Video Analysis",
    description:
      "AI-powered video analytics to monitor quality, safety, and efficiency.",
  },
  {
    icon: Activity,
    title: "Visualisation",
    description:
      "Dynamic dashboards and digital andon boards for instant operational awareness.",
  },
  {
    icon: Layers,
    title: "Tracking Systems",
    description:
      "End-to-end asset and WIP tracking across your entire production flow.",
  },
  {
    icon: Smartphone,
    title: "Mobile Workstations",
    description:
      "Rugged mobile devices and carts for flexible factory floor deployment.",
  },
];

export function SolutionsOverview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-500 uppercase tracking-widest">
            Solutions
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Built for the modern factory floor
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            A complete suite of hardware and software solutions designed to
            digitise every aspect of your manufacturing operations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {solutions.map((solution) => (
            <div
              key={solution.title}
              className="flex gap-4 p-6 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <solution.icon className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">
                  {solution.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {solution.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-500"
          >
            <Link href="/solutions">View All Solutions</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Commit**
```bash
git add src/components/home/SolutionsOverview.tsx
git commit -m "feat: add SolutionsOverview 6-item grid section"
```

---

### Task 11: Create CTABanner section

**Files:**
- Create: `src/components/home/CTABanner.tsx`

**Step 1: Create src/components/home/CTABanner.tsx**
```typescript
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTABanner() {
  return (
    <section className="py-24 bg-[#0F172A] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
          Ready to transform your factory?
        </h2>
        <p className="text-lg text-slate-300 max-w-xl mx-auto mb-10">
          Let&apos;s talk about how SmartFactory can help you move from paper to
          performance — starting this week.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-blue-500 hover:bg-blue-600 text-white h-12 px-8 text-base"
          >
            <Link href="/contact">
              Get in Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-slate-600 text-slate-200 hover:bg-white/10 hover:text-white h-12 bg-transparent"
          >
            <Link href="/solutions">See Our Solutions</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Commit**
```bash
git add src/components/home/CTABanner.tsx
git commit -m "feat: add CTA banner section with dark background"
```

---

### Task 12: Set up MDX utilities and sample blog posts

**Files:**
- Create: `src/lib/mdx.ts`
- Create: `content/blog/2024-01-15-industry-4-0-overview.mdx`
- Create: `content/blog/2024-02-10-wireless-data-capture.mdx`
- Create: `content/blog/2024-03-05-visualisation-dashboards.mdx`

**Step 1: Create src/lib/mdx.ts**
```typescript
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  coverImage: string;
  category: string;
}

export interface Post extends PostMeta {
  content: string;
}

export function getAllPostSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllPosts(): PostMeta[] {
  return getAllPostSlugs()
    .map((slug) => getPostMeta(slug))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostMeta(slug: string): PostMeta {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data } = matter(raw);
  return {
    slug,
    title: data.title ?? "",
    date: data.date ?? "",
    author: data.author ?? "",
    excerpt: data.excerpt ?? "",
    coverImage: data.coverImage ?? "/images/blog/default.jpg",
    category: data.category ?? "News",
  };
}

export function getPost(slug: string): Post {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title ?? "",
    date: data.date ?? "",
    author: data.author ?? "",
    excerpt: data.excerpt ?? "",
    coverImage: data.coverImage ?? "/images/blog/default.jpg",
    category: data.category ?? "News",
    content,
  };
}
```

**Step 2: Create content/blog/2024-01-15-industry-4-0-overview.mdx**
```mdx
---
title: "Industry 4.0: A Practical Guide for Irish Manufacturers"
date: "2024-01-15"
author: "SmartFactory Team"
excerpt: "Industry 4.0 isn't just a buzzword — it's a practical framework for transforming your production line. Here's how to get started without the jargon."
coverImage: "/images/blog/industry-4-0.jpg"
category: "News"
---

## What is Industry 4.0?

Industry 4.0 refers to the fourth industrial revolution — the integration of digital technologies into manufacturing processes. For most factories, this means replacing manual, paper-based systems with connected, data-driven alternatives.

The key pillars are:

- **Connected devices** (IoT sensors capturing real-time data)
- **Data analytics** (turning raw numbers into actionable insights)
- **Automation** (reducing manual intervention in repetitive tasks)
- **Visualisation** (dashboards that give operators instant clarity)

## Where to Start

The biggest mistake manufacturers make is trying to do everything at once. Start with a single production line or process — one that's causing the most pain — and digitise that first.

Common starting points include:
1. Replacing paper travellers with digital work instructions
2. Installing wireless sensors on key machines to track OEE
3. Building a simple digital andon board for the floor supervisor

## The SmartFactory Approach

At SmartFactory, we've helped dozens of manufacturers across Ireland take their first steps into Industry 4.0. Our methodology is simple: **Design → Capture → Analyse → Visualise → Improve**.

Every project starts with understanding your current state, identifying the highest-impact opportunities, and delivering measurable results within weeks — not months.

If you're ready to start your digital transformation journey, [get in touch with our team](/contact).
```

**Step 3: Create content/blog/2024-02-10-wireless-data-capture.mdx**
```mdx
---
title: "Why Wireless Data Capture is the Backbone of Smart Manufacturing"
date: "2024-02-10"
author: "SmartFactory Team"
excerpt: "Real-time data is only valuable if you can collect it reliably. We explore the wireless technologies powering modern factory data capture."
coverImage: "/images/blog/wireless-capture.jpg"
category: "News"
---

## The Challenge of Factory Floor Data

Manufacturing environments are tough. High temperatures, vibration, electromagnetic interference, and physical movement make reliable data collection genuinely difficult. This is why many factories still rely on manual recording — it's simple, but it comes at a cost.

Manual data entry introduces errors, delays real-time visibility, and consumes skilled operator time that could be better spent.

## Wireless Technologies That Work in Manufacturing

### Industrial Wi-Fi (802.11)
Modern industrial access points are built to handle the RF challenges of metal-heavy environments. With proper site surveys and ruggedised hardware, Wi-Fi can provide reliable coverage across large factory floors.

### Bluetooth Low Energy (BLE)
BLE excels for low-bandwidth sensor data — temperature, humidity, vibration. Battery life can last months or years, making it ideal for retrofitting existing equipment.

### RFID and Barcode
For tracking discrete items (pallets, WIP, tools), RFID and barcode systems remain the most cost-effective option. Modern wireless scanners are ergonomic and can work all day on a single charge.

## Getting the Infrastructure Right

The most common mistake is deploying hardware without proper wireless infrastructure planning. Before any sensor deployment:

1. Conduct a full RF site survey
2. Identify interference sources (machinery, motors, metal structures)
3. Design access point placement for full coverage
4. Test under real production conditions

SmartFactory's wireless team handles this end-to-end. [Talk to us about your facility](/contact).
```

**Step 4: Create content/blog/2024-03-05-visualisation-dashboards.mdx**
```mdx
---
title: "From Data to Decisions: Building Effective Factory Dashboards"
date: "2024-03-05"
author: "SmartFactory Team"
excerpt: "A dashboard nobody looks at is just expensive wallpaper. Here's how to design visualisations that operators and managers actually use."
coverImage: "/images/blog/dashboards.jpg"
category: "News"
---

## The Problem with Most Factory Dashboards

We've walked into factories where 60-inch screens display dozens of metrics in tiny font, colour-coded in ways that require a legend to interpret. Nobody on the floor can read them. Nobody acts on them.

Good factory visualisation isn't about showing everything you can measure. It's about showing exactly what someone needs to make their next decision.

## Design Principles for Effective Dashboards

### 1. Design for the audience, not the data

A floor supervisor needs different information than a plant manager. Design separate views for each role. The operator needs to know: is my station OK right now? The manager needs to know: are we going to hit today's target?

### 2. Traffic light logic

Use colour sparingly and consistently. Green = normal, amber = attention needed, red = stop and fix. If you use more than three colours, reconsider your design.

### 3. One metric per glance

The most effective andon boards show one number, large enough to read from 10 metres. OEE. Units per hour. Defect rate. One number. Make it big. Update it in real time.

### 4. Action-oriented alerts

When something goes red, the system should tell operators what to do — not just that something is wrong. "Call maintenance — Machine 4 temperature exceeded 85°C" is more useful than a red box.

## SmartFactory Visualisation Solutions

We build custom dashboards using industrial display hardware and our own visualisation platform. Every deployment starts with a workshop where we map your metrics to your decisions.

[See our visualisation solutions](/solutions) or [contact us to discuss your requirements](/contact).
```

**Step 5: Commit**
```bash
git add src/lib/mdx.ts content/
git commit -m "feat: add MDX utilities and 3 sample blog posts"
```

---

### Task 13: Create BlogPreview and PostCard components

**Files:**
- Create: `src/components/blog/PostCard.tsx`
- Create: `src/components/home/BlogPreview.tsx`

**Step 1: Create src/components/blog/PostCard.tsx**
```typescript
import Link from "next/link";
import { CalendarDays, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { PostMeta } from "@/lib/mdx";

interface PostCardProps {
  post: PostMeta;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card className="group overflow-hidden border-slate-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      {/* Cover image placeholder */}
      <div className="aspect-video bg-gradient-to-br from-slate-800 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-20 text-6xl font-bold text-white">
          SF
        </div>
        <div className="absolute top-3 left-3">
          <Badge className="bg-blue-500 hover:bg-blue-600 text-white text-xs">
            {post.category}
          </Badge>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" />
            {new Date(post.date).toLocaleDateString("en-IE", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1">
            <User className="h-3.5 w-3.5" />
            {post.author}
          </span>
        </div>

        <h3 className="font-semibold text-slate-900 leading-snug mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-4">
          {post.excerpt}
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="text-sm font-medium text-blue-500 hover:text-blue-700 transition-colors"
        >
          Read more →
        </Link>
      </CardContent>
    </Card>
  );
}
```

**Step 2: Create src/components/home/BlogPreview.tsx**
```typescript
import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import { PostCard } from "@/components/blog/PostCard";
import { Button } from "@/components/ui/button";

export function BlogPreview() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-sm font-semibold text-blue-500 uppercase tracking-widest">
              Latest Insights
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              From the blog
            </h2>
          </div>
          <Button
            asChild
            variant="outline"
            className="border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-500 self-start sm:self-auto"
          >
            <Link href="/blog">View All Posts</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 3: Commit**
```bash
git add src/components/blog/PostCard.tsx src/components/home/BlogPreview.tsx
git commit -m "feat: add PostCard and BlogPreview components"
```

---

### Task 14: Assemble the Homepage

**Files:**
- Modify: `src/app/page.tsx`

**Step 1: Replace src/app/page.tsx**
```typescript
import { Hero } from "@/components/home/Hero";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { ClientLogos } from "@/components/home/ClientLogos";
import { SolutionsOverview } from "@/components/home/SolutionsOverview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { CTABanner } from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <WhatWeDo />
      <ClientLogos />
      <SolutionsOverview />
      <BlogPreview />
      <CTABanner />
    </main>
  );
}
```

**Step 2: Verify homepage**
```bash
npm run dev
```
Open http://localhost:3000. Expected: Full homepage with all 6 sections visible.

**Step 3: Commit**
```bash
git add src/app/page.tsx
git commit -m "feat: assemble homepage with all sections"
```

---

### Task 15: Create Blog listing page

**Files:**
- Create: `src/app/blog/page.tsx`

**Step 1: Create src/app/blog/page.tsx**
```typescript
import { getAllPosts } from "@/lib/mdx";
import { PostCard } from "@/components/blog/PostCard";

export const metadata = {
  title: "Blog — SmartFactory",
  description: "News, insights and guides on smart manufacturing and Industry 4.0.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen pt-24">
      {/* Page header */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-widest">
            Blog
          </span>
          <h1 className="mt-3 text-4xl font-bold text-white tracking-tight">
            Insights & News
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-xl mx-auto">
            Practical guides and updates on smart manufacturing, Industry 4.0,
            and digital transformation.
          </p>
        </div>
      </section>

      {/* Post grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <p className="text-center text-slate-500">No posts yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
```

**Step 2: Verify**
```bash
npm run dev
```
Open http://localhost:3000/blog. Expected: All 3 sample posts shown in a grid.

**Step 3: Commit**
```bash
git add src/app/blog/page.tsx
git commit -m "feat: add blog listing page"
```

---

### Task 16: Create Blog post detail page

**Files:**
- Create: `src/app/blog/[slug]/page.tsx`

**Step 1: Create src/app/blog/[slug]/page.tsx**
```typescript
import { notFound } from "next/navigation";
import { getAllPostSlugs, getPost } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import { CalendarDays, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  try {
    const post = getPost(slug);
    return { title: `${post.title} — SmartFactory`, description: post.excerpt };
  } catch {
    return { title: "Post Not Found" };
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post;
  try {
    post = getPost(slug);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen pt-24">
      {/* Hero */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
          <Badge className="bg-blue-500 text-white mb-4">{post.category}</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString("en-IE", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {post.author}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline">
            <MDXRemote source={post.content} />
          </article>
        </div>
      </section>
    </main>
  );
}
```

**Step 2: Verify**
```bash
npm run dev
```
Open http://localhost:3000/blog/2024-01-15-industry-4-0-overview. Expected: Full post rendered with prose styling.

**Step 3: Commit**
```bash
git add src/app/blog/
git commit -m "feat: add blog post detail page with MDX rendering"
```

---

### Task 17: Create Solutions page

**Files:**
- Create: `src/app/solutions/page.tsx`

**Step 1: Create src/app/solutions/page.tsx**
```typescript
import { Wifi, Eye, Smartphone, Layers, Activity, Database, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const solutions = [
  {
    icon: Database,
    title: "Smart Data Entry",
    description:
      "Replace paper travellers, sign-off sheets, and manual logs with intuitive digital forms. Our data entry solutions integrate with existing MES/ERP systems and work on any device.",
    benefits: ["Eliminate transcription errors", "Real-time data availability", "Full audit trail"],
  },
  {
    icon: Wifi,
    title: "Wireless Capturing",
    description:
      "Deploy wireless sensors and IoT devices to capture production data automatically — no manual intervention required. Coverage for large factory floors with industrial-grade hardware.",
    benefits: ["Real-time OEE monitoring", "Predictive maintenance data", "Zero manual input"],
  },
  {
    icon: Eye,
    title: "Video Analysis",
    description:
      "AI-powered video analytics for quality inspection, safety monitoring, and productivity measurement. Works with existing CCTV infrastructure or new cameras.",
    benefits: ["Automated quality inspection", "Safety compliance monitoring", "Productivity insights"],
  },
  {
    icon: Activity,
    title: "Visualisation",
    description:
      "Real-time dashboards, digital andon boards, and management reports that give everyone the right information at the right time.",
    benefits: ["Live production dashboards", "Andon board integration", "Custom management reports"],
  },
  {
    icon: Layers,
    title: "Tracking Systems",
    description:
      "End-to-end tracking of materials, WIP, finished goods, and assets using RFID, barcode, or BLE technology.",
    benefits: ["Real-time location visibility", "WIP tracking", "Asset management"],
  },
  {
    icon: Smartphone,
    title: "Mobile Workstations",
    description:
      "Ruggedised tablets, mobile carts, and handheld devices configured for factory floor use. IP-rated, drop-resistant, and built for 24/7 operation.",
    benefits: ["Industrial-grade hardware", "Configured for your workflows", "Full warranty & support"],
  },
];

export const metadata = {
  title: "Solutions — SmartFactory",
  description: "End-to-end smart manufacturing solutions for data capture, visualisation, and operational excellence.",
};

export default function SolutionsPage() {
  return (
    <main className="min-h-screen pt-24">
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-widest">Solutions</span>
          <h1 className="mt-3 text-4xl font-bold text-white tracking-tight">
            End-to-end smart factory solutions
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            From data capture to visualisation, we provide everything you need to digitise your manufacturing operations.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution) => (
              <div key={solution.title} className="p-8 rounded-2xl border border-slate-200 hover:border-blue-200 hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <solution.icon className="h-6 w-6 text-blue-500" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">{solution.title}</h2>
                </div>
                <p className="text-slate-500 leading-relaxed mb-4">{solution.description}</p>
                <ul className="space-y-1">
                  {solution.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button asChild size="lg" className="bg-blue-500 hover:bg-blue-600 text-white">
              <Link href="/contact">Discuss Your Requirements <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
```

**Step 2: Commit**
```bash
git add src/app/solutions/page.tsx
git commit -m "feat: add Solutions page with detailed solution cards"
```

---

### Task 18: Create About and Contact pages

**Files:**
- Create: `src/app/about/page.tsx`
- Create: `src/app/contact/page.tsx`

**Step 1: Create src/app/about/page.tsx**
```typescript
import { Users, Target, Award } from "lucide-react";

export const metadata = {
  title: "About Us — SmartFactory",
  description: "Learn about SmartFactory — our story, team, and mission to empower manufacturing digitalisation.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24">
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-widest">About Us</span>
          <h1 className="mt-3 text-4xl font-bold text-white tracking-tight">
            Built by manufacturers, for manufacturers
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            SmartFactory was founded to solve the real problems we saw on factory floors across Ireland — data trapped on paper, decisions made without insight.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: Target, title: "Our Mission", text: "To help every manufacturer in Ireland access the tools they need to compete globally through smart data and digital processes." },
              { icon: Users, title: "Our Team", text: "A team of engineers, developers, and manufacturing specialists based in Limerick, Ireland, with decades of combined industry experience." },
              { icon: Award, title: "Our Track Record", text: "Over 100 successful deployments across pharma, medical devices, food production, and general manufacturing." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center p-8 rounded-2xl bg-slate-50">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-7 w-7 text-blue-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto prose prose-slate prose-lg">
            <h2>Our Story</h2>
            <p>
              SmartFactory was founded in Limerick, Ireland, with a simple observation: manufacturers were drowning in paper while the technology to fix it already existed — it just wasn&apos;t accessible to most factories.
            </p>
            <p>
              We&apos;ve spent years working directly on factory floors, understanding the real constraints of manufacturing environments: shift work, legacy equipment, tight margins, and the constant pressure to hit production targets.
            </p>
            <p>
              Our solutions are designed around those realities. We don&apos;t sell software licences and walk away. We design, deploy, train, and support — treating every client as a long-term partner in their continuous improvement journey.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
```

**Step 2: Create src/app/contact/page.tsx**
```typescript
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Contact — SmartFactory",
  description: "Get in touch with the SmartFactory team. Based in Limerick, Ireland.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-24">
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-widest">Contact</span>
          <h1 className="mt-3 text-4xl font-bold text-white tracking-tight">Drop us a line</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-xl mx-auto">
            Whether you have a specific project in mind or just want to explore what&apos;s possible, we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Send us a message</h2>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">First name</label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Last name</label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                  <input type="email" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="john@company.ie" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Company</label>
                  <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Acme Manufacturing Ltd." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                  <textarea rows={5} className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" placeholder="Tell us about your project or question..." />
                </div>
                <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white h-11">
                  Send Message
                </Button>
                <p className="text-xs text-slate-400 text-center">
                  This form is a static placeholder — contact us directly using the details opposite.
                </p>
              </form>
            </div>

            {/* Contact details */}
            <div className="flex flex-col justify-center">
              <h2 className="text-xl font-bold text-slate-900 mb-8">Contact details</h2>
              <div className="space-y-6">
                {[
                  { icon: MapPin, label: "Address", value: "Limerick, Ireland" },
                  { icon: Phone, label: "Phone", value: "+353 (0)61 000 000" },
                  { icon: Mail, label: "Email", value: "info@smartfactory.ie" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-0.5">{label}</p>
                      <p className="text-slate-700">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
```

**Step 3: Commit**
```bash
git add src/app/about/page.tsx src/app/contact/page.tsx
git commit -m "feat: add About and Contact pages"
```

---

### Task 19: Create Products page

**Files:**
- Create: `src/app/products/page.tsx`

**Step 1: Create src/app/products/page.tsx**
```typescript
import { Monitor, Tablet, Cpu, Wifi, Zap, Layers } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const categories = [
  { icon: Cpu, title: "Industrial PCs", description: "Fanless, ruggedised industrial computers for panel mounting, DIN rail, or rack installation. Designed for 24/7 operation in harsh environments." },
  { icon: Tablet, title: "Tablets & Handhelds", description: "IP65-rated Android tablets and handheld barcode scanners. Drop-resistant, glove-friendly touchscreens with all-day battery life." },
  { icon: Monitor, title: "Touchscreens & HMIs", description: "Industrial touchscreen monitors from 10\" to 27\". Capacitive multi-touch, IP65 front panel, suitable for wash-down environments." },
  { icon: Wifi, title: "Wireless Products", description: "Industrial access points, IoT gateways, RFID readers, and BLE beacons. Infrastructure-grade wireless for demanding factory environments." },
  { icon: Layers, title: "Tracking Systems", description: "Complete RFID and barcode tracking hardware including fixed readers, handheld scanners, labels, and antennas." },
  { icon: Zap, title: "Energy Monitoring", description: "Smart energy meters and power monitoring hardware for real-time electricity consumption tracking across your facility." },
];

export const metadata = {
  title: "Products — SmartFactory",
  description: "Industrial hardware for smart manufacturing — PCs, tablets, touchscreens, wireless, and tracking systems.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen pt-24">
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-widest">Products</span>
          <h1 className="mt-3 text-4xl font-bold text-white tracking-tight">Industrial hardware, factory-ready</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            Ruggedised, reliable hardware selected and configured for manufacturing environments. Everything from edge compute to wireless infrastructure.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {categories.map(({ icon: Icon, title, description }) => (
              <div key={title} className="p-8 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-blue-500" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button asChild size="lg" className="bg-blue-500 hover:bg-blue-600 text-white">
              <Link href="/contact">Request a Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
```

**Step 2: Commit**
```bash
git add src/app/products/page.tsx
git commit -m "feat: add Products page with hardware category cards"
```

---

### Task 20: Final build verification and cleanup

**Step 1: Run full production build**
```bash
npm run build
```
Expected: Build completes with no errors. All routes listed (/, /blog, /blog/[slug], /solutions, /products, /about, /contact).

**Step 2: Fix any TypeScript or ESLint errors reported by the build**

If errors exist, fix them before proceeding. Common issues:
- Missing `"use client"` directive on components using hooks
- Unescaped apostrophes in JSX (use `&apos;`)
- Unused imports

**Step 3: Run linter**
```bash
npm run lint
```
Expected: No errors.

**Step 4: Final commit**
```bash
git add -A
git commit -m "feat: complete SmartFactory website initial build"
```

---

## Adding New Blog Posts

To add a blog post after the site is built:

1. Create `/content/blog/YYYY-MM-DD-your-title.mdx`
2. Add frontmatter at the top:
   ```yaml
   ---
   title: "Your Post Title"
   date: "2024-04-01"
   author: "SmartFactory Team"
   excerpt: "Short description for listings."
   coverImage: "/images/blog/your-image.jpg"
   category: "News"
   ---
   ```
3. Write content in markdown below the `---`
4. Run `npm run build` and deploy

---

## Notes

- The `"use client"` directive is required only on components that use React hooks (`useState`, `useEffect`). The Navbar uses it; all other components are server components by default.
- `next-mdx-remote/rsc` is used for the App Router (React Server Components). Do not use the client version.
- `generateStaticParams` in the blog post page ensures all slugs are pre-rendered at build time.
- The WhatWeDo step 3 has a JSX syntax issue with `title: Analyse` — this should be `title: "Analyse"`. Fix if copy-pasted verbatim.
