import React from "react";
import Image from "next/image";

export function About() {
  const values = [
    {
      roman: "I",
      title: "Personalised Attention",
      description: "Every service begins with listening to your preferences and crafting care unique to you.",
    },
    {
      roman: "II",
      title: "Relaxing Environment",
      description: "An intentional, calming space designed to let you pause, unwind and truly disconnect.",
    },
    {
      roman: "III",
      title: "Beauty & Self-Care",
      description: "We celebrate natural confidence through curated treatments that refresh and renew.",
    },
    {
      roman: "IV",
      title: "Attention to Detail",
      description: "Meticulous care woven into every touchpoint, from consultation to final finish.",
    },
  ];

  return (
    <section
      id="about"
      aria-label="About Bella Beauty Studio"
      className="py-20 sm:py-32 lg:py-40 bg-ivory/60 border-b border-beige max-w-full overflow-hidden"
    >
      <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          
          {/* Left Column: Arch-Framed Interior Visual */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[180px] rounded-b-[2px] bg-beige shadow-lg border border-beige-dark/60">
              <Image
                src="/images/about-interior.jpg"
                alt="Bella Beauty Studio peaceful salon sanctuary interior"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 480px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-espresso/10" />
            </div>

            {/* Museum Label Card */}
            <div className="mt-4 flex items-center justify-between text-xs font-sans text-taupe-dark tracking-widest uppercase">
              <span>Jumeirah Sanctuary Suite</span>
              <span className="font-mono text-rose-dark text-[11px]">Plate N° 02</span>
            </div>
          </div>

          {/* Right Column: Editorial Manifesto & Roman Ledger */}
          <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
            
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-rose-dark" />
              <span className="text-xs uppercase tracking-[0.3em] font-sans text-taupe-dark">
                THE BELLA EXPERIENCE
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-espresso font-normal leading-[1.08] tracking-tight">
              Beauty is personal.
              <br />
              <span className="italic font-light text-rose-dark">
                Your experience should be too.
              </span>
            </h2>

            <p className="mt-8 text-base sm:text-lg text-espresso/80 font-sans leading-relaxed max-w-xl">
              At Bella Beauty Studio, we believe beauty is about feeling confident in your own skin. Our approach combines attention to detail, thoughtful care and a welcoming atmosphere to make every appointment feel special.
            </p>

            {/* Editorial Numbered Ledger (Hairline dividers, Roman numerals) */}
            <div className="mt-12 space-y-6">
              {values.map((v) => (
                <div
                  key={v.roman}
                  className="pt-6 border-t border-beige-dark/70 flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-8 group"
                >
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-serif italic text-lg text-rose-dark font-normal min-w-[28px]">
                      {v.roman}.
                    </span>
                    <h3 className="font-serif text-2xl text-espresso font-normal group-hover:text-rose-dark transition-colors">
                      {v.title}
                    </h3>
                  </div>
                  <p className="text-sm text-espresso/75 font-sans leading-relaxed sm:max-w-md">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
