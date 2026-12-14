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
  websiteUrl: 'https://santekkerala.in',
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
  | 'media-cartridges';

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
  specs?: string[];
}

export interface ProductCategory {
  id: string;
  title: string;
  filterGroup: Exclude<FilterGroup, 'all'>;
  visualType: ProductVisualType;
  image: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: 'center' | 'bottom';
  imageBleed?: boolean;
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
];

export const PRODUCT_CATALOG: ProductCategory[] = [
  {
    id: 'iron-removal-media',
    title: 'IRON REMOVAL MEDIA',
    filterGroup: 'media-cartridges',
    visualType: 'iron',
    image: 'assets/aistudio/iron_removal_fc1f150d.png',
    imageFit: 'cover',
    imagePosition: 'bottom',
    imageBleed: true,
    alt: 'SANTEK Kerala iron removal media 25 kg bag for water iron content removal',
    shortDescription:
      'Specialized catalytic filtration media for water iron content removal in Kerala borewell and open-well water.',
    enquiryName: 'Iron Removal Media',
  },
  {
    id: 'frp-vessels',
    title: 'FRP VESSELS',
    filterGroup: 'vessels-valves',
    visualType: 'frp',
    image: 'assets/aistudio/VESSELS_IMG_c10d5d50.png',
    imageFit: 'contain',
    alt: 'Best FRP pressure vessels in Kerala sizes 844 to 4872 by SANTEK',
    shortDescription:
      'Best FRP vessels in Kerala (sizes 844 to 4872)—corrosion-resistant fiberglass pressure tanks built for hard water, sediment filtration, commercial RO plants, and industrial RO skids.',
    variants: [
      {
        id: 'frp-844',
        label: '844',
        enquiryName: 'FRP Vessel 844',
        description: 'Compact FRP pressure vessel suited for point-of-entry home and light-duty filter stages.',
        image: 'assets/aistudio/844_39985261.png',
        imageFit: 'contain',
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
      {
        id: 'frp-1865',
        label: '1865',
        enquiryName: 'FRP Vessel 1865',
        description: 'High-capacity 18" x 65" FRP pressure vessel suited for commercial filtration, iron removal, and softener plants.',
        image: 'assets/aistudio/1865_732b360f.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1865 commercial pressure tank',
      },
      {
        id: 'frp-2162',
        label: '2162',
        enquiryName: 'FRP Vessel 2162',
        description: '21" x 62" commercial FRP tank engineered for continuous higher-flow multi-stage pre-treatment.',
        image: 'assets/aistudio/2162_d3d6ffaa.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 2162 industrial filtration tank',
      },
      {
        id: 'frp-2472',
        label: '2472',
        enquiryName: 'FRP Vessel 2472',
        description: '24" x 72" industrial FRP pressure vessel built for large media beds and high-throughput RO pre-treatment.',
        image: 'assets/aistudio/2472_69faeb7f.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 2472 industrial pressure vessel',
      },
      {
        id: 'frp-3072',
        label: '3072',
        enquiryName: 'FRP Vessel 3072',
        description: 'Heavy-duty 30" x 72" FRP vessel designed for municipal, institutional, and industrial water treatment skids.',
        image: 'assets/aistudio/3072_315db2c3.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 3072 heavy-duty pressure vessel',
      },
      {
        id: 'frp-3672',
        label: '3672',
        enquiryName: 'FRP Vessel 3672',
        description: 'Large-volume 36" x 72" FRP pressure tank for high-flow sand, carbon, and iron filtration plants.',
        image: 'assets/aistudio/3672_a051df3d.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 3672 large-volume filtration vessel',
      },
      {
        id: 'frp-4272',
        label: '4272',
        enquiryName: 'FRP Vessel 4272',
        description: 'Extra-large 42" x 72" industrial FRP vessel engineered for high-capacity process water and plant installations.',
        image: 'assets/aistudio/4272_adfabe36.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 4272 industrial water treatment tank',
      },
      {
        id: 'frp-4872',
        label: '4872',
        enquiryName: 'FRP Vessel 4872',
        description: '48" x 72" flagship industrial FRP pressure vessel built for maximum media capacity and peak plant flow rates.',
        image: 'assets/aistudio/4872_166fb9cf.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 4872 high-capacity pressure vessel',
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
    alt: 'SANTEK multiport valves MPV 25 NB and 40 NB for FRP filter and softener vessels in Kerala',
    shortDescription:
      'Precision manual multiport valves (MPV 25 NB & 40 NB) for smooth service, backwash, rinse, and regeneration cycles.',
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
    image: 'assets/aistudio/carbon_739e2b26.png',
    imageFit: 'cover',
    imagePosition: 'bottom',
    imageBleed: true,
    alt: 'SANTEK coconut shell activated carbon 1050 IV 25 kg bag for water filtration Kerala',
    shortDescription:
      'High-activity 1050 IV coconut shell activated carbon media for chlorine, odor, color, and organic removal in home and commercial RO pre-treatment.',
    enquiryName: 'Carbon 1050 IV',
  },
  {
    id: 'dosing-pump',
    title: 'DOSING PUMP',
    filterGroup: 'membranes-pumps',
    visualType: 'pump',
    image: 'assets/aistudio/dosing_pump_372498c4.png',
    imageFit: 'contain',
    alt: 'SANTEK chemical dosing pump for industrial RO plants and commercial water treatment in Kerala',
    shortDescription:
      'Precision chemical dosing pump for controlled antiscalant, chlorine, and pH treatment in commercial RO plants and industrial RO systems.',
    enquiryName: 'Dosing Pump',
  },
  {
    id: 'mno2',
    title: 'MNO2',
    filterGroup: 'media-cartridges',
    visualType: 'mno2',
    image: 'assets/aistudio/mno2_09a5dfb1.png',
    imageFit: 'cover',
    imagePosition: 'bottom',
    imageBleed: true,
    alt: 'SANTEK manganese dioxide MnO2 iron removal media 25 kg bag in Kerala',
    shortDescription:
      'Manganese dioxide (MnO2) granular media used in FRP vessels for targeted water iron content removal, manganese, and hydrogen sulfide reduction.',
    enquiryName: 'MnO2 (Manganese Dioxide Media)',
  },
  {
    id: 'booster-pump-100-gpd',
    title: 'BOOSTER PUMP 100 GPD',
    filterGroup: 'membranes-pumps',
    visualType: 'pump',
    image: 'assets/aistudio/booster_pump_dc958003.png',
    imageFit: 'contain',
    alt: 'SANTEK 100 GPD RO booster pump and RO parts in Kerala',
    shortDescription:
      'Quiet diaphragm RO booster pump and replacement RO parts delivering steady feed pressure for 80 GPD and 100 GPD RO membranes.',
    enquiryName: 'Booster Pump 100 GPD',
  },
  {
    id: 'membrane',
    title: 'MEMBRANE',
    filterGroup: 'membranes-pumps',
    visualType: 'membrane',
    image: 'assets/aistudio/membrane_small_6f7a54d2.png',
    imageFit: 'contain',
    alt: 'SANTEK RO membranes 80 GPD, 100 GPD, 4021, 4040, and 8040 for commercial and industrial RO plants',
    shortDescription:
      'High-rejection RO membranes (80 GPD, 100 GPD, 4021, 4040, 8040) for residential purifiers, commercial RO plants, and industrial RO skids.',
    variants: [
      {
        id: 'membrane-80-gpd',
        label: '80 GPD',
        enquiryName: 'Membrane 80 GPD',
        description: '80 GPD reverse osmosis membrane element suited for daily household drinking water systems.',
        image: 'assets/aistudio/membrane_small_6f7a54d2.png',
        imageFit: 'contain',
        alt: 'santek 80 GPD RO Membrane element',
        specs: [
          'Fits standard 1812 residential membrane housings',
          'High dissolved-salt & TDS rejection for crisp taste',
          'Low feed-pressure operation for domestic booster pumps',
        ],
      },
      {
        id: 'membrane-100-gpd',
        label: '100 GPD',
        enquiryName: 'Membrane 100 GPD',
        description: '100 GPD reverse osmosis membrane delivering higher daily output for busy homes and offices.',
        image: 'assets/aistudio/membrane_small_6f7a54d2.png',
        imageFit: 'contain',
        alt: 'santek 100 GPD RO Membrane element',
        specs: [
          'Faster tank recovery for high-demand households',
          'Reliable reduction of hardness, salts, and impurities',
          'Compatible with standard 100 GPD RO purifiers',
        ],
      },
      {
        id: 'membrane-4021',
        label: '4021',
        enquiryName: 'Membrane 4021',
        description: 'Compact 4" x 21" Ultra Low Pressure (ULP) RO membrane element built for space-saving commercial purifiers.',
        image: 'assets/aistudio/4021_781a690f.png',
        imageFit: 'contain',
        alt: 'santek ULP 4021 commercial RO Membrane element',
        specs: [
          'Model: SANTEK-4021-ULP | Ultra Low Pressure operation',
          'Compact 4" x 21" FRP-wrapped commercial element',
          'Ideal for cafés, clinics, offices, and compact RO skids',
        ],
      },
      {
        id: 'membrane-4040',
        label: '4040',
        enquiryName: 'Membrane 4040',
        description: 'Commercial 4" x 40" Ultra Low Pressure (ULP) RO membrane element built for light-industrial and institutional RO plants.',
        image: 'assets/aistudio/4040_41e1bb83.png',
        imageFit: 'contain',
        alt: 'santek ULP 4040 commercial RO Membrane element',
        specs: [
          'Model: SANTEK-4040-ULP | Energy-saving low-pressure flow',
          '4" x 40" FRP outer wrap for durable plant service',
          'Built for schools, hotels, apartments, and commercial plants',
        ],
      },
      {
        id: 'membrane-8040',
        label: '8040',
        enquiryName: 'Membrane 8040',
        description: 'High-capacity 8" x 40" Ultra Low Pressure (ULP) industrial RO membrane element engineered for large-scale water plants.',
        image: 'assets/aistudio/8040_a302f70e.png',
        imageFit: 'contain',
        alt: 'santek ULP 8040 industrial RO Membrane element',
        specs: [
          'Model: SANTEK-8040-ULP | Ultra Low Pressure high output',
          '8" x 40" heavy-duty industrial FRP-wrapped element',
          'Suited for factories, bottling lines, and large RO skids',
        ],
      },
    ],
  },
];

export const FILTRATION_STEPS = [
  {
    step: '01',
    title: 'Sediment Filtration',
    description:
      'Removes visible sand, mud, rust, and suspended grit first for reliable hard water and sediment filtration ahead of valves and membranes.',
  },
  {
    step: '02',
    title: 'Carbon Filtration',
    description:
      '1050 IV activated carbon adsorbs chlorine, unpleasant odors, color, and dissolved organic impurities from feed water.',
  },
  {
    step: '03',
    title: 'Softening / Iron Removal',
    description:
      'FRP vessel media reduces hard water scale or delivers targeted water iron content removal for borewells across Kerala.',
  },
  {
    step: '04',
    title: 'RO Membrane Purification',
    description:
      'Pressurized RO membranes (80 GPD, 4021, 4040, 8040) separate dissolved salts and impurities for home, commercial RO plants, and industrial RO.',
  },
  {
    step: '05',
    title: 'Mineral Addition',
    description:
      'Final polishing cartridges balance pH and restore desirable trace minerals for crisp, safe drinking water.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-frp',
    question: 'What does an FRP vessel do and what sizes are available?',
    answer:
      'An FRP (Fiberglass Reinforced Plastic) vessel is a corrosion-resistant pressure tank that holds filtration media such as sand, activated carbon, softener resin, or iron removal media. SANTEK Kerala stocks sizes 844 through 4872 for homes and industrial plants.',
  },
  {
    id: 'faq-softener-ro',
    question: 'What is the difference between a softener and an RO membrane?',
    answer:
      'A water softener uses resin inside an FRP vessel to prevent hard water scale across piping, while an RO membrane (80 GPD, 4021, 4040, or 8040) uses pressure to filter dissolved salts (TDS) for pure drinking water, commercial RO plants, and industrial RO systems.',
  },
  {
    id: 'faq-gpd',
    question: 'What does GPD mean?',
    answer:
      'GPD stands for Gallons Per Day. It indicates the rated daily water purification capacity of an RO membrane (such as 80 GPD or 100 GPD) or matching booster pump.',
  },
  {
    id: 'faq-sediment',
    question: 'Why do I need hard water and sediment filtration?',
    answer:
      'Pre-filtration captures sand, silt, rust, and excess hardness before water reaches multiport valves (MPV 25 NB & 40 NB) or RO membranes, helping extend equipment life.',
  },
  {
    id: 'faq-iron',
    question: 'How does iron removal media work for high iron water in Kerala?',
    answer:
      'Iron removal media, including manganese dioxide (MnO2) media, oxidizes dissolved iron and manganese into filterable particles inside an FRP vessel so they flush away cleanly during multiport valve backwash cycles.',
  },
  {
    id: 'faq-size',
    question: 'How do I choose the right vessel, MPV, or RO size?',
    answer:
      'Sizing depends on raw water iron content, TDS, peak flow rate, and daily usage. Share your flow needs with SANTEK Kerala via our quote form for help choosing FRP vessels (844–4872), multiport valves, or RO parts.',
  },
];

export const APPLICATIONS = [
  {
    title: 'Homes',
    description:
      'Complete water purification in Kerala—whole-house hard water and sediment filtration, iron removal vessels, and 80–100 GPD RO parts.',
    scope: 'Point-of-Use & Whole Home',
  },
  {
    title: 'Commercial Buildings',
    description:
      'Dependable softening, water iron content removal, and commercial RO plants tailored for offices, hotels, clinics, schools, and apartments.',
    scope: 'Commercial RO & Multi-Unit',
  },
  {
    title: 'Industries',
    description:
      'High-capacity FRP vessels (up to 4872), 40 NB multiport valves (MPV), and industrial RO pre-treatment for boiler feed and process water.',
    scope: 'Industrial RO & Utility Water',
  },
  {
    title: 'RO Plants',
    description:
      'Matched FRP vessels, MPV valves, 4021/4040/8040 RO membranes, booster pumps, chemical dosing pumps, and genuine RO parts for plant builders.',
    scope: 'OEM & Plant Builders',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    number: '01',
    title: 'Complete Water Treatment Range',
    description:
      'Source FRP vessels (844–4872), multiport valves (25 NB & 40 NB), iron removal media, RO membranes, dosing pumps, and RO parts in Kerala.',
  },
  {
    number: '02',
    title: 'Built for Kerala Water Conditions',
    description:
      'Reliable filtration components proven against high borewell iron content, sediment, turbidity, and hard water scaling.',
  },
  {
    number: '03',
    title: 'Guidance in Choosing the Right Size',
    description:
      'Practical support matching FRP vessel diameters, MPV port sizes, and commercial or industrial RO membrane ratings to your flow.',
  },
  {
    number: '04',
    title: 'Fast Kerala Supply & Support',
    description:
      'Direct enquiry routing by phone, email, or WhatsApp from Karunagappally so contractors, facilities, and homeowners get prompt answers.',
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
