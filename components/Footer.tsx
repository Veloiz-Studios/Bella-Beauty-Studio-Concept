"use client";

import React, { useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { servicesData } from "@/lib/services";
import { Instagram, ArrowUp, ArrowUpRight, MessageCircle, Mail, MapPin, Check } from "lucide-react";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const socialLinks = [
    {
      name: "Instagram",
      handle: siteConfig.contact.instagramHandle,
      href: siteConfig.contact.instagramUrl,
      icon: Instagram,
    },
    {
      name: "WhatsApp Concierge",
      handle: siteConfig.contact.phoneDisplay,
      href: siteConfig.contact.whatsappNumber
        ? `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, "")}`
        : "#booking",
      icon: MessageCircle,
    },
    {
      name: "Concierge Email",
      handle: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
      icon: Mail,
    },
  ];

  return (
    <footer
      id="atelier-footer"
      aria-label="Bella Beauty Studio Footer"
      className="bg-espresso text-cream pt-20 sm:pt-28 pb-12 sm:pb-16 border-t border-espresso-light/60 relative overflow-hidden"
    >
      <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12 relative z-10 max-w-full overflow-hidden">
        
        {/* Top Section: Atelier Dispatch & Socials Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-espresso-light/40">
          
          {/* Dispatch Subscription Box */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-rose font-sans font-medium block mb-3">
                THE ATELIER DISPATCH • PRIVATE CIRCLE
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-ivory font-normal tracking-tight">
                Receive seasonal beauty edits & private salon announcements.
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-cream/70 font-sans max-w-lg leading-relaxed">
                Join our curated mailing list for sensory ritual inspirations, seasonal treatment launches, and invitations to private styling evenings.
              </p>
            </div>

            {subscribed ? (
              <div className="mt-6 p-4 bg-espresso-light/40 border border-rose/40 rounded-[1px] max-w-md flex items-center gap-2 text-xs text-cream">
                <Check className="w-4 h-4 text-rose shrink-0" />
                <span>Thank you for joining the Bella Beauty Studio private circle.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="px-4 py-3 bg-espresso-light/40 border border-espresso-light/70 rounded-[1px] text-xs text-cream font-sans placeholder:text-cream/40 focus:outline-2 focus:outline-rose focus:bg-espresso-light/70 transition-colors flex-grow"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-rose text-espresso hover:bg-cream transition-colors text-xs uppercase font-sans font-medium tracking-[0.2em] rounded-[1px] shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

          {/* Connected Socials Ledger */}
          <div className="lg:col-span-5 flex flex-col justify-between lg:border-l lg:border-espresso-light/40 lg:pl-12">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-rose font-sans font-medium block mb-4">
                DIGITAL ATELIER • CONNECT
              </span>
              <div className="space-y-3">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group p-3.5 bg-espresso-light/20 hover:bg-espresso-light/50 border border-espresso-light/40 rounded-[1px] flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-rose group-hover:text-cream transition-colors" />
                        <div>
                          <span className="text-xs text-ivory font-sans font-medium block">
                            {s.name}
                          </span>
                          <span className="text-[11px] text-cream/60 font-sans">
                            {s.handle}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-cream/40 group-hover:text-rose transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-espresso-light/30 flex items-center gap-2 text-[11px] text-cream/60 font-sans">
              <MapPin className="w-3.5 h-3.5 text-rose shrink-0" />
              <span>{siteConfig.contact.office.full}</span>
            </div>
          </div>

        </div>

        {/* Multi-Column Atelier Index */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10 py-16 border-b border-espresso-light/40 text-xs font-sans">
          
          {/* Column 1: Curated Rituals (4 cols on lg) */}
          <div className="col-span-2 lg:col-span-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-rose block mb-5 font-medium">
              Curated Rituals & Menu
            </span>
            <ul className="space-y-3">
              {servicesData.map((s, idx) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-cream/70 hover:text-ivory transition-colors flex items-center justify-between group py-0.5"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-rose/70">0{idx + 1}</span>
                      <span>{s.name}</span>
                    </span>
                    <span className="font-serif text-cream/50 group-hover:text-cream">
                      AED {s.priceFromAED}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Atelier Navigation (2 cols on lg) */}
          <div className="col-span-1 lg:col-span-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-rose block mb-5 font-medium">
              The Experience
            </span>
            <ul className="space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-cream/70 hover:text-ivory transition-colors block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="text-rose hover:text-cream transition-colors block py-0.5 font-medium"
                >
                  Book Appointment ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Atelier Studio Schedule (3 cols on lg) */}
          <div className="col-span-1 lg:col-span-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-rose block mb-5 font-medium">
              Opening Hours
            </span>
            <div className="space-y-2 text-cream/75">
              {siteConfig.hours.map((h) => (
                <div key={h.days} className="pb-1.5 border-b border-espresso-light/30">
                  <span className="text-cream/50 block text-[10px] uppercase tracking-wider">{h.days}</span>
                  <span className="text-ivory font-medium mt-0.5 block">{h.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Private Services & Access (2 cols on lg) */}
          <div className="col-span-2 lg:col-span-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-rose block mb-5 font-medium">
              Private Access
            </span>
            <ul className="space-y-2 text-cream/70">
              <li>Valet Parking Service</li>
              <li>Private VIP Treatment Suites</li>
              <li>Organic Herbal Refreshments</li>
              <li>Bridal & Event Styling</li>
              <li>Bespoke Consultation</li>
            </ul>
          </div>

        </div>

        {/* MONUMENTAL DISPLAY BRAND NAME ACROSS THE BOTTOM */}
        <div className="pt-12 sm:pt-16 pb-6 sm:pb-8 text-center select-none overflow-hidden max-w-full">
          <div className="font-serif tracking-[0.12em] sm:tracking-[0.24em] md:tracking-[0.28em] text-cream/15 hover:text-cream/25 transition-colors uppercase font-normal text-5xl sm:text-7xl md:text-[11rem] lg:text-[14rem] xl:text-[16.5rem] leading-[0.85] w-full block">
            BELLA
          </div>
          <span className="text-[9px] sm:text-xs uppercase tracking-wider sm:tracking-[0.45em] text-rose-light/60 font-sans block mt-2 sm:mt-3">
            Atelier de Beauté • Dubai, UAE
          </span>
        </div>

        {/* Bottom Legal & Concept Disclosure */}
        <div className="pt-10 border-t border-espresso-light/40 flex flex-col md:flex-row items-center justify-between text-xs text-cream/60 font-sans gap-6">
          <p className="text-center md:text-left max-w-xl text-[11px] leading-relaxed">
            {siteConfig.disclaimers.concept}
          </p>

          <div className="flex items-center gap-6 shrink-0 text-[11px]">
            <span>&copy; {new Date().getFullYear()} {siteConfig.brand.name}.</span>
            <span className="hidden sm:inline text-espresso-light">•</span>
            <span>Concept by Veloiz Studios</span>
            <a
              href="#home"
              aria-label="Back to top"
              className="p-2 border border-espresso-light hover:border-rose text-cream rounded-[1px] transition-colors ml-2"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
