export interface BusinessConfig {
  brandName: string;
  phone: string;
  email: string;
  address: string;
  whatsappNumber: string;
  websiteUrl: string;
  workingHours: string;
  locationUrl: string;
  mapEmbedUrl: string;
  /**
   * Third-party form endpoint (e.g., "https://formspree.io/f/your_form_id").
   * Leave empty or with placeholder brackets to fall back to a pre-filled mailto: link.
   */
  formEndpoint: string;
}

/**
 * CENTRAL CONFIGURATION BLOCK
 * Replace these placeholders with your actual santek business details once.
 */
export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'santek',
  phone: '+91 8111902730, +91 8138048474',
  email: 'santekkerala@gmail.com',
  address: 'UNITECH WATER TREATMENT TECHNOLOGY, KARUNAGAPPALLY',
  whatsappNumber: '+91 8111902730',
  websiteUrl: '[YOUR WEBSITE URL]',
  workingHours: 'Mon-Sat 9:00 AM - 6:00 PM',
  locationUrl: 'https://maps.app.goo.gl/E7FBazPSLMcEKxsS6',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=UNITECH+WATER+TREATMENT+TECHNOLOGY,+KARUNAGAPPALLY&t=&z=15&ie=UTF8&iwloc=&output=embed',
  formEndpoint: 'https://formspree.io/f/[YOUR_FORMSPREE_ID]',
};

export type FilterGroup =
  | 'all'
  | 'vessels-valves'
  | 'membranes-pumps'
  | 'media-cartridges'
  | 'purifiers-electrical';

export type ProductVisualType =
  | 'frp'
  | 'valve'
  | 'membrane'
  | 'smps'
  | 'sediment'
  | 'mineral'
  | 'pump'
  | 'solenoid'
  | 'carbon'
  | 'iron'
  | 'mno2'
  | 'purifier';

export interface ProductVariant {
  id: string;
  label: string;
  enquiryName: string;
  description: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  alt: string;
}

export interface ProductCategory {
  id: string;
  title: string;
  filterGroup: Exclude<FilterGroup, 'all'>;
  visualType: ProductVisualType;
  image: string;
  imageFit?: 'cover' | 'contain';
  alt: string;
  shortDescription: string;
  enquiryName?: string;
  variants?: ProductVariant[];
}

export const FILTER_CHIPS: { id: FilterGroup; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'vessels-valves', label: 'Vessels & Valves' },
  { id: 'membranes-pumps', label: 'Membranes & Pumps' },
  { id: 'media-cartridges', label: 'Media & Cartridges' },
  { id: 'purifiers-electrical', label: 'Purifiers & Electrical' },
];

