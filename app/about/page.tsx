import { motion } from "framer-motion";

export const metadata = {
  title: "About | VuAnalytics",
  description:
    "Learn about VuAnalytics — our mission, vision, and leadership driving AI-first transformation."
};

export default function AboutPage() {
  return (
    <section className="py-28 max-w-5xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <h1 className="text-4xl font-bold mb-6">About VuAnalytics</h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          Our story began with a belief — that analytics should serve strategy, not the other way
          around. VuAnalytics exists to bridge business vision and AI-driven execution, helping
          enterprises unlock growth through intelligent data systems.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div>
            <h3 className="text-primary text-lg font-semibold mb-2">Mission</h3>
            <p className="text-gray-400">
              To enable organizations to realize measurable business impact by aligning analytics
              investments with strategic priorities.
            </p>
          </div>
          <div>
            <h3 className="text-primary text-lg font-semibold mb-2">Vision</h3>
            <p className="text-gray-400">
              To make data a competitive advantage for every enterprise we partner with.
            </p>
          </div>
          <div>
            <h3 className="text-primary text-lg font-semibold mb-2">Differentiators</h3>
            <ul className="text-gray-400 list-disc list-inside space-y-1">
              <li>Strategic foresight + technical depth</li>
              <li>Outcome-driven transformation</li>
              <li>Human-centered analytics adoption</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 bg-secondary/60 p-8 rounded-xl border border-accent/40">
          <h2 className="text-2xl font-semibold mb-2 text-primary">Leadership</h2>
          <p className="text-gray-400">
            <strong>Rahul Maheshwari</strong> – Program Lead with 11 + years in AI and analytics
            consulting, steering large-scale digital transformation for global CPG & retail clients.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
