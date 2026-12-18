// Frequently asked questions. Rendered on /faq (with FAQPage JSON-LD) and in llms-full.txt.
// Answers restate what the company published on its previous site; keep them factual.

export type Faq = { q: string; a: string; group: 'Ordering' | 'Quality and Compliance' | 'Products' | 'Working with Us' };

export const FAQS: Faq[] = [
  {
    group: 'Working with Us',
    q: 'What does Unitech Supply do?',
    a: 'Unitech Supply is a pharmaceutical and healthcare supply partner based in Bedford, Massachusetts. We provide cold chain shipping packaging, ready-to-use sterile vial sets, pharmacy supplies such as injection kits, insulin syringes and alcohol prep pads, and diagnostic specimen collection kits.',
  },
  {
    group: 'Working with Us',
    q: 'Who do you work with?',
    a: 'Our customers include specialty and compounding pharmacies, pharmaceutical manufacturers, hospitals and healthcare providers, diagnostic laboratories, clinical research organizations (CROs), and third-party logistics and cold chain service providers.',
  },
  {
    group: 'Quality and Compliance',
    q: 'Are your products compliant with U.S. and international regulations?',
    a: 'Yes. Our products are sourced from FDA-registered, GMP-compliant and ISO-certified manufacturing facilities. Depending on the product, they meet the relevant frameworks, including FDA 21 CFR, USP standards, ISO certifications and, for devices such as our insulin syringes, FDA 510(k) clearance.',
  },
  {
    group: 'Quality and Compliance',
    q: 'Do you provide documentation such as COAs, SDSs and DMFs?',
    a: 'Yes. Certificates of Analysis (COAs), Safety Data Sheets (SDSs) and technical specifications are available for all products. Drug Master File (DMF) information for registered APIs can be provided on request under an appropriate confidentiality agreement.',
  },
  {
    group: 'Quality and Compliance',
    q: 'How do you ensure product quality and traceability?',
    a: 'We qualify every supplier, keep batch-level documentation, and use serialized tracking where applicable. All products are inspected and verified before they are dispatched.',
  },
  {
    group: 'Ordering',
    q: 'What is your typical lead time?',
    a: 'In-stock products are typically processed and shipped within 3–5 business days. International and made-to-order items vary with sourcing origin and regulatory review. We offer flexible shipping options, including temperature-controlled logistics for cold chain products.',
  },
  {
    group: 'Ordering',
    q: 'What are your minimum order quantities?',
    a: 'Minimums depend on the product. For example, diagnostic collection kits start at 500 sets, insulin syringes at 1,000 units and alcohol prep pads at 10,000 pieces. Tell us your volume and we will recommend the most economical option.',
  },
  {
    group: 'Ordering',
    q: 'Can I get samples or a pilot batch before a full order?',
    a: 'Yes. We understand the need to evaluate products before full-scale purchasing. Samples or small-batch orders can be arranged for most product categories, subject to availability and regulatory status.',
  },
  {
    group: 'Working with Us',
    q: 'Do you offer custom packaging, kitting or private label?',
    a: 'Yes. We offer private labeling, custom kits such as vial, stopper and seal sets or pre-packaged injection kits, and custom branding on mailers, collection kits, syringes and prep pads, tailored to your operational and branding requirements.',
  },
  {
    group: 'Products',
    q: 'How long do ThermPak mailers keep products cold?',
    a: 'The dual-layer ThermPak mailer holds contents below 8 °C for up to 55 hours with three standard 16 oz ice packs, based on validation data. The single-layer mailer is designed for shorter transits. Combined with the Medical Insulated Canister, the system holds below 8 °C for up to 78 hours. Actual hold time depends on season, ambient conditions and packout.',
  },
  {
    group: 'Products',
    q: 'How are your ready-to-use vial sets sterilized?',
    a: 'Glass vials are ethylene oxide (EO) sterilized, and the chlorobutyl rubber stoppers and flip-off or snap-on seals are gamma-irradiation sterilized. Sets ship in nest trays or PP boxes.',
  },
  {
    group: 'Working with Us',
    q: 'Who should I contact for technical or regulatory support?',
    a: 'Email info@unitechsupply.com or call 800-662-0130. Our team includes regulatory specialists and product engineers, and we will route your question to the right expert. For quotes and orders, email sales@unitechsupply.com.',
  },
];
