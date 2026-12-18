// The product catalog. Pages, JSON-LD, the sitemap and llms.txt are all generated from this
// file, so a product added here appears everywhere.
//
// Style rules (keep the site consistent; see README "Writing Style"):
// - Names, headings, labels and table headers use Title Case.
// - Sentences (taglines, body copy, answers) use sentence case and end with a period.
//   Short list items use sentence case with no period.
// - Ranges use an en dash: 2–8 °C, 3–5 business days, 4–8 mm, 2R–50R.
//
// Facts come from the previous unitechsupply.com product pages (read 2026-12-18). Where those
// pages disagreed with themselves, the more conservative figure is used; see README.

export type ArtKey = 'cold-chain' | 'vials' | 'pharmacy' | 'diagnostics';

export type CategorySlug =
  | 'cold-chain'
  | 'pharmaceutical-packaging'
  | 'pharmacy-supplies'
  | 'diagnostic-collection-kits';

export type Category = {
  slug: CategorySlug;
  name: string;
  eyebrow: string;
  headline: string;
  summary: string; // 110–170 characters, used as the meta description
  challenge: { title: string; body: string };
  intro: string[];
  points: string[];
  art: ArtKey;
};

export type Table = {
  title: string;
  caption?: string;
  columns: string[];
  rows: string[][];
};

export type Faq = { q: string; a: string };

export type Product = {
  slug: string;
  category: CategorySlug;
  name: string;
  codes?: string[];
  tagline: string;
  summary: string; // 110–170 characters, used as the meta description
  keyFacts: [string, string][];
  overview: string[];
  highlights: { title: string; body: string }[];
  specs: [string, string][];
  tables?: Table[];
  steps?: { title: string; body: string }[];
  applications: string[];
  ordering: { moq?: string; customization: string[] };
  faqs: Faq[];
  images: { src: string; alt: string }[];
  note?: string;
  related: string[];
};

export const LEAD_TIME =
  'In-stock items typically ship within 3–5 business days. Made-to-order, custom and international orders depend on quantity, sourcing and destination; we confirm a firm date with your quote.';

export const CATEGORIES: Category[] = [
  {
    slug: 'cold-chain',
    name: 'Cold Chain Packaging',
    eyebrow: 'Temperature-Controlled Shipping',
    headline: 'Keep Refrigerated Medicine Below 8 °C from Pharmacy to Patient',
    summary:
      'ThermPak insulated mailers and the Medical Insulated Canister hold shipments below 8 °C for up to 78 hours, with seasonal packouts for express and ground lanes.',
    challenge: {
      title: 'Bulky Foam Coolers and Costly Excursions',
      body: 'Foam coolers take up warehouse space, add dimensional weight and still fail on hot afternoons and long weekends. Every excursion means a lost dose, a reshipment and an unhappy patient.',
    },
    intro: [
      'Our cold chain line replaces foam coolers with a lighter, flat-packed system that is faster to pack and proven in transit. The dual-layer ThermPak mailer holds product below 8 °C for up to 55 hours; add the Medical Insulated Canister and the system reaches 78 hours.',
      'Because performance depends on the season and the carrier service, we publish a packout for each lane and help you validate it before you scale.',
    ],
    points: [
      'Below 8 °C for up to 55 hours in one mailer, up to 78 hours as a system',
      'Up to 80% less storage space and up to 50% lower packaging cost than foam',
      'Seasonal packout guide plus SOP validation support',
    ],
    art: 'cold-chain',
  },
  {
    slug: 'pharmaceutical-packaging',
    name: 'Sterile Vial Packaging',
    eyebrow: 'Ready-to-Use (RTU) Components',
    headline: 'Sterile Vial, Stopper and Seal Sets, Ready for the Filling Line',
    summary:
      'Ready-to-use sterile glass vial sets with chlorobutyl stoppers and flip-off or snap-on seals, 2R–50R, packed in nest trays or PP boxes for aseptic filling.',
    challenge: {
      title: 'Component Preparation That Slows Every Batch',
      body: 'Washing, depyrogenating, sterilizing and matching vials, stoppers and seals in-house takes time, equipment and validation effort, and mismatched components stop the line.',
    },
    intro: [
      'Our ready-to-use (RTU) vial sets arrive sterile, pyrogen-free and matched by size, so your team can move straight to aseptic filling or sterile compounding.',
      'Components are manufactured in FDA-registered facilities to USP and ISO standards and supplied in nest trays for automated lines or PP boxes for manual and small-batch work.',
    ],
    points: [
      'Glass vials 2R–50R with 13 mm and 20 mm closures',
      'Vials EO-sterilized; stoppers and seals gamma-irradiated',
      'Complete matched sets or individual components',
    ],
    art: 'vials',
  },
  {
    slug: 'pharmacy-supplies',
    name: 'Pharmacy Supplies',
    eyebrow: 'Kitting and Consumables',
    headline: 'Injection Kits and Consumables That Ship Ready for the Patient',
    summary:
      'Pre-packaged injection kits, FDA 510(k)-cleared insulin syringes and sterile alcohol prep pads for specialty and compounding pharmacies, with private label options.',
    challenge: {
      title: 'Hours Lost Assembling the Same Kit',
      body: 'Pharmacy teams count out syringes, pads and inserts for every prescription. It is slow, it invites errors and it pulls skilled staff away from patient care.',
    },
    intro: [
      'We pre-pack the components your patients need into shipment-ready kits built to your specification. Your pharmacists add the prescription and ship, with no repacking step.',
      'The same FDA 510(k)-cleared insulin syringes and sterile prep pads are available on their own, in bulk or under your private label.',
    ],
    points: [
      'Injection kits built to your component list or our standard configuration',
      'FDA 510(k)-cleared insulin syringes with 4–8 mm needles',
      'Sterile isopropyl alcohol prep pads with OEM branding',
    ],
    art: 'pharmacy',
  },
  {
    slug: 'diagnostic-collection-kits',
    name: 'Diagnostic Collection Kits',
    eyebrow: 'Specimen Collection',
    headline: 'Collection Kits That Return Clean, Lab-Ready Samples',
    summary:
      'Single-use swab, oral fluid, urine and dried blood spot collection kits for labs, telehealth programs and clinics, with custom branding from 500 sets.',
    challenge: {
      title: 'Rejected Samples and Repeat Collections',
      body: 'Incomplete kits, unclear instructions and unstable transport lead to rejected samples, repeat collections and delayed results, especially when patients collect at home.',
    },
    intro: [
      'Our single-use kits give patients and clinicians everything needed for nasal and vaginal swabs, saliva, urine and dried blood spot sampling, with transport media and packaging designed to keep the sample stable on its way to the lab.',
      'Each kit can carry your brand, barcodes and instructions, so it fits your testing program from the first order.',
    ],
    points: [
      'Built for at-home self-collection or professional collection',
      'Leak-proof and biohazard packaging for transport to the lab',
      'Custom labels, barcodes and printed packaging from 500 sets',
    ],
    art: 'diagnostics',
  },
];

