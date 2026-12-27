-- Idempotent seed data for Green Capital Agro Private Limited
-- Derived strictly from verified catalog data in src/data/siteData.ts

insert into public.products (
  slug,
  category,
  name,
  short_description,
  use_case,
  image_url,
  target_buyer,
  sort_order,
  is_featured,
  is_active
)
values
  (
    'compounded-animal-feed',
    'industrial',
    'Compounded Animal Feed',
    'Balanced energy, bypass protein, and mineral-fortified cattle rations formulated for steady milk yield and herd vitality.',
    'Pellet & Coarse Mash | MolaSafe™ Stabilized | Low-moisture sealed',
    '/images/product-cattle-feed.jpg',
    'Commercial Dairy Farms, Co-op Milk Societies, Feed Distributors',
    1,
    true,
    true
  ),
  (
    'salem-turmeric-fingers',
    'industrial',
    'Salem Turmeric Fingers',
    'Sun-cured, single-origin Salem turmeric fingers valued for deep golden pigment, dense aroma, and high natural curcumin potential.',
    'Single & Double Polished | Export-grade dried | Direct farm-lot procurement',
    '/images/product-turmeric.jpg',
    'Spice Processors, Curcumin Extractors, Export Aggregators',
    2,
    true,
    true
  ),
  (
    'rice-corn-ddgs',
    'industrial',
    'Rice & Corn DDGS',
    'Distillers Dried Grains with Solubles (DDGS) from rice and yellow corn, delivering concentrated digestible protein for feed mills.',
    'Rice DDGS & Corn DDGS | High protein & energy | Moisture & mycotoxin screened',
    '/images/product-ddgs.jpg',
    'Cattle Feed Mills, Poultry Integrators, Aqua Feed Producers',
    3,
    true,
    true
  ),
  (
    'sugarcane-molasses',
    'industrial',
    'Sugarcane Molasses',
    'High-brix sugarcane molasses alongside our IPR-protected MolaSafe™ denatured variant for non-fermentable, permit-free blending.',
    'Permit-free MolaSafe™ option | Non-fermentable & safe storage | Palatability & pellet binder',
    '/images/product-molasses.jpg',
    'Feed Manufacturers, Organic Fertilizer Plants, Bio-Industrial Users',
    4,
    true,
    true
  ),
  (
    'yellow-corn-maize',
    'industrial',
    'Yellow Corn (Maize)',
    'Machine-cleaned, low-moisture yellow maize sourced from trusted regional farmers for poultry, dairy rations, and starch milling.',
    'Machine-cleaned & graded | Poultry, dairy & milling | Scheduled contract lots',
    '/images/product-maize.jpg',
    'Poultry Farms, Feed Mills, Starch Processors',
    5,
    true,
    true
  ),
  (
    'consumer-molasses',
    'consumer',
    'Molasses',
    'Clean-handled liquid and denatured molasses packs tailored for progressive farms, silage preparation, and natural soil conditioning.',
    'Leak-proof sealed containers | Silage & ration enrichment | Non-fermentable variant available',
    '/images/product-molasses.jpg',
    'Progressive Farmers, Dairy Micro-Enterprises, Agri Retail',
    6,
    false,
    true
  ),
  (
    'consumer-cattle-feed',
    'consumer',
    'Cattle Feed',
    'Daily high-yield dairy cattle feed pellets engineered to support milk fat percentage, rumen health, and sustained lactation.',
    'Milking cows & buffaloes | Steam-conditioned pellets | Chelated trace balance',
    '/images/product-cattle-feed.jpg',
    'Smallholder Dairy Farmers, Rural Agro Dealers',
    7,
    false,
    true
  ),
  (
    'fresh-chicken',
    'consumer',
    'Fresh Chicken',
    'Hygienically raised, antibiotic-conscious fresh poultry supported by our traceable nutrition-first feed chain.',
    'Balanced maize & herbal nutrition | Same-day local dispatch | Clean-dressed standards',
    '/images/product-chicken.jpg',
    'Regional Retailers, HORECA Buyers, Local Households',
    8,
    false,
    true
  ),
  (
    'white-eggs',
    'consumer',
    'White Eggs',
    'Clean-shell, nutrient-rich table eggs from layer flocks nourished on balanced calcium and energy-fortified rations.',
    'Calcium-optimized layer diet | Uniform weight sorting | Daily farm collection',
    '/images/product-eggs.jpg',
    'Wholesale Markets, Supermarkets, Institutional Kitchens',
    9,
    false,
    true
  ),
  (
    'fresh-fruits',
    'consumer',
    'Fresh Fruits',
    'Hand-picked seasonal fruits from partner orchards—closing the circular loop by upcycling processing peels back into livestock feed.',
    'Peels & pomace upcycled | Ripeness-sorted harvest | Mango, guava, banana & more',
    '/images/product-fruits.jpg',
    'Regional Fruit Traders, Food Processors, Retailers',
    10,
    false,
    true
  ),
  (
    'millet-seeds',
    'consumer',
    'Millet Seeds',
    'Cleaned, nutrient-dense traditional millets supporting climate-resilient dryland farmers and health-conscious consumer markets.',
    'Sortex-cleaned & stone-free | Low-water sustainable crops | Zero artificial polishing',
    '/images/product-millets.jpg',
    'Health Food Brands, Grocery Wholesalers, Exporters',
    11,
    false,
    true
  ),
  (
    'herbal-products',
    'consumer',
    'Herbal Products',
    'Natural botanical powders and herbal agricultural formulations rooted in Tamil Nadu’s traditional phyto-nutrition expertise.',
    'Shade-dried botanical lots | Turmeric & phyto-additives | Batch-verified raw herbs',
    '/images/product-herbal.jpg',
    'Ayurvedic Formulators, Natural Feed Blenders, Wellness Retailers',
    12,
    false,
    true
  )