export const PRODUCT_CATALOG: ProductCategory[] = [
  {
    id: 'iron-removal-media',
    title: 'IRON REMOVAL MEDIA',
    filterGroup: 'media-cartridges',
    visualType: 'iron',
    image: 'assets/products/iron-removal-media.jpg',
    alt: 'santek iron removal media for borewell and groundwater treatment',
    shortDescription:
      'Specialized catalytic filtration media formulated to oxidize and trap dissolved iron from borewell and raw water.',
    enquiryName: 'Iron Removal Media',
  },
  {
    id: 'frp-vessels',
    title: 'FRP VESSELS',
    filterGroup: 'vessels-valves',
    visualType: 'frp',
    image: 'assets/aistudio/VESSELS_IMG_c10d5d50.png',
    imageFit: 'contain',
    alt: 'santek FRP pressure vessel range for water filtration systems',
    shortDescription:
      'Corrosion-resistant fiberglass pressure tanks built for residential, commercial, and industrial filtration media beds.',
    variants: [
      {
        id: 'frp-844',
        label: '844',
        enquiryName: 'FRP Vessel 844',
        description: 'Compact FRP pressure vessel suited for point-of-entry home and light-duty filter stages.',
        image: 'assets/products/frp-844.jpg',
        alt: 'santek FRP Vessel 844 water treatment pressure tank',
      },
      {
        id: 'frp-1054',
        label: '1054',
        enquiryName: 'FRP Vessel 1054',
        description: 'Versatile FRP vessel sized for residential water softeners, carbon beds, and sediment systems.',
        image: 'assets/aistudio/1054_7f2420d8.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1054 pressure vessel',
      },
      {
        id: 'frp-1248',
        label: '1248',
        enquiryName: 'FRP Vessel 1248',
        description: 'Mid-capacity FRP tank designed for small commercial buildings and multi-unit properties.',
        image: 'assets/aistudio/1248_7bf398c5.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1248 filtration tank',
      },
      {
        id: 'frp-1354',
        label: '1354',
        enquiryName: 'FRP Vessel 1354',
        description: 'High-volume FRP vessel for commercial softening, iron removal, and carbon filtration setups.',
        image: 'assets/aistudio/1354_0d251430.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1354 water treatment tank',
      },
      {
        id: 'frp-1354-4in',
        label: '1354 (OPENING 4")',
        enquiryName: 'FRP Vessel 1354 (Opening 4")',
        description: '1354 vessel featuring a 4-inch top opening for high-flow valve assemblies and easier media loading.',
        image: 'assets/aistudio/1354_0d251430.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1354 with 4 inch top opening',
      },
      {
        id: 'frp-1465',
        label: '1465',
        enquiryName: 'FRP Vessel 1465',
        description: 'Heavy-duty FRP pressure vessel engineered for industrial pre-treatment and RO plant skids.',
        image: 'assets/aistudio/1465_812d743a.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1465 industrial filter vessel',
      },
      {
        id: 'frp-1665',
        label: '1665',
        enquiryName: 'FRP Vessel 1665',
        description: 'Large-format FRP vessel supporting higher media volumes in commercial and industrial plants.',
        image: 'assets/aistudio/1665_6b244ef5.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1665 heavy-duty pressure vessel',
      },
    ],
  },
  {
    id: 'multiport-valves',
    title: 'MULTIPORT VALVES',
    filterGroup: 'vessels-valves',
    visualType: 'valve',
    image: 'assets/aistudio/mpvs_photo_e8b1770a.png',
    imageFit: 'contain',
    alt: 'santek multiport control valves for filter and softener vessels',
    shortDescription:
      'Precision manual multiport valves for smooth service, backwash, rinse, and regeneration cycles.',
    variants: [
      {
        id: 'mpv-25nb',
        label: '25 NB',
        enquiryName: 'Multiport Valve 25 NB',
        description: '25 NB filter multiport valve for standard residential and light commercial FRP vessels.',
        image: 'assets/aistudio/MPV_25_85d01728.png',
        imageFit: 'contain',
        alt: 'santek Multiport Valve 25 NB for filter vessels',
      },
      {
        id: 'mpv-40nb',
        label: '40 NB',
        enquiryName: 'Multiport Valve 40 NB',
        description: '40 NB filter multiport valve built for higher flow commercial and industrial filtration lines.',
        image: 'assets/aistudio/MPV_40_948dcf06.png',
        imageFit: 'contain',
        alt: 'santek Multiport Valve 40 NB for industrial filter vessels',
      },
      {
        id: 'mpv-25nb-softener',
        label: '25 NB SOFTENER',
        enquiryName: 'Multiport Valve 25 NB Softener',
        description: '25 NB softener multiport valve with dedicated brine draw and regeneration positions.',
        image: 'assets/aistudio/MPV_25_SOFTENER_be60eb68.png',
        imageFit: 'contain',
        alt: 'santek 25 NB Softener Multiport Valve',
      },
      {
        id: 'mpv-40nb-softener',
        label: '40 NB SOFTENER',
        enquiryName: 'Multiport Valve 40 NB Softener',
        description: '40 NB softener multiport valve designed for larger resin beds and commercial softening.',
        image: 'assets/aistudio/MPV_40_SOFTENER_0652ea2f.png',
        imageFit: 'contain',
        alt: 'santek 40 NB Softener Multiport Valve',
      },
      {
        id: 'mpv-40nb-high-flow',
        label: '40 NB HIGH FLOW',
        enquiryName: 'Multiport Valve 40 NB High Flow',
        description: 'High-flow 40 NB multiport valve engineered to minimize pressure drop on demanding plants.',
        image: 'assets/aistudio/MPV_40_HIGH_FLOW_13bc3f19.png',
        imageFit: 'contain',
        alt: 'santek 40 NB High Flow Multiport Valve',
      },
    ],
  },
  {
    id: 'carbon-1050-iv',
    title: 'CARBON 1050 IV',
    filterGroup: 'media-cartridges',
    visualType: 'carbon',
    image: 'assets/products/carbon-1050-iv.jpg',
    alt: 'santek Carbon 1050 IV activated carbon filtration media',
    shortDescription:
      'High-activity 1050 IV activated carbon media for reducing chlorine, organic compounds, odor, and off-taste.',
    enquiryName: 'Carbon 1050 IV',
  },
  {
    id: 'dosing-pump',
    title: 'DOSING PUMP',
    filterGroup: 'membranes-pumps',
    visualType: 'pump',
    image: 'assets/aistudio/dosing_pump_372498c4.png',
    imageFit: 'contain',
    alt: 'santek chemical dosing pump for water treatment plants',
    shortDescription:
      'Precision chemical dosing pump built for controlled antiscalant, chlorine, and pH treatment injection in water systems.',
    enquiryName: 'Dosing Pump',
  },
  {
    id: 'mno2',
    title: 'MNO2',
    filterGroup: 'media-cartridges',
    visualType: 'mno2',
    image: 'assets/products/mno2.jpg',
    alt: 'santek MnO2 manganese dioxide water treatment media',
    shortDescription:
      'Manganese dioxide (MnO2) granular media used in pressure vessels for targeted iron, manganese, and hydrogen sulfide reduction.',
    enquiryName: 'MnO2 (Manganese Dioxide Media)',
  },
  {
    id: 'booster-pump-100-gpd',
    title: 'BOOSTER PUMP 100 GPD',
    filterGroup: 'membranes-pumps',
    visualType: 'pump',
    image: 'assets/aistudio/booster_pump_dc958003.png',
    imageFit: 'contain',
    alt: 'santek 100 GPD RO booster pump for membrane feed pressure',
    shortDescription:
      'Quiet diaphragm booster pump providing steady operating pressure for 100 GPD RO membrane purification.',
    enquiryName: 'Booster Pump 100 GPD',
  },
  {
    id: 'membrane',
    title: 'MEMBRANE',
    filterGroup: 'membranes-pumps',
    visualType: 'membrane',
    image: 'assets/aistudio/membrane_small_6f7a54d2.png',
    imageFit: 'contain',
    alt: 'santek reverse osmosis membranes for domestic and industrial water purification',
    shortDescription:
      'High-rejection RO membrane elements for domestic purifiers as well as commercial and industrial RO plants.',
    variants: [
      {
        id: 'membrane-80-gpd',
        label: '80 GPD',
        enquiryName: 'Membrane 80 GPD',
        description: '80 GPD reverse osmosis membrane element suited for daily household drinking water systems.',
        image: 'assets/products/membrane-80-gpd.jpg',
        alt: 'santek 80 GPD RO Membrane element',
      },
      {
        id: 'membrane-100-gpd',
        label: '100 GPD',
        enquiryName: 'Membrane 100 GPD',
        description: '100 GPD reverse osmosis membrane delivering higher daily output for busy homes and offices.',
        image: 'assets/products/membrane-100-gpd.jpg',
        alt: 'santek 100 GPD RO Membrane element',
      },
      {
        id: 'membrane-4040',
        label: '4040',
        enquiryName: 'Membrane 4040',
        description: 'Commercial 4" x 40" RO membrane element built for light-industrial and institutional RO plants.',
        image: 'assets/products/membrane-4040.jpg',
        alt: 'santek 4040 commercial RO Membrane element',
      },
      {
        id: 'membrane-8040',
        label: '8040',
        enquiryName: 'Membrane 8040',
        description: 'High-capacity 8" x 40" industrial RO membrane element engineered for large-scale water plants.',
        image: 'assets/products/membrane-8040.jpg',
        alt: 'santek 8040 industrial RO Membrane element',
      },
    ],
  },
  {
    id: 'smps',
    title: 'SMPS',
    filterGroup: 'purifiers-electrical',
    visualType: 'smps',
    image: 'assets/products/smps.jpg',
    alt: 'santek SMPS power supply adapters for RO water purifiers',
    shortDescription:
      'Reliable switched-mode power supplies built to run RO booster pumps and solenoid valves steadily.',
    variants: [
      {
        id: 'smps-plug-in',
        label: 'PLUG IN TYPE',
        enquiryName: 'SMPS Plug In Type',
        description: 'Compact plug-in SMPS power unit for neat wall-socket installation on RO purifiers.',
        image: 'assets/products/smps-plug-in.jpg',
        alt: 'santek Plug In Type SMPS power supply',
      },
      {
        id: 'smps-type-g',
        label: 'TYPE G CHARGER',
        enquiryName: 'SMPS Type G Charger',
        description: 'Type G plug SMPS charger unit designed for regions using standard Type G wall outlets.',
        image: 'assets/products/smps-type-g.jpg',
        alt: 'santek Type G Charger SMPS adapter',
      },
    ],
  },
  {
    id: 'sediment',
    title: 'SEDIMENT',
    filterGroup: 'media-cartridges',
    visualType: 'sediment',
    image: 'assets/products/sediment.jpg',
    alt: 'santek sediment filter cartridge for suspended particle removal',
    shortDescription:
      'Pre-filtration sediment cartridge that captures sand, silt, rust, and fine suspended debris to protect downstream stages.',
    enquiryName: 'Sediment Filter',
  },
  {
    id: 'mineral-cartridge',
    title: 'MINERAL CARTRIDGE',
    filterGroup: 'media-cartridges',
    visualType: 'mineral',
    image: 'assets/products/mineral-cartridge.jpg',
    alt: 'santek mineral cartridge for post-RO drinking water balance',
    shortDescription:
      'Post-purification mineral cartridge designed to replenish essential minerals and enhance purified water taste.',
    enquiryName: 'Mineral Cartridge',
  },
  {
    id: 'solenoid-valve',
    title: 'SOLENOID VALVE',
    filterGroup: 'purifiers-electrical',
    visualType: 'solenoid',
    image: 'assets/products/solenoid-valve.jpg',
    alt: 'santek solenoid valve for automated water purifier flow control',
    shortDescription:
      'Electrically actuated shut-off valve that controls inlet water flow reliably during purifier operation and standby.',
    enquiryName: 'Solenoid Valve',
  },
  {
    id: 'purifier',
    title: 'PURIFIER',
    filterGroup: 'purifiers-electrical',
    visualType: 'purifier',
    image: 'assets/products/purifier.jpg',
    alt: 'santek complete water purifier unit for homes and offices',
    shortDescription:
      'Complete multi-stage drinking water purifier unit built for convenient point-of-use installation in homes and offices.',
    enquiryName: 'Water Purifier',
  },
];

