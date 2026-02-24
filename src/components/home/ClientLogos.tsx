const clients = [
  "Johnson Controls",
  "Limerick Institute of Technology",
  "Regeneron",
  "Cook Medical",
  "Analog Devices",
  "Kerry Group",
  "Liebherr",
  "Boston Scientific",
];

export function ClientLogos() {
  const doubled = [...clients, ...clients];

  return (
    <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest">
          Trusted by world-class manufacturers
        </p>
      </div>
      <div className="relative">
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "var(--animate-marquee)" }}
        >
          {doubled.map((client, index) => (
            <div
              key={`${client}-${index}`}
              className="flex items-center justify-center mx-12 text-slate-400 font-semibold text-sm tracking-wide hover:text-slate-600 transition-colors cursor-default whitespace-nowrap"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
