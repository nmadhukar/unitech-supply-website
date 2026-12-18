// Glossary shown at /resources/glossary and in llms-full.txt. Terms use Title Case;
// definitions are one or two plain sentences.

export type Term = { term: string; definition: string; group: 'Cold Chain' | 'Sterile Packaging' | 'Pharmacy and Diagnostics' | 'Quality and Ordering' };

export const GLOSSARY: Term[] = [
  // Cold chain
  { group: 'Cold Chain', term: '2–8 °C (Refrigerated Range)', definition: 'The storage and shipping range required by many biologics, injectables and compounded medications.' },
  { group: 'Cold Chain', term: 'Cold Chain', definition: 'The temperature-controlled supply chain that keeps a product within its required range from manufacture to use.' },
  { group: 'Cold Chain', term: 'Temperature Excursion', definition: 'Any period when a product is exposed to temperatures outside its labeled range.' },
  { group: 'Cold Chain', term: 'Packout', definition: 'The complete configuration of insulated packaging, coolant and product used to ship a temperature-sensitive item.' },
  { group: 'Cold Chain', term: 'Hold Time', definition: 'How long a packout keeps its contents within the target range under a defined temperature profile.' },
  { group: 'Cold Chain', term: 'Coolant Conditioning', definition: 'Bringing ice packs or gel packs to the specified temperature before packing so the packout performs as validated.' },
  { group: 'Cold Chain', term: 'Insulated Mailer', definition: 'A flexible, insulated shipping bag used in place of a rigid foam cooler. ThermPak is Unitech’s insulated mailer.' },
  { group: 'Cold Chain', term: 'Packout Validation', definition: 'Testing a packout with temperature data loggers under realistic conditions to confirm its hold time before routine use.' },

  // Sterile packaging
  { group: 'Sterile Packaging', term: 'Ready-to-Use (RTU)', definition: 'Primary packaging supplied clean, sterile and pyrogen-free, ready for filling without in-house preparation.' },
  { group: 'Sterile Packaging', term: 'R-Size Vial', definition: 'A designation for tubular glass injection vials, such as 2R or 10R, where the number gives a rough guide to nominal volume.' },
  { group: 'Sterile Packaging', term: 'Chlorobutyl Stopper', definition: 'A rubber vial stopper made from chlorobutyl elastomer, valued for its low permeability to moisture and gases.' },
  { group: 'Sterile Packaging', term: 'Flip-Off Seal', definition: 'A vial closure that holds the stopper in place, with a plastic button that is flipped off before use.' },
  { group: 'Sterile Packaging', term: 'Snap-On Cap', definition: 'A plastic vial cap that snaps into place, supplied nested for automated filling and labeling lines.' },
  { group: 'Sterile Packaging', term: 'Nest Tray', definition: 'A tray that holds vials in a fixed pattern for automated handling, filling and closing.' },
  { group: 'Sterile Packaging', term: 'Ethylene Oxide (EO) Sterilization', definition: 'A low-temperature sterilization process that uses ethylene oxide gas.' },
  { group: 'Sterile Packaging', term: 'Gamma Irradiation', definition: 'A sterilization process that uses gamma rays, commonly applied to elastomers and plastics.' },
  { group: 'Sterile Packaging', term: 'Pyrogen-Free', definition: 'Free of fever-causing substances such as bacterial endotoxins, a requirement for parenteral packaging.' },
  { group: 'Sterile Packaging', term: 'Aseptic Filling', definition: 'Filling sterile product into sterile containers in a controlled environment that prevents contamination.' },

  // Pharmacy and diagnostics
  { group: 'Pharmacy and Diagnostics', term: 'Specialty Pharmacy', definition: 'A pharmacy that dispenses complex or high-cost therapies, often shipped directly to patients.' },
  { group: 'Pharmacy and Diagnostics', term: 'Compounding Pharmacy', definition: 'A pharmacy that prepares customized medications for individual patients or for office use.' },
  { group: 'Pharmacy and Diagnostics', term: 'Injection Kit', definition: 'A pre-packaged set of syringes, prep pads and patient materials shipped with a prescription.' },
  { group: 'Pharmacy and Diagnostics', term: 'Transport Medium', definition: 'A solution in a collection tube that keeps a swab or fluid sample stable on its way to the lab.' },
  { group: 'Pharmacy and Diagnostics', term: 'Flocked Swab', definition: 'A swab with short fibers on its tip that collect and release sample efficiently.' },
  { group: 'Pharmacy and Diagnostics', term: 'Dried Blood Spot (DBS)', definition: 'A finger-stick blood sample applied to filter paper and dried, which simplifies storage and shipping.' },

  // Quality and ordering
  { group: 'Quality and Ordering', term: 'Certificate of Analysis (COA)', definition: 'A document confirming that a product lot meets its specifications.' },
  { group: 'Quality and Ordering', term: 'Safety Data Sheet (SDS)', definition: 'A document describing a product’s hazards, handling, storage and emergency measures.' },
  { group: 'Quality and Ordering', term: 'Drug Master File (DMF)', definition: 'A confidential submission to the FDA with detailed information about a drug substance or component.' },
  { group: 'Quality and Ordering', term: 'GMP', definition: 'Good Manufacturing Practice: the quality system regulations that govern how medical and pharmaceutical products are made.' },
  { group: 'Quality and Ordering', term: 'FDA 510(k)', definition: 'A premarket notification that clears a medical device for the U.S. market by showing it is substantially equivalent to a legally marketed device.' },
  { group: 'Quality and Ordering', term: 'ISO 13485', definition: 'The international standard for quality management systems in medical device manufacturing.' },
  { group: 'Quality and Ordering', term: 'Private Label (OEM)', definition: 'Products made by a qualified manufacturer and sold under the buyer’s brand.' },
  { group: 'Quality and Ordering', term: 'MOQ', definition: 'Minimum order quantity: the smallest quantity a product can be ordered in.' },
  { group: 'Quality and Ordering', term: '3PL', definition: 'A third-party logistics provider that stores, packs or ships products for other companies.' },
];

export const GLOSSARY_GROUPS: Term['group'][] = ['Cold Chain', 'Sterile Packaging', 'Pharmacy and Diagnostics', 'Quality and Ordering'];

export function termId(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
