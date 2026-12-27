/**
 * Verified Business & Content Data for Green Capital Agro Private Limited.
 * Update metrics, contact endpoints, image paths, or certification slots from this single file.
 */

import type { TextSegment } from '../components/MotionPrimitives';

export interface HeroSlide {
  id: string;
  badge: string;
  eyebrow: string;
  headline: string;
  headlineSegments: TextSegment[];
  description: string;
  primaryCta: {
    label: string;
    to: string;
  };
  secondaryCta: {
    label: string;
    to: string;
  };
  image: string;
  imageAlt: string;
  statLabel: string;
  statValue: string;
  highlights: string[];
}

export type ProductTabId = 'industrial' | 'consumer';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  name: string;
  tab: ProductTabId;
  category: string;
  badge?: string;
  shortDesc: string;
  intendedBuyers: string[];
  origin: string;
  packaging: string;
  specs: ProductSpec[];
  image: string;
  imageAlt: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'wheat'
    | 'shield-check'
    | 'milk'
    | 'coins'
    | 'sprout'
    | 'headset';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  legalName: 'Green Capital Agro Private Limited',
  shortName: 'Green Capital Agro',
  incorporatedYear: 2020,
  experienceYears: 25,
  address: '13/50 TMC Road, Leigh Bazar, Arisipalayam, Salem – 636009, Tamil Nadu, India',
  cityRegion: 'Salem, Tamil Nadu, India',
  phoneDisplay: '+91 93621 15762',
  phoneHref: 'tel:+919362115762',
  // TODO: replace with custom domain email when provisioned
  email: 'greencapitalagropvtltd@gmail.com',
  emailHref: 'mailto:greencapitalagropvtltd@gmail.com',
  taglines: ['Feeding Health, Growing Trust', 'Transforming Waste into Wealth'] as const,
  copyright: '© 2026 Green Capital Agro Private Limited. All rights reserved.',
  flagship: {
    name: 'MolaSafe™',
    title: 'MolaSafe™ — The Permit-Free Power of Molasses',
    summary:
      "India's first IPR-protected denatured molasses, engineered to be stable, safe, and non-fermentable, enabling compliant blending across feed, fertilizer, and bio-industrial use.",
  },
} as const;

export const HOMEPAGE_IMAGES = {
  aboutBack: '/images/about-farm-rows.jpg',
  aboutBackAlt:
    'Sun-drenched verdant agricultural crop rows and sustainable farmland in Tamil Nadu',
  aboutFront: '/images/about-turmeric-grains.jpg',
  aboutFrontAlt:
    'Fresh Salem turmeric fingers beside golden grain kernels in a woven basket',
  bannerPasture: '/images/banner-pasture-nutrition.jpg',
  bannerPastureAlt:
    'Healthy dairy cattle grazing on sunlit green pasture near a modern rural farm',
} as const;

/**
 * Configurable Trust Metrics
 * - `experienceYears` (25+) is verified from company heritage.
 * - `coreProductLines` (8+) and `annualCapacity.tonsFeed` are configurable constants:
 *   leave `tonsFeed` as `null` until audited annual tonnage is cleared for public disclosure.
 */
export const TRUST_METRICS = {
  experienceYears: {
    value: 25,
    suffix: '+',
    label: 'Years Industry Experience',
    note: 'Built on 25+ years of expertise in agri commodities & feed formulation.',
    isVerified: true,
  },
  coreProductLines: {
    // Configurable placeholder constant: update once full SKU count is finalized
    value: 8,
    suffix: '+',
    label: 'Core Product Lines',
    note: 'Spanning B2B industrial commodities, MolaSafe™ blends & consumer lines.',
    isVerified: false,
  },
  annualCapacity: {
    // Set to a number (e.g., 12000) when audited capacity is ready for public disclosure
    tonsFeed: null as number | null,
    label: 'Annual Production Capacity',
    fallbackText: 'Available in Investor Deck',
    note: 'Detailed plant throughput & regional dispatch metrics shared under NDA.',
    isVerified: false,
  },
} as const;

