"use client";
import caseStudies from "@/data/caseStudies.json";
import { motion } from "framer-motion";

export default function CaseStudyCarousel() {
  return (
    <section className="py-24 bg-accent/30">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Featured Case Studies</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((cs: any) => (
            <motion.div key={cs.title} whileHover={{ scale: 1.03 }} className="rounded-xl bg-secondary/70 border border-accent/40 p-6 text-left">
              <h3 className="text-lg font-semibold mb-2 text-primary">{cs.title}</h3>
              <p className="text-gray-400 mb-4">{cs.summary}</p>
              <span className="text-sm text-primary/80">→ Read More</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
