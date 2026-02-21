# TechNova Digital Solutions Website

A premium, responsive, conversion-focused company website built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS**.

## 1) Folder Structure

```bash
app/
  about/page.tsx
  blog/page.tsx
  case-studies/page.tsx
  contact/page.tsx
  services/page.tsx
  globals.css
  icon.tsx
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  CTASection.tsx
  ContactForm.tsx
  FAQAccordion.tsx
  Footer.tsx
  HeroSection.tsx
  Navbar.tsx
  cards.tsx
lib/
  data.ts
```

## 2) Installation

```bash
npm install
```

## 3) Run Locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

## 4) Build

```bash
npm run build
npm run start
```

## 5) Vercel Deployment

1. Push this repo to GitHub.
2. Import project in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js**.
4. Build command: `npm run build` (auto-detected).
5. Output: `.next` (auto-managed).
6. Deploy.

## SEO Features Included

- Dynamic metadata titles with template
- Per-page descriptions
- `sitemap.xml` via `app/sitemap.ts`
- `robots.txt` via `app/robots.ts`
- Favicon via `app/icon.tsx`
