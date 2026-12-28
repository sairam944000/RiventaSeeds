import { MEDIA_ASSETS } from './company';

export interface KnowledgeArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Crop Management' | 'Seed Selection' | 'Seasonal Insights' | 'Farmer Awareness' | 'Company Updates';
  cropTag: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  author: string;
  sections: {
    heading: string;
    body: string;
  }[];
  keyTakeaways: string[];
}

export const INITIAL_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-paddy-duration',
    slug: 'selecting-paddy-duration-kharif-rabi',
    title: 'Matching Paddy Crop Duration to Water Availability and Sowing Windows',
    category: 'Seed Selection',
    cropTag: 'Paddy',
    publishedAt: '2026-10-14',
    readTime: '5 min read',
    excerpt:
      'How Indian rice growers balance medium-duration (120–125 day) and long-duration (130–145 day) paddy varieties to protect yield under delayed monsoon or late-sowing conditions.',
    coverImage: MEDIA_ASSETS.heroPaddyDawn,
    author: 'Riventa Agronomy Desk',
    sections: [
      {
        heading: 'Why Maturity Window Matters First',
        body: 'In Indian rice-growing belts, matching variety duration to local irrigation reliability and monsoon onset is one of the highest-impact decisions a farmer makes before nursery sowing. Long-duration varieties such as Legend (130–135 days), Legend Gold R-75 (130–135 days), Sultan R-95 (130–135 days), and Royal Gold R-109 (135–145 days) reward assured water availability with full panicle development and fine cooking grain quality.',
      },
      {
        heading: 'Adapting to Delayed Monsoons or Late Transplanting',
        body: 'When canal releases or monsoon rains arrive late, medium-duration improved paddy lines (120–125 days) help avoid terminal moisture stress and cool-temperature flowering windows. Varieties such as RNR-15048 and Garuda are specifically noted for late-sowing adaptability alongside resistance to blast disease, while Express-100 provides an even tighter 100–115 day window.',
      },
      {
        heading: 'When to Consider Hybrid Paddy',
        body: 'For growers aiming to maximize productive tillering and culm standability across Kharif and Rabi cycles, KrynoveX hybrid paddy lines such as RS-45 and Rajput-913 (120–125 days Kharif / 125–130 days Rabi) or long-duration hybrids RS-95 and Vajra-493 (130–140 days) combine vigorous early establishment with strong lodging resistance.',
      },
    ],
    keyTakeaways: [
      'Select 130–145 day varieties where assured canal or borewell irrigation supports full grain filling.',
      'Shift to 120–125 day blast-resistant varieties like RNR-15048 or Garuda under delayed transplanting.',
      'Check seed pack integrity and conduct clean nursery bed preparation to protect early vigor.',
    ],
  },
  {
    id: 'art-maize-standability',
    slug: 'hybrid-maize-standability-shelling-recovery',
    title: 'What Drives Uniform Cob Filling and High Shelling Recovery in Hybrid Maize',
    category: 'Crop Management',
    cropTag: 'Maize & Sweet Corn',
    publishedAt: '2026-09-28',
    readTime: '4 min read',
    excerpt:
      'Practical field principles for plant population, root lodging prevention, and pollination timing in Kharif and Rabi hybrid maize crops.',
    coverImage: MEDIA_ASSETS.cropMaize,
    author: 'Riventa Agronomy Desk',
    sections: [
      {
        heading: 'Understanding Kharif vs. Rabi Maturity Behavior',
        body: 'Hybrid maize responds closely to accumulated heat units. In warmer Kharif plantings, hybrids like MX-5075 and MX-9075 mature in approximately 120–125 days, whereas cooler Rabi conditions extend grain filling to 130–165 days depending on the region. Longer Rabi grain-filling periods often support heavier test weights when moisture is managed properly.',
      },
      {
        heading: 'Protecting Pollination and Tip Filling',
        body: 'Moisture stress during tasseling and silking is the primary cause of incomplete tip filling on maize cobs. Maintaining even soil moisture from knee-high growth through silking helps uniform hybrids achieve their full grain set—supporting the 85–87% shelling potential seen in MX-5075 and full golden kernel tip filling in Sweetking F1 sweet corn.',
      },
      {
        heading: 'Standability Through Balanced Nutrition',
        body: 'Strong stem standability—such as the medium-height architecture of MX-9075—works best when nitrogen applications are split sensibly and potash is not neglected, keeping stalks firm through late-season winds.',
      },
    ],
    keyTakeaways: [
      'Avoid moisture deficit during tasseling and silking to preserve complete cob tip filling.',
      'Plan harvest timelines around regional temperature differences between Kharif (120–125 days) and Rabi (130–165 days).',
      'Harvest sweet corn such as Sweetking promptly at its 80–85 day prime milk stage to retain 15–16% TSS sweetness.',
    ],
  },
  {
    id: 'art-vegetable-virus-resilience',
    slug: 'managing-viral-pressure-hybrid-tomato-bhendi',
    title: 'Field Hygiene and Tolerant Hybrids for Managing Viral Pressure in Vegetables',
    category: 'Crop Management',
    cropTag: 'Vegetables',
    publishedAt: '2026-08-19',
    readTime: '5 min read',
    excerpt:
      'Combining virus-tolerant F1 hybrids in Tomato (TYLCV) and Bhendi (YVMV & OLCV) with clean nursery management to safeguard commercial harvests.',
    coverImage: MEDIA_ASSETS.cropVegetables,
    author: 'Riventa Agronomy Desk',
    sections: [
      {
        heading: 'Genetics as the First Layer of Protection',
        body: 'Whitefly-transmitted viruses such as Tomato Yellow Leaf Curl Virus (TYLCV) in tomato and Yellow Vein Mosaic Virus (YVMV) or Okra Leaf Curl Virus (OLCV) in bhendi can drastically reduce marketable yield. Selecting tolerant hybrids—such as Indradev R-559 in tomato, and Supreme, Sunny Gold, or Shakti-55 in bhendi—provides essential built-in field resilience.',
      },
      {
        heading: 'Protected Nursery Raising and Early Scouting',
        body: 'Even tolerant hybrids perform best when seedlings start clean. Raising tomato seedlings under insect-proof 40-mesh nylon netting, removing weed hosts around field bunds, and monitoring early sucking pest buildup during the first 35 days significantly lowers viral inoculum pressure.',
      },
      {
        heading: 'Timely Picking for Transport & Market Value',
        body: 'Harvesting at the recommended stage preserves fruit firmness and consumer preference—from 40–50 day first pickings in tender bhendi to firm 90–100 g long-distance transport tomatoes like Vajra-997.',
      },
    ],
    keyTakeaways: [
      'Pair virus-tolerant hybrids (Indradev R-559, Supreme, Sunny Gold, Jumbostar) with clean insect-protected nurseries.',
      'Keep field borders clear of alternate weed hosts before sowing or transplanting.',
      'Follow timely picking intervals so vines and plants maintain continuous fruiting vigor.',
    ],
  },
  {
    id: 'art-multicut-fodder',
    slug: 'multicut-fodder-cutting-schedule-low-hcn',
    title: 'Multi-Cut Fodder Scheduling: Maximizing Green Biomass and Safe Livestock Nutrition',
    category: 'Seasonal Insights',
    cropTag: 'Fodder',
    publishedAt: '2026-07-11',
    readTime: '4 min read',
    excerpt:
      'Key harvest timing and stubble height practices for multi-cut SSG (Feedking) and Fodder Bajra (Feedmax) to keep dairy rations succulent, digestible, and low in HCN.',
    coverImage: MEDIA_ASSETS.cropFodder,
    author: 'Riventa Agronomy Desk',
    sections: [
      {
        heading: 'Why First-Cut Timing Matters',
        body: 'Multi-cut fodder hybrids are bred to deliver steady green forage across multiple cycles. Feedking SSG reaches its first cutting in 35 days with 4–8 productive green tillers, while Feedmax Hybrid Fodder Bajra reaches first cutting at 45 days with high-protein tender foliage. Respecting recommended first-cut timing ensures optimal palatability and safe forage quality.',
      },
      {
        heading: 'Low HCN Genetics and Moisture Awareness',
        body: 'Both Feedking and Feedmax are selected for low hydrocyanic acid (HCN) levels. As sound dairy agronomy practice across all sorghum and bajra fodders, avoid harvesting severely drought-stressed young shoots and provide light irrigation prior to cutting during peak summer heat.',
      },
      {
        heading: 'Stubble Height for Fast Regrowth',
        body: 'Leaving 8–10 cm of clean stubble above ground level at each cut protects growing points and accelerates regeneration, helping Feedking achieve strong seasonal biomass output (190–200 mt/ha average fodder yield under good management).',
      },
    ],
    keyTakeaways: [
      'Schedule first cutting around 35 days for Feedking SSG and 45 days for Feedmax Fodder Bajra.',
      'Maintain 8–10 cm stubble height during harvesting to encourage rapid multi-tiller regrowth.',
      'Combine low-HCN hybrid genetics with steady irrigation before harvest for safe, digestible dairy forage.',
    ],
  },
  {
    id: 'art-seed-quality-verification',
    slug: 'four-checks-before-sowing-certified-seed-packs',
    title: 'Four Practical Seed Quality Checks Every Farmer Should Make Before Sowing',
    category: 'Farmer Awareness',
    cropTag: 'All Crops',
    publishedAt: '2026-06-05',
    readTime: '3 min read',
    excerpt:
      'Simple, reliable steps for inspecting seed packaging, storing opened packs, and verifying uniform germination prior to field planting.',
    coverImage: MEDIA_ASSETS.farmerPortrait,
    author: 'Riventa Quality Assurance Team',
    sections: [
      {
        heading: '1. Inspect Original Sealed Packaging',
        body: 'Always purchase seeds in intact, tamper-free branded packs from authorized agricultural dealers. Check that the variety name, crop classification, net weight, and lot labeling printed on the pouch are clear and legible.',
      },
      {
        heading: '2. Store Away from Heat and Humidity',
        body: 'Seed viability declines rapidly when exposed to damp floors or direct afternoon heat. Keep unopened packs on raised wooden pallets or dry shelves in a cool, ventilated space until the day of sowing.',
      },
      {
        heading: '3. Match Seed Rate to Sowing Method',
        body: 'Hybrid paddy (such as 3 kg packs of RS-45 or RS-95) requires significantly lower seed rates per acre than traditional open-pollinated varieties because of higher productive tillering. Confirm recommended spacing with your local dealer or agricultural officer.',
      },
    ],
    keyTakeaways: [
      'Verify genuine sealed Riventa Seeds packaging and retain your dealer purchase bill.',
      'Store seeds in a cool, dry place off the floor before planting.',
      'Prepare a fine, leveled seedbed or nursery to protect uniform germination.',
    ],
  },
];
