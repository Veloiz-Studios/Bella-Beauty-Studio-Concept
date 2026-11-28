"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { servicesData, ServiceItem } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";
import { useBooking } from "@/context/BookingContext";
import { Badge } from "./ui/Badge";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";

export function Services() {
  const { selectServiceAndScroll } = useBooking();
  const [activeHoverId, setActiveHoverId] = useState<string>(servicesData[0].id);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeService: ServiceItem =
    servicesData.find((s) => s.id === activeHoverId) || servicesData[0];

  // Scroll spy for laptop/desktop: as user scrolls down through the menu,
  // automatically update the active fixed image to match the visible service
  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const serviceId = entry.target.getAttribute("data-service-id");
            if (serviceId) {
              setActiveHoverId(serviceId);
            }
          }
        });
      },
      {
        rootMargin: "-20% 0px -40% 0px",
        threshold: 0.15,
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      aria-label="Our Curated Services"
      className="py-20 sm:py-32 lg:py-40 bg-cream/75 backdrop-blur-[0.5px] border-b border-beige max-w-full relative"
    >
      <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-beige-dark/70 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-taupe-dark block mb-3">
              THE SALON MENU • AUTUMN / WINTER
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-espresso font-normal leading-[1.08] tracking-tight">
              A little something for every version of you.
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-3 shrink-0">
            <p className="text-sm text-espresso/75 font-sans max-w-xs md:text-right">
              Explore our thoughtfully curated beauty and self-care services.
            </p>
            <Badge variant="demo" className="text-[11px]">
              {siteConfig.disclaimers.pricing}
            </Badge>
          </div>
        </div>

        {/* Desktop & Laptop Split View: Fixed Sticky Lookbook + Scrolling Ledger */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left: Fixed Lookbook Window (Remains sticky while menu options scroll on laptop/desktop) */}
          <div className="hidden lg:block lg:col-span-5 relative self-stretch">
            <div className="sticky top-28 sm:top-32">
              <div className="relative aspect-[4/5] max-h-[calc(100vh-180px)] w-full overflow-hidden rounded-[2px] bg-beige shadow-lg border border-beige-dark">
                <Image
                  src={activeService.image}
                  alt={`${activeService.name} service preview`}
                  fill
                  sizes="(max-width: 1200px) 40vw, 480px"
                  className="object-cover object-center transition-all duration-700 ease-out"
                  key={activeService.id}
                  priority
                />
                
                {/* Overlay Vignette with Details */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent flex flex-col justify-end p-6 sm:p-8 text-cream">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-rose font-sans font-medium">
                      {activeService.category}
                    </span>
                    <span className="text-[11px] font-mono text-cream/70">
                      Plate N° {activeService.id.replace(/\D/g, "").padStart(2, "0") || "01"}
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-3xl text-cream font-normal leading-tight">
                    {activeService.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between pt-3.5 border-t border-cream/20 text-xs">
                    <span className="flex items-center gap-1.5 font-sans text-cream/90">
                      <Clock className="w-3.5 h-3.5 text-rose" />
                      {activeService.duration}
                    </span>
                    <span className="font-serif text-xl text-cream font-medium">
                      From AED {activeService.priceFromAED}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-taupe-dark font-sans px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-dark animate-pulse" />
                  Scroll menu or hover to explore
                </span>
                <span className="font-mono text-rose-dark text-[11px]">
                  Bella Atelier • Dubai
                </span>
              </div>
            </div>
          </div>

          {/* Right: The Architectural Service Ledger (Scrolls until last item) */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-beige-dark/70">
            {servicesData.map((service, index) => {
              const isSelected = activeHoverId === service.id;

              return (
                <div
                  key={service.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  data-service-id={service.id}
                  onMouseEnter={() => setActiveHoverId(service.id)}
                  className={`py-8 sm:py-9 transition-all duration-300 group cursor-pointer ${
                    isSelected
                      ? "bg-ivory/70 px-5 sm:px-7 -mx-5 sm:-mx-7 rounded-[2px] border-l-2 border-rose-dark shadow-xs"
                      : "hover:bg-ivory/35 px-5 sm:px-7 -mx-5 sm:-mx-7 rounded-[2px]"
                  }`}
                >
                  {/* Top Bar: Number, Title, Badge, Price, and Action */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                    
                    {/* Title and Category */}
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-rose-dark min-w-[24px]">
                        0{index + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3
                            className={`font-serif text-2xl sm:text-3xl font-normal tracking-tight transition-colors duration-300 ${
                              isSelected ? "text-rose-dark" : "text-espresso group-hover:text-rose-dark"
                            }`}
                          >
                            {service.name}
                          </h3>
                          {service.badge && (
                            <span className="text-[9px] uppercase tracking-widest bg-rose/25 text-espresso px-2 py-0.5 border border-rose/40 font-medium">
                              {service.badge}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-taupe-dark">
                            {service.category}
                          </span>
                          <span className="text-beige-dark text-xs">•</span>
                          <span className="flex items-center gap-1 text-[11px] font-sans text-espresso/70">
                            <Clock className="w-3 h-3 text-rose-dark" />
                            {service.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Price & Action: Prominent & Elevated */}
                    <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-beige/60">
                      <div className="flex flex-col sm:items-end">
                        <span className="text-[9px] uppercase tracking-[0.2em] font-sans text-taupe-dark leading-none">
                          Starting From
                        </span>
                        <span className="font-serif text-2xl sm:text-[26px] text-espresso font-normal leading-tight mt-0.5">
                          AED {service.priceFromAED}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          selectServiceAndScroll(service.id);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-espresso text-xs font-sans uppercase tracking-[0.2em] text-espresso bg-transparent hover:bg-espresso hover:text-cream transition-all duration-300 rounded-[1px] cursor-pointer shrink-0 shadow-2xs group-hover:border-rose-dark"
                        aria-label={`Select and reserve ${service.name}`}
                      >
                        <span className="font-medium">Reserve</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-rose-dark group-hover:text-cream" aria-hidden="true" />
                      </button>
                    </div>

                  </div>

                  {/* Description with refined typography */}
                  <p className="mt-3.5 sm:ml-12 text-sm sm:text-[14.5px] text-espresso/80 font-sans leading-relaxed max-w-xl">
                    {service.description}
                  </p>

                  {/* Mobile & Tablet image preview (visible on all screens below lg) */}
                  <div className="mt-5 sm:ml-12 lg:hidden relative aspect-[16/9] sm:aspect-[21/9] sm:max-h-[240px] w-full overflow-hidden rounded-[2px] bg-beige border border-beige-dark/70 shadow-xs">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 1023px) 100vw, 700px"
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3 bg-ivory/90 backdrop-blur-xs px-2.5 py-1 border border-beige text-[10px] font-sans uppercase tracking-wider text-espresso">
                      {service.name} • {service.duration}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Footer note of the salon menu */}
        <div className="mt-16 pt-8 border-t border-beige flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-taupe-dark gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-rose-dark" />
            <span>Consultation included with every signature hair and skin experience</span>
          </div>
          <span>Complimentary organic refreshments served</span>
        </div>

      </div>
    </section>
  );
}
