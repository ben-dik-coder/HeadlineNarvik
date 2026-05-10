import { About } from "@/components/About";
import { BookingSection } from "@/components/BookingSection";
import { ContactSection } from "@/components/ContactSection";
import { FeatureBar } from "@/components/FeatureBar";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { PriceSection } from "@/components/PriceSection";
import { ServicesGrid } from "@/components/ServicesGrid";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <FeatureBar />
        <ServicesGrid />
        <About />
        <PriceSection />
        <GallerySection />
        <ContactSection />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  );
}