export const PRODUCTS: Product[] = [
  // ---------------------------------------------------------------- Cold chain
  {
    slug: 'thermpak-insulated-mailers',
    category: 'cold-chain',
    name: 'ThermPak Insulated Mailers',
    codes: ['PHA-TM-D-9*11', 'PHA-TM-D-12*14', 'PHA-TM-D-14*18', 'PHA-TM-S-12*14'],
    tagline: 'Lightweight insulated mailers that keep refrigerated shipments below 8 °C for up to 55 hours.',
    summary:
      'ThermPak dual-layer and single-layer insulated mailers keep refrigerated shipments below 8 °C for up to 55 hours, using less space and lower cost than foam coolers.',
    keyFacts: [
      ['Hold Time', 'Up to 55 h below 8 °C'],
      ['Sizes', '9 × 11, 12 × 14 and 14 × 18 in'],
      ['Coolant', '3 × 16 oz ice packs'],
      ['Branding', 'Custom logo available'],
    ],
    overview: [
      'ThermPak is a medical-grade insulated mailer for refrigerated pharmacy and clinical shipments. It replaces bulky foam coolers with a flat-packed, two-part system that stores in a fraction of the space and costs less to ship.',
      'The dual-layer mailer pairs a 35 mm high-density foam inner pouch with a reflective bubble-mailer outer bag. With three standard 16 oz ice packs it holds product below 8 °C for up to 55 hours, based on our validation data. The single-layer mailer is a lighter option for routine, shorter transits.',
    ],
    highlights: [
      {
        title: 'Inner Thermal Core',
        body: '35 mm high-density foam padding, metallic-coated inside and out, closed with a hermetic zipper for a tight thermal seal.',
      },
      {
        title: 'Outer Protection Layer',
        body: 'A metallic-coated bubble mailer with a reflective surface that limits radiant heat gain, plus a self-adhesive, tamper-evident seal.',
      },
      {
        title: 'Less Space, Lower Cost',
        body: 'Up to 80% less storage space and up to 50% lower packaging cost than conventional foam-based packaging.',
      },
      {
        title: 'Your Brand at the Door',
        body: 'Custom logo and branding turn every delivery into a reminder of your pharmacy.',
      },
    ],
    specs: [
      ['Outer Layer', 'Metallic-coated bubble mailer'],
      ['Inner Layer', 'Metallic coating with 35 mm foam padding'],
      ['Closure', 'Hermetic zipper (inner), self-adhesive seal (outer)'],
      ['Sizes', '9 × 11 in, 12 × 14 in, 14 × 18 in'],
      ['Dual-Layer Performance', 'Below 8 °C for up to 55 hours (validation data)'],
      ['Single-Layer Performance', 'Below 8 °C for up to 30 hours with conditioned ice packs'],
      ['Coolant', 'Standard 3 × 16 oz ice packs'],
    ],
    tables: [
      {
        title: 'Packing Units',
        columns: ['Mailer', 'Product Number', 'Units per Carton', 'Carton Size (L × W × H, cm)', 'Units per Pallet'],
        rows: [
          ['Dual-Layer, Small (9 × 11 in)', 'PHA-TM-D-9*11', '70', '53 × 31 × 56', '1,120'],
          ['Dual-Layer, Medium (12 × 14 in)', 'PHA-TM-D-12*14', '35', '37.5 × 32 × 56', '840'],
          ['Dual-Layer, Large (14 × 18 in)', 'PHA-TM-D-14*18', '35', '48 × 36 × 56', '630'],
          ['Single-Layer, Medium (12 × 14 in)', 'PHA-TM-S-12*14', '60', '37.5 × 32 × 56', '1,440'],
        ],
      },
    ],
    steps: [
      {
        title: 'Load the Inner Pouch',
        body: 'Place the product and cooling components in the insulated foam pouch. Check that everything is in position, then close the zipper.',
      },
      {
        title: 'Activate the Foam',
        body: 'Peel the vent sticker to let the foam expand around the contents.',
      },
      {
        title: 'Seal and Ship',
        body: 'Slide the inner pouch fully into the outer bag and close it with the built-in sealing liner. The package is ready to ship.',
      },
    ],
    applications: [
      'Specialty and compounding pharmacy home delivery',
      'Clinical trial and CRO shipments',
      'Refrigerated biologics and injectables (2–8 °C)',
      'Express air and ground parcel lanes',
    ],
    ordering: {
      customization: ['Custom logo and branding', 'Packout guidance for your lanes and seasons'],
    },
    faqs: [
      {
        q: 'How long does a ThermPak mailer stay below 8 °C?',
        a: 'The dual-layer mailer holds below 8 °C for up to 55 hours with three standard 16 oz ice packs, based on our validation data. The single-layer mailer is rated for up to 30 hours. Adding the Medical Insulated Canister extends the system to up to 78 hours.',
      },
      {
        q: 'Which size should I order?',
        a: 'Choose the smallest mailer that holds your product and three ice packs without straining the zipper. Tell us your payload and we will recommend a size and packout.',
      },
      {
        q: 'Can ThermPak carry our logo?',
        a: 'Yes. Custom logo and branding are available on ThermPak mailers. Send us your volumes and artwork and we will confirm options and lead time.',
      },
    ],
    images: [
      { src: '/images/products/thermpak-mailer-family.webp', alt: 'ThermPak insulated mailers with Unitech branding in three sizes' },
      { src: '/images/products/thermpak-mailer-pair.webp', alt: 'ThermPak dual-layer system: metallic foam inner pouch and bubble-mailer outer bag' },
      { src: '/images/products/thermpak-mailer-single.webp', alt: 'ThermPak insulated pouch with the Unitech logo' },
    ],
    note: 'Hold times depend on the season, ambient temperature profile, ice-pack conditioning and payload. Use the packout guide and ask us to help validate your lanes.',
    related: ['medical-insulated-canister', 'injection-kits', 'dried-blood-spot-collection-kit'],
  },
  {
    slug: 'medical-insulated-canister',
    category: 'cold-chain',
    name: 'Medical Insulated Canister',
    tagline: 'A rigid insulated canister for high-value shipments that cannot fail.',
    summary:
      'The Medical Insulated Canister protects temperature-sensitive medication for 48+ hours, and up to 78 hours below 8 °C when combined with a ThermPak mailer.',
    keyFacts: [
      ['Stand-Alone', '48+ h cold chain integrity'],
      ['With ThermPak', 'Up to 78 h below 8 °C'],
      ['Construction', 'Rigid and insulated'],
      ['Support', 'Packout SOP validation'],
    ],
    overview: [
      'The Unitech Medical Insulated Canister is a precision-engineered, rigid container for temperature-sensitive medication. It was designed for specialty pharmacies, compounding operations and clinical distribution, where a crushed or warm package means a missed dose.',
      'On its own it delivers more than 48 hours of cold chain integrity. Placed inside a ThermPak mailer with the right seasonal ice-pack configuration, the system holds below 8 °C for up to 78 hours.',
    ],
    highlights: [
      {
        title: '48+ Hour Cold Chain Integrity',
        body: 'Rigid insulated construction protects contents from crushing and temperature swings in transit.',
      },
      {
        title: 'Built for Pharmacy Operations',
        body: 'Quick, repeatable packing lets fulfillment teams ship consistently at volume.',
      },
      {
        title: 'Lower Total Shipment Cost',
        body: 'Right-sized protection helps keep packaging and freight costs down.',
      },
      {
        title: 'Part of a Complete System',
        body: 'Combine with a ThermPak mailer, seasonal ice-pack configurations and our packout SOP validation support.',
      },
    ],
    specs: [
      ['Type', 'Rigid insulated canister'],
      ['Stand-Alone Performance', '48+ hours of cold chain integrity'],
      ['System Performance', 'Below 8 °C for up to 78 hours with a ThermPak mailer'],
      ['Compatible With', 'ThermPak mailers and seasonal ice-pack configurations'],
      ['Support', 'Custom packout SOP validation'],
    ],
    applications: [
      'High-value specialty medications',
      'Compounded sterile preparations',
      'Clinical and investigational product distribution',
      'Longer ground transits',
    ],
    ordering: {
      customization: ['Seasonal packout configurations', 'Packout SOP validation support'],
    },
    faqs: [
      {
        q: 'When should I add the canister to a ThermPak shipment?',
        a: 'Use the canister for ground or standard service of up to three days, for high-value medication, or whenever the package must resist crushing. In our packout guide, adding the canister takes both cold-season and warm-season ground configurations to 78 hours below 8 °C.',
      },
      {
        q: 'Can the canister be used on its own?',
        a: 'Yes. On its own the canister provides more than 48 hours of cold chain integrity. For the longest hold times, pair it with a ThermPak mailer.',
      },
    ],
    images: [
      { src: '/images/products/medical-insulated-canister.webp', alt: 'Unitech Medical Insulated Canister, a black rigid insulated container' },
    ],
    related: ['thermpak-insulated-mailers', 'sterile-vial-sets-flip-off', 'injection-kits'],
  },

  // ---------------------------------------------------------------- Sterile vial packaging
  {
    slug: 'sterile-vial-sets-flip-off',
    category: 'pharmaceutical-packaging',
    name: 'Sterile Vial Sets with Flip-Off Seals',
    codes: ['PHA-CAP-FO-SET'],
    tagline: 'Matched glass vials, chlorobutyl stoppers and flip-off seals, sterile and ready to fill.',
    summary:
      'Ready-to-use sterile glass vial sets with chlorobutyl stoppers and flip-off seals, 2R–50R, for aseptic filling, sterile compounding and biologics packaging.',
    keyFacts: [
      ['Vial Sizes', '2R–50R'],
      ['Closures', '13 mm and 20 mm'],
      ['Sterilization', 'Vials EO; stoppers and seals gamma'],
      ['Packaging', 'Nest tray or PP box'],
    ],
    overview: [
      'Our flip-off seal sets supply everything needed to close a sterile vial: glass vials, chlorobutyl rubber stoppers and flip-off seals, matched by size and delivered sterile.',
      'They are designed for aseptic filling, sterile compounding, biologics packaging and pharmaceutical manufacturing. Order complete sets or individual components.',
    ],
    highlights: [
      {
        title: 'Sterile on Arrival',
        body: 'Glass vials are ethylene oxide (EO) sterilized; stoppers and flip-off seals are gamma-irradiation sterilized.',
      },
      {
        title: 'Matched Sets',
        body: 'Standard sets pair 2R vials with 13 mm components and 6R vials with 20 mm components, so every part fits.',
      },
      {
        title: 'Line-Ready Packaging',
        body: 'Nest trays for automated filling lines, or PP boxes for manual and small-batch work.',
      },
      {
        title: 'Color Coding',
        body: 'Custom flip-off cap colors and stopper types make products easy to identify on the shelf.',
      },
    ],
    specs: [
      ['Vial Sizes', '2R, 6R, 8R, 10R, 15R, 20R, 25R, 30R, 50R'],
      ['Stopper and Seal Sizes', '13 mm, 20 mm'],
      ['Stopper Material', 'Chlorobutyl rubber'],
      ['Seal Type', 'Flip-off seal'],
      ['Sterilization', 'Vials EO; stoppers and seals gamma irradiation'],
      ['Packaging', 'Nest tray or PP box'],
      ['Storage', 'Cool, dry place'],
    ],
    tables: [
      {
        title: 'Standard Sets',
        caption: 'Available as a complete set or for individual purchase.',
        columns: ['Set', 'Vial', 'Rubber Stopper', 'Flip-Off Seal'],
        rows: [
          ['Set 1', '2R', 'Ø 13 mm', 'Ø 13 mm'],
          ['Set 2', '6R', 'Ø 20 mm', 'Ø 20 mm'],
        ],
      },
    ],
    applications: ['Aseptic filling', 'Sterile compounding', 'Biologics packaging', 'Pharmaceutical manufacturing'],
    ordering: {
      customization: ['Custom cap colors', 'Alternative stopper types', 'Complete sets or individual components'],
    },
    faqs: [
      {
        q: 'What is the difference between flip-off and snap-on sets?',
        a: 'Flip-off sets close the vial with a seal and a plastic flip-off button, the familiar closure for injectable vials. Snap-on sets use nested plastic caps designed for automated filling and labeling lines. Both use the same EO-sterilized vials and gamma-sterilized chlorobutyl stoppers.',
      },
      {
        q: 'Can I buy vials, stoppers or seals separately?',
        a: 'Yes. Every component is available individually as well as in matched sets.',
      },
      {
        q: 'Which documents come with the vial sets?',
        a: 'Certificates of Analysis, Safety Data Sheets and technical specifications are available for all products. Ask us for the documents your quality team needs before you order.',
      },
    ],
    images: [
      { src: '/images/products/vial-set-flip-off.webp', alt: 'Sterile glass vial with chlorobutyl stopper and blue flip-off seal' },
      { src: '/images/products/glass-vial-range.webp', alt: 'Range of sterile glass vials with stoppers and seals' },
      { src: '/images/products/flip-off-caps.webp', alt: 'Blue flip-off seals in 13 mm and 20 mm' },
      { src: '/images/products/chlorobutyl-stoppers.webp', alt: 'Gray chlorobutyl rubber vial stoppers' },
    ],
    related: ['sterile-vial-sets-snap-on', 'medical-insulated-canister', 'insulin-syringes'],
  },
  {
    slug: 'sterile-vial-sets-snap-on',
    category: 'pharmaceutical-packaging',
    name: 'Sterile Vial Sets with Snap-On Caps',
    codes: ['PHA-CAP-O-SET'],
    tagline: 'Sterile vial sets with nested snap-on caps, built for automated filling and labeling.',
    summary:
      'Ready-to-use sterile glass vial sets with chlorobutyl stoppers and nested snap-on caps for automated aseptic filling and labeling lines, 2R–50R.',
    keyFacts: [
      ['Vial Sizes', '2R–50R'],
      ['Closures', '13 mm and 20 mm'],
      ['Cap Type', 'Nested plastic snap-on cap'],
      ['Packaging', 'Nest tray or PP box'],
    ],
    overview: [
      'Snap-on cap sets are built for automated aseptic filling and labeling. Vials, chlorobutyl stoppers and nested plastic caps arrive sterile and organized for the line, reducing handling and changeover time.',
      'As with our flip-off sets, every component is available in a matched set or on its own.',
    ],
    highlights: [
      {
        title: 'Made for Automation',
        body: 'A nested presentation that integrates with automated aseptic filling and labeling equipment.',
      },
      {
        title: 'Sterile on Arrival',
        body: 'Glass vials are EO-sterilized; stoppers and snap-on caps are gamma-irradiation sterilized.',
      },
      {
        title: 'Full Size Range',
        body: 'Vials from 2R to 50R with 13 mm and 20 mm stoppers and caps.',
      },
      {
        title: 'Flexible Supply',
        body: 'Complete sets or individual components, with custom cap colors and stopper types.',
      },
    ],
    specs: [
      ['Vial Sizes', '2R, 6R, 8R, 10R, 15R, 20R, 25R, 30R, 50R'],
      ['Stopper and Cap Sizes', '13 mm, 20 mm'],
      ['Stopper Material', 'Chlorobutyl rubber'],
      ['Cap Type', 'Nested plastic snap-on cap'],
      ['Sterilization', 'Vials EO; stoppers and caps gamma irradiation'],
      ['Packaging', 'Nest tray or PP box'],
      ['Storage', 'Cool, dry place'],
    ],
    applications: ['Automated aseptic filling', 'High-throughput sterile compounding', 'Biologics packaging', 'Pharmaceutical manufacturing'],
    ordering: {
      customization: ['Custom cap colors', 'Alternative stopper types', 'Complete sets or individual components'],
    },
    faqs: [
      {
        q: 'Are snap-on sets compatible with automated lines?',
        a: 'Yes. Snap-on sets are designed to integrate with automated aseptic filling and labeling systems, and the nest tray presentation suits automated handling.',
      },
      {
        q: 'Which sizes are available?',
        a: 'Vials are available in 2R, 6R, 8R, 10R, 15R, 20R, 25R, 30R and 50R, with 13 mm and 20 mm stoppers and caps.',
      },
    ],
    images: [
      { src: '/images/products/vial-nest-tray.webp', alt: 'Sterile glass vials in a nest tray with lid' },
      { src: '/images/products/vial-nest-tray-pp-box.webp', alt: 'Vial nest tray beside PP box packaging' },
      { src: '/images/products/vial-nest-tray-exploded.webp', alt: 'Exploded view of a vial nest tray, lid and tub' },
      { src: '/images/products/glass-vial-lineup.webp', alt: 'Lineup of glass vials from 2R to 50R' },
    ],
    related: ['sterile-vial-sets-flip-off', 'thermpak-insulated-mailers', 'alcohol-prep-pads'],
  },

  // ---------------------------------------------------------------- Pharmacy supplies
  {
    slug: 'injection-kits',
    category: 'pharmacy-supplies',
    name: 'Pre-Packaged Injection Kits',
    codes: ['PHA-IK-01 (6+6+1+1)'],
    tagline: 'Everything a patient needs to self-inject, packed and ready to ship.',
    summary:
      'Pre-packaged injection kits with syringes, alcohol prep pads, a tracking magnet and outer sleeve, built to your specification and delivered shipment-ready.',
    keyFacts: [
      ['Standard Kit', '6 syringes, 6 pads, 1 magnet, 1 sleeve'],
      ['Syringe', '1 mL with 31G, 5/16 in needle'],
      ['Configuration', 'Standard or fully custom'],
      ['Delivery', 'Shipment-ready'],
    ],
    overview: [
      'Our injection kits bring syringes, prep pads and patient materials together in one shipment-ready unit. Pharmacies add the prescription vial and instructions and ship, with no repacking step.',
      'Start from our most popular configuration or specify your own components. Either way, every kit arrives organized, consistent and branded for a better patient experience.',
    ],
    highlights: [
      {
        title: 'Flexible Pre-Packaging',
        body: 'Fully customized to the components you specify, or built on our most commonly used configuration.',
      },
      {
        title: 'Pharmacy-Ready and Patient-Friendly',
        body: 'Compatible with prescription vials and accessories, and organized so patients can follow along easily.',
      },
      {
        title: 'Efficiency and Cost Control',
        body: 'Fewer labor and packaging steps, faster fulfillment and a lower total cost per order.',
      },
    ],
    specs: [
      ['Product Code', 'PHA-IK-01 (6+6+1+1)'],
      ['Syringe', '1 mL syringe with 31G, 5/16 in needle'],
      ['Prep Pads', '70% isopropyl alcohol, single-use'],
      ['Extras', 'Refrigerator tracking magnet, protective outer sleeve'],
      ['Configuration', 'Standard or fully custom'],
    ],
    tables: [
      {
        title: 'Standard Configuration (PHA-IK-01)',
        columns: ['Component', 'Quantity', 'Specification'],
        rows: [
          ['Syringe with Needle', '6', '1 mL syringe with 31G (5/16 in) needle'],
          ['Alcohol Prep Pad', '6', '70% IPA, single-use'],
          ['Tracking Magnet', '1', 'Refrigerator magnet'],
          ['Premium Outer Sleeve', '1', 'Protective outer bag'],
        ],
      },
    ],
    steps: [
      {
        title: 'Configure Your Kit',
        body: 'Choose the components you need, or start from our most commonly used configuration.',
      },
      {
        title: 'We Organize and Pre-Pack',
        body: 'Prescription vials, instructions and injection components come together in a single, shipment-ready unit.',
      },
      {
        title: 'Ship to the Patient',
        body: 'Packed kits are ready for direct-to-patient mailing and drop into your existing pharmacy workflow.',
      },
    ],
    applications: [
      'Specialty pharmacy self-injection therapies',
      'Compounding pharmacy patient kits',
      'Home-delivered prescriptions',
      'Clinic take-home kits',
    ],
    ordering: {
      customization: ['Custom component list', 'Private label sleeve and inserts', 'Patient instruction cards'],
    },
    faqs: [
      {
        q: 'What is in the standard injection kit?',
        a: 'Our PHA-IK-01 kit contains six 1 mL syringes with 31G, 5/16 in needles, six 70% isopropyl alcohol prep pads, a refrigerator tracking magnet and a premium protective outer sleeve.',
      },
      {
        q: 'Can we change the components?',
        a: 'Yes. Kits can be fully customized to the components you specify, including syringe sizes, quantities, inserts and branding.',
      },
      {
        q: 'Can kits ship cold?',
        a: 'Yes. Pair the kit with a ThermPak mailer, and the Medical Insulated Canister where needed, for refrigerated direct-to-patient delivery.',
      },
    ],
    images: [
      { src: '/images/products/injection-kit-components.webp', alt: 'Injection kit components: six syringes, six alcohol pads, a tracking magnet and an outer sleeve' },
      { src: '/images/products/insulin-syringes.webp', alt: 'Insulin syringes with orange needle caps' },
    ],
    related: ['insulin-syringes', 'alcohol-prep-pads', 'thermpak-insulated-mailers'],
  },
  {
    slug: 'insulin-syringes',
    category: 'pharmacy-supplies',
    name: 'Disposable Insulin Syringes',
    tagline: 'FDA 510(k)-cleared syringes for precise, comfortable subcutaneous injection.',
    summary:
      'FDA 510(k)-cleared disposable insulin syringes with high-contrast graduations and ultra-thin lubricated needles, 4–8 mm, sterile single or multi-pack, MOQ 1,000.',
    keyFacts: [
      ['Regulatory', 'FDA 510(k) cleared'],
      ['Needle Length', '4–8 mm'],
      ['Shelf Life', '5 years'],
      ['Minimum Order', '1,000 units'],
    ],
    overview: [
      'Our disposable insulin syringes are designed for accurate subcutaneous dosing. A high-transparency barrel with clear, high-contrast graduations makes each dose easy to read, and an ultra-thin, lubricated needle helps minimize discomfort.',
      'The syringes are FDA 510(k) cleared and supplied sterile, individually sealed or in multi-packs, with private label options.',
    ],
    highlights: [
      { title: 'FDA 510(k) Cleared', body: 'Cleared through FDA premarket notification for the U.S. market.' },
      { title: 'Accurate Dosing', body: 'A high-transparency barrel with clear, high-contrast graduations.' },
      { title: 'Patient Comfort', body: 'A special lubricated, ultra-thin-wall needle for a smooth injection.' },
      { title: 'Private Label', body: 'Custom needle length, packaging and private label options.' },
    ],
    specs: [
      ['Regulatory', 'FDA 510(k) cleared'],
      ['Capacity', 'Multiple options available'],
      ['Needle', 'Ultra-thin-wall, lubricated'],
      ['Needle Length', '4–8 mm'],
      ['Materials', 'Medical-grade PP and stainless steel'],
      ['Packaging', 'Sterile, single or multi-pack'],
      ['Shelf Life', '5 years'],
    ],
    applications: ['Insulin and subcutaneous therapies', 'Pharmacy injection kits', 'Compounded injectable programs', 'Clinic and home use'],
    ordering: {
      moq: '1,000 units',
      customization: ['Needle length', 'Packaging', 'Private label'],
    },
    faqs: [
      {
        q: 'Are the syringes FDA cleared?',
        a: 'Yes. Our disposable insulin syringes are FDA 510(k) cleared.',
      },
      {
        q: 'What is the minimum order?',
        a: 'The minimum order is 1,000 units. Needle length, packaging and private label can be customized.',
      },
    ],
    images: [
      { src: '/images/products/insulin-syringes.webp', alt: 'Two disposable insulin syringes with orange caps' },
      { src: '/images/products/insulin-syringe.webp', alt: 'Single disposable insulin syringe' },
    ],
    related: ['injection-kits', 'alcohol-prep-pads', 'sterile-vial-sets-flip-off'],
  },
  {
    slug: 'alcohol-prep-pads',
    category: 'pharmacy-supplies',
    name: 'Sterile Alcohol Prep Pads',
    codes: ['MD043'],
    tagline: 'Individually sealed, sterile isopropyl alcohol pads for skin preparation.',
    summary:
      'MD043 sterile alcohol prep pads: medical-grade nonwoven pre-saturated with isopropyl alcohol, individually sealed, OEM branding available, MOQ 10,000 pieces.',
    keyFacts: [
      ['Model', 'MD043'],
      ['Packaging', 'Individually sealed, sterile'],
      ['Standards', 'USP, CE or ISO 13485'],
      ['Minimum Order', '10,000 pieces'],
    ],
    overview: [
      'MD043 alcohol prep pads are made from medical-grade nonwoven fabric pre-saturated with isopropyl alcohol. Each pad is individually sealed and sterile, ready for skin preparation before injection, blood collection or point-of-care testing.',
      'They are manufactured to USP, CE or ISO 13485 standards, and pad size, alcohol concentration, branding and packaging can all be customized.',
    ],
    highlights: [
      { title: 'Sterile and Single-Use', body: 'Individually sealed pads keep every application clean and convenient.' },
      { title: 'Medical-Grade Material', body: 'Soft nonwoven fabric, fully saturated with isopropyl alcohol.' },
      { title: 'Standards-Based', body: 'Manufactured to USP, CE or ISO 13485 standards.' },
      { title: 'OEM Ready', body: 'Custom branding, pad size, alcohol concentration and packaging.' },
    ],
    specs: [
      ['Model', 'MD043'],
      ['Material', 'Medical-grade nonwoven'],
      ['Saturant', 'Isopropyl alcohol (concentration customizable)'],
      ['Packaging', 'Individually sealed, sterile'],
      ['Standards', 'USP, CE or ISO 13485'],
    ],
    applications: ['Pre-injection skin preparation', 'Blood collection', 'Point-of-care testing', 'Kits and first-aid packs'],
    ordering: {
      moq: '10,000 pieces',
      customization: ['OEM branding', 'Pad size', 'Alcohol concentration', 'Packaging'],
    },
    faqs: [
      {
        q: 'Can the prep pads carry our brand?',
        a: 'Yes. OEM branding is available, along with custom pad size, alcohol concentration and packaging. The minimum order is 10,000 pieces.',
      },
      {
        q: 'Are the pads sterile?',
        a: 'Yes. Each MD043 pad is individually sealed and sterile.',
      },
    ],
    images: [{ src: '/images/products/alcohol-prep-pads.webp', alt: 'Individually sealed sterile alcohol prep pads' }],
    related: ['injection-kits', 'insulin-syringes', 'dried-blood-spot-collection-kit'],
  },

  // ---------------------------------------------------------------- Diagnostic collection kits
  {
    slug: 'swab-collection-kit',
    category: 'diagnostic-collection-kits',
    name: 'Swab Collection Kit',
    tagline: 'A sterile flocked swab and transport tube for reliable nasal or vaginal sampling.',
    summary:
      'Single-use sterile swab collection kit for nasal or vaginal sampling, with a flocked swab and 10 mL transport-medium tube for PCR or ELISA testing. MOQ 500 sets.',
    keyFacts: [
      ['Sample Type', 'Nasal or vaginal swab'],
      ['Tube', '10 mL with transport medium'],
      ['Use', 'Self or professional collection'],
      ['Minimum Order', '500 sets'],
    ],
    overview: [
      'This single-use, sterile swab kit supports nasal or vaginal sampling for applications such as respiratory virus testing, HPV screening and STI diagnostics.',
      'Each kit contains a soft flocked swab with a breakable shaft and a screw-cap tube with transport medium, keeping the sample stable on its way to PCR or ELISA analysis. It works for self-collection and professional collection.',
    ],
    highlights: [
      { title: 'Flocked Tip', body: 'A soft flocked swab for comfortable, efficient sample uptake.' },
      { title: 'Breakable Shaft', body: 'Snap the swab into the tube for clean, contained transport.' },
      { title: 'Stable Transport', body: 'A 10 mL screw-cap tube with transport medium.' },
      { title: 'Home or Clinic', body: 'Suitable for at-home self-collection and professional use.' },
    ],
    specs: [
      ['Sample Type', 'Nasal or vaginal swab'],
      ['Swab', 'Soft flocked tip with breakable shaft'],
      ['Tube', '10 mL with transport medium, screw cap'],
      ['Use', 'Self or professional collection'],
      ['Storage', 'Room temperature, away from light'],
    ],
    applications: ['Respiratory virus testing', 'HPV screening', 'STI diagnostics', 'PCR and ELISA workflows'],
    ordering: {
      moq: '500 sets',
      customization: ['Swab length', 'Tube color', 'Label design'],
    },
    faqs: [
      {
        q: 'Can patients use the swab kit at home?',
        a: 'Yes. The kit is designed for both self-collection and professional collection, and the transport-medium tube keeps the sample stable on its way to the lab.',
      },
      {
        q: 'What can be customized?',
        a: 'Swab length, tube color and label design can be customized, from a minimum order of 500 sets.',
      },
    ],
    images: [],
    related: ['oral-fluid-collection-kit', 'urine-collection-kit', 'dried-blood-spot-collection-kit'],
  },
  {
    slug: 'oral-fluid-collection-kit',
    category: 'diagnostic-collection-kits',
    name: 'Oral Fluid Collection Kit',
    tagline: 'Non-invasive saliva collection with a funnel tube and preservative.',
    summary:
      'Single-use oral fluid collection kit with a 10 mL funnel tube, 2 mL preservative tube and leak-proof bag, for genetic, viral and hormone testing. MOQ 500 sets.',
    keyFacts: [
      ['Sample Type', 'Oral fluid (saliva)'],
      ['Tubes', '10 mL funnel tube, 2 mL preservative tube'],
      ['Use', 'Direct collection, no rinsing'],
      ['Minimum Order', '500 sets'],
    ],
    overview: [
      'Our oral fluid kit makes non-invasive sampling simple for genetic testing, viral screening, hormone monitoring and telehealth diagnostics.',
      'Patients collect saliva directly into a 10 mL tube through an attached funnel, with no rinsing step. A 2 mL tube pre-filled with preservative solution and a leak-proof sample bag keep the specimen stable for shipping and lab processing.',
    ],
    highlights: [
      { title: 'Non-Invasive', body: 'Direct saliva collection with no needles and no rinsing.' },
      { title: 'Preserved Sample', body: 'A 2 mL tube pre-filled with preservative solution.' },
      { title: 'Leak-Proof', body: 'A sealed sample bag for safe transport to the lab.' },
      { title: 'Telehealth Ready', body: 'Simple enough for patients to collect at home.' },
    ],
    specs: [
      ['Sample Type', 'Oral fluid (saliva)'],
      ['Collection Device', 'Sample tube with attached funnel'],
      ['Tube Volumes', '10 mL collection tube, 2 mL preservative tube (capped)'],
      ['Use', 'Direct collection, no rinsing needed'],
      ['Storage', 'Room temperature, dry place'],
    ],
    applications: ['Genetic testing', 'Viral screening', 'Hormone monitoring', 'Telehealth diagnostics'],
    ordering: {
      moq: '500 sets',
      customization: ['Tube printing', 'Barcode label design', 'Export packaging'],
    },
    faqs: [
      {
        q: 'Does the patient need to rinse before collecting?',
        a: 'No rinsing step is needed. Patients collect saliva directly into the funnel tube.',
      },
      {
        q: 'Can the tubes carry our barcodes?',
        a: 'Yes. Tube printing, barcode label design and export packaging can be customized from 500 sets.',
      },
    ],
    images: [],
    related: ['swab-collection-kit', 'urine-collection-kit', 'dried-blood-spot-collection-kit'],
  },
  {
    slug: 'urine-collection-kit',
    category: 'diagnostic-collection-kits',
    name: 'Urine Collection Kit',
    tagline: 'A complete, standardized kit for urine collection and transport.',
    summary:
      'Single-use urine collection kit with 30 mL specimen cup, transfer-medium tube, pipette, biohazard bag and labels, for clinical and home testing. MOQ 500 sets.',
    keyFacts: [
      ['Cup Volume', '30 mL'],
      ['Transport', 'Tube with transfer medium'],
      ['Included', 'Pipette, biohazard bag, labels'],
      ['Minimum Order', '500 sets'],
    ],
    overview: [
      'This single-use urine kit standardizes collection for reproductive health screening, drug testing, metabolic profiling and more.',
      'Each kit includes a specimen cup, a sample tube with transfer medium, a transfer pipette, a biohazard bag and labeling materials, so collection is consistent at home and in clinic.',
    ],
    highlights: [
      { title: 'Complete Kit', body: 'Cup, tube, pipette, biohazard bag, ID label and instruction card.' },
      { title: 'Stable Sample', body: 'A sample tube with transfer medium for transport to the lab.' },
      { title: 'Home or Clinic', body: 'Clear components for patient self-collection or staff-led collection.' },
      { title: 'Your Brand', body: 'Custom cup color, volume, branding and labels.' },
    ],
    specs: [
      ['Sample Type', 'Urine'],
      ['Cup Volume', '30 mL'],
      ['Transport', 'Sample tube with transfer medium'],
      ['Included', 'Transfer pipette, biohazard bag, ID label, instruction card'],
      ['Storage', 'Dry, room temperature'],
    ],
    applications: ['Reproductive health screening', 'Drug testing', 'Metabolic profiling', 'Home collection programs'],
    ordering: {
      moq: '500 sets',
      customization: ['Cup color and volume', 'Branding', 'Label design'],
    },
    faqs: [
      {
        q: 'What is included in the urine kit?',
        a: 'Each kit contains a 30 mL specimen cup, a sample tube with transfer medium, a transfer pipette, a biohazard bag, an ID label and an instruction card.',
      },
      {
        q: 'Can the cup be customized?',
        a: 'Yes. Cup color and volume, branding and label design can be customized from 500 sets.',
      },
    ],
    images: [],
    related: ['swab-collection-kit', 'oral-fluid-collection-kit', 'dried-blood-spot-collection-kit'],
  },
  {
    slug: 'dried-blood-spot-collection-kit',
    category: 'diagnostic-collection-kits',
    name: 'Dried Blood Spot Collection Kit',
    tagline: 'Finger-stick blood collection on filter paper, stable at room temperature.',
    summary:
      'Single-use dried blood spot kit with DBS filter card, spring-loaded lancets, alcohol pads and specimen bag; stable 12+ months at room temperature. MOQ 500 sets.',
    keyFacts: [
      ['Card', 'Filter-paper DBS card'],
      ['Stability', '12+ months at room temperature'],
      ['Target Use', 'Adult, pediatric, neonatal'],
      ['Minimum Order', '500 sets'],
    ],
    overview: [
      'Our dried blood spot (DBS) kit supports routine and at-home finger-stick collection for newborn screening, chronic disease monitoring and decentralized testing in telehealth programs.',
      'Each individually packed kit contains a filter-paper DBS card, two sterile spring-loaded lancets, two alcohol pads, a bandage, a contamination-proof specimen bag and an instruction sheet. Kits are easy to store and ship and are compatible with LIMS integration.',
    ],
    highlights: [
      { title: 'Room-Temperature Stable', body: 'Stable for 12 months or more at room temperature.' },
      { title: 'Everything Included', body: 'Card, two lancets, two alcohol pads, bandage, specimen bag and instructions.' },
      { title: 'All Ages', body: 'Suitable for adult, pediatric and neonatal collection.' },
      { title: 'Lab-Ready', body: 'Compatible with LIMS integration and standard mail.' },
    ],
    specs: [
      ['Sampling Card', 'Filter-paper DBS card'],
      ['Lancets', 'Sterile, spring-loaded (2 per kit)'],
      ['Also Included', '2 alcohol pads, 1 bandage, 1 specimen bag, instruction sheet'],
      ['Packaging', 'Individually packed'],
      ['Stability', '12 months or more at room temperature'],
      ['Target Use', 'Adult, pediatric, neonatal'],
    ],
    applications: ['Newborn screening', 'Chronic disease monitoring', 'Telehealth programs', 'Decentralized sample collection'],
    ordering: {
      moq: '500 sets',
      customization: ['Custom branding', 'Printed bags', 'Labeling'],
    },
    faqs: [
      {
        q: 'How long is the DBS kit stable?',
        a: 'The kit is stable for 12 months or more at room temperature.',
      },
      {
        q: 'Is the kit suitable for newborn screening?',
        a: 'Yes. The kit is designed for adult, pediatric and neonatal collection, including newborn screening programs.',
      },
    ],
    images: [],
    related: ['urine-collection-kit', 'alcohol-prep-pads', 'thermpak-insulated-mailers'],
  },
];

