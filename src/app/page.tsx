import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AgenticWorkflowSection } from "@/components/landing/AgenticWorkflowSection";
import { CTASection } from "@/components/landing/CTASection";
import { FeaturesGrid } from "@/components/landing/FeaturesGrid";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PlatformRoutesSection } from "@/components/landing/PlatformRoutesSection";
import { TechStackStrip } from "@/components/landing/TechStackStrip";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#040814]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TechStackStrip />
        <HowItWorksSection />
        <AgenticWorkflowSection />
        <FeaturesGrid />
        <PlatformRoutesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
