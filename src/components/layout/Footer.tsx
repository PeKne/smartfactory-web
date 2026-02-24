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
