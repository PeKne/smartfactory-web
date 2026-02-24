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
        <div style={{ animation: "var(--animate-fade-in)" }}>
          <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6 uppercase tracking-widest">
            Industry 4.0 Solutions
          </span>
        </div>

        <h1
          style={{ animation: "var(--animate-fade-in-delay)", opacity: 0 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6"
        >
          Empowering Digital
          <span className="block text-blue-400">Transformation</span>
          in Manufacturing
        </h1>

        <p
          style={{ animation: "var(--animate-fade-in-delay-2)", opacity: 0 }}
          className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Move beyond paper and spreadsheets. We help manufacturers accelerate
          smart factory initiatives through intelligent data capture, real-time
          analysis, and powerful visualisation.
        </p>

        <div
          style={{ animation: "var(--animate-fade-in-delay-2)", opacity: 0 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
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
