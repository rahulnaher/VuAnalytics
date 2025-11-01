import insights from "@/data/insights.json";

export const metadata = {
  title: "Vu Insights | VuAnalytics",
  description: "Thought leadership and case studies from VuAnalytics."
};

export default function InsightsPage() {
  return (
    <section className="py-28 max-w-6xl mx-auto px-6">
      <h1 className="text-4xl font-bold mb-10">Vu Insights</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {insights.map((item: any) => (
          <div key={item.title} className="p-6 rounded-xl bg-secondary/70 border border-accent/40 hover:border-primary/40 transition">
            <h3 className="text-xl font-semibold mb-2 text-primary">{item.title}</h3>
            <p className="text-gray-400 mb-3">{item.summary}</p>
            <span className="text-sm text-primary/80">Published {item.date}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
