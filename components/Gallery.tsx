"use client";

import React, { useState } from "react";
import Image from "next/image";
import { galleryItems } from "@/lib/gallery-data";
import { siteConfig } from "@/lib/site-config";
import { Badge } from "./ui/Badge";
import { Lightbox } from "./Lightbox";
import { ArrowUpRight } from "lucide-react";

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const categories = ["All", "Hair", "Nails", "Makeup", "Facials", "Interiors", "Details"];

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section
      id="gallery"
      aria-label="Bella Beauty Studio Gallery & Portfolio"
      className="py-20 sm:py-32 lg:py-40 bg-cream/75 backdrop-blur-[0.5px] border-b border-beige max-w-full overflow-hidden"
    >
      <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-beige-dark/70 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-taupe-dark block mb-3">
              THE VISUAL ARCHIVE • LOOKBOOK
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-espresso font-normal leading-[1.08] tracking-tight">
              A glimpse into the Bella experience.
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-3 shrink-0">
            <p className="text-sm text-espresso/75 font-sans max-w-xs md:text-right">
              Beauty, details and moments worth celebrating.
            </p>
            <Badge variant="demo" className="text-[11px]">
              {siteConfig.disclaimers.imagery}
            </Badge>
          </div>
        </div>

        {/* Minimalist Category Filter Strip */}
        <div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 text-xs font-sans tracking-[0.2em] uppercase transition-all rounded-[1px] cursor-pointer min-h-[38px] ${
                activeFilter === cat
                  ? "bg-espresso text-ivory border border-espresso"
                  : "bg-ivory/60 text-espresso/70 border border-beige-dark hover:border-espresso hover:text-espresso"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Lookbook Grid */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(idx)}
              aria-label={`View enlarged photo: ${item.title}`}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-[1px] bg-beige text-left border border-beige-dark/80 hover:border-espresso transition-all duration-300 focus-visible:outline-2 focus-visible:outline-espresso cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />

              {/* Editorial Frame Matting */}
              <div className="absolute inset-2.5 border border-ivory/20 pointer-events-none group-hover:border-ivory/50 transition-colors" />

              {/* Hover Vignette & Museum Label */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between text-cream">
                <div className="flex justify-end">
                  <span className="p-2 bg-ivory/20 backdrop-blur-xs rounded-full">
                    <ArrowUpRight className="w-4 h-4 text-cream" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-rose font-medium block">
                    {item.category} • Archive 0{idx + 1}
                  </span>
                  <h4 className="font-serif text-xl font-normal text-cream mt-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-cream/80 font-sans mt-1 line-clamp-1">
                    {item.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

      </div>

      {/* Accessible Lightbox Modal */}
      <Lightbox
        items={filteredItems}
        currentIndex={selectedIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
}