/**
 * Optional Certifications Slot (Uncomment and populate with verified registration numbers when ready)
 *
 * export const VERIFIED_CERTIFICATIONS = [
 *   { label: 'FSSAI License', number: 'REPLACE_WITH_VERIFIED_FSSAI' },
 *   { label: 'ISO Certification', number: 'REPLACE_WITH_VERIFIED_ISO' },
 *   { label: 'IPR / Patent Ref', number: 'REPLACE_WITH_VERIFIED_PATENT_APP_NO' },
 * ];
 */

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'molasafe-flagship',
    badge: 'IPR • Circular Agriculture • Molasses Technology',
    eyebrow: 'Transforming Waste into Wealth',
    headline: 'MolaSafe™ — The Permit-Free Power of Molasses',
    headlineSegments: [
      { text: 'MolaSafe™ — The Permit-Free Power of' },
      { text: 'Molasses', italic: true, accent: true },
    ],
    description:
      "India's first IPR-protected denatured molasses, engineered to be stable, safe, and non-fermentable for compliant blending across feed, fertilizer, and bio-industrial use.",
    primaryCta: { label: 'Invest', to: '/invest' },
    secondaryCta: { label: 'Explore Products', to: '/products' },
    image: '/images/hero-molasses-field.jpg',
    imageAlt:
      'Golden-hour Tamil Nadu sugarcane fields illuminated with rich amber molasses lighting',
    statLabel: 'Flagship Formulation',
    statValue: 'Permit-Free IPR',
    highlights: [
      'Non-fermentable, storage-stable matrix',
      'Compliant feed & bio-industrial blending',
      'Upcycles agro-waste into livestock nutrition',
    ],
  },
  {
    id: 'trusted-products',
    badge: 'B2B Commodities • Salem Heritage',
    eyebrow: 'Green Capital Agro',
    headline: 'Trusted Agricultural & Feed Products',
    headlineSegments: [
      { text: 'Trusted Agricultural &' },
      { text: 'Feed', italic: true, accent: true },
      { text: 'Products' },
    ],
    description:
      'Laboratory-checked supply of Salem turmeric fingers, yellow maize, millets, DDGS, and stabilized molasses delivering consistent nutrition from trusted farms.',
    primaryCta: { label: 'Explore Products', to: '/products' },
    secondaryCta: { label: 'Invest', to: '/invest' },
    image: '/images/hero-agri-commodities.jpg',
    imageAlt:
      'Golden Salem turmeric fingers and yellow corn maize kernels with burlap grain sacks',
    statLabel: 'Direct Procurement',
    statValue: 'Salem & Erode Belt',
    highlights: [
      'Moisture-screened grain & spice lots',
      'Bulk tipper & 25/50 kg bagged dispatch',
      'Year-round feed mill supply continuity',
    ],
  },
  {
    id: 'sustainable-tomorrow',
    badge: 'Farmer Income • Zero-Burn Biomass',
    eyebrow: 'Circular Agritech Ecosystem',
    headline: 'Building a Sustainable Tomorrow',
    headlineSegments: [
      { text: 'Building a' },
      { text: 'Sustainable', italic: true, accent: true },
      { text: 'Tomorrow' },
    ],
    description:
      'Converting regional fruit pomace, paddy straw, and starch residues into balanced rations—boosting rural farm incomes while cutting agricultural waste.',
    primaryCta: { label: 'Partner With Us', to: '/dealer' },
    secondaryCta: { label: 'Invest', to: '/invest' },
    image: '/images/hero-farmland-aerial.jpg',
    imageAlt:
      'Aerial sunrise view of lush terraced circular farmland across South India',
    statLabel: 'Circular Impact',
    statValue: 'Zero-Burn Biomass',
    highlights: [
      'Upcycles 8+ regional agro-waste streams',
      'Improves dairy & poultry feed economics',
      'Scalable South India dealer network',
    ],
  },
];

export const ABOUT_COMMODITY_TAGS = [
  'Compounded Animal Feed',
  'Salem Turmeric Fingers',
  'Corn DDGS',
  'Sugarcane Molasses',
  'Rice DDGS',
  'Yellow Corn (Maize)',
] as const;

