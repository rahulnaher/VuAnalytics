"use client";
import { motion } from "framer-motion";
import CTAButton from "./CTAButton";

export default function HeroSection() {
  return (
    <section className="h-[88vh] flex items-center justify-center text-center relative overflow-hidden">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="max-w-3xl px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Strategic Intelligence for an AI-First World.</h1>
        <p className="text-gray-400 text-lg mb-8">VuAnalytics helps organizations transform data ecosystems into engines of growth.</p>
        <CTAButton text="Book a Consultation" link="/contact" />
      </motion.div>
      <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 pointer-events-none" animate={{ opacity: [0.4, 0.7, 0.4] }} transition={{ duration: 6, repeat: Infinity }} />
    </section>
  );
}
