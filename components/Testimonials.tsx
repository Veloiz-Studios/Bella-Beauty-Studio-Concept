"use client";

import React, { useEffect, useRef, useState } from "react";
import { Badge } from "./ui/Badge";
import { siteConfig } from "@/lib/site-config";
import { Quote, Sparkles } from "lucide-react";

interface ReviewItem {
  id: string;
  ritual: string;
  quote: string;
  tag: string;
  plate: string;
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const [isHoveredRow1, setIsHoveredRow1] = useState(false);
  const [isHoveredRow2, setIsHoveredRow2] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Flow direction: 1 = default / scroll down, -1 = reversed on scroll up
  const flowDirection = useRef<number>(1);
  const scrollMomentum = useRef<number>(0);
  const pos1Ref = useRef<number>(0);
  const pos2Ref = useRef<number>(0);

  // Row 1 Reviews (6 unique plates)
  const row1Reviews: ReviewItem[] = [
    {
      id: "r1-1",
      ritual: "Signature Hair Architecture",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Styling & Blowout",
      plate: "Plate N° 01",
    },
    {
      id: "r1-2",
      ritual: "Cellular Facial & Hydration",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Botanical Skincare",
      plate: "Plate N° 02",
    },
    {
      id: "r1-3",
      ritual: "Minimalist Linen Manicure",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Hand & Nail Care",
      plate: "Plate N° 03",
    },
    {
      id: "r1-4",
      ritual: "Editorial Evening Makeup",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Glam & Special Events",
      plate: "Plate N° 04",
    },
    {
      id: "r1-5",
      ritual: "Restorative Aromatherapy Spa",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Sensory Body Ritual",
      plate: "Plate N° 05",
    },
    {
      id: "r1-6",
      ritual: "Sculpted Brow & Lash Lift",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Lash & Brow Care",
      plate: "Plate N° 06",
    },
  ];

  // Row 2 Reviews (6 unique plates)
  const row2Reviews: ReviewItem[] = [
    {
      id: "r2-1",
      ritual: "Aesthetic Scalp & Hair Ritual",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Deep Conditioning",
      plate: "Plate N° 07",
    },
    {
      id: "r2-2",
      ritual: "Bridal Consultation & Artistry",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Bridal Atelier",
      plate: "Plate N° 08",
    },
    {
      id: "r2-3",
      ritual: "Botanical Herbal Foot Ritual",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Pedicure & Care",
      plate: "Plate N° 09",
    },
    {
      id: "r2-4",
      ritual: "Radiant Skin Resurfacing",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Aesthetic Treatment",
      plate: "Plate N° 10",
    },
    {
      id: "r2-5",
      ritual: "Signature Velvet Nail Finish",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Custom Nail Finishes",
      plate: "Plate N° 11",
    },
    {
      id: "r2-6",
      ritual: "Holistic Wellness Massage",
      quote: "Sample testimonial — replace with an authentic client review before publication.",
      tag: "Stress Relief Ritual",
      plate: "Plate N° 12",
    },
  ];

