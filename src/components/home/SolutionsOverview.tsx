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
