# Bella Beauty Studio — PRD & Design Specification

**Concept Project by Veloiz Studios** · Version 1.0 · Status: Ready for build

> Bella Beauty Studio is a fictional brand. It is not a real client or commissioned project. All business details, services, pricing, testimonials and imagery are illustrative.

---

## 1. Product Overview

| Item | Detail |
|---|---|
| Brand | Bella Beauty Studio |
| Category | Beauty, Wellness and Salon |
| Type | Premium one-page business website (portfolio concept) |
| Owner | Veloiz Studios |
| Audience | Women, approx. 20–45 |
| Concept market | Dubai, UAE (pitchable to India, UAE and UK salons) |
| Objective | Generate appointment enquiries; showcase services |
| Positioning | Premium, elegant, welcoming, modern |
| Tagline | "Your beauty. Your moment. Your confidence." |
| Headline | "Feel Beautiful. Feel Bella." |

**Purpose of the project:** a showcase piece that proves Veloiz Studios can deliver a boutique-agency-quality salon website. Visual quality is the top priority; conversion and usability are close behind.

**Brand must communicate:** premium quality, personalised services, comfort and relaxation, trust, easy enquiries, sophistication.

---

## 2. Goals, Non-Goals and Success Criteria

### Goals
1. Look like a professionally designed luxury salon brand, not a template.
2. Make requesting an appointment fast, with a working WhatsApp enquiry flow.
3. Be fully responsive, with a deliberately designed mobile experience.
4. Be accessible, fast and SEO-ready.
5. Be easy to re-skin for a real salon via centralised config.
6. Ship a portfolio case study alongside the site.

### Non-Goals
- No payment gateway, paid booking software or database (unless requested later).
- No automatic confirmed booking; this is an appointment **request** only.
- No modification of any existing Veloiz Studios site.
- No fabricated reviews, ratings, awards, certifications, customer names or results.
- No invented address, phone, email, Maps location or LocalBusiness schema.

### Success Criteria
- `tsc`, lint and production build all pass with no important errors.
- No horizontal overflow at 375, 390, 768, 1024 and 1440 px.
- Form, mobile menu, service preselect and lightbox work as specified.
- Lighthouse targets set for Performance, Accessibility, Best Practices and SEO. Scores are only claimed if actually measured.
- Every placeholder is visibly disclosed as demo content.

---

## 3. Compliance and Honesty Rules (Hard Constraints)

| Area | Rule |
|---|---|
| Prices | Fictional starting prices in AED, labelled "illustrative / demo" |
| Testimonials | Clearly marked placeholders: "Sample testimonial — replace with an authentic client review before publication." No names, photos or star ratings |
| Credentials | No years of experience, awards, hygiene certifications or guaranteed results |
| Contact | Address, phone, email, Maps pin are placeholders, labelled demo |
| Hours | Editable sample content, labelled illustrative |
| Images | Licensed (Unsplash/Pexels), downloaded to `public/images`, not presented as Bella customer work |
| WhatsApp | Number comes from config or env. If missing, show demo-mode notice and never pretend a message was sent |
| Schema | No fabricated LocalBusiness JSON-LD |
| Claims | No Lighthouse score or deployment claimed unless actually done |

---

## 4. Technology Stack

- **Next.js** (App Router), **TypeScript**, **Tailwind CSS**
- **Lucide React** icons
- **next/image** for optimisation, **next/font/google** for fonts
- CSS animations (or a lightweight library only if truly needed)
- Latest stable, mutually compatible versions; no unnecessary dependencies

**Engineering principles:** Server Components by default; Client Components only for interaction (Navbar menu, Booking form, Gallery lightbox, Testimonials carousel, reveal-on-scroll, Services CTA if needed). Content, components and config are separated. No duplicated code.

### Project Structure

```
bella-beauty-studio/
├── app/
│   ├── layout.tsx          # fonts, metadata, OG, skip link
│   ├── page.tsx            # composes all sections
│   ├── globals.css         # tokens, base, reduced-motion
│   ├── sitemap.ts
│   ├── robots.ts
│   └── favicon.ico
├── components/
│   ├── AnnouncementBar.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Services.tsx
│   ├── WhyBella.tsx
│   ├── Gallery.tsx
│   ├── Testimonials.tsx
│   ├── BookingForm.tsx
│   ├── Location.tsx
│   └── Footer.tsx
├── lib/
│   ├── site-config.ts      # brand, nav, contact, hours, social, WhatsApp
│   └── services.ts         # service data + prices
├── public/images/
├── .env.example
├── package.json
├── README.md
└── PORTFOLIO_CASE_STUDY.md
```

