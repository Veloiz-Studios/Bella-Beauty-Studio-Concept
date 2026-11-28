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
    category: "Luxury Beauty, Hair & Aesthetic Atelier",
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
    office: {
      name: "Bella Beauty Studio Atelier",
      street: "Al Wasl Road, Jumeirah",
      city: "Dubai",
      region: "Jumeirah District",
      country: "United Arab Emirates",
      full: "Al Wasl Road, Jumeirah, Dubai, United Arab Emirates",
      coordinates: "25.2048° N, 55.2708° E",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Al%20Wasl%20Road%2C%20Jumeirah%2C%20Dubai%2C%20United%20Arab%20Emirates&t=&z=14&ie=UTF8&iwloc=&output=embed",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Al+Wasl+Road,+Jumeirah,+Dubai,+United+Arab+Emirates",
    },
    address: {
      line1: "Al Wasl Road, Jumeirah",
      city: "Dubai",
      region: "Dubai Emirate",
      country: "United Arab Emirates",
      full: "Al Wasl Road, Jumeirah, Dubai, United Arab Emirates",
    },
    phone: "+971 4 300 0000",
    phoneDisplay: "+971 4 300 0000",
    email: "concierge@bellabeautystudio.com",
    instagramHandle: "@bellabeautystudio",
    instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com",
    directionsUrl:
      process.env.NEXT_PUBLIC_DIRECTIONS_URL ||
      "https://www.google.com/maps/dir/?api=1&destination=Al+Wasl+Road,+Jumeirah,+Dubai,+United+Arab+Emirates",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "97143000000",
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
    location: "Valet parking and private salon suites available.",
    hours: "Atelier opening hours; reservations recommended.",
    contact: "Atelier Concierge",
    demoMode:
      "Demo mode: WhatsApp isn't connected yet. Add the real WhatsApp number to enable direct enquiries.",
  },
};
