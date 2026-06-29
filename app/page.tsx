"use client";

import React from "react";
import { PortfolioCarouselSection } from "@/components/page-component/portofolio";
import { PackageSection } from "@/components/page-component/package";
import { TestimonialSection } from "@/components/page-component/testimonial";
import { ContactUsSection } from "@/components/page-component/contact-us";
import { HeroSection } from "@/components/page-component/Hero";

export default function LandingPage() {
  return (
    <main className="text-white min-h-screen w-full flex flex-col items-center relative overflow-hidden">
      {/* Hero Section */}
      <HeroSection />

      {/* Portfolio Section */}
      <PortfolioCarouselSection />

      {/* Package Section */}
      <PackageSection />

      {/* Testimony Marquee */}
      <TestimonialSection />

      {/* Contact Section */}
      <ContactUsSection />
    </main>
  );
}