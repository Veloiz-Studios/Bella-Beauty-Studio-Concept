import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { BookingProvider } from "@/context/BookingContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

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
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="bg-cream text-espresso antialiased selection:bg-rose selection:text-espresso relative">
        {/* Fixed Luxury Calacatta Marble Backdrop */}
        <div className="marble-backdrop" aria-hidden="true" />

        {/* Accessible Skip to Main Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-espresso focus:text-ivory focus:outline-2 focus:outline-rose focus:rounded-[2px] font-sans text-xs uppercase tracking-widest"
        >
          Skip to main content
        </a>
        <BookingProvider>{children}</BookingProvider>
      </body>
    </html>
  );
}
