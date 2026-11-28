"use client";

import React, { useState, useEffect, useRef } from "react";
import { siteConfig } from "@/lib/site-config";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/Button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll and handle keyboard events when mobile menu is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isMobileMenuOpen
            ? "bg-[#F5EDE5] border-b border-beige-dark/70 py-3.5 shadow-sm"
            : isScrolled
            ? "bg-[#F5EDE5] border-b border-beige-dark/70 py-3.5 shadow-xs"
            : "bg-[#F5EDE5] border-b border-beige/40 py-4 sm:py-5"
        }`}
      >
        <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12 flex items-center justify-between relative z-50">
          
          {/* Brand Monogram & Wordmark */}
          <a
            href="#home"
            onClick={() => {
              if (isMobileMenuOpen) setIsMobileMenuOpen(false);
            }}
            className="group flex items-center gap-2.5 sm:gap-3.5 focus-visible:outline-2 focus-visible:outline-espresso focus-visible:outline-offset-4"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-[1px] border border-espresso/80 flex items-center justify-center font-serif text-xs sm:text-sm font-semibold text-espresso bg-ivory group-hover:bg-espresso group-hover:text-cream transition-colors shrink-0">
              B
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-espresso font-normal leading-none">
                BELLA
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-taupe-dark font-sans font-medium mt-1">
                Atelier • Dubai
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links with Editorial Roman Numerals (lg+ only) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center space-x-10"
          >
            {siteConfig.nav.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-sans tracking-[0.25em] uppercase text-espresso/75 hover:text-espresso transition-colors relative py-1 group flex items-center gap-1.5"
              >
                <span className="text-[9px] text-rose-dark font-mono opacity-80">
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-espresso transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Details & CTA (lg+ only) */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="hidden xl:flex flex-col items-end text-right">
              <span className="text-[10px] uppercase tracking-widest text-taupe-dark font-sans">
                Jumeirah Atelier
              </span>
              <span className="text-xs text-espresso font-medium font-sans">
                Open Daily 10 AM – 8 PM
              </span>
            </div>

            <Button href="#booking" variant="primary" size="sm" className="tracking-widest">
              {siteConfig.cta.book.label}
            </Button>
          </div>

          {/* Mobile & Tablet Morphing Hamburger / Close Button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2 text-espresso hover:text-rose-dark transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-espresso focus-visible:outline-offset-2 cursor-pointer relative z-50"
          >
            {/* Smooth 3-Bar to X Morph Icon */}
            <div className="w-5 h-4 relative flex flex-col justify-between items-center pointer-events-none" aria-hidden="true">
              <span
                className={`w-5 h-[1.5px] bg-espresso rounded-[1px] transition-all duration-300 ease-out transform origin-center ${
                  isMobileMenuOpen ? "rotate-45 translate-y-[7.5px]" : "rotate-0 translate-y-0"
                }`}
              />
              <span
                className={`w-5 h-[1.5px] bg-espresso rounded-[1px] transition-all duration-200 ease-out ${
                  isMobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                }`}
              />
              <span
                className={`w-5 h-[1.5px] bg-espresso rounded-[1px] transition-all duration-300 ease-out transform origin-center ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : "rotate-0 translate-y-0"
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* 100% Solid Fully Opaque Mobile & Tablet Drawer */}
      <div
        id="mobile-navigation"
        ref={mobileMenuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        style={{ backgroundColor: "#F5EDE5" }}
        className={`fixed inset-0 z-40 bg-[#F5EDE5] lg:hidden flex flex-col justify-between pt-24 sm:pt-28 pb-8 px-6 sm:px-12 border-t border-beige overflow-y-auto transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto visible"
            : "opacity-0 -translate-y-4 pointer-events-none invisible"
        }`}
      >
        <div className="pt-2">
          <span className="text-[10px] uppercase tracking-[0.25em] text-taupe-dark block mb-6 font-sans">
            Atelier Directory
          </span>
          <nav className="flex flex-col space-y-4">
            {siteConfig.nav.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="font-serif text-2xl sm:text-3xl text-espresso hover:text-rose-dark transition-colors flex items-center justify-between py-2.5 border-b border-beige/80"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-mono text-rose-dark">0{idx + 1}</span>
                  <span>{item.label}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-taupe" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 pb-4 flex flex-col space-y-4 border-t border-beige">
          <Button
            href="#booking"
            variant="primary"
            size="lg"
            className="w-full tracking-widest text-xs py-4"
            onClick={closeMobileMenu}
          >
            {siteConfig.cta.book.label}
          </Button>
          <div className="flex justify-between text-[11px] text-taupe-dark font-sans pt-1">
            <span>Al Wasl Road, Jumeirah</span>
            <span>Dubai, UAE</span>
          </div>
        </div>
      </div>
    </>
  );
}
