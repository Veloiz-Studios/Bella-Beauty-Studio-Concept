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
              THE JUMEIRAH ATELIER • VISIT & ACCESS
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-espresso font-normal leading-[1.08] tracking-tight">
              We&apos;d love to welcome you.
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-3 shrink-0">
            <p className="text-sm text-espresso/75 font-sans max-w-xs md:text-right">
              Experience our serene sanctuary nestled in the heart of Jumeirah, Dubai.
            </p>
            <Badge variant="demo" className="text-[11px]">
              {siteConfig.disclaimers.contact}
            </Badge>
          </div>
        </div>

        {/* Content Grid */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          
          {/* Left Column: Atelier Information Ledger */}
          <div className="lg:col-span-5 marble-slab border border-beige-dark p-5 sm:p-10 rounded-[1px] shadow-xs">
            <div className="flex items-center justify-between pb-6 border-b border-beige">
              <span className="font-serif text-2xl text-espresso font-normal">
                Studio Dossier
              </span>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-rose-dark">
                <Compass className="w-3.5 h-3.5" />
                <span>25.2048° N</span>
              </div>
            </div>

            {/* Address */}
            <div className="py-6 border-b border-beige flex items-start gap-3.5">
              <MapPin className="w-4 h-4 text-rose-dark shrink-0 mt-1" aria-hidden="true" />
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-taupe-dark block">
                  Address
                </span>
                <p className="text-sm font-sans text-espresso mt-1">
                  {siteConfig.contact.address.line1}
                  <br />
                  {siteConfig.contact.address.city}, {siteConfig.contact.address.country}
                </p>
                <span className="text-[11px] text-taupe-dark italic mt-0.5 block">
                  ({siteConfig.disclaimers.location})
                </span>
              </div>
            </div>

            {/* Atelier Hours */}
            <div className="py-6 border-b border-beige">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-3.5 h-3.5 text-rose-dark shrink-0" aria-hidden="true" />
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-taupe-dark">
                  Atelier Hours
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
                <span className="text-espresso/75">Concierge:</span>
                <span className="font-medium">{siteConfig.contact.phoneDisplay}</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-rose-dark shrink-0" aria-hidden="true" />
                <span className="text-espresso/75">Email:</span>
                <span className="font-medium">{siteConfig.contact.email}</span>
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

            {/* Directions Action */}
            <div className="mt-8 pt-6 border-t border-beige">
              <a
                href={siteConfig.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-espresso text-ivory text-xs uppercase font-sans tracking-[0.25em] hover:bg-rose hover:text-espresso transition-all rounded-[1px]"
              >
                <span>Open Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Atmosphere & Map Preview */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Styled Architectural Map Container */}
            <div className="relative aspect-[16/10] w-full bg-cream border border-beige-dark rounded-[1px] overflow-hidden shadow-xs flex flex-col justify-between p-7 sm:p-9">
              <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#382C29_1px,transparent_1px)] [background-size:20px_20px]" />

              <div className="relative z-10 flex justify-between items-start">
                <div className="bg-ivory/95 px-3.5 py-1.5 border border-beige shadow-xs">
                  <span className="font-serif text-sm text-espresso font-normal">
                    Dubai • Jumeirah District
                  </span>
                </div>
                <Badge variant="demo" className="text-[10px]">
                  Illustrative Map Preview
                </Badge>
              </div>

              <div className="relative z-10 bg-ivory/95 backdrop-blur-xs p-6 border border-beige max-w-sm">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-dark animate-pulse" />
                  <h4 className="font-serif text-lg text-espresso font-normal">
                    Bella Beauty Studio
                  </h4>
                </div>
                <p className="text-xs text-espresso/70 font-sans leading-relaxed">
                  Conveniently situated along Al Wasl Road with private valet parking for all salon guests.
                </p>
              </div>
            </div>

            {/* Atmosphere Mood Strip */}
            <div className="relative aspect-[21/9] w-full overflow-hidden rounded-[1px] bg-beige shadow-xs border border-beige-dark">
              <Image
                src="/images/location-mood.jpg"
                alt="Bella Beauty Studio peaceful salon sanctuary exterior"
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-espresso/25" />
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-ivory/90 backdrop-blur-xs px-4 py-2 border border-beige">
                <span className="font-serif italic text-xs sm:text-sm text-espresso">
                  A serene retreat in the heart of Jumeirah
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
