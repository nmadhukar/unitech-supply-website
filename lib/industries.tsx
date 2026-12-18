import { Icon } from '@/components/icons';
import type { CategorySlug } from './products';

// Customer sectors, from the "Who We Serve" section and FAQ of the previous site.
export const INDUSTRIES: {
  id: string;
  name: string;
  icon: (p: { className?: string }) => JSX.Element;
  short: string;
  body: string;
  needs: string[];
  lines: CategorySlug[];
}[] = [
  {
    id: 'specialty-pharmacy',
    name: 'Specialty and Compounding Pharmacies',
    icon: Icon.Pill,
    short: 'Cold chain mailers, injection kits and consumables that speed up direct-to-patient fulfillment.',
    body: 'Specialty and compounding pharmacies ship temperature-sensitive, high-value therapies straight to patients. We help them do it with less packing time, fewer excursions and a better unboxing experience.',
    needs: [
      'Validated 2–8 °C packouts for express and ground lanes',
      'Pre-packed injection kits that remove repacking steps',
      'Insulin syringes and prep pads in bulk or private label',
      'Branded mailers and patient-friendly inserts',
    ],
    lines: ['cold-chain', 'pharmacy-supplies'],
  },
  {
    id: 'pharmaceutical-manufacturers',
    name: 'Pharmaceutical and Biologics Manufacturers',
    icon: Icon.Factory,
    short: 'Ready-to-use sterile vial, stopper and seal sets for aseptic filling and biologics production.',
    body: 'Manufacturers need sterile, matched components with documentation they can file. Our RTU vial sets remove washing and sterilization steps and arrive line-ready in nest trays or PP boxes.',
    needs: [
      'RTU glass vials from 2R to 50R',
      'Chlorobutyl stoppers and flip-off or snap-on seals in 13 and 20 mm',
      'COAs, SDSs and technical specifications on request',
      'Pilot quantities for evaluation before scale-up',
    ],
    lines: ['pharmaceutical-packaging', 'cold-chain'],
  },
  {
    id: 'cros',
    name: 'Clinical Research Organizations',
    icon: Icon.Microscope,
    short: 'Temperature-controlled shipping and collection kits for trials and decentralized studies.',
    body: 'Clinical research depends on samples and investigational product that arrive intact. We supply cold chain packaging and specimen collection kits that standardize every shipment and every sample.',
    needs: [
      'Cold chain packouts with SOP validation support',
      'Swab, saliva, urine and dried blood spot kits',
      'Custom labels and barcodes for sample tracking',
      'Consistent supply across sites and study phases',
    ],
    lines: ['cold-chain', 'diagnostic-collection-kits'],
  },
  {
    id: 'healthcare-providers',
    name: 'Hospitals and Healthcare Providers',
    icon: Icon.Building,
    short: 'Reliable consumables and patient take-home kits, with documentation your teams can trust.',
    body: 'Hospitals, clinics and provider groups need dependable consumables and simple patient kits. We supply them with the documentation and consistency that clinical teams expect.',
    needs: [
      'Sterile alcohol prep pads and insulin syringes',
      'Take-home injection and collection kits',
      'Temperature-controlled delivery of sensitive products',
      'One partner for several product lines',
    ],
    lines: ['pharmacy-supplies', 'diagnostic-collection-kits'],
  },
  {
    id: 'diagnostic-labs',
    name: 'Diagnostic Laboratories and Telehealth',
    icon: Icon.Flask,
    short: 'At-home and clinical collection kits that return clean, stable, lab-ready samples.',
    body: 'Labs and telehealth programs live or die by sample quality. Our single-use kits make collection easy for patients and transport stable for the lab, with branding and barcodes that fit your workflow.',
    needs: [
      'Kits for nasal and vaginal swabs, saliva, urine and dried blood spots',
      'Transport media and preservatives for sample stability',
      'Biohazard and leak-proof packaging',
      'Custom branding from 500 sets',
    ],
    lines: ['diagnostic-collection-kits', 'cold-chain'],
  },
  {
    id: 'logistics-providers',
    name: 'Cold Chain and 3PL Logistics Providers',
    icon: Icon.Truck,
    short: 'Insulated packaging that saves space in the warehouse and holds temperature on the road.',
    body: 'Third-party logistics and cold chain service providers need packaging that is compact to store, fast to pack and proven in transit. ThermPak and the Medical Insulated Canister deliver all three.',
    needs: [
      'Flat-packed mailers that save up to 80% storage space',
      'Seasonal packout configurations from 50 to 78 hours',
      'Pallet-ready carton quantities',
      'White-label branding for your clients',
    ],
    lines: ['cold-chain'],
  },
];
