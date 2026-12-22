# TEJ MHE — PRD

## Original Problem Statement
Build a complete, production-ready business website for TEJ MHE (operated by TEJ SALES AND SERVICES), a Material Handling Equipment (MHE) rental & sales company in Pune. Pages: Home, About Us, Rental Equipment, Equipment for Sale, Contact Us. Primary goal: generate genuine enquiries (rental, purchase, spare parts) via WhatsApp, click-to-call, click-to-email and forms. Premium industrial corporate design (dark navy #0B192C primary, industrial yellow #EAB308 accent, white/light grey backgrounds), real equipment photography, sticky nav + mobile hamburger, floating WhatsApp button, SEO for Pune forklift keywords, sitemap/robots, no fabricated prices/specs/history/testimonials.

## User Decisions (from ask_human)
1. Form handling: **WhatsApp only — no server storage.** Forms validate, compose a pre-filled WhatsApp message and open wa.me directly. UI states clearly that no data is stored on the website.
2. Logo: client uploaded their logo (SNG / TEJ SALES symbol) — published via asset tool and used as brand mark + favicon.
3. Google Maps: client provided exact link https://maps.app.goo.gl/7RKnZjDvbFMob1CF8 — used for all "Directions / Open in Maps" links + JSON-LD hasMap. Map iframe embed uses an address-based query (embed URLs cannot use short links).

## Architecture
- Frontend: React 19 (CRA/craco) + react-router-dom v7 + Tailwind 3 + framer-motion + lenis smooth scrolling + sonner toasts. All files JS/JSX.
- Central config: `/app/frontend/src/config/site.js` (brand, phones, email, address, WhatsApp number, message builders, maps links, logo URL, site URL).
- Content data: `/app/frontend/src/data/content.js` (rental items, sale items, services, why-points, industries, about images).
- Enquiry system: `EnquiryProvider` (global context) + `EnquiryModal` + `EnquiryForm` (kinds: rental / sale / contact / quick chooser). Validation → wa.me deep link with URL-encoded message.
- Components: Navbar (sticky, glass, hamburger overlay), Footer, FloatingWhatsApp, Marquee (slow editorial), EquipmentCard, SectionHeading, Reveal (framer-motion whileInView), Seo (per-page title/meta/canonical/OG), ErrorBoundary + ScrollManager in App.js.
- SEO: index.html meta + LocalBusiness JSON-LD (verified data only), per-page Seo component, public/robots.txt, public/sitemap.xml (preview URL — swap after deploy), keyword-rich page titles/descriptions, image alt text.
- Backend: untouched stock FastAPI (not used by frontend by client decision).

## Implemented (2026-12-22)
- 5 pages wired in router: Home (kinetic masked-line hero + parallax, dual service highlights, marquee, services, 6 rental cards, 7 sale cards + custom-enquiry card, why-choose, 6 industries, yellow CTA band), Rentals (search + category filters + 6 cards + rental enquiry form + empty state), Sales (search + category filters + 7 cards + quotation form), About (exact brief copy, image collage, solutions, industries, contact band), Contact (details card, form, embedded map).
- Enquiry forms (rental/sale/contact + Get a Quote chooser) → validation → WhatsApp deep link → success confirmation with "Open WhatsApp Again".
- Floating WhatsApp button on all pages; click-to-call (both numbers), click-to-email, Google Maps directions (client's exact link).
- Client logo integrated (nav, footer, favicon); original SVG mark kept as fallback.
- data-testid on all interactive elements; WCAG AA contrast (dark text on yellow buttons).

## Verification done
- Screenshots: home desktop 1440 + mobile 390, mobile menu, rentals catalogue, rental enquiry modal (prefill + validation + success), contact page (form + map), about page. No horizontal overflow. Console errors fixed during build (Logo import, lucide icon name, SITE import, modal z-index/containing-block, duplicate test ids scoped).
- Not covered: live WhatsApp delivery (requires real device/customer WhatsApp), deployed-site SEO (sitemap uses preview URL).

## Update (2026-12-22) — real photos
- Client uploaded 5 real photos (new forklifts, warehouse forklift, crankshaft/engine work, controller PCB, drive motor wiring). Published as public assets (WORKSHOP_IMAGES / ABOUT_IMAGES in content.js).
- About page: intro collage now uses the real forklift photos with a "Real photo — TEJ MHE" tag; new "From Our Work" bento gallery on navy with 4 captioned real photos (descriptive captions only, no invented claims).
- Contact page: client's office building photo (Shivganesh Building) placed beside the embedded map in the "Find Us" section with an "Our Office" caption; stacks above the map on mobile.

## Backlog
- P1: point sitemap/robots/canonical at final production domain after Deploy.
- P1: real fleet photography gallery when client provides own equipment photos.
- P2: English/Hindi/Marathi language switcher for Pune buyers.
- P2: optional enquiry backup channel (email alerts) if client changes the WhatsApp-only decision.