// Seasonal packout guide for ThermPak-based configurations (from Unitech's packout table).
export const PACKOUT_GUIDE: {
  scenario: string;
  transit: string;
  season: 'Cold Season' | 'Warm Season';
  configuration: string;
  hold: string;
  hours: number;
}[] = [
  { scenario: 'Express / Air', transit: 'Up to 2 days', season: 'Cold Season', configuration: 'Single-layer ThermPak + 3 ice bricks', hold: 'Below 8 °C, 50 h', hours: 50 },
  { scenario: 'Ground / Standard', transit: 'Up to 3 days', season: 'Cold Season', configuration: 'Single-layer ThermPak + 3 ice bricks + canister (ice tube inside)', hold: 'Below 8 °C, 78 h', hours: 78 },
  { scenario: 'Express / Air', transit: 'Up to 2 days', season: 'Warm Season', configuration: 'Dual-layer ThermPak + 3 ice bricks', hold: 'Below 8 °C, 55 h', hours: 55 },
  { scenario: 'Ground / Standard', transit: 'Up to 3 days', season: 'Warm Season', configuration: 'Dual-layer ThermPak + 3 ice bricks + canister (ice tube inside)', hold: 'Below 8 °C, 78 h', hours: 78 },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProduct(category: string, slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.category === category && p.slug === slug);
}

export function productsIn(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function productPath(p: Product): string {
  return `/products/${p.category}/${p.slug}`;
}

export function findBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
