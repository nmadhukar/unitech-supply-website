// The product catalog. Pages, JSON-LD, the sitemap and llms.txt are all generated from this
// file, so a product added here appears everywhere.
// Facts come from the previous unitechsupply.com product pages (read 2026-12-18). Where those
// pages disagreed with themselves, the more conservative figure is used; see README "Facts to
// confirm".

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
  summary: string; // 120-160 characters, used as the meta description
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

export type Product = {
  slug: string;
  category: CategorySlug;
  name: string;
  codes?: string[];
  tagline: string;
  summary: string; // 120-160 characters, used as the meta description
  overview: string[];
  highlights: { title: string; body: string }[];
  specs: [string, string][];
  tables?: Table[];
  steps?: { title: string; body: string }[];
  applications: string[];
  ordering: { moq?: string; customization: string[] };
  images: { src: string; alt: string }[];
  note?: string;
  related: string[];
};

export const LEAD_TIME =
  'In-stock items typically ship within 3-5 business days. Made-to-order, custom and international orders vary with quantity, sourcing and destination; ask us for a firm date.';

export const CATEGORIES: Category[] = [
  {
    slug: 'cold-chain',
    name: 'Cold Chain Packaging',
    eyebrow: 'Temperature-controlled shipping',
    headline: 'Keep temperature-sensitive medicine below 8 °C, door to door.',
    summary:
      'Insulated ThermPak mailers and the Medical Insulated Canister hold shipments below 8 °C for up to 78 hours, built for pharmacy fulfillment and clinical supply.',
    intro: [
      'Refrigerated medications and clinical samples lose value the moment they leave the 2-8 °C range. Our cold chain line gives pharmacies and clinical teams a lighter, smaller and more predictable alternative to conventional foam coolers.',
      'Every configuration is validated for hold time below 8 °C, and our team helps you pick the right packout for the season, the carrier service and the transit time.',
    ],
    points: [
      'Below 8 °C for up to 55 hours in a single mailer, up to 78 hours as a system',
      'Up to 80% less storage space and up to 50% lower packaging cost than conventional foam packaging',
      'Seasonal packout guidance and SOP validation support',
    ],
    art: 'cold-chain',
  },
  {
    slug: 'pharmaceutical-packaging',
    name: 'Sterile Vial Packaging',
    eyebrow: 'Ready-to-use (RTU) components',
    headline: 'Sterile vial, stopper and seal sets, ready for the filling line.',
    summary:
      'Ready-to-use sterile glass vial sets with chlorobutyl stoppers and flip-off or snap-on seals, 2R to 50R, packed in nest trays or PP boxes for aseptic filling.',
    intro: [
      'Our ready-to-use (RTU) vial sets remove washing, depyrogenation and sterilization steps from your process. Vials, stoppers and seals arrive sterile and matched, so your team can move straight to aseptic filling or sterile compounding.',
      'Components are manufactured in FDA-registered facilities to USP and ISO standards and are supplied pyrogen-free, in nest trays for automated lines or PP boxes for manual work.',
    ],
    points: [
      'Glass vials 2R to 50R; stoppers and seals in 13 mm and 20 mm',
      'Vials EO-sterilized; stoppers and seals gamma-irradiated',
      'Complete matched sets or individual components',
    ],
    art: 'vials',
  },
  {
    slug: 'pharmacy-supplies',
    name: 'Pharmacy Supplies',
    eyebrow: 'Kitting and consumables',
    headline: 'Pharmacy-ready injection kits and the consumables inside them.',
    summary:
      'Pre-packaged injection kits, FDA 510(k)-cleared insulin syringes and sterile alcohol prep pads for specialty and compounding pharmacies, with private label options.',
    intro: [
      'Fulfillment teams spend hours assembling the same syringes, pads and inserts for every prescription. We pre-pack those components into shipment-ready kits built to your specification, so your pharmacists can focus on the prescription itself.',
      'The same syringes and prep pads are available on their own, in bulk, with private label and custom packaging.',
    ],
    points: [
      'Injection kits built to your component list, or to our standard configuration',
      'FDA 510(k)-cleared insulin syringes, 4-8 mm needle lengths',
      'Sterile 70% isopropyl alcohol prep pads, OEM branding available',
    ],
    art: 'pharmacy',
  },
  {
    slug: 'diagnostic-collection-kits',
    name: 'Diagnostic Collection Kits',
    eyebrow: 'Specimen collection',
    headline: 'Collection kits that make at-home and clinical sampling simple.',
    summary:
      'Single-use swab, oral fluid, urine and dried blood spot collection kits for labs, telehealth programs and clinics, with custom branding from 500 sets.',
    intro: [
      'Good results start with a good sample. Our single-use collection kits give patients and clinicians clear, complete kits for nasal and vaginal swabs, saliva, urine and dried blood spot sampling.',
      'Each kit is designed for stable transport to the lab and can be branded, barcoded and packed to match your testing program.',
    ],
    points: [
      'Built for self-collection at home or professional collection in clinic',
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
    tagline: 'Lightweight insulated mailers that hold below 8 °C for up to 55 hours.',
    summary:
      'ThermPak dual-layer and single-layer insulated mailers keep refrigerated shipments below 8 °C for up to 55 hours, using less space and lower cost than foam coolers.',
    overview: [
      'ThermPak is a medical-grade insulated mailer for refrigerated pharmacy and clinical shipments. It replaces bulky foam coolers with a flat-packed, two-part system that takes up a fraction of the shelf space and costs less to ship.',
      'The dual-layer mailer pairs a 35 mm high-density foam inner pouch with a reflective bubble-mailer outer bag. With three standard 16 oz ice packs it holds product below 8 °C for up to 55 hours, based on our validation data. The single-layer mailer is a lighter option for routine, shorter transits.',
    ],
    highlights: [
      {
        title: 'Inner thermal core',
        body: '35 mm high-density foam padding, metallic-coated inside and out, closed with a hermetic zipper for a tight thermal seal.',
      },
      {
        title: 'Outer protection layer',
        body: 'Metallic-coated bubble mailer with a reflective surface that limits radiant heat gain, plus a self-adhesive, tamper-evident seal.',
      },
      {
        title: 'Less space, lower cost',
        body: 'Up to 80% less storage space and up to 50% lower packaging cost compared with conventional foam-based packaging.',
      },
      {
        title: 'Your brand on the box',
        body: 'Custom logo and branding are available, so every delivery reinforces your pharmacy with the patient.',
      },
    ],
    specs: [
      ['Outer layer', 'Metallic-coated bubble mailer'],
      ['Inner layer', 'Metallic coating + 35 mm foam padding'],
      ['Closure', 'Hermetic zipper (inner) + self-adhesive seal (outer)'],
      ['Sizes', '9 × 11 in, 12 × 14 in, 14 × 18 in'],
      ['Dual-layer performance', 'Below 8 °C for up to 55 hours (validation data)'],
      ['Single-layer performance', 'Below 8 °C for up to 30 hours with conditioned ice packs'],
      ['Coolant', 'Standard 3 × 16 oz ice packs'],
    ],
    tables: [
      {
        title: 'Packing units',
        columns: ['Mailer', 'Product number', 'Units / carton', 'Carton (L × W × H, cm)', 'Units / pallet'],
        rows: [
          ['Dual-layer, small (9 × 11 in)', 'PHA-TM-D-9*11', '70', '53 × 31 × 56', '1,120'],
          ['Dual-layer, medium (12 × 14 in)', 'PHA-TM-D-12*14', '35', '37.5 × 32 × 56', '840'],
          ['Dual-layer, large (14 × 18 in)', 'PHA-TM-D-14*18', '35', '48 × 36 × 56', '630'],
          ['Single-layer, medium (12 × 14 in)', 'PHA-TM-S-12*14', '60', '37.5 × 32 × 56', '1,440'],
        ],
      },
    ],
    steps: [
      {
        title: 'Load the inner pouch',
        body: 'Place the product and cooling components in the insulated foam pouch. Check that everything is in position, then close the zipper.',
      },
      {
        title: 'Activate the foam',
        body: 'Peel the vent sticker to let the foam expand around the contents.',
      },
      {
        title: 'Seal and ship',
        body: 'Slide the inner pouch fully into the outer bag and close it with the built-in sealing liner. The package is ready to ship.',
      },
    ],
    applications: [
      'Specialty and compounding pharmacy home delivery',
      'Clinical trial and CRO sample and drug shipments',
      'Refrigerated biologics and injectables (2-8 °C)',
      'Express air and ground parcel networks',
    ],
    ordering: {
      customization: ['Custom logo and branding', 'Packout guidance for your lanes and seasons'],
    },
    images: [
      { src: '/images/products/thermpak-mailer-family.webp', alt: 'ThermPak insulated mailers with Unitech branding in three sizes' },
      { src: '/images/products/thermpak-mailer-pair.webp', alt: 'ThermPak dual-layer system: metallic foam inner pouch and bubble-mailer outer bag' },
      { src: '/images/products/thermpak-mailer-single.webp', alt: 'ThermPak insulated pouch with the Unitech logo' },
    ],
    note: 'Hold times depend on season, ambient temperature profile, ice-pack conditioning and payload. Use the packout guide below and ask us to help validate your lanes.',
    related: ['medical-insulated-canister', 'injection-kits', 'dried-blood-spot-collection-kit'],
  },
  {
    slug: 'medical-insulated-canister',
    category: 'cold-chain',
    name: 'Medical Insulated Canister',
    tagline: 'A rigid insulated canister for the shipments that cannot fail.',
    summary:
      'The Medical Insulated Canister protects temperature-sensitive medication for 48+ hours, and up to 78 hours below 8 °C when combined with a ThermPak mailer.',
    overview: [
      'The Unitech Medical Insulated Canister is a precision-engineered, rigid container for temperature-sensitive medications. It was designed for specialty pharmacies, compounding operations and clinical distribution, where a crushed or warm package means a missed dose.',
      'On its own it delivers more than 48 hours of cold chain integrity. Placed inside a ThermPak mailer with the right seasonal gel-pack configuration, the system holds below 8 °C for up to 78 hours.',
    ],
    highlights: [
      {
        title: '48+ hour cold chain integrity',
        body: 'Rigid insulated construction protects contents from crushing and temperature swings in transit.',
      },
      {
        title: 'Built for pharmacy operations',
        body: 'Simple to pack and repeatable, so fulfillment teams can ship quickly and consistently.',
      },
      {
        title: 'Lower total shipment cost',
        body: 'Right-sized protection helps keep packaging and freight costs down.',
      },
      {
        title: 'Integrated system',
        body: 'Combine with a ThermPak mailer, seasonal gel packs and our packout SOP validation support for extended hold times.',
      },
    ],
    specs: [
      ['Type', 'Rigid insulated canister'],
      ['Stand-alone performance', '48+ hours of cold chain integrity'],
      ['System performance', 'Below 8 °C for up to 78 hours with a ThermPak mailer'],
      ['Compatible with', 'ThermPak mailers, seasonal gel-pack configurations'],
      ['Support', 'Custom packout SOP validation'],
    ],
    applications: [
      'High-value specialty medications',
      'Compounded sterile preparations',
      'Clinical distribution and investigational product',
      'Longer ground transits',
    ],
    ordering: {
      customization: ['Seasonal packout configurations', 'Packout SOP validation support'],
    },
    images: [
      { src: '/images/products/medical-insulated-canister.webp', alt: 'Unitech Medical Insulated Canister, black rigid insulated container' },
    ],
    related: ['thermpak-insulated-mailers', 'sterile-vial-sets-flip-off', 'injection-kits'],
  },

  // ---------------------------------------------------------------- Sterile vial packaging
  {
    slug: 'sterile-vial-sets-flip-off',
    category: 'pharmaceutical-packaging',
    name: 'RTU Sterile Vial Sets, Flip-Off Seals',
    codes: ['PHA-CAP-FO-SET'],
    tagline: 'Matched glass vials, stoppers and flip-off seals, sterile and ready to fill.',
    summary:
      'Ready-to-use sterile glass vial sets with chlorobutyl stoppers and aluminum flip-off seals, 2R to 50R, for aseptic filling, sterile compounding and biologics.',
    overview: [
      'Our flip-off seal sets supply everything needed to close a sterile vial: glass vials, chlorobutyl rubber stoppers and flip-off seals, matched by size and delivered sterile.',
      'They are designed for aseptic filling, sterile compounding, biologics packaging and pharmaceutical manufacturing. Order complete sets or individual components.',
    ],
    highlights: [
      {
        title: 'Sterile on arrival',
        body: 'Glass vials are ethylene oxide (EO) sterilized; stoppers and flip-off seals are gamma-irradiation sterilized.',
      },
      {
        title: 'Matched sets',
        body: 'Standard sets pair 2R vials with 13 mm components and 6R vials with 20 mm components, so parts always fit.',
      },
      {
        title: 'Line-ready packaging',
        body: 'Nest trays for automated filling lines, or PP boxes for manual and small-batch work.',
      },
      {
        title: 'Your colors',
        body: 'Custom flip-off cap colors and stopper types help with product identification on the shelf.',
      },
    ],
    specs: [
      ['Vial sizes', '2R, 6R, 8R, 10R, 15R, 20R, 25R, 30R, 50R'],
      ['Stopper and seal sizes', '13 mm, 20 mm'],
      ['Stopper material', 'Chlorobutyl rubber'],
      ['Seal type', 'Flip-off seal'],
      ['Sterilization', 'Vials EO; stoppers and seals gamma irradiation'],
      ['Packaging', 'Nest tray or PP box'],
      ['Storage', 'Cool, dry place'],
    ],
    tables: [
      {
        title: 'Standard sets',
        caption: 'Available as a complete set or for individual purchase.',
        columns: ['Set', 'Vial', 'Rubber stopper', 'Flip-off seal'],
        rows: [
          ['Set 1', '2R', 'Ø 13 mm', 'Ø 13 mm'],
          ['Set 2', '6R', 'Ø 20 mm', 'Ø 20 mm'],
        ],
      },
    ],
    applications: [
      'Aseptic filling',
      'Sterile compounding',
      'Biologics packaging',
      'Pharmaceutical manufacturing',
    ],
    ordering: {
      customization: ['Custom cap colors', 'Alternative stopper types', 'Individual components or complete sets'],
    },
    images: [
      { src: '/images/products/vial-set-flip-off.webp', alt: 'Sterile glass vial with chlorobutyl stopper and blue flip-off seal' },
      { src: '/images/products/glass-vial-range.webp', alt: 'Range of sterile glass vials with stoppers and seals' },
      { src: '/images/products/flip-off-caps.webp', alt: 'Blue aluminum flip-off seals, 13 mm and 20 mm' },
      { src: '/images/products/chlorobutyl-stoppers.webp', alt: 'Gray chlorobutyl rubber vial stoppers' },
    ],
    related: ['sterile-vial-sets-snap-on', 'medical-insulated-canister', 'insulin-syringes'],
  },
  {
    slug: 'sterile-vial-sets-snap-on',
    category: 'pharmaceutical-packaging',
    name: 'RTU Sterile Vial Sets, Snap-On Seals',
    codes: ['PHA-CAP-O-SET'],
    tagline: 'Sterile vial sets with nested plastic snap-on caps for automated lines.',
    summary:
      'Ready-to-use sterile glass vial sets with chlorobutyl stoppers and plastic snap-on caps, nested for automated aseptic filling and labeling, 2R to 50R.',
    overview: [
      'Snap-on seal sets are built for automated aseptic filling and labeling. Vials, chlorobutyl stoppers and nested plastic snap-on caps arrive sterile and organized for the line, reducing handling and changeover time.',
      'As with our flip-off sets, every component is available as part of a matched set or on its own.',
    ],
    highlights: [
      {
        title: 'Made for automation',
        body: 'Nested presentation integrates with automated aseptic filling and labeling equipment.',
      },
      {
        title: 'Sterile on arrival',
        body: 'Glass vials are EO-sterilized; stoppers and snap-on caps are gamma-irradiation sterilized.',
      },
      {
        title: 'Full size range',
        body: 'Vials from 2R to 50R with 13 mm and 20 mm stoppers and caps.',
      },
      {
        title: 'Flexible supply',
        body: 'Buy complete sets or individual components, with custom cap colors and stopper types.',
      },
    ],
    specs: [
      ['Vial sizes', '2R, 6R, 8R, 10R, 15R, 20R, 25R, 30R, 50R'],
      ['Stopper and cap sizes', '13 mm, 20 mm'],
      ['Stopper material', 'Chlorobutyl rubber'],
      ['Cap type', 'Nested plastic snap-on cap'],
      ['Sterilization', 'Vials EO; stoppers and caps gamma irradiation'],
      ['Packaging', 'Nest tray or PP box'],
      ['Storage', 'Cool, dry place'],
    ],
    applications: [
      'Automated aseptic filling lines',
      'High-throughput sterile compounding',
      'Biologics packaging',
      'Pharmaceutical manufacturing',
    ],
    ordering: {
      customization: ['Custom cap colors', 'Alternative stopper types', 'Individual components or complete sets'],
    },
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
    overview: [
      'Our injection kits bring syringes, prep pads and patient materials together in one shipment-ready unit. Pharmacies place the prescription vial and instructions inside and ship, with no repacking step.',
      'Start from our most popular configuration or specify your own components. Either way, kits arrive organized, consistent and branded for a better patient experience.',
    ],
    highlights: [
      {
        title: 'Flexible pre-packaging',
        body: 'Fully customized to the components you specify, or built on our most commonly used configuration.',
      },
      {
        title: 'Pharmacy-ready and patient-friendly',
        body: 'Compatible with prescription vials and accessories, and organized so patients can follow along easily.',
      },
      {
        title: 'Efficiency and cost control',
        body: 'Fewer labor and packaging steps, faster fulfillment and a lower total cost per order.',
      },
    ],
    specs: [
      ['Product code', 'PHA-IK-01 (6+6+1+1)'],
      ['Syringe', '1 mL syringe with 31G, 5/16 in needle'],
      ['Prep pads', '70% isopropyl alcohol, single-use'],
      ['Extras', 'Refrigerator tracking magnet, protective outer sleeve'],
      ['Configuration', 'Standard or fully custom'],
    ],
    tables: [
      {
        title: 'Standard configuration (PHA-IK-01)',
        columns: ['Component', 'Quantity', 'Specification'],
        rows: [
          ['Syringe + needle', '6', '1 mL syringe with 31G (5/16 in) needle'],
          ['Alcohol prep pad', '6', '70% IPA, single-use'],
          ['Tracking magnet', '1', 'Refrigerator magnet'],
          ['Premium outer bag (sleeve)', '1', 'Protective outer sleeve'],
        ],
      },
    ],
    steps: [
      {
        title: 'Configure your kit',
        body: 'Choose the components you need, or start from our most commonly used configuration.',
      },
      {
        title: 'We organize and pre-pack',
        body: 'Prescription vials, instructions and injection components come together in a single, shipment-ready unit.',
      },
      {
        title: 'Pharmacy-ready shipping',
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
    images: [
      { src: '/images/products/injection-kit-components.webp', alt: 'Injection kit components: six syringes, six alcohol pads, tracking magnet and outer sleeve' },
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
      'FDA 510(k)-cleared disposable insulin syringes with high-contrast graduations and ultra-thin lubricated needles, 4-8 mm, sterile single or multi-pack, MOQ 1,000.',
    overview: [
      'Our disposable insulin syringes are designed for accurate subcutaneous dosing. A high-transparency barrel with clear, high-contrast graduations makes each dose easy to read, and an ultra-thin, lubricated needle helps minimize discomfort.',
      'The syringes are FDA 510(k) cleared and supplied sterile, individually sealed or in multi-packs, with private label options.',
    ],
    highlights: [
      {
        title: 'FDA 510(k) cleared',
        body: 'Cleared through FDA premarket notification for the U.S. market.',
      },
      {
        title: 'Accurate dosing',
        body: 'High-transparency barrel with clear, high-contrast graduations.',
      },
      {
        title: 'Patient comfort',
        body: 'Special lubricated, ultra-thin-wall needle for a smooth injection.',
      },
      {
        title: 'Private label',
        body: 'Custom needle length, packaging and private label options.',
      },
    ],
    specs: [
      ['Regulatory', 'FDA 510(k) cleared'],
      ['Capacity', 'Multiple options available'],
      ['Needle', 'Ultra-thin-wall, lubricated'],
      ['Needle length', '4 mm to 8 mm'],
      ['Materials', 'Medical-grade PP and stainless steel'],
      ['Packaging', 'Sterile, single or multi-pack'],
      ['Shelf life', '5 years'],
    ],
    applications: [
      'Insulin and subcutaneous therapies',
      'Pharmacy injection kits',
      'Compounded injectable programs',
      'Clinic and home use',
    ],
    ordering: {
      moq: '1,000 units',
      customization: ['Needle length', 'Packaging', 'Private label'],
    },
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
    overview: [
      'MD043 alcohol prep pads are made from medical-grade nonwoven fabric pre-saturated with isopropyl alcohol. Each pad is individually sealed and sterile, ready for skin preparation before injection, blood collection or point-of-care testing.',
      'They are manufactured to USP, CE or ISO 13485 standards, and size, alcohol concentration, branding and packaging can all be customized.',
    ],
    highlights: [
      {
        title: 'Sterile and single-use',
        body: 'Individually sealed pads keep every application clean and convenient.',
      },
      {
        title: 'Medical-grade material',
        body: 'Soft nonwoven fabric, fully saturated with isopropyl alcohol.',
      },
      {
        title: 'Standards-based',
        body: 'Manufactured to USP, CE or ISO 13485 standards.',
      },
      {
        title: 'OEM ready',
        body: 'Custom branding, pad size, alcohol percentage and packaging.',
      },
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
      customization: ['OEM branding', 'Pad size', 'Alcohol percentage', 'Packaging'],
    },
    images: [{ src: '/images/products/alcohol-prep-pads.webp', alt: 'Individually sealed sterile alcohol prep pads' }],
    related: ['injection-kits', 'insulin-syringes', 'dried-blood-spot-collection-kit'],
  },

  // ---------------------------------------------------------------- Diagnostic collection kits
  {
    slug: 'swab-collection-kit',
    category: 'diagnostic-collection-kits',
    name: 'Swab Collection Kit (Nasal / Vaginal)',
    tagline: 'A sterile swab and transport tube for reliable nasal or vaginal sampling.',
    summary:
      'Single-use sterile swab collection kit for nasal or vaginal sampling, with a flocked swab and 10 mL transport-medium tube for PCR or ELISA testing. MOQ 500 sets.',
    overview: [
      'This single-use, sterile swab kit supports nasal or vaginal sampling for applications such as respiratory virus testing, HPV screening and STI diagnostics.',
      'Each kit contains a soft flocked swab with a breakable shaft and a screw-cap tube with transport medium, so the sample stays stable on its way to PCR or ELISA analysis. It works for both self-collection and professional collection.',
    ],
    highlights: [
      { title: 'Flocked tip', body: 'Soft flocked swab for comfortable, efficient sample uptake.' },
      { title: 'Breakable shaft', body: 'Snap the swab into the tube for clean, contained transport.' },
      { title: 'Stable transport', body: '10 mL screw-cap tube with transport medium.' },
      { title: 'Self or clinic', body: 'Suitable for at-home self-collection and professional use.' },
    ],
    specs: [
      ['Sample type', 'Nasal or vaginal swab'],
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
    images: [],
    related: ['oral-fluid-collection-kit', 'urine-collection-kit', 'dried-blood-spot-collection-kit'],
  },
  {
    slug: 'oral-fluid-collection-kit',
    category: 'diagnostic-collection-kits',
    name: 'Oral Fluid (Saliva) Collection Kit',
    tagline: 'Non-invasive saliva collection with a funnel tube and preservative.',
    summary:
      'Single-use oral fluid collection kit with a 10 mL funnel tube, 2 mL preservative tube and leak-proof bag, for genetic, viral and hormone testing. MOQ 500 sets.',
    overview: [
      'Our oral fluid kit makes non-invasive sampling simple for genetic testing, viral screening, hormone monitoring and telehealth diagnostics.',
      'Patients spit directly into a 10 mL tube through an attached funnel, with no rinsing step. A 2 mL tube pre-filled with preservative solution and a leak-proof sample bag keep the specimen stable for shipping and lab processing.',
    ],
    highlights: [
      { title: 'Non-invasive', body: 'Direct saliva collection, no needles and no rinsing needed.' },
      { title: 'Preserved sample', body: '2 mL tube pre-filled with preservative solution.' },
      { title: 'Leak-proof', body: 'Sealed sample bag for safe transport to the lab.' },
      { title: 'Telehealth ready', body: 'Simple enough for patients to collect at home.' },
    ],
    specs: [
      ['Sample type', 'Oral fluid (saliva)'],
      ['Collection device', 'Sample tube with attached funnel'],
      ['Tube volumes', '10 mL collection tube, 2 mL preservative tube (capped)'],
      ['Use', 'Direct collection, no rinsing needed'],
      ['Storage', 'Room temperature, dry place'],
    ],
    applications: ['Genetic testing', 'Viral screening', 'Hormone monitoring', 'Telehealth diagnostics'],
    ordering: {
      moq: '500 sets',
      customization: ['Tube printing', 'Barcode label design', 'Export packaging'],
    },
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
    overview: [
      'This single-use urine kit standardizes collection for reproductive health screening, drug testing, metabolic profiling and more.',
      'Each kit includes a specimen cup, a sample tube with transfer medium, a transfer pipette, a biohazard bag and labeling materials, so collection is consistent whether it happens at home or in clinic.',
    ],
    highlights: [
      { title: 'Complete kit', body: 'Cup, tube, pipette, biohazard bag, ID label and instruction card.' },
      { title: 'Stable sample', body: 'Sample tube with transfer medium for transport to the lab.' },
      { title: 'Home or clinic', body: 'Clear components for patient self-collection or staff-led collection.' },
      { title: 'Branded', body: 'Custom cup color, volume, branding and labels.' },
    ],
    specs: [
      ['Sample type', 'Urine'],
      ['Cup volume', '30 mL'],
      ['Transport', 'Sample tube with transfer medium'],
      ['Included', 'Transfer pipette, biohazard bag, ID label, instruction card'],
      ['Storage', 'Dry, room temperature'],
    ],
    applications: ['Reproductive health screening', 'Drug testing', 'Metabolic profiling', 'Home collection programs'],
    ordering: {
      moq: '500 sets',
      customization: ['Cup color and volume', 'Branding', 'Label design'],
    },
    images: [],
    related: ['swab-collection-kit', 'oral-fluid-collection-kit', 'dried-blood-spot-collection-kit'],
  },
  {
    slug: 'dried-blood-spot-collection-kit',
    category: 'diagnostic-collection-kits',
    name: 'Dried Blood Spot (DBS) Collection Kit',
    tagline: 'Finger-stick blood collection on filter paper, stable at room temperature.',
    summary:
      'Single-use dried blood spot kit with DBS filter card, spring-loaded lancets, alcohol pads and specimen bag; stable 12+ months at room temperature. MOQ 500 sets.',
    overview: [
      'Our dried blood spot kit supports routine and at-home finger-stick collection for newborn screening, chronic disease monitoring and decentralized testing in telehealth programs.',
      'Each individually packed kit contains a filter-paper DBS card, two sterile spring-loaded lancets, two alcohol pads, a bandage, a contamination-proof specimen bag and an instruction sheet. Kits are easy to store and ship and are compatible with LIMS integration.',
    ],
    highlights: [
      { title: 'Room-temperature stable', body: 'Stable for 12 months or more at room temperature.' },
      { title: 'Everything included', body: 'Card, two lancets, two alcohol pads, bandage, specimen bag and instructions.' },
      { title: 'All ages', body: 'Suitable for adult, pediatric and neonatal collection.' },
      { title: 'Lab-ready', body: 'Compatible with LIMS integration and standard mail.' },
    ],
    specs: [
      ['Sampling card', 'Filter-paper DBS card'],
      ['Lancet', 'Sterile, spring-loaded (2 per kit)'],
      ['Also included', '2 alcohol pads, 1 bandage, 1 specimen bag, instruction sheet'],
      ['Packaging', 'Individually packed'],
      ['Stability', '12 months or more at room temperature'],
      ['Target use', 'Adult, pediatric, neonatal'],
    ],
    applications: ['Newborn screening', 'Chronic disease monitoring', 'Telehealth programs', 'Decentralized sample collection'],
    ordering: {
      moq: '500 sets',
      customization: ['Custom branding', 'Printed bags', 'Labeling'],
    },
    images: [],
    related: ['urine-collection-kit', 'alcohol-prep-pads', 'thermpak-insulated-mailers'],
  },
];

// Seasonal packout guide for ThermPak-based configurations (from Unitech's packout table).
export const PACKOUT_GUIDE: {
  scenario: string;
  transit: string;
  season: 'Cold season' | 'Warm season';
  configuration: string;
  hold: string;
  hours: number;
}[] = [
  { scenario: 'Express / air', transit: '2 days or less', season: 'Cold season', configuration: 'Single-layer ThermPak + 3 ice bricks', hold: 'Below 8 °C, 50 h', hours: 50 },
  { scenario: 'Ground / standard', transit: '3 days or less', season: 'Cold season', configuration: 'Single-layer ThermPak + 3 ice bricks + canister (ice tube inside)', hold: 'Below 8 °C, 78 h', hours: 78 },
  { scenario: 'Express / air', transit: '2 days or less', season: 'Warm season', configuration: 'Dual-layer ThermPak + 3 ice bricks', hold: 'Below 8 °C, 55 h', hours: 55 },
  { scenario: 'Ground / standard', transit: '3 days or less', season: 'Warm season', configuration: 'Dual-layer ThermPak + 3 ice bricks + canister (ice tube inside)', hold: 'Below 8 °C, 78 h', hours: 78 },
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
