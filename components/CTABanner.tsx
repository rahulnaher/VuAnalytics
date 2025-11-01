import CTAButton from "./CTAButton";

export default function CTABanner() {
  return (
    <section className="py-24 text-center bg-gradient-to-r from-secondary via-accent to-secondary">
      <h2 className="text-3xl font-bold mb-4">Ready to Reimagine Your Data Future?</h2>
      <p className="text-gray-400 mb-8">
        Partner with VuAnalytics to transform your analytics into a competitive advantage.
      </p>
      <CTAButton text="Get in Touch" link="/contact" />
    </section>
  );
}
