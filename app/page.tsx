import HeroSection from "@/components/HeroSection";
import WhyVuSection from "@/components/WhyVuSection";
import ServicesGrid from "@/components/ServicesGrid";
import CaseStudyCarousel from "@/components/CaseStudyCarousel";
import CTABanner from "@/components/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyVuSection />
      <ServicesGrid />
      <CaseStudyCarousel />
      <CTABanner />
    </>
  );
}