Small shared UI pieces (Button, SectionHeading, Reveal, WhatsApp float) may be added under `components/ui/` where it reduces duplication.

---

## 5. Design System

### 5.1 Aesthetic
Luxury editorial beauty brand: minimal, elegant, premium, sophisticated, warm and inviting. Asymmetric layouts, large photography, fine borders, subtle decorative elements, generous whitespace.

**Avoid:** bootstrap-style layouts, heavy gradients, too many rounded cards, heavy shadows, bright colours, unnecessary animation, clutter, cheap stock-template feel.

### 5.2 Colour Tokens

| Token | Hex | Usage |
|---|---|---|
| `cream` | #F5EDE5 | Main large backgrounds |
| `rose` | #D9B7AD | Accent only (do not overuse pink) |
| `espresso` | #382C29 | Primary text, buttons, footer |
| `ivory` | #FFFFFF | Breathing space, cards, form fields |
| `taupe` | #A99A90 | Secondary text, fine lines, captions |
| `beige` | #EAE0D7 | Section contrast, borders, dividers |

**Contrast notes:** espresso on cream/ivory passes comfortably. Taupe on cream is low contrast, so use it only for large or decorative text and use espresso (at reduced opacity if needed, verified) for small readable text. Ivory text on espresso for buttons and footer.

### 5.3 Typography

- **Headings:** Cormorant Garamond (or Playfair Display), weights 400–600, tight leading (~1.05–1.15)
- **Body:** DM Sans (or Inter), 400/500, line height ~1.6–1.75
- **Eyebrows/labels:** body font, uppercase, small, wide tracking (0.2–0.3em)

| Role | Mobile | Desktop |
|---|---|---|
| Hero H1 | 44–52px | 80–104px |
| Section H2 | 32–36px | 52–64px |
| H3 / card title | 24px | 28–32px |
| Body | 16px | 17–18px |
| Eyebrow | 11–12px | 12–13px |

Use `clamp()` for fluid scaling. Fonts are loaded through `next/font/google` with `display: swap`.

### 5.4 Spacing, Layout and Shape
- Container max width ~1280px, side gutter 20px on mobile, 40–64px on desktop
- Section vertical padding: 80px mobile, 120–160px desktop
- Corners mostly square or very slightly rounded (2–4px); arch or pill shapes only as occasional editorial accents
- Borders: 1px `beige` or `taupe` at low opacity; shadows rare and soft
- Decorative elements: fine offset frame lines around images, small rose dots or line ornaments, numerals (01–06)

### 5.5 Buttons
- **Primary:** espresso fill, ivory text, uppercase tracked label, hover shifts to rose or inverts with a smooth 250ms transition
- **Secondary:** transparent with 1px espresso border, hover fills
- **Text link:** underline that grows on hover
- Minimum touch target 44×44px; visible focus ring (2px offset ring in espresso or rose)

### 5.6 Motion
- Hero entrance: staggered fade-up (text) plus image mask reveal
- Section reveal: fade-up 16–24px, 600–800ms, once only
- Card hover: image scale ~1.04, small translate, underline on CTA
- Navbar: hover underline; background blends in on scroll
- **Must** respect `prefers-reduced-motion` (disable transforms and reveals)
- No parallax, no looping flashy effects, no scroll-jacking

### 5.7 Imagery Direction
Warm neutral tones, natural lighting, editorial composition, consistent colour grade across the whole set. Consistent aspect ratios per context (hero portrait 4:5, service cards 4:5 or 3:4, gallery mixed). Provide meaningful alt text; decorative images use `alt=""`. Set explicit width and height (or `fill` with sized parent) to prevent layout shift. Hero image uses `priority`; all others lazy-load.

**Image shot list (about 20 unique images, no repeats):**
hero editorial portrait · salon interior (about) · hair styling · facial/skincare · manicure · makeup · brows/lashes · spa/relaxation · gallery: hair, nails, makeup, facials, interiors, beauty details · optional contact/location mood image.

---

## 6. Page Specification

Single page, anchors: `#home`, `#about`, `#services`, `#gallery`, `#booking`, `#contact`. Smooth scrolling via CSS (`scroll-behavior`, with `scroll-margin-top` to account for the sticky header), disabled under reduced motion.

### Section 01 — Announcement Bar
- Text: "Your self-care moment awaits. Book your appointment today."
- Slim strip, espresso or rose background, small centred text, responsive padding
- Optional: text links to `#booking`

