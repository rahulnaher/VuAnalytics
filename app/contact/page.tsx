"use client";
import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTimeout(() => setStatus("success"), 800); // mock backend
  };

  return (
    <section className="py-28 max-w-4xl mx-auto px-6">
      <h1 className="text-4xl font-bold mb-8 text-center">Let's Build What's Next</h1>
      <p className="text-gray-400 text-center mb-12">
        Fill in your details and we’ll get back to you within 24 hours.
      </p>

      <form onSubmit={handleSubmit} className="grid gap-6 bg-secondary/70 border border-accent/40 p-8 rounded-xl">
        <input type="text" placeholder="Name" required className="p-3 rounded bg-accent/60" />
        <input type="email" placeholder="Email" required className="p-3 rounded bg-accent/60" />
        <input type="text" placeholder="Company" className="p-3 rounded bg-accent/60" />
        <textarea placeholder="Message" rows={4} required className="p-3 rounded bg-accent/60"></textarea>
        <button type="submit" className="bg-primary text-secondary font-semibold py-3 rounded-full">
          {status === "success" ? "Sent ✔" : "Send Message"}
        </button>
      </form>

      <div className="text-center mt-12 text-gray-400">
        <p>📍 Bengaluru | 📧 hello@vuanalytics.ai | 🌐 www.vuanalytics.ai</p>
      </div>
    </section>
  );
}
