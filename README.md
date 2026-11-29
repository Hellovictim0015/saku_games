# Saku Gums Industries — Homepage (Next.js)

Homepage for **sakugumsindustries.in**, converted from the approved Claude Design canvas.

- Next.js 15 (App Router) + React 19 + TypeScript
- No UI library — plain CSS (`app/globals.css`) + inline styles, so it matches the design exactly
- Font: Plus Jakarta Sans via `next/font/google`

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Structure

```
app/
  layout.tsx          # font, <title> and meta description (SEO from client PDF)
  page.tsx            # renders <HomePage />
  globals.css         # all classes, hover states, animations, responsive breakpoints
components/
  HomePage.tsx        # 'use client' — puts the 15 sections together
  useHomeState.ts     # all content data + interactivity:
                      #   hero slide autoplay (5s), rotating chemical wheel (2.6s),
                      #   FAQ accordion, mobile menu, Mission/Vision tabs,
                      #   scroll-driven Quality line (#q-track-box)
  sections/
    Header.tsx  Hero.tsx  Marquee.tsx  About.tsx  Categories.tsx
    WhyChooseUs.tsx  Quality.tsx  Applications.tsx  FeaturedProducts.tsx
    Trust.tsx  GlobalSupply.tsx  Resources.tsx  Faq.tsx  Quote.tsx  Footer.tsx
public/images/        # logo + generated dye images (replace with real photos)
```

## Editing content

Most text and lists (categories, USPs, quality steps, applications, featured products,
blog posts, FAQ, hero slides) live in `components/useHomeState.ts`. Static copy
(headings, paragraphs, contact details) is directly in each section file.

## Still to do (before going live)

- Replace `[Add company email]` in `sections/Footer.tsx`.
- Replace `public/images/logo-sg.png` with the client's original transparent PNG/SVG logo
  (the current one was cleaned from a file with a baked-in checkerboard).
- Replace the generated dye images in `public/images/` with real product / factory / lab photos
  (keep the same file names, or update the paths).
- Wire the **Request a Quote** form (`sections/Quote.tsx`) to an API route or email service —
  it is currently a static form.
- Point the in-page `#` links (About, Products, Resources, Privacy Policy, etc.) to real pages
  as they are built (`/about-us`, `/products/...`, etc.).
- Confirm the response rate with the client (PDF says 92%, live site shows 93%).