### Section 02 — Navigation
- Left: wordmark **BELLA** / *Beauty Studio* (stacked)
- Links: Home, About, Services, Our Work, Contact
- Right: "Book Appointment" CTA
- Sticky on scroll with a subtle background and hairline border once scrolled
- Mobile: hamburger toggling a full-width or full-screen menu
  - `aria-expanded`, `aria-controls`, labelled button
  - Closes on link click, on Escape, and on outside click
  - Focus managed, background scroll locked while open
  - Includes the Book Appointment CTA

### Section 03 — Hero (most important)
Two-column, asymmetric, cream background.

**Left**
- Eyebrow: BEAUTY • WELLNESS • SELF-CARE
- H1: "Feel Beautiful. / Feel Bella." (large serif, italic accent on "Bella" optional)
- Body: "Discover a beauty experience designed around you. From refreshing facials to beautiful hair styling, make every visit a moment worth enjoying."
- Primary CTA: "Book Your Appointment" → `#booking`
- Secondary CTA: "Explore Our Services" → `#services`
- Supporting line: "Your time. Your beauty. Your moment."

**Right**
- Large editorial portrait with sophisticated crop (e.g. arch or offset frame), fine-line decorative border offset behind it, small rose accent shape
- Entrance animation (mask reveal)

**Mobile:** image stacks beneath (or above, a cropped band) the text; CTAs stack full width; headline remains impactful. First viewport must read as "premium salon brand."

### Section 04 — About Bella
- Label: THE BELLA EXPERIENCE
- H2: "Beauty is personal. Your experience should be too."
- Body: "At Bella Beauty Studio, we believe beauty is about feeling confident in your own skin. Our approach combines attention to detail, thoughtful care and a welcoming atmosphere to make every appointment feel special."
- Left: salon interior / treatment photo (offset frame)
- Right: four values with numerals or fine dividers: Personalised attention · Relaxing environment · Beauty and self-care · Attention to detail
- No invented experience, awards or qualifications

### Section 05 — Services
- H2: "A little something for every version of you."
- Sub: "Explore our thoughtfully curated beauty and self-care services."
- Six image-led cards, consistent ratio, responsive grid (1 col mobile, 2 tablet, 3 desktop)

| # | Service | Description | From |
|---|---|---|---|
| 1 | Hair Styling | From refreshing haircuts to beautiful styling and treatments, discover a look that feels uniquely yours. | AED 120 |
| 2 | Skin & Facials | Enjoy personalised skincare and refreshing facial experiences designed around your skin. | AED 180 |
| 3 | Nail Care | Beautiful manicures, pedicures and nail finishes for every occasion. | AED 90 |
| 4 | Makeup | Professional makeup for celebrations, special events and unforgettable moments. | AED 250 |
| 5 | Brows & Lashes | Enhance your natural features with carefully selected brow and lash services. | AED 80 |
| 6 | Spa & Relaxation | Take a pause from the everyday with selected relaxation and self-care treatments. | AED 200 |

- Each card: photo, name, description, "From AED X", "Book Now"
- A visible note near the grid: "Prices shown are fictional and illustrative for this concept."
- **Behaviour:** clicking Book Now scrolls to `#booking` and preselects that service in the form (shared state via a small client context, or URL hash/query param plus event; choose the simplest robust approach). The user must be able to change the selection afterwards.
- Data lives in `lib/services.ts`; currency and prices are editable.

### Section 06 — Why Choose Bella
- H2: "More than an appointment. A moment for yourself."
- Editorial layout on `beige` or cream-contrast background, Lucide icons (thin stroke)

| Value | Copy | Suggested icon |
|---|---|---|
| Personalised Care | An experience shaped around your individual preferences. | `Heart` / `Sparkles` |
| A Welcoming Space | A comfortable environment where you can relax and unwind. | `Home` / `Armchair` |
| Attention to Detail | Thoughtful care and attention throughout every service. | `Gem` / `Eye` |
| A Thoughtful Experience | Making every step, from booking to your visit, feel special. | `Flower2` / `Gift` |

- No unsupported claims (hygiene certification, awards, guaranteed results)

### Section 07 — Our Work / Gallery
- H2: "A glimpse into the Bella experience."
- Sub: "Beauty, details and moments worth celebrating."
- Categories: hair, nails, makeup, facials, interiors, beauty details
- Asymmetric / masonry-inspired grid, consistent tone, soft hover effect
- Small disclosure: "Illustrative imagery; not actual Bella client results."

