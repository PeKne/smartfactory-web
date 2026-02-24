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
