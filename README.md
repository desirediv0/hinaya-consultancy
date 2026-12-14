# Hinaya Consultancy website

Marketing site for Hinaya Consultancy (Gurugram), built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and lucide-react icons. The design is a classic corporate style: navy and gold, Poppins headings and Inter body text.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages are static)
npm start
```

## Pages

| Route         | File                              |
| ------------- | --------------------------------- |
| `/`           | `src/app/page.tsx`                |
| `/about`      | `src/app/about/page.tsx`          |
| `/services`   | `src/app/services/page.tsx`       |
| `/industries` | `src/app/industries/page.tsx`     |
| `/contact`    | `src/app/contact/page.tsx`        |

## Editing content

Almost all copy lives in **`src/lib/site.ts`**: contact details, office hours, the six service areas and their line items, industries, process steps, the "Why Choose Us" points and the FAQs. Change it there and every page updates.

Design tokens (colours, fonts, buttons) are in `src/app/globals.css`.

## Photos

The photos are free Unsplash stock images, loaded from `images.unsplash.com`. They're listed in `images`, `services[].image` and `industries[].image` in `src/lib/site.ts`. To use the client's own photos, put them in `public/` and change those entries to local paths such as `/office.jpg`. Remote URLs must keep the query string in `UNSPLASH_QUERY`, because `next.config.ts` only allows that exact string.

## Things to confirm before launch

- **Office hours**: `site.hours` is a placeholder (Mon–Sat, 10 AM–7 PM).
- **Domain**: `site.url` is set to `https://hinayaconsultancy.in` (used for SEO metadata, the sitemap and robots.txt).
- **Fee wording**: the site says that government charges are shown separately and billed at actuals. Check that this matches how the firm actually quotes.
- **Contact form**: there's no backend yet. Submitting opens WhatsApp (or the visitor's email app) with the enquiry filled in. To receive form submissions by email, add a route handler or Server Action that calls an email provider such as Resend or SMTP.
- **Proof points**: there are no testimonials, client logos or project numbers yet, so nothing on the site is invented. Add real ones when the client has them.
- **Photos**: replace the stock photos with real photos of the office and team when available.
