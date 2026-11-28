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
      "From bespoke haircuts to luminous blowouts and restorative hair rituals, tailored to accentuate your natural movement.",
    priceFromAED: 120,
    duration: "60–90 min",
    image: "/images/service-hair.jpg",
  },
  {
    id: "skin-facials",
    name: "Skin & Facials",
    category: "Skincare",
    description:
      "Personalized cellular skincare, botanical masques, and sculpting facial rituals designed for radiant, lasting glow.",
    priceFromAED: 180,
    duration: "60 min",
    image: "/images/service-facials.jpg",
    badge: "Signature",
  },
  {
    id: "nail-care",
    name: "Nail Care",
    category: "Nails & Art",
    description:
      "Understated linen manicures, restorative pedicures, and clean minimalist nail architecture using nourishing formulations.",
    priceFromAED: 90,
    duration: "45–60 min",
    image: "/images/service-nails.jpg",
  },
  {
    id: "makeup",
    name: "Makeup",
    category: "Glam & Editorial",
    description:
      "Editorial and event makeup artistry celebrating dewy, skin-first radiance and effortless elevated glamour.",
    priceFromAED: 250,
    duration: "60–75 min",
    image: "/images/service-makeup.jpg",
  },
  {
    id: "brows-lashes",
    name: "Brows & Lashes",
    category: "Lash & Brow Art",
    description:
      "Bespoke brow architecture, micro-tinting, and natural lash lifts that delicately frame and illuminate the eyes.",
    priceFromAED: 80,
    duration: "30–45 min",
    image: "/images/service-brows.jpg",
  },
  {
    id: "spa-relaxation",
    name: "Spa & Relaxation",
    category: "Wellness",
    description:
      "Holistic aromatherapy, warmed basalt stones, and tension-releasing body rituals to calm the senses and restore balance.",
    priceFromAED: 200,
    duration: "60–90 min",
    image: "/images/service-spa.jpg",
  },
];
