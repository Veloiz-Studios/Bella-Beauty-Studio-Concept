export interface ServiceItem {
  id: string;
  name: string;
  category: string;
  description: string;
  priceFromAED: number;
  duration: string;
  image: string;
  badge?: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "hair-styling",
    name: "Hair Styling",
    category: "Hair & Blowouts",
    description:
      "From refreshing haircuts to beautiful styling and treatments, discover a look that feels uniquely yours.",
    priceFromAED: 120,
    duration: "60–90 min",
    image: "/images/service-hair.jpg",
  },
  {
    id: "skin-facials",
    name: "Skin & Facials",
    category: "Skincare",
    description:
      "Enjoy personalised skincare and refreshing facial experiences designed around your skin.",
    priceFromAED: 180,
    duration: "60 min",
    image: "/images/service-facials.jpg",
    badge: "Popular",
  },
  {
    id: "nail-care",
    name: "Nail Care",
    category: "Nails & Art",
    description:
      "Beautiful manicures, pedicures and nail finishes for every occasion.",
    priceFromAED: 90,
    duration: "45–60 min",
    image: "/images/service-nails.jpg",
  },
  {
    id: "makeup",
    name: "Makeup",
    category: "Glam & Editorial",
    description:
      "Professional makeup for celebrations, special events and unforgettable moments.",
    priceFromAED: 250,
    duration: "60–75 min",
    image: "/images/service-makeup.jpg",
  },
  {
    id: "brows-lashes",
    name: "Brows & Lashes",
    category: "Lash & Brow Art",
    description:
      "Enhance your natural features with carefully selected brow and lash services.",
    priceFromAED: 80,
    duration: "30–45 min",
    image: "/images/service-brows.jpg",
  },
  {
    id: "spa-relaxation",
    name: "Spa & Relaxation",
    category: "Wellness",
    description:
      "Take a pause from the everyday with selected relaxation and self-care treatments.",
    priceFromAED: 200,
    duration: "60–90 min",
    image: "/images/service-spa.jpg",
  },
];
