# Hinaya Consultancy website

Marketing site for Hinaya Consultancy (Gurugram), built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and lucide-react icons.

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

Almost all copy lives in **`src/lib/site.ts`**: contact details, office hours, the six service areas and their line items, industries, process steps, the comparison table and the FAQs. Change it there and every page updates.

Design tokens (colours, fonts, buttons, animations) are in `src/app/globals.css`.

## Things to confirm before launch

- **Office hours**: `site.hours` is a placeholder (Mon–Sat, 10 AM–7 PM).
- **Domain**: `site.url` is set to `https://hinayaconsultancy.in` (used for SEO metadata, the sitemap and robots.txt).
- **Fee wording**: the site says that government charges are shown separately and billed at actuals. Check that this matches how the firm actually quotes.
- **Contact form**: there's no backend yet. Submitting opens WhatsApp (or the visitor's email app) with the enquiry filled in. To receive form submissions by email, add a route handler or Server Action that calls an email provider such as Resend or SMTP.
- **Proof points**: there are no testimonials, client logos or project numbers yet, so nothing on the site is invented. Add real ones when the client has them.
