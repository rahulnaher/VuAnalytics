import { Lightbulb, Cpu, TrendingUp } from "lucide-react";

const pillars = [
  { icon: Lightbulb, title: "Strategic Foresight", desc: "We align analytics with long-term business vision, ensuring data serves strategy." },
  { icon: Cpu, title: "Engineering Depth", desc: "From modern data stacks to ML pipelines — we design for scale and trust." },
  { icon: TrendingUp, title: "Business Impact", desc: "We translate insights into outcomes that drive measurable growth." }
];

export default function WhyVuSection() {
  return (
    <section className="py-24 bg-accent/40">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-3xl font-bold mb-12">Why VuAnalytics</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-xl bg-secondary/60 border border-accent/40 hover:border-primary/40 transition">
              <Icon className="mx-auto text-primary mb-4" size={36} />
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
