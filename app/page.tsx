import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { ClientRegions } from "@/components/sections/ClientRegions";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PressStrip } from "@/components/sections/PressStrip";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <PhilosophySection />
      <ServicesPreview />
      <ClientRegions />
      <TestimonialsSection />
      <PressStrip />
      <CTASection />
    </>
  );
}
