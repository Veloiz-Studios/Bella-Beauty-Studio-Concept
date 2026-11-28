"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { GalleryItem } from "@/lib/gallery-data";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function Lightbox({
  items,
  currentIndex,
  isOpen,
  onClose,
  onNext,
  onPrev,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const activeItem = items[currentIndex];

  // Lock body scroll and trap focus
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button on open
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onNext();
      } else if (e.key === "ArrowLeft") {
        onPrev();
      } else if (e.key === "Tab") {
        // Focus trap
        if (!dialogRef.current) return;
        const focusableElements = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !activeItem) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      aria-describedby="lightbox-caption"
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 backdrop-blur-md p-4 sm:p-6 md:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Close button */}
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Close image gallery"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 text-cream hover:text-rose p-3 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-rose min-h-[44px] min-w-[44px] flex items-center justify-center z-50 cursor-pointer"
      >
        <X className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Prev button */}
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous image"
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-cream hover:text-rose p-3 rounded-full bg-espresso/60 hover:bg-espresso/80 transition-colors focus-visible:outline-2 focus-visible:outline-rose min-h-[44px] min-w-[44px] flex items-center justify-center z-50 cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Next button */}
      <button
        type="button"
        onClick={onNext}
        aria-label="Next image"
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-cream hover:text-rose p-3 rounded-full bg-espresso/60 hover:bg-espresso/80 transition-colors focus-visible:outline-2 focus-visible:outline-rose min-h-[44px] min-w-[44px] flex items-center justify-center z-50 cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Main Image Container */}
      <div className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center">
        <div className="relative w-full h-[55vh] sm:h-[65vh] md:h-[70vh] bg-espresso-dark/40 rounded-[2px] overflow-hidden">
          <Image
            src={activeItem.image}
            alt={activeItem.alt}
            fill
            sizes="(max-width: 1024px) 95vw, 1000px"
            className="object-contain"
            priority
          />
        </div>

        {/* Caption & Counter Bar */}
        <div className="w-full mt-4 flex flex-col sm:flex-row items-center justify-between text-cream/90 text-sm font-sans gap-2">
          <div className="text-center sm:text-left">
            <h3 id="lightbox-title" className="font-serif text-lg sm:text-xl text-cream font-normal">
              {activeItem.title}
            </h3>
            <p id="lightbox-caption" className="text-xs sm:text-sm text-cream/70 font-sans mt-0.5">
              {activeItem.caption}
            </p>
          </div>
          <span className="text-xs tracking-widest text-rose uppercase font-medium">
            {currentIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
