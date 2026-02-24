import { Monitor, Tablet, Cpu, Wifi, Zap, Layers } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const categories = [
  {
    icon: Cpu,
    title: "Industrial PCs",
    description: "Fanless, ruggedised industrial computers for panel mounting, DIN rail, or rack installation. Designed for 24/7 operation in harsh environments.",
  },
  {
    icon: Tablet,
    title: "Tablets & Handhelds",
    description: "IP65-rated Android tablets and handheld barcode scanners. Drop-resistant, glove-friendly touchscreens with all-day battery life.",
  },
  {
    icon: Monitor,
    title: "Touchscreens & HMIs",
    description: "Industrial touchscreen monitors from 10\" to 27\". Capacitive multi-touch, IP65 front panel, suitable for wash-down environments.",
  },
  {
    icon: Wifi,
    title: "Wireless Products",
    description: "Industrial access points, IoT gateways, RFID readers, and BLE beacons. Infrastructure-grade wireless for demanding factory environments.",
  },
  {
    icon: Layers,
    title: "Tracking Systems",
    description: "Complete RFID and barcode tracking hardware including fixed readers, handheld scanners, labels, and antennas.",
  },
  {
    icon: Zap,
    title: "Energy Monitoring",
    description: "Smart energy meters and power monitoring hardware for real-time electricity consumption tracking across your facility.",
  },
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
