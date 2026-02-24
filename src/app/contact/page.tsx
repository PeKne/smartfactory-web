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