  // Triplicate cards for seamless infinite wrapping
  const row1Repeated = [...row1Reviews, ...row1Reviews, ...row1Reviews];
  const row2Repeated = [...row2Reviews, ...row2Reviews, ...row2Reviews];

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleMediaChange);

    if (mediaQuery.matches) return;

    // Track scroll direction & momentum
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      if (Math.abs(delta) > 2) {
        // Scrolling down: direction = 1
        // Scrolling up: direction = -1
        flowDirection.current = delta > 0 ? 1 : -1;

        // Apply scroll momentum boost capped between -10 and +10
        scrollMomentum.current = Math.min(Math.max(delta * 0.18, -10), 10);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Animation Loop: Continuous gentle flow + scroll direction + hover stop
    let animationFrameId: number;
    const baseSpeed = 0.75; // continuous elegant speed in px/frame

    const animate = () => {
      // Decay momentum towards 0 smoothly
      scrollMomentum.current *= 0.92;

      // Effective movement step for this frame
      const currentDirection = flowDirection.current;
      const step = baseSpeed * currentDirection + scrollMomentum.current;

      // Animate Row 1 (flows in primary direction)
      if (row1Ref.current) {
        const fullWidth = row1Ref.current.scrollWidth;
        const setWidth = fullWidth / 3;

        if (!isHoveredRow1) {
          pos1Ref.current -= step;

          // Seamless infinite modular wrap
          if (pos1Ref.current <= -setWidth) {
            pos1Ref.current += setWidth;
          } else if (pos1Ref.current >= 0) {
            pos1Ref.current -= setWidth;
          }

          row1Ref.current.style.transform = `translate3d(${pos1Ref.current}px, 0, 0)`;
        }
      }

      // Animate Row 2 (flows in opposite direction of Row 1)
      if (row2Ref.current) {
        const fullWidth = row2Ref.current.scrollWidth;
        const setWidth = fullWidth / 3;

        if (!isHoveredRow2) {
          pos2Ref.current += step;

          // Seamless infinite modular wrap
          if (pos2Ref.current >= 0) {
            pos2Ref.current -= setWidth;
          } else if (pos2Ref.current <= -setWidth) {
            pos2Ref.current += setWidth;
          }

          row2Ref.current.style.transform = `translate3d(${pos2Ref.current}px, 0, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      mediaQuery.removeEventListener("change", handleMediaChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isHoveredRow1, isHoveredRow2]);

  return (
    <section
      ref={sectionRef}
      aria-label="Client Impressions"
      className="py-20 sm:py-32 lg:py-40 bg-ivory/60 border-b border-beige overflow-hidden relative max-w-full"
    >
      <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12 mb-12 sm:mb-20">
        
        {/* Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-10 border-b border-beige-dark/70 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-[1px] bg-rose-dark" />
              <span className="text-xs uppercase tracking-[0.3em] font-sans text-taupe-dark">
                CLIENT IMPRESSIONS & VOICES
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-espresso font-normal leading-[1.08] tracking-tight">
              Little moments.
              <br />
              <span className="italic font-light text-rose-dark">
                Beautiful experiences.
              </span>
            </h2>
          </div>

          <div className="flex flex-col md:items-end gap-3 max-w-md w-full">
            <p className="text-sm text-espresso/75 font-sans max-w-xs md:text-right">
              Reflections on personalized care, serene ambiance, and meticulous beauty craft.
            </p>
            <Badge variant="demo" className="text-[10px] sm:text-[11px] max-w-full text-left md:text-right leading-relaxed">
              {siteConfig.disclaimers.testimonials}
            </Badge>
          </div>
        </div>
      </div>

      {/* Dual Row Continuous Marquee Container */}
      <div className="relative w-full overflow-hidden space-y-6 sm:space-y-8 select-none">
        
        {/* Edge Gradient Vignettes to soften edges */}
        <div className="absolute top-0 bottom-0 left-0 w-14 sm:w-32 bg-gradient-to-r from-ivory/95 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-14 sm:w-32 bg-gradient-to-l from-ivory/95 to-transparent z-10 pointer-events-none" />

        {/* Row 1: Continuous Flow (Hover to Pause) */}
        <div
          ref={row1Ref}
          onMouseEnter={() => setIsHoveredRow1(true)}
          onMouseLeave={() => setIsHoveredRow1(false)}
          style={{ willChange: reducedMotion ? "auto" : "transform" }}
          className="flex gap-6 sm:gap-8 cursor-grab active:cursor-grabbing w-max"
        >
          {row1Repeated.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="w-[290px] sm:w-[360px] md:w-[420px] shrink-0 bg-ivory border border-beige-dark/80 p-6 sm:p-8 rounded-[1px] shadow-xs flex flex-col justify-between transition-all duration-300 hover:border-espresso hover:shadow-md group"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-beige text-xs font-mono text-rose-dark">
                  <span className="flex items-center gap-1.5 font-sans uppercase tracking-widest text-[10px] text-taupe-dark">
                    <Sparkles className="w-3 h-3 text-rose-dark" />
                    {item.tag}
                  </span>
                  <span>{item.plate}</span>
                </div>

                <Quote className="w-6 h-6 text-rose/50 mb-3" aria-hidden="true" />

                <p className="font-serif italic text-base sm:text-lg text-espresso font-normal leading-relaxed line-clamp-3 break-words">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-beige flex items-center justify-between">
                <div>
                  <span className="text-xs font-sans uppercase tracking-widest text-espresso font-medium block">
                    {item.ritual}
                  </span>
                  <span className="text-[10px] text-taupe-dark font-sans block mt-0.5">
                    Client feedback placeholder
                  </span>
                </div>
                <Badge variant="demo" className="text-[9px]">
                  Sample Content
                </Badge>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: Continuous Flow in Opposite Direction (Hover to Pause) */}
        <div
          ref={row2Ref}
          onMouseEnter={() => setIsHoveredRow2(true)}
          onMouseLeave={() => setIsHoveredRow2(false)}
          style={{ willChange: reducedMotion ? "auto" : "transform" }}
          className="flex gap-6 sm:gap-8 cursor-grab active:cursor-grabbing w-max"
        >
          {row2Repeated.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="w-[290px] sm:w-[360px] md:w-[420px] shrink-0 bg-cream/40 border border-beige-dark/80 p-6 sm:p-8 rounded-[1px] shadow-xs flex flex-col justify-between transition-all duration-300 hover:border-espresso hover:shadow-md group"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-beige text-xs font-mono text-rose-dark">
                  <span className="flex items-center gap-1.5 font-sans uppercase tracking-widest text-[10px] text-taupe-dark">
                    <Sparkles className="w-3 h-3 text-rose-dark" />
                    {item.tag}
                  </span>
                  <span>{item.plate}</span>
                </div>

                <Quote className="w-6 h-6 text-rose/50 mb-3" aria-hidden="true" />

                <p className="font-serif italic text-base sm:text-lg text-espresso font-normal leading-relaxed line-clamp-3 break-words">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-beige flex items-center justify-between">
                <div>
                  <span className="text-xs font-sans uppercase tracking-widest text-espresso font-medium block">
                    {item.ritual}
                  </span>
                  <span className="text-[10px] text-taupe-dark font-sans block mt-0.5">
                    Client feedback placeholder
                  </span>
                </div>
                <Badge variant="demo" className="text-[9px]">
                  Sample Content
                </Badge>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Cue & Instruction */}
      <div className="max-w-luxury mx-auto px-5 sm:px-8 md:px-12 mt-12 sm:mt-16 text-center">
        <span className="text-[11px] font-sans tracking-[0.25em] uppercase text-taupe-dark">
          Continuous flow • Hover cards to pause • Scroll up / down to reverse flow direction
        </span>
      </div>
    </section>
  );
}
