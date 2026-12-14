import Hero from "@/components/home/Hero";
import TechCarousel from "@/components/home/TechCarousel";
import StatsStrip from "@/components/home/StatsStrip";
import AboutSection from "@/components/home/AboutSection";
import ProjectShowcase from "@/components/home/ProjectShowcase";
import ServicesSection from "@/components/home/ServicesSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import LegacyProjectsSection from "@/components/home/LegacyProjectsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";
import CtaSection from "@/components/home/CtaSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-canvas">
      <Hero />
      <TechCarousel />
      <StatsStrip />
      <AboutSection />
      <ProjectShowcase />
      <ServicesSection />
      <PortfolioSection />
      <LegacyProjectsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
