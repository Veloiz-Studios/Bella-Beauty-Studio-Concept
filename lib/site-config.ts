export interface NavItem {
  label: string;
  href: string;
}

export interface BusinessHours {
  days: string;
  hours: string;
}

export const siteConfig = {
  brand: {
    name: "Bella Beauty Studio",
    shortName: "Bella",
    category: "Beauty, Wellness & Salon",
    owner: "Veloiz Studios",
    tagline: "Your beauty. Your moment. Your confidence.",
    headline: "Feel Beautiful. Feel Bella.",
    conceptMarket: "Dubai, United Arab Emirates",
  },
  announcement: {
    text: "Your self-care moment awaits. Book your appointment today.",
    linkText: "Book Appointment",
    linkHref: "#booking",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ] as NavItem[],
  cta: {
    book: { label: "Book Appointment", href: "#booking" },
    explore: { label: "Explore Our Services", href: "#services" },
  },
  contact: {
    address: {
      line1: "Al Wasl Road, Jumeirah",
      city: "Dubai",
      country: "United Arab Emirates",
      full: "Al Wasl Road, Jumeirah, Dubai, UAE (Demo Location)",
    },
    phone: "+971 4 300 0000",
    phoneDisplay: "+971 4 300 0000",
    email: "concierge@bellabeautystudio.demo",
    instagramHandle: "@bellabeautystudio.demo",
    instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com",
    directionsUrl:
      process.env.NEXT_PUBLIC_DIRECTIONS_URL ||
      "https://maps.google.com/?q=Al+Wasl+Road+Jumeirah+Dubai+UAE",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  },
  hours: [
    { days: "Monday – Thursday", hours: "10:00 AM – 8:00 PM" },
    { days: "Friday", hours: "2:00 PM – 9:00 PM" },
    { days: "Saturday – Sunday", hours: "10:00 AM – 8:00 PM" },
  ] as BusinessHours[],
  disclaimers: {
    concept:
      "Concept website by Veloiz Studios. Business details, services, pricing, testimonials and imagery are illustrative.",
    pricing: "Prices shown are fictional and illustrative for this concept.",
    testimonials:
      "Sample testimonial — replace with an authentic client review before publication.",
    imagery: "Illustrative imagery; not actual Bella client results.",
    location: "Demo location, not a real salon.",
    hours: "Sample opening hours; illustrative only.",
    contact: "Demo contact details",
    demoMode:
      "Demo mode: WhatsApp isn't connected yet. Add the salon's real WhatsApp number to enable direct enquiries.",
  },
};
