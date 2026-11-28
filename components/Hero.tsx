import React from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Button } from "./ui/Button";
import { ArrowDown, Compass } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Welcome to Bella Beauty Studio"
      className="relative overflow-hidden bg-cream/75 backdrop-blur-[0.5px] pt-6 pb-16 sm:pt-10 sm:pb-28 lg:pt-12 lg:pb-36 border-b border-beige max-w-full"
    >
      <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12">
        
        {/* Top Editorial Masthead Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 sm:pb-8 mb-8 sm:mb-14 border-b border-beige-dark/60 text-[10px] sm:text-[11px] font-sans tracking-wider sm:tracking-[0.25em] text-taupe-dark uppercase gap-2 sm:gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-dark inline-block shrink-0" />
            <span className="truncate">Vol. I — The Dubai Atelier</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <span>Al Wasl Road, Jumeirah</span>
            <span>•</span>
            <span>Haute Beauté & Sensory Care</span>
          </div>
          <div className="flex items-center gap-1.5 text-espresso font-medium shrink-0">
            <Compass className="w-3.5 h-3.5 text-rose-dark shrink-0" />
            <span>25.2048° N, 55.2708° E</span>
          </div>
        </div>

        {/* Main Grid: Architectural Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Monumental Headline & Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Fine Eyebrow with Crosshair */}
            <div className="inline-flex items-center gap-2 mb-4 sm:mb-6">
              <span className="text-[10px] sm:text-xs uppercase tracking-widest sm:tracking-[0.25em] font-sans text-taupe-dark font-medium">
                SANCTUARY • ATELIER • RITUAL
              </span>
            </div>

            {/* Monumental Headline (Fluidly scaled to fit 320px screens perfectly) */}
            <h1 className="font-serif text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[6.25rem] font-normal leading-[1.05] text-espresso tracking-tight break-words">
              Feel Beautiful.
              <br />
              <span className="italic font-light text-rose-dark block mt-1">
                Feel Bella.
              </span>
            </h1>

            {/* Narrative Body */}
            <p className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg text-espresso/80 font-sans max-w-lg font-normal leading-relaxed">
              Discover a beauty experience designed around you. From refreshing
              facials to beautiful hair styling, make every visit a moment worth
              enjoying.
            </p>

            {/* Editorial CTAs */}
            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-4 sm:gap-5 sm:items-center">
              <Button
                href={siteConfig.cta.book.href}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto tracking-wider sm:tracking-[0.25em] text-xs"
              >
                {siteConfig.cta.book.label}
              </Button>
              
              <a
                href={siteConfig.cta.explore.href}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-sans tracking-wider sm:tracking-[0.2em] uppercase text-espresso hover:text-rose-dark transition-colors"
              >
                <span>View Salon Menu</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-1 text-rose-dark" aria-hidden="true" />
              </a>
            </div>

            {/* Editorial Footnote Citation */}
            <div className="mt-10 sm:mt-12 pt-6 border-t border-beige flex items-baseline gap-3 text-xs font-sans text-taupe-dark">
              <span className="font-mono text-rose-dark">01</span>
              <p className="italic font-serif text-xs sm:text-sm text-espresso/70">
                &ldquo;Your beauty. Your moment. Your confidence.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Multi-Layered Editorial Composition */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            
            {/* Background Passe-Partout Framing */}
            <div
              className="absolute -top-3 -right-3 sm:-top-6 sm:-right-6 w-full h-full border border-beige-dark/90 pointer-events-none rounded-[1px] hidden sm:block"
              aria-hidden="true"
            />
            
            {/* Main Portrait with Soft Frame */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-beige shadow-md">
              <Image
                src="/images/hero-editorial.jpg"
                alt="Bella Beauty Studio signature editorial portrait"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1200px) 45vw, 540px"
                className="object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
              />
              
              <div className="absolute inset-2 sm:inset-3 border border-ivory/30 pointer-events-none" />
            </div>

            {/* Secondary Overlapping Lookbook Inset (Tablet & Desktop only) */}
            <div className="absolute -bottom-8 -left-6 sm:-bottom-10 sm:-left-10 w-44 sm:w-52 aspect-square bg-ivory p-2 shadow-xl border border-beige-dark/80 rounded-[1px] hidden md:block">
              <div className="relative w-full h-full overflow-hidden bg-beige">
                <Image
                  src="/images/gallery-details-1.jpg"
                  alt="Aesthetic botanical serum ritual details"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-3 left-3 right-3 bg-ivory/95 backdrop-blur-xs px-2.5 py-1 border border-beige">
                <span className="font-mono text-[9px] uppercase tracking-wider text-taupe-dark block">
                  Fig. 01 — Ritual
                </span>
              </div>
            </div>

            {/* Corner crosshairs */}
            <div className="absolute -top-2 -left-2 text-rose-dark font-mono text-xs opacity-60">
              +
            </div>
            <div className="absolute -bottom-2 -right-2 text-rose-dark font-mono text-xs opacity-60">
              +
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
