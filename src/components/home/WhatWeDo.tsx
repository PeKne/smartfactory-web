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
    title: "Analyse",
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
