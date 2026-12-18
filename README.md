# Unitech Supply website

Marketing site for Unitech Supply (Bedford, MA): cold chain packaging, sterile vial sets, pharmacy
supplies and diagnostic collection kits. Next.js 14 (App Router), Tailwind CSS, static pages plus
one API route for the quote form.

Preview: https://untech.atcemr.com. Branch: `main` only; deployments build from `main`.

## Where things live

| What | File |
| --- | --- |
| Company facts (phone, emails, address, president, social) | `lib/site.ts` |
| Product catalog (categories, products, specs, packout guide) | `lib/products.ts` |
| FAQ | `lib/faq.ts` |
| Buyer guides (`/resources/*`) | `lib/guides.ts` |
| Glossary (`/resources/glossary`) | `lib/glossary.ts` |
| Industries | `lib/industries.tsx` |
| Old unitechsupply.com URLs -> new pages (301) | `lib/legacy-redirects.mjs` |
| LLM summaries (`/llms.txt`, `/llms-full.txt`) | `lib/llms.ts` |
| Structured data (Organization, Product, FAQPage, BreadcrumbList) | `lib/jsonld.ts` |
| Illustrations (SVG, no image files) | `components/art/*` |
| Product photos (from the previous site) | `public/images/products/*` |

Adding a product to `lib/products.ts` adds its page, sitemap entry, JSON-LD and llms.txt entry.

## Writing Style

Keep every page consistent:

- **Title Case** for page titles, headings, navigation, buttons, labels, card titles and table
  headers. Lowercase short words (a, an, the, and, but, or, for, of, to, in, on, at, by, with,
  from) unless they start the title.
- **Sentence case** for body copy, list items and answers.
- **Never all caps.** Do not use the Tailwind `uppercase` class or letter-spaced capital labels.
- No period at the end of a heading. Sentences end with a period; short list items do not.
- Use an en dash for ranges: 2–8 °C, 3–5 business days, 4–8 mm, 2R–50R.
- Write "and" rather than "&" in headings and labels.

## Commands

```bash
npm install
npm test          # catalog, redirects and llms.txt checks
npm run dev       # http://localhost:3000
npm run build
docker build -t unitech-supply-website .   # runs the tests, then builds
```

## Configuration (Coolify environment variables)

| Variable | Default | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://untech.atcemr.com` | Canonical URLs, sitemap, JSON-LD. Build-time: redeploy after changing. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | `false` = noindex + robots.txt `Disallow: /`. Set `true` only on the real domain. |
| `NEXT_PUBLIC_GTM_ID` | empty | Google Tag Manager. The old site used `GTM-5CZS3PRM`; set it on the real domain only. |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | empty | Quote form email. Without them the form opens the visitor's email app, addressed to sales@. |
| `MAIL_TO` | `sales@unitechsupply.com` | Quote request recipient. |
| `MAIL_FROM` | `SMTP_USER` | Sender address. |
| `HOST_PORT` | `4199` | Host port the reverse proxy forwards to. |

## Going live on unitechsupply.com

1. Set `NEXT_PUBLIC_SITE_URL=https://unitechsupply.com`, `NEXT_PUBLIC_ALLOW_INDEXING=true`,
   and `NEXT_PUBLIC_GTM_ID` if wanted. Redeploy.
2. Add the apex and `www` hosts to the reverse proxy, then point DNS (A records) at it.
3. Old URLs such as `/about.html` and `/article_43.html` already 301 to the new pages.
4. Submit `https://unitechsupply.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Facts to confirm with Unitech

The copy uses only facts from the previous site. These points were unclear or inconsistent there:

- Single-layer ThermPak hold time: the old page said both "36 h" and "up to 30 h". The site uses
  30 h; the packout guide separately shows 50 h for the cold-season express configuration.
- Vial set sterilization: the old pages mixed "gamma-sterilized" and "EO sterilized". The site
  states vials EO, stoppers and seals gamma (as in the component diagrams).
- The President's message mentions "FDA-compliant APIs" and the FAQ mentions DMFs, but no API
  products are listed. Confirm whether APIs should be mentioned.
- Business hours, founding year and any certifications held by Unitech itself are not on the site.
- The "Cooling elements" product (old `/article_41.html`) returned 404 and is not included.
- Two old product photos showed the mailer branded "Uniteque"; they are not used.
- The "maintenance supplies" line from the old home page has no products and is not included.
