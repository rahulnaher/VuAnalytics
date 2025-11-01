import services from "@/data/services.json";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return (services as any[]).map((s: any) => ({ slug: s.slug }));
}

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const service = (services as any[]).find((s: any) => s.slug === params.slug);
  if (!service) return notFound();

  return (
    <section className="py-28 max-w-5xl mx-auto px-6">
      <h1 className="text-4xl font-bold mb-4 text-primary">{service.title}</h1>
      <p className="text-gray-400 text-lg leading-relaxed mb-12">{service.description}</p>
      <div className="bg-secondary/60 p-6 rounded-xl border border-accent/40">
        <h3 className="text-lg font-semibold mb-2">What We Deliver</h3>
        <ul className="text-gray-400 list-disc list-inside space-y-1">
          <li>Discovery & Strategy Workshops</li>
          <li>Data Architecture & Pipeline Design</li>
          <li>Model Development & Deployment</li>
          <li>Dashboards & Decision Enablement</li>
        </ul>
      </div>
    </section>
  );
}
