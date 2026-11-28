# Bella Beauty Studio — Salon Showcase & Portfolio Concept

> **Concept Project by Veloiz Studios** · Version 1.0  
> *Bella Beauty Studio is a fictional brand. All business details, services, pricing, testimonials, and imagery are illustrative.*

---

## 1. Project Overview

**Bella Beauty Studio** is a boutique luxury one-page business website concept created by **Veloiz Studios** for high-end beauty salons, wellness clinics, and aesthetic studios. 

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, it embodies an editorial aesthetic with warm neutral tones, Cormorant Garamond typography, fluid responsive layouts, keyboard-accessible modals, reactive service preselection, and an interactive WhatsApp appointment enquiry flow.

---

## 2. Key Features

- **Editorial Luxury Aesthetic**: Custom design tokens (`cream`, `rose`, `espresso`, `ivory`, `taupe`, `beige`), asymmetric layouts, offset border accents, and zero layout shift.
- **Service Preselection Flow**: Clicking "Book Now" on any service card smoothly scrolls to the booking section and automatically pre-populates the select dropdown.
- **WhatsApp Appointment Enquiry**: Converts form submissions into structured, URL-encoded WhatsApp messages (`wa.me`) ready to be reviewed by a salon concierge.
- **Interactive Demo Mode**: When `NEXT_PUBLIC_WHATSAPP_NUMBER` is left unconfigured, a rich demo modal displays the exact generated message payload and copy button without failing or pretending to send to an invalid number.
- **Accessible Lightbox Dialog**: Keyboard-trapped modal gallery with `Escape`, `ArrowLeft`, and `ArrowRight` wrap-around navigation, counter (`n / total`), and background scroll lock.
- **Zero Fabricated Content**: Testimonials, pricing, hours, and addresses are visibly disclosed with demo badges in strict adherence to compliance rules.
- **Comprehensive Mobile Ergonomics**: Hamburger navigation drawer, 44px touch targets, mobile-priority floating WhatsApp action, and zero horizontal overflow across 375, 390, 768, 1024, and 1440px viewports.

---

## 3. Technology Stack

- **Framework**: Next.js 14 (App Router, Server Components by default)
- **Language**: TypeScript (Strict mode)
- **Styling**: Tailwind CSS, CSS Custom Properties, `@media (prefers-reduced-motion)`
- **Icons**: Lucide React
- **Fonts**: `next/font/google` (`Cormorant Garamond` & `DM Sans`)
- **Optimization**: `next/image` (WebP/AVIF formats, tuned sizes, LCP hero priority)

---

## 4. Local Development

### Prerequisites
- Node.js 18.18+ (tested on Node.js v22.15)
- npm or pnpm

### Getting Started

```bash
# 1. Clone repository & install dependencies
npm install

# 2. Configure environment variables (optional for demo mode)
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 5. Build & Quality Verification

```bash
# Type check with TypeScript compiler
npx tsc --noEmit

# Run ESLint validation
npm run lint

# Compile optimized production bundle
npm run build

# Start production server locally
npm run start
```

---

## 6. Environment Variables

Create `.env.local` to override default settings:

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Salon WhatsApp number with country code (e.g. `971501234567`). *Leave empty to activate Demo Mode.* | `""` |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain URL for metadata and OpenGraph | `https://bella-beauty-studio.demo.veloiz.com` |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Instagram profile URL | `https://instagram.com` |
| `NEXT_PUBLIC_DIRECTIONS_URL` | Google Maps location URL | Generic Dubai Marina query |

---

## 7. Vercel Deployment

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In the [Vercel Dashboard](https://vercel.com), click **Add New... > Project** and import the repository.
3. Framework Preset: **Next.js**.
4. (Optional) In **Environment Variables**, add `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_SITE_URL`.
5. Click **Deploy**. The project will build cleanly with zero additional configuration.

---

## 8. Portfolio Case Study

For in-depth architectural notes, design decisions, and responsive inspection checklists, consult:  
👉 [`PORTFOLIO_CASE_STUDY.md`](./PORTFOLIO_CASE_STUDY.md)

---

© 2026 **Veloiz Studios**. All rights reserved.
