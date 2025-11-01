import services from "@/data/services.json";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ServicesGrid() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service: any) => (
            <motion.div key={service.slug} whileHover={{ y: -6 }} className="p-8 rounded-xl bg-secondary/70 border border-accent/40 hover:border-primary/40 transition">
              <h3 className="text-xl font-semibold mb-3 text-primary">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.description}</p>
              <Link href={`/services/${service.slug}`} className="text-sm underline hover:text-primary">Learn More →</Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
