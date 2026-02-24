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
