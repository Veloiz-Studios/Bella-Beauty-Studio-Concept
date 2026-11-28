import React from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Badge } from "./ui/Badge";
import { MapPin, Phone, Mail, Instagram, ArrowUpRight, Clock, Compass } from "lucide-react";

export function Location() {
  return (
    <section
      id="contact"
      aria-label="Salon Location and Contact Details"
      className="py-20 sm:py-32 lg:py-40 bg-ivory/60 border-b border-beige max-w-full overflow-hidden"
    >
      <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-beige-dark/70 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-taupe-dark block mb-3">
              VELOIZ STUDIOS HEADQUARTERS • VISIT & ACCESS
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-espresso font-normal leading-[1.08] tracking-tight">
              We&apos;d love to welcome you.
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-3 shrink-0">
            <p className="text-sm text-espresso/75 font-sans max-w-xs md:text-right">
              Visit our studio headquarters in Pune, Maharashtra. Connect with our team for consultations, private bookings, and inquiries.
            </p>
            <Badge variant="demo" className="text-[11px]">
              {siteConfig.disclaimers.contact}
            </Badge>
          </div>
        </div>

        {/* Content Grid */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          
          {/* Left Column: Atelier Information Ledger */}
          <div className="lg:col-span-5 marble-slab border border-beige-dark p-6 sm:p-10 rounded-[1px] shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-beige">
                <span className="font-serif text-2xl text-espresso font-normal">
                  Studio Dossier
                </span>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-rose-dark">
                  <Compass className="w-3.5 h-3.5" />
                  <span>{siteConfig.contact.office.coordinates}</span>
                </div>
              </div>

              {/* Address */}
              <div className="py-6 border-b border-beige flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-rose-dark shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-taupe-dark block">
                    Headquarters Address
                  </span>
                  <p className="text-sm font-sans text-espresso mt-1 font-medium">
                    {siteConfig.contact.office.name}
                  </p>
                  <p className="text-sm font-sans text-espresso/85 mt-0.5">
                    {siteConfig.contact.office.full}
                  </p>
                  <span className="text-[11px] text-taupe-dark italic mt-1 block">
                    ({siteConfig.disclaimers.location})
                  </span>
                </div>
              </div>

              {/* Atelier Hours */}
              <div className="py-6 border-b border-beige">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-3.5 h-3.5 text-rose-dark shrink-0" aria-hidden="true" />
                  <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-taupe-dark">
                    Studio & Inquiry Hours
                  </span>
                </div>
                <div className="space-y-2">
                  {siteConfig.hours.map((h) => (
                    <div key={h.days} className="flex justify-between text-xs sm:text-sm font-sans">
                      <span className="text-espresso/75">{h.days}</span>
                      <span className="text-espresso font-medium">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Concierge Communication Channels */}
              <div className="pt-6 space-y-3.5 text-xs sm:text-sm font-sans text-espresso">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-rose-dark shrink-0" aria-hidden="true" />
                  <span className="text-espresso/75">Phone:</span>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                    className="font-medium hover:text-rose-dark transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-rose-dark shrink-0" aria-hidden="true" />
                  <span className="text-espresso/75">Email:</span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-medium hover:text-rose-dark transition-colors truncate"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-rose-dark shrink-0" aria-hidden="true" />
                  <span className="text-espresso/75">Instagram:</span>
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-espresso hover:text-rose-dark transition-colors underline-offset-4 hover:underline"
                  >
                    {siteConfig.contact.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* Directions Action */}
            <div className="mt-8 pt-6 border-t border-beige">
              <a
                href={siteConfig.contact.office.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-espresso text-ivory text-xs uppercase font-sans tracking-[0.25em] hover:bg-rose hover:text-espresso transition-all rounded-[1px] shadow-xs"
              >
                <span>Get Directions (Google Maps)</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Live Working Interactive Google Map */}
          <div className="lg:col-span-7 flex flex-col h-full space-y-6">
            
            {/* Real Interactive Google Maps Container */}
            <div className="relative w-full h-[400px] sm:h-[460px] lg:h-[480px] bg-cream border border-beige-dark rounded-[1px] overflow-hidden shadow-xs flex flex-col">
              {/* Map Header Bar */}
              <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-3.5 bg-ivory/95 backdrop-blur-xs border-b border-beige">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
                  <span className="font-serif text-sm sm:text-base text-espresso font-medium">
                    {siteConfig.contact.office.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-taupe-dark">
                    {siteConfig.contact.office.city}, {siteConfig.contact.office.pincode}
                  </span>
                </div>
              </div>

              {/* Interactive Iframe */}
              <div className="relative flex-1 w-full h-full min-h-[300px]">
                <iframe
                  title="Veloiz Studios Office Location Map"
                  src={siteConfig.contact.office.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[300px]"
                />
              </div>

              {/* Map Footer Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between px-4 sm:px-6 py-3 bg-ivory/95 border-t border-beige text-xs font-sans text-espresso/80 gap-2">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-dark shrink-0" />
                  <span>{siteConfig.contact.office.full}</span>
                </div>
                <a
                  href={siteConfig.contact.office.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-medium text-rose-dark hover:text-espresso transition-colors"
                >
                  <span>Open Fullscreen</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Atmosphere Mood Strip */}
            <div className="relative aspect-[21/7] w-full overflow-hidden rounded-[1px] bg-beige shadow-xs border border-beige-dark">
              <Image
                src="/images/location-mood.jpg"
                alt="Veloiz Studios Creative Headquarters Interior"
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-espresso/30" />
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-ivory/90 backdrop-blur-xs px-3.5 py-1.5 border border-beige">
                <span className="font-serif italic text-xs sm:text-sm text-espresso">
                  Veloiz Studios • Creative Headquarters & Design Atelier
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
