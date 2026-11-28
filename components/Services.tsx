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
          
          {/* Left: Fixed Lookbook Window (Remains sticky while menu options scroll) */}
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
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent flex flex-col justify-end p-6 sm:p-8 text-cream">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-rose font-sans font-medium">
                    {activeService.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-cream font-normal mt-1">
                    {activeService.name}
                  </h3>
                  <div className="mt-3 flex items-center justify-between pt-3 border-t border-cream/20 text-xs">
                    <span className="flex items-center gap-1.5 font-sans text-cream/90">
                      <Clock className="w-3.5 h-3.5 text-rose" />
                      {activeService.duration}
                    </span>
                    <span className="font-serif text-lg sm:text-xl text-cream">
                      From AED {activeService.priceFromAED}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-taupe-dark font-sans">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-dark animate-pulse" />
                  Scroll menu or hover to explore
                </span>
                <span className="font-mono text-rose-dark text-[11px]">
                  Plate N° {activeService.id.replace(/\D/g, "").padStart(2, "0")}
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
                  className={`py-8 transition-all duration-300 group cursor-pointer ${
                    isSelected
                      ? "bg-ivory/60 px-5 sm:px-6 -mx-5 sm:-mx-6 rounded-[2px] border-l-2 border-rose-dark shadow-xs"
                      : "hover:bg-ivory/30 px-5 sm:px-6 -mx-5 sm:-mx-6 rounded-[2px]"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                    
                    {/* Title and Category */}
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-rose-dark min-w-[20px]">
                        0{index + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3
                            className={`font-serif text-2xl sm:text-3xl font-normal transition-colors ${
                              isSelected ? "text-rose-dark" : "text-espresso group-hover:text-rose-dark"
                            }`}
                          >
                            {service.name}
                          </h3>
                          {service.badge && (
                            <span className="text-[9px] uppercase tracking-widest bg-rose/20 text-espresso px-2 py-0.5 border border-rose/30">
                              {service.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-taupe-dark block mt-1">
                          {service.category} • {service.duration}
                        </span>
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 shrink-0 pt-2 sm:pt-0">
                      <span className="font-serif text-xl sm:text-2xl text-espresso font-normal">
                        AED {service.priceFromAED}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          selectServiceAndScroll(service.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 border border-espresso text-xs font-sans uppercase tracking-widest text-espresso bg-transparent hover:bg-espresso hover:text-cream transition-all rounded-[1px] cursor-pointer"
                        aria-label={`Select and book ${service.name}`}
                      >
                        <span>Reserve</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                  </div>

                  {/* Description */}
                  <p className="mt-3 sm:ml-11 text-sm text-espresso/75 font-sans leading-relaxed max-w-xl">
                    {service.description}
                  </p>

                  {/* Mobile & Tablet image preview (visible on all screens below lg) */}
                  <div className="mt-4 lg:hidden relative aspect-[16/9] sm:aspect-[21/9] sm:max-h-[240px] w-full overflow-hidden rounded-[2px] bg-beige border border-beige-dark/60 shadow-xs">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 1023px) 100vw, 700px"
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent pointer-events-none" />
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
