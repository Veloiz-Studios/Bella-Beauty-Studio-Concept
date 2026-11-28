import React from "react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { WhyBella } from "@/components/WhyBella";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { BookingForm } from "@/components/BookingForm";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 01: Top Announcement Bar */}
      <AnnouncementBar />

      {/* 02: Sticky Header & Navigation */}
      <Navbar />

      {/* Main Semantic Landmark */}
      <main id="main-content" className="flex-grow">
        {/* 03: Editorial Hero */}
        <Hero />

        {/* 04: About The Bella Experience */}
        <About />

        {/* 05: Curated Services with Direct Preselection */}
        <Services />

        {/* 06: Why Bella — Core Value Pillars */}
        <WhyBella />

        {/* 07: Gallery & Lightbox */}
        <Gallery />

        {/* 08: Client Impressions (clearly disclosed placeholders) */}
        <Testimonials />

        {/* 09: Appointment Request & WhatsApp Integration */}
        <BookingForm />

        {/* 10: Location, Studio Hours & Contact Channels */}
        <Location />
      </main>

      {/* 11: Deep Espresso Footer */}
      <Footer />

      {/* Mobile-Priority Floating WhatsApp Concierge */}
      <WhatsAppFloat />
    </div>
  );
}
