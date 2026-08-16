
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProductsSection from "@/components/sections/ProductsSection";
import SectorsSection from "@/components/sections/SectorsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import MaterialsSection from "@/components/sections/MaterialsSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import VisitWorkshopPreview from "@/components/sections/VisitWorkshopPreview";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
  <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProductsSection />
      <SectorsSection />
      <ProjectsSection />
      <MaterialsSection />
      <WhyChooseUsSection />
      <VisitWorkshopPreview />
      <ReviewsSection />
      <FinalCTA />
    </>
  );
}
