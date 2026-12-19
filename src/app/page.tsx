import React from "react";
import { getSiteData } from "@/lib/site-service";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import PackagesSection from "@/components/PackagesSection";
import HowToOrderSection from "@/components/HowToOrderSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import VisitorTracker from "@/components/VisitorTracker";

export default async function HomePage() {
  const siteData = await getSiteData();

  return (
    <>
      <VisitorTracker />
      <Navbar settings={siteData.settings} />

      <main className="flex-1 bg-slate-50">
        <HeroSection settings={siteData.settings} />
        <StatsBar
          stats={siteData.stats}
          testimonials={siteData.testimonials}
        />
        <PackagesSection
          packages={siteData.packages}
          settings={siteData.settings}
        />
        <HowToOrderSection
          steps={siteData.installSteps}
          settings={siteData.settings}
        />
        <AboutSection about={siteData.about} settings={siteData.settings} />
        <GallerySection
          items={siteData.gallery}
          settings={siteData.settings}
        />
        <TestimonialsSection testimonials={siteData.testimonials} />
        <LocationSection
          contact={siteData.contact}
          settings={siteData.settings}
        />
      </main>

      <Footer settings={siteData.settings} contact={siteData.contact} />
      <FloatingWhatsApp settings={siteData.settings} />
    </>
  );
}
