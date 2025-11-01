"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CTAButton({ text, link }: { text: string; link: string }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
      <Link href={link} className="inline-block bg-primary text-secondary font-semibold px-6 py-3 rounded-full shadow-glow">
        {text}
      </Link>
    </motion.div>
  );
}