export const FILTRATION_STEPS = [
  {
    step: '01',
    title: 'Sediment Filtration',
    description:
      'Removes visible sand, mud, rust, and suspended grit first so valves, media beds, and membranes stay clear.',
  },
  {
    step: '02',
    title: 'Carbon Filtration',
    description:
      'Activated carbon adsorbs chlorine, unpleasant odors, color, and dissolved organic impurities from feed water.',
  },
  {
    step: '03',
    title: 'Softening / Iron Removal',
    description:
      'Vessel-based media reduces hardness scale or oxidizes iron and manganese to protect plumbing and appliances.',
  },
  {
    step: '04',
    title: 'RO Membrane Purification',
    description:
      'Pressurized semi-permeable membranes separate dissolved salts and microscopic contaminants for pure output.',
  },
  {
    step: '05',
    title: 'Mineral Addition',
    description:
      'Final polishing cartridges balance pH and restore desirable trace minerals for crisp, refreshing drinking water.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-frp',
    question: 'What does an FRP vessel do?',
    answer:
      'An FRP (Fiberglass Reinforced Plastic) vessel is a durable, non-corrosive pressure tank that holds treatment media such as sand, activated carbon, softener resin, or iron removal media while raw water passes through under system pressure.',
  },
  {
    id: 'faq-softener-ro',
    question: 'What is the difference between a softener and an RO membrane?',
    answer:
      'A softener exchanges calcium and magnesium ions inside a resin vessel to prevent scale across whole-building piping, whereas an RO membrane filters out dissolved solids (TDS) and fine impurities to produce purified drinking or process water.',
  },
  {
    id: 'faq-gpd',
    question: 'What does GPD mean?',
    answer:
      'GPD stands for Gallons Per Day. It describes the nominal daily water output rating of an RO membrane or matching booster pump under standard pressure and water conditions.',
  },
  {
    id: 'faq-sediment',
    question: 'Why do I need a sediment filter?',
    answer:
      'Sediment filtration acts as the first line of defense, trapping suspended dirt, silt, and rust flakes before they foul carbon pores, jam valve seals, or shorten the life of an RO membrane.',
  },
  {
    id: 'faq-iron',
    question: 'What is iron removal media?',
    answer:
      'Iron removal media—including manganese dioxide (MnO2) granular media—helps convert dissolved iron and manganese into filterable particles inside an FRP vessel so they can be backwashed away cleanly.',
  },
  {
    id: 'faq-size',
    question: 'How do I choose the right size?',
    answer:
      'Sizing depends on your daily water usage, peak flow rate, incoming water quality, and available space. Send us your requirements through the quote form below and our team will recommend matching vessel, valve, or membrane models.',
  },
];

