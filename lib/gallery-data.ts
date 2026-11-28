export interface GalleryItem {
  id: string;
  title: string;
  category: "Hair" | "Nails" | "Makeup" | "Facials" | "Interiors" | "Details";
  image: string;
  aspect: "portrait" | "landscape" | "square";
  alt: string;
  caption: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "gallery-1",
    title: "Signature Editorial Blowout",
    category: "Hair",
    image: "/images/gallery-hair-1.jpg",
    aspect: "portrait",
    alt: "Warm toned editorial portrait of model with soft blowout styling",
    caption: "Lustrous volume and fluid movement tailored to individual texture.",
  },
  {
    id: "gallery-2",
    title: "Minimalist Linen Manicure",
    category: "Nails",
    image: "/images/gallery-nails-1.jpg",
    aspect: "square",
    alt: "Close-up of clean nude manicure with delicate gold foil detail",
    caption: "Clean lines and understated neutral tones with subtle sheen.",
  },
  {
    id: "gallery-3",
    title: "Luminous Dewy Glam",
    category: "Makeup",
    image: "/images/gallery-makeup-1.jpg",
    aspect: "portrait",
    alt: "Editorial beauty shot of warm glowing dewy makeup finish",
    caption: "Radiant, skin-first makeup designed for natural elegance.",
  },
  {
    id: "gallery-4",
    title: "The Treatment Suite",
    category: "Interiors",
    image: "/images/gallery-interior-1.jpg",
    aspect: "landscape",
    alt: "Serene boutique salon treatment room with warm cream tones and arch niche",
    caption: "Calming neutral palettes and soft diffused lighting.",
  },
  {
    id: "gallery-5",
    title: "Botanical Hydrating Facial",
    category: "Facials",
    image: "/images/gallery-facial-1.jpg",
    aspect: "portrait",
    alt: "Client relaxing with botanical herbal masque treatment",
    caption: "Deep skin nourishment and restorative relaxation.",
  },
  {
    id: "gallery-6",
    title: "Artisanal Serum & Details",
    category: "Details",
    image: "/images/gallery-details-1.jpg",
    aspect: "square",
    alt: "Aesthetic glass dropper bottle with golden oil on warm stone tray",
    caption: "Every tool and product chosen with deliberate care.",
  },
  {
    id: "gallery-7",
    title: "Lash Lift & Defined Brow",
    category: "Details",
    image: "/images/gallery-brows-1.jpg",
    aspect: "portrait",
    alt: "Close up of feathery sculpted brows and naturally lifted lashes",
    caption: "Natural enhancement that frames the eyes effortlessly.",
  },
  {
    id: "gallery-8",
    title: "Aromatic Herbal Foot Soak",
    category: "Facials",
    image: "/images/gallery-spa-1.jpg",
    aspect: "landscape",
    alt: "Ceramic spa bowl filled with warm water, rose petals, and essential oils",
    caption: "Sensory rituals that invite you to slow down.",
  },
];
