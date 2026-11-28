import React from "react";

export function WhyBella() {
  const pillars = [
    {
      roman: "I",
      code: "CARE",
      title: "Personalised Care",
      description: "An experience shaped around your individual preferences, lifestyle, and natural beauty goals.",
    },
    {
      roman: "II",
      code: "SPACE",
      title: "A Welcoming Space",
      description: "A comfortable, serene environment where you can completely relax and unwind in peace.",
    },
    {
      roman: "III",
      code: "DETAIL",
      title: "Attention to Detail",
      description: "Thoughtful care and meticulous execution woven through every delicate stage of your service.",
    },
    {
      roman: "IV",
      code: "RITUAL",
      title: "A Thoughtful Experience",
      description: "Making every step, from appointment request to your visit, feel effortless and memorable.",
    },
  ];

  return (
    <section
      aria-label="Why Choose Bella Beauty Studio"
      className="py-20 sm:py-32 lg:py-40 bg-ivory/40 border-b border-beige max-w-full overflow-hidden"
    >
      <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12">
        
        {/* Architectural Section Heading */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-rose-dark" />
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-taupe-dark">
              THE BELLA PHILOSOPHY
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-espresso font-normal leading-[1.08] tracking-tight">
            More than an appointment.
            <br />
            <span className="italic font-light text-rose-dark">
              A moment for yourself.
            </span>
          </h2>
        </div>

        {/* 4-Pillar Architectural Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-beige-dark/70">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="p-8 sm:p-10 border-r border-b border-beige-dark/70 bg-cream/30 hover:bg-ivory transition-colors group flex flex-col justify-between min-h-[300px]"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-rose-dark pb-6 mb-6 border-b border-beige">
                  <span>{pillar.roman}.</span>
                  <span className="text-[10px] tracking-widest uppercase text-taupe-dark">
                    Pillar / {pillar.code}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-espresso font-normal group-hover:text-rose-dark transition-colors mb-3">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm text-espresso/75 font-sans leading-relaxed pt-4">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