export const APPLICATIONS = [
  {
    title: 'Homes',
    description:
      'Clean drinking water purifiers, whole-house sediment protection, and compact vessels that guard taps, appliances, and family health.',
    scope: 'Point-of-Use & Whole Home',
  },
  {
    title: 'Commercial Buildings',
    description:
      'Dependable softening, iron control, and multi-stage filtration tailored for offices, hotels, clinics, schools, and apartment blocks.',
    scope: 'Hospitality & Multi-Unit',
  },
  {
    title: 'Industries',
    description:
      'High-flow FRP vessels, 40 NB multiport valves, and specialized media engineered for boiler feed, cooling lines, and process water.',
    scope: 'Process & Utility Water',
  },
  {
    title: 'RO Plants',
    description:
      'Matched pre-treatment vessels, valves, membranes, booster pumps, and electrical controls built for turnkey RO system integrators.',
    scope: 'OEM & Plant Builders',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    number: '01',
    title: 'Wide Product Range',
    description:
      'Source FRP vessels, multiport valves, membranes, pumps, electrical parts, and media from one consistent catalogue.',
  },
  {
    number: '02',
    title: 'Quality Components',
    description:
      'Every component is selected for dependable pressure handling, clean fitment, and steady day-to-day performance.',
  },
  {
    number: '03',
    title: 'Guidance in Choosing the Right Size',
    description:
      'Practical support matching vessel diameters, valve port sizes, and GPD ratings to your actual flow and water conditions.',
  },
  {
    number: '04',
    title: 'Quick Response to Enquiries',
    description:
      'Direct enquiry routing by email or WhatsApp so contractors, facilities, and homeowners get clear answers without delay.',
  },
];

export function getAllEnquiryOptions(): string[] {
  const options: string[] = [];
  for (const cat of PRODUCT_CATALOG) {
    if (cat.variants && cat.variants.length > 0) {
      for (const variant of cat.variants) {
        options.push(variant.enquiryName);
      }
    } else if (cat.enquiryName) {
      options.push(cat.enquiryName);
    }
  }
  return options;
}
