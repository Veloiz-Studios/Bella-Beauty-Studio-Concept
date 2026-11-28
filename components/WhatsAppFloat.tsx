"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function WhatsAppFloat() {
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const number = (siteConfig.contact.whatsappNumber || "").replace(/[^0-9]/g, "");

  useEffect(() => {
    // Detect when footer enters viewport to avoid obscuring footer content
    const footerElement = document.getElementById("atelier-footer");
    if (!footerElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.05,
        rootMargin: "0px 0px 0px 0px",
      }
    );

    observer.observe(footerElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!number) {
      // In demo mode, scroll to the booking section so the user can test the demo preview
      e.preventDefault();
      const bookingEl = document.getElementById("booking");
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const href = number
    ? `https://wa.me/${number}?text=${encodeURIComponent("Hello Bella Beauty Studio, I would like to inquire about an appointment.")}`
    : "#booking";

  return (
    <aside
      aria-label="Quick WhatsApp Contact"
      className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ease-in-out ${
        isFooterVisible
          ? "opacity-0 translate-y-8 pointer-events-none"
          : "opacity-100 translate-y-0 pointer-events-auto"
      }`}
    >
      <a
        href={href}
        onClick={handleClick}
        target={number ? "_blank" : undefined}
        rel={number ? "noopener noreferrer" : undefined}
        aria-label="Enquire with Bella Beauty Studio on WhatsApp"
        className="group flex items-center gap-2.5 bg-espresso text-ivory px-4 py-3 rounded-full shadow-xl border border-beige-dark/60 hover:bg-rose hover:text-espresso transition-all duration-300 focus-visible:outline-2 focus-visible:outline-espresso focus-visible:outline-offset-2 active:scale-95"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose opacity-75 group-hover:bg-espresso" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-dark group-hover:bg-espresso" />
        </span>
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="text-xs font-sans font-medium uppercase tracking-[0.18em] hidden sm:inline-block">
          WhatsApp Concierge
        </span>
      </a>
    </aside>
  );
}