export const PRODUCTS_LIST: ProductItem[] = [
  // Tab 1: Animal Feed & Industrial Commodities (5 featured photo cards)
  {
    id: 'compounded-animal-feed',
    name: 'Compounded Animal Feed',
    tab: 'industrial',
    category: 'Balanced Livestock Nutrition',
    badge: 'MolaSafe™ Enriched',
    shortDesc:
      'Balanced energy, bypass protein, and mineral-fortified cattle rations formulated for steady milk yield and herd vitality.',
    intendedBuyers: ['Commercial Dairy Farms', 'Co-op Milk Societies', 'Feed Distributors'],
    origin: 'Salem Manufacturing Facility, Tamil Nadu',
    packaging: '25 kg / 50 kg moisture-barrier HDPE & PP bags',
    specs: [
      { label: 'Form', value: 'Pellet & Coarse Mash' },
      { label: 'Energy Binder', value: 'MolaSafe™ Stabilized' },
      { label: 'Shelf Stability', value: 'Low-moisture sealed' },
    ],
    image: '/images/product-cattle-feed.jpg',
    imageAlt:
      'Nutritious pelleted compounded animal feed in stainless scoop beside burlap sack',
  },
  {
    id: 'salem-turmeric-fingers',
    name: 'Salem Turmeric Fingers',
    tab: 'industrial',
    category: 'Spice & Curcumin Commodity',
    badge: 'GI-Belt Origin',
    shortDesc:
      'Sun-cured, single-origin Salem turmeric fingers valued for deep golden pigment, dense aroma, and high natural curcumin potential.',
    intendedBuyers: ['Spice Processors', 'Curcumin Extractors', 'Export Aggregators'],
    origin: 'Salem & Erode Belt, Tamil Nadu',
    packaging: '25 kg / 50 kg jute & food-grade PP sacks',
    specs: [
      { label: 'Grade', value: 'Single & Double Polished' },
      { label: 'Moisture', value: 'Export-grade dried' },
      { label: 'Traceability', value: 'Direct farm-lot procurement' },
    ],
    image: '/images/product-turmeric.jpg',
    imageAlt:
      'Dried Salem turmeric fingers with deep saffron-orange cross-section on warm stone',
  },
  {
    id: 'rice-corn-ddgs',
    name: 'Rice & Corn DDGS',
    tab: 'industrial',
    category: 'High-Protein Feed Ingredient',
    badge: 'Bulk B2B Supply',
    shortDesc:
      'Distillers Dried Grains with Solubles (DDGS) from rice and yellow corn, delivering concentrated digestible protein for feed mills.',
    intendedBuyers: ['Cattle Feed Mills', 'Poultry Integrators', 'Aqua Feed Producers'],
    origin: 'Verified Distillery Partners, India',
    packaging: '50 kg bags & bulk tipper loads',
    specs: [
      { label: 'Variants', value: 'Rice DDGS & Corn DDGS' },
      { label: 'Nutrient Profile', value: 'High protein & energy' },
      { label: 'Quality Check', value: 'Moisture & mycotoxin screened' },
    ],
    image: '/images/product-ddgs.jpg',
    imageAlt:
      'Golden-tan rice and corn DDGS distillers grain filling a woven sack and wooden bowl',
  },
  {
    id: 'sugarcane-molasses',
    name: 'Sugarcane Molasses',
    tab: 'industrial',
    category: 'Feed & Bio-Industrial Binder',
    badge: 'MolaSafe™ IPR Option',
    shortDesc:
      'High-brix sugarcane molasses alongside our IPR-protected MolaSafe™ denatured variant for non-fermentable, permit-free blending.',
    intendedBuyers: ['Feed Manufacturers', 'Organic Fertilizer Plants', 'Bio-Industrial Users'],
    origin: 'Tamil Nadu Sugar Belt & Salem Processing',
    packaging: 'HDPE drums, IBC totes & denatured dry-blend inputs',
    specs: [
      { label: 'Compliance', value: 'Permit-free MolaSafe™ option' },
      { label: 'Stability', value: 'Non-fermentable & safe storage' },
      { label: 'Function', value: 'Palatability & pellet binder' },
    ],
    image: '/images/product-molasses.jpg',
    imageAlt:
      'Glossy amber-brown sugarcane molasses pouring smoothly into a clean glass vessel',
  },
  {
    id: 'yellow-corn-maize',
    name: 'Yellow Corn (Maize)',
    tab: 'industrial',
    category: 'Primary Energy Grain',
    badge: 'Feed & Starch Grade',
    shortDesc:
      'Machine-cleaned, low-moisture yellow maize sourced from trusted regional farmers for poultry, dairy rations, and starch milling.',
    intendedBuyers: ['Poultry Farms', 'Feed Mills', 'Starch Processors'],
    origin: 'Tamil Nadu & Karnataka Procurement Hubs',
    packaging: '50 kg bags & bulk grain consignments',
    specs: [
      { label: 'Cleaning', value: 'Machine-cleaned & graded' },
      { label: 'Application', value: 'Poultry, dairy & milling' },
      { label: 'Dispatch', value: 'Scheduled contract lots' },
    ],
    image: '/images/product-maize.jpg',
    imageAlt:
      'Vibrant yellow corn maize kernels spilling across natural woven linen cloth',
  },

  // Tab 2: Consumer & Farm-Fresh Portfolio (7 category cards)
  {
    id: 'consumer-molasses',
    name: 'Molasses',
    tab: 'consumer',
    category: 'Agri & Livestock Utility',
    badge: 'MolaSafe™ Ready',
    shortDesc:
      'Clean-handled liquid and denatured molasses packs tailored for progressive farms, silage preparation, and natural soil conditioning.',
    intendedBuyers: ['Progressive Farmers', 'Dairy Micro-Enterprises', 'Agri Retail'],
    origin: 'Salem Processing Unit',
    packaging: '5 L / 20 L / 50 kg sealed packs',
    specs: [
      { label: 'Handling', value: 'Leak-proof sealed containers' },
      { label: 'Use Case', value: 'Silage & ration enrichment' },
      { label: 'Safety', value: 'Non-fermentable variant available' },
    ],
    image: '/images/product-molasses.jpg',
    imageAlt: 'Amber sugarcane molasses poured in natural backlit clarity',
  },
  {
    id: 'consumer-cattle-feed',
    name: 'Cattle Feed',
    tab: 'consumer',
    category: 'Dairy Herd Nutrition',
    shortDesc:
      'Daily high-yield dairy cattle feed pellets engineered to support milk fat percentage, rumen health, and sustained lactation.',
    intendedBuyers: ['Smallholder Dairy Farmers', 'Rural Agro Dealers'],
    origin: 'Salem Feed Mill',
    packaging: '25 kg & 50 kg retail bags',
    specs: [
      { label: 'Target', value: 'Milking cows & buffaloes' },
      { label: 'Digestibility', value: 'Steam-conditioned pellets' },
      { label: 'Mineral Mix', value: 'Chelated trace balance' },
    ],
    image: '/images/product-cattle-feed.jpg',
    imageAlt: 'Pelleted dairy cattle feed in metal scoop next to burlap sack',
  },
  {
    id: 'fresh-chicken',
    name: 'Fresh Chicken',
    tab: 'consumer',
    category: 'Farm-Fresh Protein',
    shortDesc:
      'Hygienically raised, antibiotic-conscious fresh poultry supported by our traceable nutrition-first feed chain.',
    intendedBuyers: ['Regional Retailers', 'HORECA Buyers', 'Local Households'],
    origin: 'Partner Farms, Salem Region',
    packaging: 'Chilled hygienic food-grade packs',
    specs: [
      { label: 'Feed Link', value: 'Balanced maize & herbal nutrition' },
      { label: 'Cold Chain', value: 'Same-day local dispatch' },
      { label: 'Hygiene', value: 'Clean-dressed standards' },
    ],
    image: '/images/product-chicken.jpg',
    imageAlt: 'Farm-fresh hygienic poultry preparation in clean rustic farm setting',
  },
  {
    id: 'white-eggs',
    name: 'White Eggs',
    tab: 'consumer',
    category: 'Daily Farm Produce',
    shortDesc:
      'Clean-shell, nutrient-rich table eggs from layer flocks nourished on balanced calcium and energy-fortified rations.',
    intendedBuyers: ['Wholesale Markets', 'Supermarkets', 'Institutional Kitchens'],
    origin: 'Namakkal & Salem Poultry Belt',
    packaging: '30-egg pulp trays & 210-egg cartons',
    specs: [
      { label: 'Shell Quality', value: 'Calcium-optimized layer diet' },
      { label: 'Grading', value: 'Uniform weight sorting' },
      { label: 'Freshness', value: 'Daily farm collection' },
    ],
    image: '/images/product-eggs.jpg',
    imageAlt: 'Fresh white farm eggs arranged neatly in natural fiber pulp tray',
  },
  {
    id: 'fresh-fruits',
    name: 'Fresh Fruits',
    tab: 'consumer',
    category: 'Seasonal Orchard Harvest',
    shortDesc:
      'Hand-picked seasonal fruits from partner orchards—closing the circular loop by upcycling processing peels back into livestock feed.',
    intendedBuyers: ['Regional Fruit Traders', 'Food Processors', 'Retailers'],
    origin: 'Tamil Nadu Orchard Network',
    packaging: 'Ventilated food-grade crates',
    specs: [
      { label: 'Circular Loop', value: 'Peels & pomace upcycled' },
      { label: 'Selection', value: 'Ripeness-sorted harvest' },
      { label: 'Varieties', value: 'Mango, guava, banana & more' },
    ],
    image: '/images/product-fruits.jpg',
    imageAlt: 'Fresh seasonal mangoes, guavas, and bananas in sunlit harvest crate',
  },
  {
    id: 'millet-seeds',
    name: 'Millet Seeds',
    tab: 'consumer',
    category: 'Nutri-Cereals & Grains',
    shortDesc:
      'Cleaned, nutrient-dense traditional millets supporting climate-resilient dryland farmers and health-conscious consumer markets.',
    intendedBuyers: ['Health Food Brands', 'Grocery Wholesalers', 'Exporters'],
    origin: 'Dryland Farmer Clusters, Tamil Nadu',
    packaging: '1 kg retail pouches & 25 kg bulk sacks',
    specs: [
      { label: 'Processing', value: 'Sortex-cleaned & stone-free' },
      { label: 'Resilience', value: 'Low-water sustainable crops' },
      { label: 'Purity', value: 'Zero artificial polishing' },
    ],
    image: '/images/product-millets.jpg',
    imageAlt: 'Assorted traditional millet seeds in handcrafted wooden bowls',
  },
  {
    id: 'herbal-products',
    name: 'Herbal Products',
    tab: 'consumer',
    category: 'Botanical & Phyto-Extracts',
    shortDesc:
      'Natural botanical powders and herbal agricultural formulations rooted in Tamil Nadu’s traditional phyto-nutrition expertise.',
    intendedBuyers: ['Ayurvedic Formulators', 'Natural Feed Blenders', 'Wellness Retailers'],
    origin: 'Salem Botanical Sourcing',
    packaging: 'Moisture-locked kraft & food-grade liners',
    specs: [
      { label: 'Sourcing', value: 'Shade-dried botanical lots' },
      { label: 'Focus', value: 'Turmeric & phyto-additives' },
      { label: 'Purity', value: 'Batch-verified raw herbs' },
    ],
    image: '/images/product-herbal.jpg',
    imageAlt: 'Shade-dried botanical herbs and golden turmeric roots on natural wood',
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    id: 'nutritious-feed',
    title: 'Nutritious Feed',
    description:
      'Balanced energy, digestible protein, and essential minerals formulated to improve livestock immunity and daily output.',
    iconName: 'wheat',
  },
  {
    id: 'pure-safe',
    title: 'Pure & Safe',
    description:
      'Strict raw-material screening and non-fermentable MolaSafe™ stabilization keep rations free from spoilage and compliance risks.',
    iconName: 'shield-check',
  },
  {
    id: 'better-milk-output',
    title: 'Better Milk Output',
    description:
      'Highly palatable, energy-dense blends support consistent lactation curves, higher SNF/fat ratios, and healthier herds.',
    iconName: 'milk',
  },
  {
    id: 'affordable-solutions',
    title: 'Affordable Solutions',
    description:
      'Circular upcycling of regional agro-industrial by-products lowers feed cost per liter without sacrificing nutritional density.',
    iconName: 'coins',
  },
  {
    id: 'sustainable-growth',
    title: 'Sustainable Growth',
    description:
      'Every ton of fruit peel, straw, or residue converted into feed cuts landfill methane and strengthens farmer incomes.',
    iconName: 'sprout',
  },
  {
    id: 'trusted-support',
    title: 'Trusted Support',
    description:
      'Backed by 25+ years of domain consulting in Salem, helping feed mills, dealers, and farmers scale reliably.',
    iconName: 'headset',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Sourcing the Best Ingredients',
    description: 'Quality grains and natural inputs from trusted farmers.',
    detail:
      'Direct farm-gate procurement across Salem, Erode, and Namakkal alongside vetted food-processing by-products.',
  },
  {
    step: '02',
    title: 'Expert Formulation',
    description: 'Science-backed balanced blends for complete livestock nutrition.',
    detail:
      'Precision blending powered by MolaSafe™ IPR-protected molasses technology to lock nutrients and prevent fermentation.',
  },
  {
    step: '03',
    title: 'Quality Packaging & Delivery',
    description: 'Freshness-sealed feed delivered reliably on schedule.',
    detail:
      'Moisture-barrier packaging and dependable logistics delivering consistent nutrition from trusted farms to feed mills and dairy hubs.',
  },
];