on conflict (slug) do nothing;

insert into public.videos (
  title,
  category,
  duration_label,
  thumbnail_url,
  video_url,
  summary,
  is_featured,
  sort_order,
  is_active
)
values
  (
    'Inside MolaSafe™: Non-Fermentable Denatured Molasses',
    'molasafe',
    'Briefing Slot',
    '/images/product-molasses.jpg',
    null,
    'Overview of how IPR-protected MolaSafe™ eliminates fermentation risks and enables permit-free blending in animal feed and fertilizer.',
    true,
    1,
    true
  ),
  (
    'From Agro-Waste By-Products to Balanced Cattle Rations',
    'factory',
    'Plant Walkthrough Slot',
    '/images/product-cattle-feed.jpg',
    null,
    'Walkthrough of raw residue intake, moisture stabilization, and precision pelleting in Salem, Tamil Nadu.',
    true,
    2,
    true
  ),
  (
    'Salem Turmeric & Grain Screening Standards',
    'farmer_stories',
    'Quality Slot',
    '/images/product-turmeric.jpg',
    null,
    'How farm-gate procurement and lot-level moisture testing protect domestic and export buyers.',
    false,
    3,
    true
  )
on conflict (title) do nothing;

insert into public.faqs (
  question,
  answer,
  category,
  sort_order,
  is_active
)
values
  (
    'What is MolaSafe™ and why is it permit-free?',
    'MolaSafe™ is India''s first IPR-protected denatured molasses developed by Green Capital Agro Private Limited. It is engineered to be chemically stable, safe to store, and non-fermentable—eliminating fermentation-based diversion risks and enabling compliant, permit-free blending across animal feed, organic fertilizers, and bio-industrial applications.',
    'MolaSafe™ Technology',
    1,
    true
  ),
  (
    'How accurate is the Agro-Waste Value Calculator?',
    'The calculator uses illustrative modeling coefficients to show potential stabilized blend output, landfill diversion, and indicative value ranges across 8 regional agro-waste streams. Final commercial yields depend on moisture content, seasonal variety, and lab testing—you can submit your numbers directly from the calculator for a custom formulation quote.',
    'Agro-Waste Calculator',
    2,
    true
  ),
  (
    'What are the typical order quantities and delivery timelines?',
    'We serve both B2B bulk buyers (feed mills, dairy cooperatives, spice processors, and bio-industrial plants) and regional dealers. Standard dispatch options range from bagged 25 kg / 50 kg palletized lots to full truckloads from our Salem, Tamil Nadu hub. Contact us with your tonnage and destination for exact lead times.',
    'Orders & Logistics',
    3,
    true
  ),
  (
    'How can I become an authorized Green Capital Agro dealer?',
    'Agri-input retailers, feed distributors, and regional traders across South India and beyond can apply through our Dealer page or Contact form. Our team evaluates territory coverage, storage capacity, and volume potential to provide onboarding support and territory protection.',
    'Dealership',
    4,
    true
  ),
  (
    'What makes Green Capital Agro an attractive circular-agritech investment?',
    'Green Capital Agro combines 25+ years of established agricultural trading and feed consulting expertise with proprietary MolaSafe™ IPR technology. By converting low-cost, abundant agro-processing waste into high-demand animal nutrition and industrial binders, the business captures strong unit economics with measurable environmental impact.',
    'Investors',
    5,
    true
  ),
  (
    'How do you ensure consistency across turmeric, DDGS, and animal feed?',
    'Every incoming commodity lot undergoes moisture, visual purity, and nutritional screening before formulation or packaging. Our Salem operations maintain batch traceability from farm or distillery origin through final sealed dispatch.',
    'Quality & Compliance',
    6,
    true
  )
on conflict (question) do nothing;
