"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Factory } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

// Spark definitions — 8 directions at 45° increments
// Mix of dot (round) and line (elongated) shapes for visual variety
const SPARKS = [
  { x: "0px",   y: "-38px", w: 3,  h: 3,  color: "#93C5FD", delay: 0   }, // N  — blue dot
  { x: "28px",  y: "-28px", w: 2,  h: 6,  color: "#FFFFFF", delay: 18  }, // NE — white line
  { x: "38px",  y: "0px",   w: 3,  h: 3,  color: "#60A5FA", delay: 36  }, // E  — blue dot
  { x: "26px",  y: "28px",  w: 6,  h: 2,  color: "#FFFFFF", delay: 54  }, // SE — white line
  { x: "0px",   y: "38px",  w: 3,  h: 3,  color: "#FFB347", delay: 72  }, // S  — amber dot (warm accent)
  { x: "-26px", y: "28px",  w: 2,  h: 6,  color: "#93C5FD", delay: 90  }, // SW — blue line
  { x: "-38px", y: "0px",   w: 3,  h: 3,  color: "#FFFFFF", delay: 108 }, // W  — white dot
  { x: "-26px", y: "-28px", w: 6,  h: 2,  color: "#60A5FA", delay: 126 }, // NW — blue line
];

function LogoAnimation({ scrolled }: { scrolled: boolean }) {
  const [animKey, setAnimKey] = useState(0);
  const [scanWidth, setScanWidth] = useState("220px");
  const logoRef = useRef<HTMLAnchorElement>(null);
  const active = animKey > 0;

  const handleMouseEnter = () => {
    // Read ref in event handler (not render) — moves scan line exactly as far as the logo is wide
    if (logoRef.current) {
      setScanWidth(`${logoRef.current.offsetWidth + 16}px`);
    }
    setAnimKey((k) => k + 1);
  };

  return (
    <Link
      ref={logoRef}
      href="/"
      className="relative flex items-center gap-2.5 select-none overflow-visible"
      onMouseEnter={handleMouseEnter}
      aria-label="SmartFactory home"
    >
      {/* Scan line — sweeps the full width of the logo */}
      {active && (
        <span
          key={`scan-${animKey}`}
          className="logo-scan-line"
          style={{ "--scan-width": scanWidth } as React.CSSProperties}
        />
      )}

      {/* Icon container — perspective for 3D flip */}
      <div className="logo-icon-perspective relative w-6 h-6 flex-shrink-0">
        {/* Ring burst layers */}
        {active && (
          <>
            <span key={`ring1-${animKey}`} className="logo-ring-burst" />
            <span key={`ring2-${animKey}`} className="logo-ring-burst-2" />
          </>
        )}

        {/* Factory icon — key remounts to retrigger animation on each hover */}
        <Factory
          key={`icon-${animKey}`}
          className={cn(
            "h-6 w-6 relative z-10",
            scrolled ? "text-blue-500" : "text-blue-400",
            active && "logo-icon-animate"
          )}
        />

        {/* Spark particles */}
        {active &&
          SPARKS.map((spark, i) => (
            <span
              key={`${animKey}-s${i}`}
              className="logo-spark"
              style={
                {
                  "--spark-x": spark.x,
                  "--spark-y": spark.y,
                  width: `${spark.w}px`,
                  height: `${spark.h}px`,
                  borderRadius: spark.w === spark.h ? "50%" : "2px",
                  backgroundColor: spark.color,
                  boxShadow: `0 0 4px ${spark.color}, 0 0 10px ${spark.color}80`,
                  animationDelay: `${spark.delay}ms`,
                } as React.CSSProperties
              }
            />
          ))}
      </div>

      {/* Brand text — key remounts to retrigger glitch on each hover */}
      <span
        key={`text-${animKey}`}
        className={cn(
          "font-bold text-lg tracking-tight",
          scrolled ? "text-slate-900" : "text-white",
          active && "logo-text-animate"
        )}
      >
        SmartFactory
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // Only the home page has a full-bleed dark hero behind the navbar
  const hasDarkHero = pathname === "/";
  const useDarkText = !hasDarkHero || scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useDarkText
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-200"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Animated Logo */}
          <LogoAnimation scrolled={useDarkText} />

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  useDarkText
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
                className={useDarkText ? "text-slate-900" : "text-white"}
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
