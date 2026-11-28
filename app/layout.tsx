import type { Metadata, Viewport } from "next";
import { BookingProvider } from "@/context/BookingContext";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bella-beauty-studio.demo.veloiz.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#382C29",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bella Beauty Studio | Premium Beauty & Salon Experience",
    template: "%s | Bella Beauty Studio",
  },
  description:
    "Discover Bella Beauty Studio — a premium beauty and self-care experience for hair, skincare, nails and makeup in Dubai. Explore our services and request an appointment.",
  keywords: [
    "Bella Beauty Studio",
    "Luxury Salon Dubai",
    "Hair Styling",
    "Facials & Skincare",
    "Nail Care",
    "Editorial Makeup",
    "Dubai Beauty Studio",
  ],
  authors: [{ name: "Veloiz Studios" }],
  creator: "Veloiz Studios",
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: siteUrl,
    title: "Bella Beauty Studio | Premium Beauty & Salon Experience",
    description:
      "A boutique-agency concept crafted by Veloiz Studios. Explore thoughtful beauty rituals, hair styling, facials, and self-care moments.",
    siteName: "Bella Beauty Studio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bella Beauty Studio — Feel Beautiful. Feel Bella.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bella Beauty Studio | Premium Beauty & Salon Experience",
    description:
      "Discover luxury salon rituals and curated beauty experiences in Dubai.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-espresso antialiased selection:bg-rose selection:text-espresso relative">
        {/* Fixed Luxury Calacatta Marble Backdrop */}
        <div className="marble-backdrop" aria-hidden="true" />

        {/* Accessible Skip to Main Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[100] px-4 py-2 bg-espresso text-ivory text-xs uppercase tracking-widest font-sans rounded-xs shadow-md"
        >
          Skip to main content
        </a>

        {/* Context-wrapped application */}
        <BookingProvider>{children}</BookingProvider>
      </body>
    </html>
  );
}