**Lightbox (accessible dialog)**
- Opens on image click (images are buttons with accessible names)
- `role="dialog"`, `aria-modal="true"`, labelled
- Close button, Escape closes, backdrop click closes
- Next/Previous buttons plus ArrowLeft/ArrowRight keys; wrap-around
- Focus moves into dialog, is trapped, and returns to the trigger on close
- Body scroll locked while open, restored on close
- Shows caption/alt and "n / total"

### Section 08 — Testimonials
- H2: "Little moments. Beautiful experiences."
- Elegant editorial cards or refined carousel, with large quotation marks, serif quote text
- Content is clearly placeholder: "Sample testimonial — replace with an authentic client review before publication."
- Visible "Sample content" badge on each card
- No names, photos or stars; use neutral labels like "Client name" or omit attribution
- If carousel: prev/next buttons, dots with labels, swipe on mobile, no auto-play that cannot be paused, respects reduced motion

### Section 09 — Appointment Booking (key conversion section)
- H2: "Your Bella moment starts here."
- Copy: "Ready for a little self-care? Tell us what you'd like and request your appointment."
- Visual: split layout, with a photo or ornament on one side and the form on a cream/ivory panel

**Fields**

| Field | Type | Rules |
|---|---|---|
| Full Name | text | Required, trimmed, min 2 characters |
| Phone / WhatsApp | tel | Required; validate international format (digits, optional +, spaces, dashes allowed; about 7–15 digits) |
| Select a Service | select | Required; populated from `lib/services.ts`; preselectable |
| Preferred Date | date | Required; `min` = today, plus JS check rejecting past dates |
| Additional Message | textarea | Optional; sensible max length |

**Behaviour**
- Visible labels linked to inputs; `aria-invalid` and `aria-describedby` for errors; error summary or live region (`aria-live="polite"`)
- Inline validation on blur and on submit; focus first invalid field
- Submit button: "REQUEST AN APPOINTMENT"; shows submitting state and disables during submit
- On valid submit, build a WhatsApp message with name, number, service, date, and message (if given), URL-encoded, and open `https://wa.me/<number>?text=...`
- WhatsApp number from `NEXT_PUBLIC_WHATSAPP_NUMBER` or `site-config.ts`; never hardcode an invented number
- **If not configured:** do not open WhatsApp or claim sending. Show a clear demo-mode notice: "Demo mode: WhatsApp isn't connected yet. Add the salon's real WhatsApp number to enable enquiries." Optionally show the prepared message preview
- Success message (when configured): clarifies this is a **request** and the salon will confirm availability
- Error state for validation and for popup/redirect failure (fallback link)
- No backend, database or payment

### Section 10 — Location and Contact
- H2: "We'd love to welcome you."
- Items: location (United Arab Emirates, Dubai, street address placeholder), business hours (sample, labelled illustrative), phone/WhatsApp, email, Instagram, map
- Buttons: Get Directions · Contact Us · Follow on Instagram, with URLs configurable in `site-config.ts`
- Map: a styled placeholder panel or a generic Dubai embed clearly labelled "Demo location, not a real salon"; no fake verified pin
- A "Demo contact details" badge near placeholders

### Section 11 — Footer
- Dark espresso background, ivory/taupe text
- BELLA / Beauty Studio wordmark and tagline "Your beauty. Your moment. Your confidence."
- Navigation: Home, About, Services, Our Work, Contact
- Contact placeholders, social links, Privacy Policy placeholder link, copyright line
- Disclosure: "Concept website by Veloiz Studios. Business details, services, pricing, testimonials and imagery are illustrative."

### Global: Floating WhatsApp Action (mobile priority)
- Discreet floating button, correctly positioned (bottom right, safe-area aware, not covering form controls or the footer), accessible name
- Uses the same configured number; in demo mode, scrolls to the booking form or shows the demo notice instead of linking to an invented number

---

## 7. Responsive Requirements

Test at 375, 390, 768, 1024 and 1440 px (plus a large desktop check).

| Breakpoint | Key behaviour |
|---|---|
| Mobile (<640) | Hamburger menu, stacked hero, single-column services, 2-col or staggered gallery, full-width CTAs, 44px touch targets |
| Tablet (640–1023) | 2-column services, hero may stay stacked with larger imagery |
| Laptop (1024+) | Full two-column hero, 3-column services, asymmetric gallery |
| Desktop (1440+) | Capped container, larger type, no stretched imagery |

No horizontal overflow, no cut-off text, proper image cropping with `object-position` tuned for faces and subjects. The mobile design is intentionally composed, not a shrunk desktop.

---

