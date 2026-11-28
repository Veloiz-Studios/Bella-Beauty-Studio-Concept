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
    office: {
      name: "Veloiz Studios Headquarters",
      city: "Pune",
      region: "Maharashtra",
      country: "India",
      pincode: "411006",
      full: "Pune, Maharashtra 411006, India",
      coordinates: "18.5204° N, 73.8567° E",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Pune%2C%20Maharashtra%20411006%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Pune,+Maharashtra+411006,+India",
    },
    address: {
      line1: "Veloiz Studios Design Studio",
      city: "Pune",
      region: "Maharashtra 411006",
      country: "India",
      full: "Pune, Maharashtra 411006, India",
    },
    phone: "+91 92723 76594",
    phoneDisplay: "+91 92723 76594",
    email: "moizshaikh.develops@gmail.com",
    instagramHandle: "@veloizstudios",
    instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/veloizstudios",
    directionsUrl:
      process.env.NEXT_PUBLIC_DIRECTIONS_URL ||
      "https://maps.google.com/?q=Pune%2C%20Maharashtra%20411006%2C%20India",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919272376594",
  },
  hours: [
    { days: "Monday – Friday", hours: "10:00 AM – 7:00 PM" },
    { days: "Saturday", hours: "10:00 AM – 5:00 PM" },
    { days: "Sunday", hours: "By Private Appointment" },
  ] as BusinessHours[],
  disclaimers: {
    concept:
      "Concept website by Veloiz Studios. Business details, services, pricing, testimonials and imagery are illustrative.",
    pricing: "Prices shown are fictional and illustrative for this concept.",
    testimonials:
      "Sample testimonial — replace with an authentic client review before publication.",
    imagery: "Illustrative imagery; not actual Bella client results.",
    location: "Official Office Location: Pune, Maharashtra, India.",
    hours: "Studio opening hours; visits by appointment.",
    contact: "Veloiz Studios Office Contact",
    demoMode:
      "Demo mode: WhatsApp isn't connected yet. Add the real WhatsApp number to enable direct enquiries.",
  },
};
