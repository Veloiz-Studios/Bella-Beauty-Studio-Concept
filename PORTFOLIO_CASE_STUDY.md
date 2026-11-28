# Bella Beauty Studio — Case Study & Technical Architecture

**Concept Project by Veloiz Studios** · Version 1.0  
*Category: Luxury Beauty, Wellness & Salon Portfolio Showcase*

---

## 1. Executive Summary

**Bella Beauty Studio** was conceived by **Veloiz Studios** as a boutique-agency flagship demonstration piece. It illustrates how an independent luxury salon brand can transcend generic templates and commoditized booking engines through thoughtful editorial typography, warm natural palettes, asymmetric layouts, and an intentional, low-friction mobile enquiry flow.

Visual distinction and brand trust were prioritized above all else, underpinned by rigorous adherence to truth-in-advertising guidelines: all pricing, testimonials, opening hours, and geographic coordinates are clearly disclosed as illustrative concept placeholders.

---

## 2. Brand Identity & Aesthetic Direction

```
+--------------------------------------------------------------------------+
|  COLOR PALETTE                                                           |
|                                                                          |
|  [ Cream #F5EDE5 ]    Large foundational background surfaces             |
|  [ Rose #D9B7AD ]     Restrained accent & ornamental highlights          |
|  [ Espresso #382C29 ] High-contrast editorial typography & primary CTAs  |
|  [ Ivory #FFFFFF ]    Breathing room, treatment cards & form container   |
|  [ Taupe #A99A90 ]    Secondary subtitles, delicate rules & metadata     |
|  [ Beige #EAE0D7 ]    Section dividers & subtle background contrast      |
+--------------------------------------------------------------------------+
```

### Typography System
- **Display Headings**: *Cormorant Garamond* (Weights 400–600). Characterized by high stroke contrast, elegant serifs, and tight leading (`1.05–1.12`) to evoke luxury editorial magazines.
- **Body & Controls**: *DM Sans* (Weights 400–500). Chosen for geometric legibility at small sizes, generous line height (`1.65–1.75`), and pristine mobile readability.
- **Eyebrows & Labels**: All-caps, wide letter spacing (`0.25em – 0.28em`), rendered in muted taupe.

---

## 3. Key Technical Architecture & Engineering Decisions

```mermaid
flowchart TD
    A[Visitor Browses Services] -->|Clicks Book Now| B(BookingContext: selectServiceAndScroll)
    B -->|1. Updates selectedServiceId| C[Booking Form Dropdown Prepopulated]
    B -->|2. Smooth Scroll with Offset| D[#booking Section Focused]
    C --> E[User Enters Name, Phone, Date]
    E -->|Validates Input| F{Form Valid?}
    F -->|No| G[Focus First Invalid Field + ARIA Error Alert]
    F -->|Yes| H{NEXT_PUBLIC_WHATSAPP_NUMBER set?}
    H -->|Yes| I[Open WhatsApp wa.me link with URL-encoded payload]
    H -->|No| J[Open Interactive Demo Mode Modal with Text Preview]
```

### 1. Zero-Friction Service Preselection Flow
Rather than forcing clients to navigate disjointed booking steps, each service card in the **Services** section features a direct "Book Now" CTA. This invokes `selectServiceAndScroll` from a global `BookingContext`:
- Updates `selectedServiceId` reactively.
- Smoothly scrolls to the `#booking` anchor, respecting `--header-height` via CSS `scroll-margin-top`.
- Automatically moves DOM focus to the `<select>` input for keyboard and screen-reader accessibility.
- Keeps the selection completely editable if the client changes their mind.

### 2. WhatsApp Enquiry Pipeline & Interactive Demo Mode
Instead of requiring expensive third-party booking SaaS or complex database backends, Bella utilizes direct WhatsApp concierge routing via `lib/whatsapp.ts`:
- Validates international phone formatting (`7–15` digits).
- Rejects past appointment dates client-side.
- Formats a human-readable booking summary with customer name, phone, selected service, and date.
- **Demo Mode Graceful Degradation**: If `NEXT_PUBLIC_WHATSAPP_NUMBER` is missing or unconfigured, the application does not fail or pretend to send a message. Instead, it surfaces an accessible modal showcasing the exact generated message payload with a 1-click clipboard copy utility.

### 3. Accessible Modal Lightbox Dialog
The **Our Work** gallery features a full WCAG-compliant dialog implementation:
- `role="dialog"`, `aria-modal="true"`, dynamic `aria-labelledby` and `aria-describedby`.
- Traps keyboard focus inside the modal.
- `Escape` key closes the dialog and returns focus to the triggering image button.
- `ArrowRight` and `ArrowLeft` cycle through images in a continuous wrap-around loop.
- Prevents underlying page scroll while open by toggling `document.body.style.overflow`.

### 4. Accessibility & Inclusive Design
- **Skip Link**: Top-level `#main-content` skip link allows keyboard users to bypass announcement and navigation bars.
- **Reduced Motion**: Complete `@media (prefers-reduced-motion: reduce)` style block neutralizing transforms, intersection reveals, and smooth scrolling for motion-sensitive visitors.
- **High Contrast**: Strict pairings (`espresso` on `cream`/`ivory`/`beige` exceeding WCAG AA 4.5:1 ratio). `taupe` is restricted to non-critical display text and borders.

---

## 4. Responsive Verification Matrix

| Viewport | Device Class | Verified Layout Behavior |
|---|---|---|
| **375px** | iPhone SE / Mini | Hamburger menu active; stacked hero; single-column service cards; full-width CTAs; zero horizontal overflow. |
| **390px** | iPhone 12/13/14/15 | Balanced fluid headline; 44px touch targets; floating WhatsApp pill safe-area aligned. |
| **768px** | iPad / Tablet Portrait | 2-column service card grid; 2-column gallery masonry; balanced vertical padding. |
| **1024px** | iPad Pro / Small Laptop | Asymmetric 2-column hero with offset image frame; 3-column service grid; sticky header blurred border. |
| **1440px+** | Desktop Display | Max-width capped at 1280px; fluid Cormorant Garamond display headings; generous whitespace. |

---

## 5. Reskinning & Handoff Guide for Real Salons

When deploying Bella for a real salon client, the codebase is architected for a 15-minute re-skin without modifying core layout logic:

1. **Brand & Business Details**: Edit `lib/site-config.ts` to update salon name, address, hours, phone, and Instagram URL.
2. **Services & Pricing**: Modify `lib/services.ts` to update treatments, durations, and local currency pricing.
3. **Photography**: Replace images in `/public/images/` with actual client photography.
4. **WhatsApp Connection**: Provide `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` with country code (e.g. `971501234567`). The demo badges can then be transitioned to live authentic content.

---

**Concept by Veloiz Studios** · Crafted with Next.js, TypeScript & Tailwind CSS.
