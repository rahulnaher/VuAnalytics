import Link from "next/link";
import { Linkedin, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary mt-20 border-t border-accent/50">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="text-primary text-lg font-semibold mb-3">VuAnalytics</h3>
          <p className="text-gray-400 leading-relaxed">
            Where Vision Meets Intelligence.  
            Strategic AI & Analytics consulting for growth-focused enterprises.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link href="/services" className="hover:text-primary">Services</Link></li>
            <li><Link href="/insights" className="hover:text-primary">Insights</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Connect</h4>
          <div className="flex space-x-4">
            <Link href="#" aria-label="LinkedIn"><Linkedin className="hover:text-primary" /></Link>
            <Link href="#" aria-label="YouTube"><Youtube className="hover:text-primary" /></Link>
            <Link href="#" aria-label="Instagram"><Instagram className="hover:text-primary" /></Link>
          </div>
        </div>
      </div>
      <div className="text-center py-4 text-gray-500 text-xs border-t border-accent/30">
        © 2025 VuAnalytics · Where Vision Meets Intelligence
      </div>
    </footer>
  );
}
