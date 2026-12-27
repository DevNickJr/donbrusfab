import { Navbar } from "@/app/components/layout/navbar";
import { Footer } from "@/app/components/layout/footer";
import { HeroSection } from "@/app/components/home/hero-section";
import { ServicesSection } from "@/app/components/home/services-section";
import { WhyChooseUsSection } from "@/app/components/home/why-choose-us";
import { ProjectGallerySection } from "@/app/components/home/project-gallery";
import { QuoteRequestSection } from "@/app/components/home/quote-form";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <ProjectGallerySection />
        <QuoteRequestSection />
      </main>
      <Footer />
    </div>
  );
}