## 8. Accessibility Requirements

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one H1, logical H2/H3 hierarchy
- Skip-to-content link
- Visible focus states everywhere
- Keyboard operable menu, form, carousel and lightbox
- Labels, error messages and live regions on the form
- Descriptive alt text (decorative images `alt=""`)
- Sufficient colour contrast (verify taupe usage)
- Reduced-motion support
- Accessible names on icon-only buttons

---

## 9. SEO and Performance

**Metadata**
- Title: "Bella Beauty Studio | Premium Beauty & Salon Experience"
- Description: "Discover Bella Beauty Studio — a premium beauty and self-care experience for hair, skincare, nails and makeup. Explore our services and request an appointment."
- Open Graph title and description, social share image (`og-image`), Twitter card, favicon
- Canonical URL configurable via env (`NEXT_PUBLIC_SITE_URL`) once the domain is known
- `robots.ts` and `sitemap.ts`
- No fabricated LocalBusiness schema

**Performance**
- Optimised local images with stable dimensions; hero `priority`, rest lazy
- Fonts via `next/font` (limited weights/subsets)
- Minimal client JS, no heavy dependencies
- Target strong Lighthouse scores; report only measured results

---

## 10. Configuration

`lib/site-config.ts` centralises: brand name, tagline, nav links, announcement text, contact placeholders, hours, social links, directions URL, map settings, WhatsApp number, site URL, and disclosure strings.

`.env.example`
```
NEXT_PUBLIC_WHATSAPP_NUMBER=      # digits only with country code, e.g. 9715XXXXXXXX (leave empty for demo mode)
NEXT_PUBLIC_SITE_URL=             # final domain for canonical / OG
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_DIRECTIONS_URL=
```

---

## 11. Build Plan

| Phase | Scope |
|---|---|
| 1 | Inspect workspace; create Next.js + TS + Tailwind if absent; install Lucide; tokens, fonts, globals |
| 2 | Announcement bar, Navbar, Hero, About, Services, Why Bella |
| 3 | Gallery, Testimonials, Booking form, Location, Footer |
| 4 | Smooth nav, mobile menu, service preselect, lightbox, validation, WhatsApp flow, demo-mode feedback |
| 5 | Polish: typography, spacing, image composition, transitions, responsive and accessibility review |
| 6 | Testing: `tsc`, lint, production build, responsive checks, interaction tests |
| 7 | Vercel prep: env vars, install, dev, build and deploy instructions |
| 8 | `PORTFOLIO_CASE_STUDY.md` plus screenshot checklist |

---

## 12. Acceptance Checklist

**Content and honesty**
- [ ] All copy matches this spec; all demo content is visibly disclosed
- [ ] No fake reviews, awards, certifications, results or business details

**Functionality**
- [ ] Sticky nav with smooth anchor scroll; mobile menu opens, closes and closes on link click
- [ ] Service "Book Now" scrolls to the form and preselects the service
- [ ] Form validates required fields, phone format and past dates
- [ ] WhatsApp message built correctly; demo-mode notice when number is missing
- [ ] Lightbox: close, Escape, next/prev, arrow keys, focus trap, scroll lock

**Design**
- [ ] Hero feels premium at first viewport on mobile and desktop
- [ ] Consistent palette, typography, spacing, image tone
- [ ] No horizontal overflow at all test widths

**Quality**
- [ ] `tsc`, lint and `next build` pass
- [ ] Metadata, OG, favicon, sitemap and robots in place
- [ ] Images local, optimised, with correct alt text
- [ ] Reduced motion respected

**Deliverables**
- [ ] README with local run, build and Vercel steps and env vars
- [ ] `PORTFOLIO_CASE_STUDY.md` labelled "Concept Project by Veloiz Studios"
- [ ] Screenshot checklist (desktop hero, services, gallery, lightbox, booking form; mobile menu, hero, services, form; tablet layout)

---

## 13. Final Summary Template (end of build)

1. What was built
2. Main features
3. Project structure
4. Dependencies installed
5. Local run commands
6. Build and test results (actual, not assumed)
7. Configuration still required (WhatsApp number, domain, social and map links)
8. Vercel deployment steps
9. Location of the portfolio case study

---

## 14. Open Items and Assumptions

- Heading font: Cormorant Garamond chosen by default; Playfair Display is the fallback.
- Body font: DM Sans by default; Inter as the fallback.
- Image sourcing needs network access; if blocked in the build environment, licensed images must be supplied or downloaded manually, and the gap reported rather than hidden with blank placeholders.
- Service preselect mechanism, testimonial format (cards vs carousel) and map treatment are implementation decisions to be made during build consistent with this spec.
