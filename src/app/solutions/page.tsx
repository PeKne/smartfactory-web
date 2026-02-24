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
