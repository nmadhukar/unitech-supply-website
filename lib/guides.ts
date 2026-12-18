// Buyer guides shown under /resources. Written for pharmacy, lab and manufacturing buyers.
// Guides explain general practice and point to Unitech products; product facts must match
// lib/products.ts. Titles and headings use Title Case; body copy uses sentence case.

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string; // 110–170 characters, used as the meta description
  excerpt: string;
  topic: string;
  readMinutes: number;
  published: string; // ISO date
  takeaways: string[];
  sections: GuideSection[];
  relatedProducts: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: 'cold-chain-packout-guide',
    title: 'How to Choose a 2–8 °C Packout for Pharmacy Shipments',
    description:
      'A practical guide to choosing insulated packaging for refrigerated pharmacy shipments: transit time, season, coolant conditioning, validation and packout options.',
    excerpt:
      'Transit time, season and coolant conditioning decide whether a refrigerated shipment arrives in range. Here is how to match the packout to the lane.',
    topic: 'Cold Chain',
    readMinutes: 6,
    published: '2026-12-18',
    takeaways: [
      'Start from the longest realistic transit time, not the carrier’s promised time',
      'Plan separate warm-season and cold-season packouts',
      'Keep frozen coolant from touching the product to avoid freezing it',
      'Validate each lane with temperature data before scaling',
    ],
    sections: [
      {
        heading: 'Why the Packout Matters',
        paragraphs: [
          'Many biologics, injectables and compounded preparations must stay between 2 °C and 8 °C from the moment they leave the pharmacy refrigerator until the patient puts them away. A temperature excursion can mean a discarded dose, a reshipment and a delayed therapy.',
          'The packout, meaning the combination of insulated packaging, coolant and product arrangement, is what protects that range in transit. The right packout is the lightest, smallest one that reliably holds temperature for the longest realistic trip.',
        ],
      },
      {
        heading: 'Four Factors That Decide Your Packout',
        bullets: [
          'Transit time: plan for the longest realistic delivery, including weekend holds and missed delivery attempts, not only the carrier’s stated service time',
          'Ambient profile: summer heat and winter cold put very different loads on the package, so one packout rarely fits all year',
          'Payload: the size and thermal mass of the product, and how much empty space surrounds it',
          'Coolant: the number of ice packs and how they are conditioned before packing',
        ],
      },
      {
        heading: 'Condition Coolant Correctly',
        paragraphs: [
          'Coolant that is colder than the product needs can push it below 2 °C. Follow the conditioning instructions for your ice packs, and arrange the packout so that frozen packs do not rest directly against the product. Consistent conditioning is also what makes validation data repeatable from one shipment to the next.',
        ],
      },
      {
        heading: 'Match the Packout to the Lane and Season',
        paragraphs: [
          'Unitech publishes a seasonal packout guide for its ThermPak system. In cold-season express shipments of up to two days, a single-layer ThermPak with three ice bricks holds below 8 °C for 50 hours. In warm-season express shipments, the dual-layer ThermPak with three ice bricks holds for 55 hours. For ground service of up to three days, adding the Medical Insulated Canister extends both seasons to 78 hours.',
        ],
      },
      {
        heading: 'Validate Before You Scale',
        paragraphs: [
          'Before switching a lane to a new packout, ship test packages with temperature data loggers under realistic summer and winter conditions, or test against an industry thermal profile. Record the packout as a standard operating procedure so every packer builds the same package.',
          'Unitech supports customers with packout SOP validation for ThermPak and canister configurations.',
        ],
      },
      {
        heading: 'Reduce Risk on Every Shipment',
        bullets: [
          'Ship early in the week so packages are not held over a weekend',
          'Use the smallest mailer that fits the product and coolant; extra air space warms faster',
          'Seal the inner pouch completely before closing the outer bag',
          'Train packers with photos of the correct packout',
        ],
      },
    ],
    relatedProducts: ['thermpak-insulated-mailers', 'medical-insulated-canister', 'injection-kits'],
  },
  {
    slug: 'rtu-sterile-vials-buyers-guide',
    title: 'Ready-to-Use Sterile Vials: A Buyer’s Guide',
    description:
      'What to check when buying ready-to-use sterile vial, stopper and seal sets: R-size vials, 13 mm and 20 mm closures, EO and gamma sterilization, nest trays.',
    excerpt:
      'RTU vial sets remove washing and sterilization steps from your process. Here is what to check before you choose a supplier and a configuration.',
    topic: 'Sterile Packaging',
    readMinutes: 5,
    published: '2026-12-18',
    takeaways: [
      'RTU components arrive sterile and ready to fill, with no in-house preparation',
      'Match vial size, stopper and seal to the same neck finish (13 mm or 20 mm)',
      'Know how each component was sterilized and request the documents',
      'Choose nest trays for automated lines and PP boxes for manual work',
    ],
    sections: [
      {
        heading: 'What Ready-to-Use Means',
        paragraphs: [
          'Ready-to-use (RTU) primary packaging arrives clean, sterile and pyrogen-free, so it can go straight into an aseptic filling or sterile compounding process. Buying RTU removes in-house washing, depyrogenation and sterilization of components, along with the equipment, utilities and validation work those steps require.',
        ],
      },
      {
        heading: 'Choosing Vial Sizes',
        paragraphs: [
          'Tubular glass injection vials are commonly specified by R-size designations such as 2R, 6R, 10R and 20R. The number gives a rough guide to the vial’s nominal volume. Always confirm exact dimensions and capacity on the specification sheet before ordering.',
          'Unitech supplies RTU glass vials from 2R to 50R: 2R, 6R, 8R, 10R, 15R, 20R, 25R, 30R and 50R.',
        ],
      },
      {
        heading: 'Matching Stoppers and Seals',
        paragraphs: [
          'The stopper and seal must match the vial’s neck finish. Smaller vials typically use 13 mm closures and larger vials 20 mm closures. Unitech’s standard sets pair 2R vials with 13 mm components and 6R vials with 20 mm components.',
          'Chlorobutyl rubber is widely used for injectable stoppers because of its low permeability to moisture and gases. For the outer closure, flip-off seals suit most injectable vials, while nested snap-on caps are designed for automated filling and labeling lines.',
        ],
      },
      {
        heading: 'Understanding Sterilization Methods',
        bullets: [
          'Ethylene oxide (EO): a low-temperature gas process; Unitech’s RTU glass vials are EO-sterilized',
          'Gamma irradiation: sterilization by ionizing radiation, common for elastomers and plastics; Unitech’s stoppers and seals are gamma-irradiated',
        ],
      },
      {
        heading: 'Nest Trays or PP Boxes',
        paragraphs: [
          'Nest trays hold vials in a fixed pattern for automated handling and filling. PP boxes suit manual filling, small batches and compounding. Unitech offers both presentations.',
        ],
      },
      {
        heading: 'Documents to Request',
        bullets: [
          'Certificate of Analysis (COA) for each lot',
          'Safety Data Sheet (SDS)',
          'Technical specifications and drawings',
          'Sterilization method for each component',
        ],
      },
    ],
    relatedProducts: ['sterile-vial-sets-flip-off', 'sterile-vial-sets-snap-on'],
  },
  {
    slug: 'injection-kit-prepackaging',
    title: 'How Pre-Packaged Injection Kits Speed Up Pharmacy Fulfillment',
    description:
      'How specialty and compounding pharmacies use pre-packaged injection kits to cut packing time, reduce errors and give patients a better self-injection experience.',
    excerpt:
      'Counting out syringes and pads for every prescription costs time and invites errors. Pre-packaged kits move that work out of the pharmacy.',
    topic: 'Pharmacy Operations',
    readMinutes: 4,
    published: '2026-12-18',
    takeaways: [
      'Kits replace repetitive counting and bagging at the packing bench',
      'A standard configuration covers most self-injection orders',
      'Custom kits match your protocols, branding and patient materials',
      'Pair kits with insulated mailers for refrigerated therapies',
    ],
    sections: [
      {
        heading: 'The Hidden Cost of Hand-Built Kits',
        paragraphs: [
          'For many self-injection therapies, every shipment includes the same syringes, alcohol pads and patient materials. When staff assemble those items by hand for each order, the pharmacy pays in labor, in packing errors and in inconsistent patient experiences.',
        ],
      },
      {
        heading: 'What a Pre-Packaged Kit Includes',
        paragraphs: [
          'Unitech’s standard kit, PHA-IK-01, contains six 1 mL syringes with 31G, 5/16 in needles, six 70% isopropyl alcohol prep pads, a refrigerator tracking magnet and a premium protective outer sleeve. Pharmacies add the prescription vial and instructions, then ship.',
        ],
      },
      {
        heading: 'When to Customize',
        bullets: [
          'Your protocol calls for different syringe sizes or quantities',
          'You want your pharmacy’s branding on the sleeve and inserts',
          'You include specific instruction cards or patient materials',
          'You need kits sized for a particular mailer or canister',
        ],
      },
      {
        heading: 'A Simple Three-Step Workflow',
        bullets: [
          'Configure: choose components or start from the standard kit',
          'Pre-pack: Unitech assembles components into shipment-ready units',
          'Ship: kits drop into your existing workflow for direct-to-patient mailing',
        ],
      },
      {
        heading: 'Shipping Refrigerated Therapies',
        paragraphs: [
          'When the medication needs to stay between 2 °C and 8 °C, pair the kit with a ThermPak insulated mailer, and add the Medical Insulated Canister for longer ground transits.',
        ],
      },
    ],
    relatedProducts: ['injection-kits', 'insulin-syringes', 'alcohol-prep-pads', 'thermpak-insulated-mailers'],
  },
  {
    slug: 'specimen-collection-kit-guide',
    title: 'Choosing Specimen Collection Kits for At-Home and Clinical Testing',
    description:
      'How labs and telehealth programs choose swab, saliva, urine and dried blood spot collection kits: sample type, stability, packaging, labeling and patient usability.',
    excerpt:
      'The right kit protects sample quality from the moment of collection. Use this checklist to match kits to your tests and your patients.',
    topic: 'Diagnostics',
    readMinutes: 5,
    published: '2026-12-18',
    takeaways: [
      'Start from the sample type and the assay your lab will run',
      'Check stability and storage conditions for the full transit time',
      'Make kits simple enough for patients collecting alone at home',
      'Plan labeling, barcodes and transport packaging from the start',
    ],
    sections: [
      {
        heading: 'Start from the Test',
        paragraphs: [
          'The assay determines the sample type and how it must be preserved. Confirm with your laboratory that the collection device, transport medium or preservative, and storage conditions are compatible with the test before you place a volume order.',
        ],
      },
      {
        heading: 'Common Collection Formats',
        bullets: [
          'Swab kits: nasal or vaginal samples collected with a flocked swab into a tube of transport medium',
          'Oral fluid kits: saliva collected through a funnel into a tube, with a preservative for stability',
          'Urine kits: a specimen cup plus a transfer tube and pipette for transport to the lab',
          'Dried blood spot kits: a finger-stick sample applied to a filter-paper card that dries for room-temperature shipping',
        ],
      },
      {
        heading: 'Design for the Patient',
        paragraphs: [
          'At-home collection only works when patients can follow the steps without help. Look for complete kits with clear instructions, components that are easy to handle and packaging that makes the return shipment obvious. Every missing item or confusing step increases the chance of a rejected sample.',
        ],
      },
      {
        heading: 'Protect the Sample in Transit',
        bullets: [
          'Leak-proof tubes and sealed specimen bags',
          'Biohazard labeling where required',
          'Storage and stability that cover the longest expected transit',
          'Shipping packaging that complies with the rules for diagnostic specimens',
        ],
      },
      {
        heading: 'Labeling, Barcodes and Branding',
        paragraphs: [
          'Custom labels and barcodes connect each kit to the patient and the order in your laboratory system. Unitech kits can be branded and barcoded, with custom printing from 500 sets.',
        ],
      },
    ],
    relatedProducts: ['swab-collection-kit', 'oral-fluid-collection-kit', 'urine-collection-kit', 'dried-blood-spot-collection-kit'],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