export const MARQUEE_ITEMS = [
  'MolaSafe™ IPR Technology',
  'Circular Agriculture',
  'Animal Feed Manufacturing',
  'Salem Turmeric',
  'Green Capital Agro Services',
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-molasafe',
    category: 'MolaSafe™ Technology',
    question: 'What is MolaSafe™ and why is it permit-free?',
    answer:
      "MolaSafe™ is India's first IPR-protected denatured molasses developed by Green Capital Agro Private Limited. It is engineered to be chemically stable, safe to store, and non-fermentable—eliminating fermentation-based diversion risks and enabling compliant, permit-free blending across animal feed, organic fertilizers, and bio-industrial applications.",
  },
  {
    id: 'how-calculator-works',
    category: 'Agro-Waste Calculator',
    question: 'How accurate is the Agro-Waste Value Calculator?',
    answer:
      'The calculator uses illustrative modeling coefficients to show potential stabilized blend output, landfill diversion, and indicative value ranges across 8 regional agro-waste streams. Final commercial yields depend on moisture content, seasonal variety, and lab testing—you can submit your numbers directly from the calculator for a custom formulation quote.',
  },
  {
    id: 'b2b-ordering',
    category: 'Orders & Logistics',
    question: 'What are the typical order quantities and delivery timelines?',
    answer:
      'We serve both B2B bulk buyers (feed mills, dairy cooperatives, spice processors, and bio-industrial plants) and regional dealers. Standard dispatch options range from bagged 25 kg / 50 kg palletized lots to full truckloads from our Salem, Tamil Nadu hub. Contact us with your tonnage and destination for exact lead times.',
  },
  {
    id: 'dealer-onboarding',
    category: 'Dealership',
    question: 'How can I become an authorized Green Capital Agro dealer?',
    answer:
      'Agri-input retailers, feed distributors, and regional traders across South India and beyond can apply through our Dealer page or Contact form. Our team evaluates territory coverage, storage capacity, and volume potential to provide onboarding support and territory protection.',
  },
  {
    id: 'investor-opportunity',
    category: 'Investors',
    question: 'What makes Green Capital Agro an attractive circular-agritech investment?',
    answer:
      'Green Capital Agro combines 25+ years of established agricultural trading and feed consulting expertise with proprietary MolaSafe™ IPR technology. By converting low-cost, abundant agro-processing waste into high-demand animal nutrition and industrial binders, the business captures strong unit economics with measurable environmental impact.',
  },
  {
    id: 'quality-testing',
    category: 'Quality & Compliance',
    question: 'How do you ensure consistency across turmeric, DDGS, and animal feed?',
    answer:
      'Every incoming commodity lot undergoes moisture, visual purity, and nutritional screening before formulation or packaging. Our Salem operations maintain batch traceability from farm or distillery origin through final sealed dispatch.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Invest', to: '/invest' },
  { label: 'Dealer', to: '/dealer' },
  { label: 'Videos', to: '/videos' },
] as const;

export const MORE_DROPDOWN_LINKS = [
  { label: 'FAQ', to: '/faq', description: 'Answers on MolaSafe™, bulk orders & compliance' },
  { label: 'Blog', to: '/blog', description: 'Circular agritech notes & industry updates' },
  { label: 'Careers', to: '/careers', description: 'Join our Salem agritech & manufacturing team' },
] as const;
