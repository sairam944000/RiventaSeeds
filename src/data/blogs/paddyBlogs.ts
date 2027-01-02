import { MEDIA_ASSETS } from '../company.ts';
import { VERIFIED_REFS } from '../verifiedReferences.ts';
import type { KnowledgeArticle } from '../articles.ts';

export const PADDY_BLOGS: KnowledgeArticle[] = [
  {
    id: 'blog-paddy-01',
    slug: 'direct-seeded-rice-dsr-water-saving-guide-india',
    title: 'Direct Seeded Rice (DSR) in India: Cutting Irrigation Water Use by Up to 40%',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-12-29',
    readTime: '6 min read',
    excerpt:
      'Why progressive rice farmers are replacing labour-heavy puddled transplanting with Direct Seeded Rice (DSR), and how short- to medium-duration Riventa varieties fit the transition.',
    coverImage: MEDIA_ASSETS.heroPaddyDawn,
    author: 'Dr. Raghavendra Rao · Riventa Agronomy Desk',
    keywords: [
      'direct seeded rice DSR India',
      'water saving paddy cultivation',
      'ICAR IIRR DSR guidelines',
      'Riventa paddy seeds DSR',
    ],
    relatedProductSlugs: ['express-100', 'rnr-15048', 'rs-45'],
    sections: [
      {
        heading: 'Why Puddled Transplanting Is Becoming Harder to Sustain',
        body: 'Ask any rice farmer in Telangana, Punjab, Andhra Pradesh, or eastern Uttar Pradesh what stresses their budget most in June and July, and two answers come up immediately: transplanter labour shortages and falling borewell discharge. According to ICAR–Indian Institute of Rice Research (ICAR-IIRR), shifting from conventional puddled transplanting to Direct Seeded Rice (DSR) can save up to 40% of irrigation water while sharply reducing nursery and manual transplanting costs.',
      },
      {
        heading: 'Getting Laser Land Levelling and Weed Control Right',
        body: 'DSR succeeds or fails in the first 30 days. Without standing water to suppress grasses, uneven fields suffer patchy germination and aggressive weed flushes. Laser-levelling the plot before pre-sowing irrigation, drilling seed cleanly at 2–3 cm depth with a rice seed drill, and following integrated weed management recommended by local agricultural universities keeps early competition firmly under control.',
      },
      {
        heading: 'Selecting Vigorous Varieties Built for Rapid Canopy Closure',
        body: 'In direct-seeded plots, rapid seedling emergence and early tillering help shade out weeds naturally. Short-duration Express-100 (100–115 days) and medium-duration lines such as RNR-15048 and KrynoveX RS-45 (120–125 days) combine uniform germination with vigorous early canopy growth, letting farmers harvest earlier and conserve soil moisture for the following Rabi crop.',
      },
    ],
    keyTakeaways: [
      'DSR can reduce irrigation water demand by up to 40% compared with continuously flooded puddled rice (ICAR-IIRR).',
      'Laser land levelling and timely pre-emergence weed control are non-negotiable in direct-seeded fields.',
      'Pair DSR with fast-establishing varieties like Riventa Express-100 or KrynoveX RS-45 for early canopy closure.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.faoIrrigation],
  },
  {
    id: 'blog-paddy-02',
    slug: 'system-of-rice-intensification-sri-young-seedling-guide',
    title: 'System of Rice Intensification (SRI): Why 8–12 Day Seedlings Outperform Overgrown Nurseries',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'How transplanting single young seedlings at 25 × 25 cm square spacing unlocks deeper roots and heavier panicles—especially with KrynoveX hybrid paddy.',
    coverImage: MEDIA_ASSETS.botanicalPaddy,
    author: 'Riventa Field Extension Team',
    keywords: [
      'SRI paddy cultivation method',
      '8 to 12 day paddy seedlings',
      'hybrid paddy spacing India',
      'KrynoveX RS-45 SRI',
    ],
    relatedProductSlugs: ['rs-45', 'rs-95', 'rajput-913'],
    sections: [
      {
        heading: 'The Hidden Cost of Transplanting 35-Day Seedlings',
        body: 'Many growers still wait until nursery seedlings grow tall and thick before pulling them for transplanting. Yet physiological research shared by ICAR-IIRR shows that older seedlings lose their early phyllochron tillering cycles inside the nursery bed itself. Transplanting single, healthy 8–12 day seedlings gently with soil intact around the roots preserves full tillering potential right inside the main field.',
      },
      {
        heading: 'Square Spacing and Conoweeder Aeration',
        body: 'Under SRI, seedlings are placed singly in a 25 cm × 25 cm square grid rather than clumped four or five per hill. Instead of keeping water stagnated, fields are kept moist with thin intermittent irrigation, and a mechanical rotary hoe or conoweeder is pushed between rows every 10–12 days. This turns weeds into organic mulch while pushing oxygen straight to the root zone.',
      },
      {
        heading: 'Why KrynoveX Hybrid Paddy Shines Under SRI',
        body: 'Because SRI uses far less seed per acre, investing in high-vigor F1 hybrid genetics pays off quickly. KrynoveX hybrids such as RS-45, Rajput-913, and RS-95 naturally produce sturdy, high-tillering hills that fill wide square spacing efficiently while resisting lodging when heavy panicles mature.',
      },
    ],
    keyTakeaways: [
      'Transplant single 8–12 day seedlings at shallow depth within 30 minutes of lifting from the nursery (ICAR-IIRR).',
      'Run a conoweeder in both directions across 25 × 25 cm rows to aerate roots and incorporate weeds.',
      'Combine SRI spacing with KrynoveX hybrid paddy (RS-45 or RS-95) to reduce seed rate per acre.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.icarIiss],
  },
  {
    id: 'blog-paddy-03',
    slug: 'express-100-short-duration-paddy-tight-water-windows',
    title: 'How 100–115 Day Paddy Protects Farm Income When Canal Water Arrives Late',
    category: 'Seed Selection',
    cropTag: 'Paddy',
    publishedAt: '2026-12-25',
    readTime: '5 min read',
    excerpt:
      'When reservoirs fill late or borewells weaken in October, short-medium duration Express-100 helps farmers harvest clean grain before terminal drought strikes.',
    coverImage: MEDIA_ASSETS.heroPaddyDawn,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'Express-100 paddy seeds',
      '100 day paddy variety India',
      'short duration paddy seeds',
      'late monsoon rice variety',
    ],
    relatedProductSlugs: ['express-100', 'rnr-15048', 'garuda'],
    sections: [
      {
        heading: 'The Risk of Stretching Long-Duration Rice in Deficit Years',
        body: 'Across rainfed tanks and tail-end canal commands, a two-week delay in monsoon onset can push a 145-day rice variety straight into November water cutoffs. When paddy runs short of moisture during panicle emergence and milking, grains turn chaffy and head rice recovery plunges at the mill.',
      },
      {
        heading: 'Building a Safety Buffer with Express-100',
        body: 'Riventa Express-100 is an improved commercial paddy bred for a tight 100–115 day maturity window. Packed in 10 kg pouches with high germination and strong plant standability, it lets farmers complete grain filling while soil moisture and canal flows remain dependable—and frees the plot early enough for timely Rabi pulses, maize, or vegetables.',
      },
      {
        heading: 'Managing Short-Duration Rice Without Missing Fertilizer Windows',
        body: 'Because short-duration paddy enters panicle initiation sooner than 140-day crops, fertilizer timing must move earlier too. Apply the full basal phosphorus and potassium dose at puddling and complete nitrogen top-dressings before active panicle initiation so the crop channels energy into filled grains instead of late unproductive tillers.',
      },
    ],
    keyTakeaways: [
      'Match maturity duration to realistic water availability rather than last year’s best-case rainfall.',
      'Riventa Express-100 (100–115 days) reduces late-season drought risk and opens earlier Rabi sowing windows.',
      'Complete nitrogen splits earlier in short-duration paddy to avoid delayed, uneven maturity.',
    ],
    references: [VERIFIED_REFS.icarCrida, VERIFIED_REFS.icarIirr],
  },
  {
    id: 'blog-paddy-04',
    slug: 'rice-neck-blast-vs-leaf-blast-scouting-icar-protocol',
    title: 'Leaf Blast vs. Neck Blast in Paddy: Early Field Scouting and Preventive Steps',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-12-23',
    readTime: '6 min read',
    excerpt:
      'Learn how to spot diamond-shaped leaf lesions early, avoid nitrogen triggers, and pair ICAR-NRRI sanitation practices with blast-resistant Riventa paddy varieties.',
    coverImage: MEDIA_ASSETS.botanicalPaddy,
    author: 'Dr. Raghavendra Rao · Riventa Agronomy Desk',
    keywords: [
      'rice neck blast control India',
      'Magnaporthe oryzae paddy',
      'blast resistant paddy seeds',
      'ICAR NRRI blast advisory',
    ],
    relatedProductSlugs: ['rnr-15048', 'garuda', 'express-100'],
    sections: [
      {
        heading: 'Why Neck Blast Hurts Yields Far More Than Early Leaf Spots',
        body: 'Farmers often brush off a few spindle-shaped grey spots on lower paddy leaves during vegetative growth. Yet the same fungus, Magnaporthe oryzae, becomes devastating when cool nights and heavy morning dew coincide with panicle emergence. Once infection girdles the panicle neck, sap flow cuts off and the entire earhead turns white and chaffy.',
      },
      {
        heading: 'Preventive Steps Validated by ICAR–NRRI',
        body: 'ICAR–National Rice Research Institute (ICAR-NRRI) emphasizes prevention before fungicides ever enter the sprayer: deep summer ploughing to bury infected stubble, clearing grassy weeds on bunds that harbor spores, avoiding excessive urea doses that create soft lush leaves, and treating seed prior to nursery sowing with recommended Carbendazim 50% WP (2 g/kg) or bio-agents like Pseudomonas fluorescens or Trichoderma viride.',
      },
      {
        heading: 'Start with Genetic Blast Resistance in Endemic Pockets',
        body: 'In cool-night Rabi tracts and late Kharif plantings, starting with documented blast-resistant genetics cuts risk dramatically. Riventa’s RNR-15048 and Garuda (both 120–125 days) are specifically valued for documented blast resistance alongside late-sowing adaptability.',
      },
    ],
    keyTakeaways: [
      'Scout lower leaves weekly after cloudy, dewy nights and act at Economic Threshold Levels (ICAR-NRRI).',
      'Never over-apply urea during active tillering; excess nitrogen makes leaf tissue vulnerable to blast.',
      'Choose blast-resistant Riventa RNR-15048 or Garuda in endemic rice belts and late plantings.',
    ],
    references: [VERIFIED_REFS.icarNrri, VERIFIED_REFS.pjtsau],
  },
  {
    id: 'blog-paddy-05',
    slug: 'long-duration-fine-grain-paddy-canal-irrigated-belts',
    title: 'Maximizing Milling Recovery in Long-Duration Fine-Grain Paddy (130–145 Days)',
    category: 'Seed Selection',
    cropTag: 'Paddy',
    publishedAt: '2026-12-20',
    readTime: '5 min read',
    excerpt:
      'In assured canal commands, long-duration fine-grain varieties like Legend, Legend Gold R-75, Sultan R-95, and Royal Gold R-109 reward patient management with premium grain price.',
    coverImage: MEDIA_ASSETS.heroPaddyDawn,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'fine grain paddy varieties India',
      'Legend Gold R-75 paddy',
      'Royal Gold R-109 paddy',
      'head rice milling recovery',
    ],
    relatedProductSlugs: ['legend', 'legend-gold-r75', 'sultan-r95', 'royal-gold-r109'],
    sections: [
      {
        heading: 'Why Millers Pay More for Whole, Translucent Kernels',
        body: 'Two farmers can harvest the exact same bag count per acre yet earn noticeably different prices at the mandi. Rice millers inspect broken percentage, chalkiness, and moisture uniformity closely. Long-duration fine-grain varieties have extra days to pack starch cleanly into every kernel—provided water and potassium stay steady through ripening.',
      },
      {
        heading: 'Matching Riventa Long-Duration Lines to Canal Schedules',
        body: 'Where canal releases stay reliable through October and November, Riventa’s Legend (130–135 days), Legend Gold R-75 (130–135 days), Sultan R-95 (130–135 days), and Royal Gold R-109 (135–145 days) give growers strong panicle length and consumer-preferred cooking quality.',
      },
      {
        heading: 'The 10-Day Pre-Harvest Drainage Rule',
        body: 'Keeping water standing right up to harvest delays uniform ripening and encourages grain sun-cracking during drying. Drain the plot 10–12 days before physiological maturity, harvest when roughly 80–85% of panicles turn golden straw-colored, and shade-dry slowly to the 13% moisture benchmark recommended under Indian seed and grain standards.',
      },
    ],
    keyTakeaways: [
      'Reserve 130–145 day fine-grain varieties for assured irrigation zones.',
      'Drain fields 10–12 days before harvest to support uniform grain hardening and minimal breakage.',
      'Avoid drying freshly threshed paddy on scorching concrete midday to prevent hairline kernel cracks.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.daFw],
  },
  {
    id: 'blog-paddy-06',
    slug: 'improved-paddy-vs-hybrid-paddy-choosing-right-seed-acre',
    title: 'Improved Paddy vs. F1 Hybrid Paddy: An Honest Acre-by-Acre Comparison for Farmers',
    category: 'Seed Selection',
    cropTag: 'Paddy',
    publishedAt: '2026-12-16',
    readTime: '6 min read',
    excerpt:
      'Should you sow 10 kg pouches of improved paddy or 3 kg packs of KrynoveX F1 hybrid paddy? Compare seed rate, tillering vigor, market preference, and input needs.',
    coverImage: MEDIA_ASSETS.researchTrials,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'improved paddy vs hybrid paddy',
      'KrynoveX hybrid paddy benefits',
      'hybrid rice seed rate per acre',
      'Riventa paddy seed selection',
    ],
    relatedProductSlugs: ['rs-45', 'rs-95', 'rnr-15048', 'express-100'],
    sections: [
      {
        heading: 'Understanding Seed Rate Economics First',
        body: 'At first glance, a bag of F1 hybrid paddy costs more per kilogram than an improved open-pollinated variety. Look closer at seed rate per acre, though: because hybrid rice seedlings tiller aggressively, farmers typically sow just 6 kg per acre (two 3 kg packs of KrynoveX RS-45 or RS-95) compared with 20–25 kg per acre for conventional varieties.',
      },
      {
        heading: 'When Improved Paddy Is the Smarter Pick',
        body: 'If your local procurement centre or rice mill specifically pays a premium for short-slender Telangana Sona or fine cooking rice, Riventa’s improved lines—RNR-15048, Legend Gold R-75, Swaraj, Tejas-575, or Express-100—align directly with regional trade standards and familiar crop management.',
      },
      {
        heading: 'When KrynoveX Hybrid Paddy Delivers Higher Returns',
        body: 'Where yield tonnage, vigorous early stand establishment, and strong culm standability under intensive management are the primary goals, KrynoveX hybrids (RS-45, Rajput-913, RS-95, and Vajra-493) bring hybrid vigor (heterosis) across both Kharif and Rabi seasons. Just remember: never save grain from an F1 hybrid crop as seed for the next season, because F2 segregation lowers uniformity.',
      },
    ],
    keyTakeaways: [
      'Compare total seed cost per acre—not per kilogram—because hybrid paddy needs far lower seed rates.',
      'Choose improved varieties like RNR-15048 or Legend Gold R-75 for fine-grain trade premiums.',
      'Choose KrynoveX F1 hybrids (RS-45, RS-95, Vajra-493) for vigorous tillering and high-output commercial fields.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.faoSeeds],
  },
  {
    id: 'blog-paddy-07',
    slug: 'zinc-deficiency-khaira-disease-paddy-identification-fix',
    title: 'Spotting Zinc Deficiency (Khaira) in Paddy Early Before Tillering Stalls',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-12-13',
    readTime: '4 min read',
    excerpt:
      'Rusty-brown blotches 2–3 weeks after transplanting are often mistaken for fungal disease. Here is how to recognize zinc deficiency and correct it cleanly.',
    coverImage: MEDIA_ASSETS.botanicalPaddy,
    author: 'Riventa Field Extension Team',
    keywords: [
      'zinc deficiency in paddy khaira',
      'paddy rusty brown leaves fix',
      'ICAR IISS micronutrient rice',
      'rice tillering zinc sulfate',
    ],
    relatedProductSlugs: ['swaraj', 'tejas-575', 'rs-45'],
    sections: [
      {
        heading: 'Why Flooded Calcareous and High-pH Soils Lock Up Zinc',
        body: 'Two to three weeks after transplanting, many paddy plots develop patchy, stunted yellow-green zones speckled with dusty reddish-brown spots. Growers frequently spray expensive fungicides thinking it is brown spot, only to see zero recovery. Soil science research from ICAR–Indian Institute of Soil Science (ICAR-IISS) highlights zinc as one of the most widespread micronutrient deficiencies in continuously flooded Indian rice soils, particularly where soil pH exceeds 7.5.',
      },
      {
        heading: 'Correcting Deficiency Through Soil Test & Foliar Backup',
        body: 'The most reliable approach starts with a Soil Health Card test before puddling. Where soil zinc is low, basal application of zinc sulfate (kept separate from phosphatic fertilizers to prevent chemical tie-up) restores root uptake early. If deficiency patches still appear after transplanting, a timely foliar spray of 0.5% zinc sulfate neutralized with 0.25% slaked lime helps plants bounce back quickly.',
      },
      {
        heading: 'Protecting Genetic Yield Potential of High-Tillering Lines',
        body: 'High-tillering improved and hybrid varieties—such as Riventa Swaraj, Tejas-575, and KrynoveX RS-45—depend on unrestricted early vegetative vigor to build productive ear-bearing tillers. Addressing zinc early ensures every hill realizes its full genetic capacity.',
      },
    ],
    keyTakeaways: [
      'Check for stunted hills with dusty brown leaf blotches 15–25 days after transplanting before spraying fungicides.',
      'Never mix zinc sulfate directly with DAP or SSP during basal application; apply separately.',
      'Use your Soil Health Card every two years to track zinc and organic carbon trends (DA&FW).',
    ],
    references: [VERIFIED_REFS.icarIiss, VERIFIED_REFS.soilHealthCard],
  },
  {
    id: 'blog-paddy-08',
    slug: 'alternate-wetting-and-drying-awd-paddy-irrigation',
    title: 'Alternate Wetting and Drying (AWD) in Paddy: Stronger Roots with Less Diesel & Power',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-12-08',
    readTime: '5 min read',
    excerpt:
      'Continuous 5 cm flooding wastes water and weakens roots. Discover how safe AWD irrigation saves pumping cycles without sacrificing paddy yield.',
    coverImage: MEDIA_ASSETS.heroPaddyDawn,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'alternate wetting drying rice AWD',
      'paddy irrigation water management',
      'save borewell water paddy',
      'rice flowering irrigation critical stage',
    ],
    relatedProductSlugs: ['express-100', 'rnr-15048', 'vajra-493'],
    sections: [
      {
        heading: 'Breaking the Myth That Paddy Needs Deep Standing Water Every Day',
        body: 'Rice tolerates flooded soil, but it does not require deep standing water from transplanting to harvest. Letting surface water recede naturally until the water table drops roughly 15 cm below the soil surface—easily monitored with a simple perforated PVC field water tube—then re-irrigating to a shallow 3–5 cm film promotes stronger, deeper white roots and cuts seepage losses dramatically.',
      },
      {
        heading: 'The One Stage Where You Must Never Dry the Field',
        body: 'Safe AWD has one strict rule backed by ICAR-IIRR and FAO water guidelines: keep a thin, continuous film of standing water from one week before flowering through complete grain filling. Moisture deficit during booting and anthesis causes spikelet sterility and unfilled chaffy grains.',
      },
      {
        heading: 'Pairing AWD with Sturdy-Culm Riventa Varieties',
        body: 'Because intermittent aeration strengthens root anchorage, AWD pairs especially well with vigorous varieties like Riventa Express-100, RNR-15048, and KrynoveX Vajra-493—lowering lodging risk during late-season monsoon gusts.',
      },
    ],
    keyTakeaways: [
      'Use a simple perforated PVC pipe in the field to trigger irrigation only when subsurface water drops 15 cm.',
      'Maintain continuous shallow water strictly during flowering and early grain filling.',
      'Better root aeration under AWD strengthens culm anchorage and reduces unnecessary pumping.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.faoIrrigation],
  },
  {
    id: 'blog-paddy-09',
    slug: 'paddy-nursery-bed-preparation-uniform-seedling-vigor',
    title: 'How Clean Paddy Nursery Management Sets Up 30% Better Transplanting Stand',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-12-01',
    readTime: '5 min read',
    excerpt:
      'Thick, crowded nurseries create weak yellow seedlings prone to stem rot and transplanting shock. Follow this step-by-step nursery checklist for improved and hybrid paddy.',
    coverImage: MEDIA_ASSETS.seedLab,
    author: 'Riventa Field Extension Team',
    keywords: [
      'paddy nursery bed preparation',
      'hybrid rice nursery seed rate',
      'uniform paddy seedling vigor',
      'Riventa paddy nursery tips',
    ],
    relatedProductSlugs: ['rs-45', 'rajput-913', 'legend-gold-r75'],
    sections: [
      {
        heading: 'Give Seedlings Room to Breathe in the Nursery',
        body: 'One of the easiest mistakes in rice farming happens on day one: broadcasting too much seed onto a small corner bed. Overcrowded seedlings stretch upward with thin stems and tangled roots that snap during pulling. For KrynoveX hybrid paddy (RS-45, Rajput-913, RS-95, Vajra-493), thin sparse sowing on raised 1.25 m wide beds with drainage channels around the perimeter produces thick, vigorous, single-tiller seedlings ready in 21–25 days.',
      },
      {
        heading: 'Pre-Soaking, Seed Treatment, and Sprouting',
        body: 'Soak clean seeds from sealed Riventa pouches in fresh water for 12–24 hours, drain cleanly, and incubate under moist gunny sacks in the shade until the white radicle just peeks out (sprouting). As advised by ICAR-NRRI, treating seed with recommended bio-agents or fungicide protects tender sprouts against seed-borne fungal blight.',
      },
      {
        heading: 'Hardening Seedlings Before Pulling',
        body: 'Avoid dumping heavy urea on the nursery right before transplanting, as overly succulent shoots attract thrips and suffer transplant shock. Lightly moisten the bed the evening before pulling so roots slide out cleanly without tearing.',
      },
    ],
    keyTakeaways: [
      'Prepare raised, well-drained nursery beds with sparse, even seed distribution—especially for F1 hybrids.',
      'Pre-soak and incubate seeds just until sprouting before broadcasting onto puddled beds.',
      'Pull seedlings gently after moistening the bed and transplant within the same day.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.icarNrri],
  },
  {
    id: 'blog-paddy-10',
    slug: 'garuda-and-swaraj-medium-duration-paddy-kharif-reliability',
    title: 'Swaraj, Tejas-575, and Garuda: Picking the Right 120–125 Day Improved Paddy',
    category: 'Seed Selection',
    cropTag: 'Paddy',
    publishedAt: '2026-11-28',
    readTime: '5 min read',
    excerpt:
      'Not all medium-duration rice behaves the same in the field. Compare Riventa’s 120–125 day improved paddy options to match local disease pressure and grain markets.',
    coverImage: MEDIA_ASSETS.heroPaddyDawn,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'Garuda paddy variety',
      'Swaraj paddy seeds',
      'Tejas 575 paddy',
      '120 to 125 day paddy India',
    ],
    relatedProductSlugs: ['garuda', 'swaraj', 'tejas-575', 'rnr-15048'],
    sections: [
      {
        heading: 'Why 120–125 Days Is India’s Most Versatile Rice Maturity Bracket',
        body: 'Medium-duration paddy strikes a practical sweet spot across southern, central, and eastern India. It matures quickly enough to dodge late-November cold snaps and declining water levels, yet spends enough days in grain filling to deliver solid test weight and clean milling quality.',
      },
      {
        heading: 'Matching Riventa Medium-Duration Varieties to Your Field',
        body: 'Within the 120–125 day bracket, Riventa Seeds offers four distinct improved varieties: Garuda (valued for profuse tillering, documented blast resistance, and late-sowing adaptability), RNR-15048 (short-slender low-GI fine grain with blast resistance), Swaraj (dependable medium-duration commercial performance), and Tejas-575 (adaptable medium-duration paddy suited for main Kharif belts).',
      },
      {
        heading: 'Checking Local Mandi Preferences Before Booking Seed',
        body: 'Before finalizing your seed order in May or November, speak with two nearby millers or authorized Riventa dealers about grain-length demand in your district. Aligning variety selection with both field agronomy and buyer preference ensures faster post-harvest sale.',
      },
    ],
    keyTakeaways: [
      '120–125 day paddy balances solid yield potential with lower late-season water risk.',
      'Select Garuda or RNR-15048 when late transplanting or blast pressure is expected.',
      'Confirm grain type demand with local buyers alongside authorized Riventa dealer guidance.',
    ],
    references: [VERIFIED_REFS.pjtsau, VERIFIED_REFS.icarIirr],
  },
  {
    id: 'blog-paddy-11',
    slug: 'preventing-paddy-lodging-potash-water-balance',
    title: 'Preventing Paddy Lodging Before Harvest: Potash, Spacing, and Culm Strength',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-11-22',
    readTime: '4 min read',
    excerpt:
      'Nothing hurts more than watching a heavy rice crop flatten after one October cyclone. Use balanced potash nutrition and sturdy-stem Riventa genetics to keep panicles upright.',
    coverImage: MEDIA_ASSETS.botanicalPaddy,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'prevent paddy lodging India',
      'potash fertilizer rice stem strength',
      'lodging resistant hybrid paddy',
      'KrynoveX RS-95 standability',
    ],
    relatedProductSlugs: ['rs-95', 'vajra-493', 'rs-45', 'express-100'],
    sections: [
      {
        heading: 'Why Heavy Panicles Fall Over When Nitrogen Outpaces Potash',
        body: 'Lodging rarely happens because of wind alone. When crops receive high doses of urea without adequate potassium (MOP), lower stem internodes elongate rapidly with thin cell walls. Once panicles fill with grain and an October thunderstorm hits, those hollow stems buckle—causing sprouting in wet soil, rat damage, and slow combine harvesting.',
      },
      {
        heading: 'Split Potash Application for Stiffer Straw',
        body: 'ICAR-IISS and rice agronomy stations consistently recommend balancing nitrogen with potash—applying half of the recommended MOP as basal at puddling and the remaining half at panicle initiation. Potassium thickens culm walls, regulates water movement, and visibly improves grain weight.',
      },
      {
        heading: 'Start with Sturdy-Culm Hybrids and Avoid Over-Dense Hills',
        body: 'Genetic straw strength provides the foundation. KrynoveX hybrid paddy varieties such as RS-45, RS-95, Rajput-913, and Vajra-493—as well as Riventa Express-100—are selected for strong culm standability. Pair them with clean row spacing so sunlight reaches the base of every stem.',
      },
    ],
    keyTakeaways: [
      'Split potassium (MOP) between basal puddling and panicle initiation to build rigid lower stems.',
      'Avoid late heavy nitrogen top-dressings after panicle initiation.',
      'Select sturdy-culm Riventa lines (RS-45, RS-95, Vajra-493, Express-100) in coastal and cyclonic belts.',
    ],
    references: [VERIFIED_REFS.icarIiss, VERIFIED_REFS.icarIirr],
  },
  {
    id: 'blog-paddy-12',
    slug: 'rabi-summer-paddy-telangana-andhra-pradesh-guide',
    title: 'Rabi (Yasangi) Paddy Planning in Telangana & Andhra Pradesh: Cold Nurseries & Variety Choice',
    category: 'Seasonal Insights',
    cropTag: 'Paddy',
    publishedAt: '2026-11-18',
    readTime: '5 min read',
    excerpt:
      'Managing cool December nurseries, avoiding April heat sterility, and selecting dependable Rabi paddy lines such as Express-100, RNR-15048, and KrynoveX RS-45.',
    coverImage: MEDIA_ASSETS.heroPaddyDawn,
    author: 'Riventa Field Extension Team',
    keywords: [
      'Rabi Yasangi paddy Telangana',
      'cold nursery management paddy',
      'Rabi hybrid paddy RS-45',
      'Andhra Pradesh Rabi rice seeds',
    ],
    relatedProductSlugs: ['express-100', 'rnr-15048', 'rs-45', 'rajput-913'],
    sections: [
      {
        heading: 'Protecting Young Seedlings from December–January Cold Nights',
        body: 'In Telangana’s Yasangi and Andhra Pradesh’s Rabi rice cycles, night temperatures dropping below 12–14°C slow germination and turn nursery tips yellow. Keeping a thin evening film of fresh borewell water in the nursery bed overnight—and draining it out the next morning once sunlight warms the soil—acts as a simple thermal blanket that protects seedling vigor.',
      },
      {
        heading: 'Beating Late-April Heat at Flowering',
        body: 'Delays in December sowing push panicle emergence straight into 40°C+ April heatwaves, causing spikelet sterility and chalky grains. Choosing short- to medium-duration varieties such as Riventa Express-100 (100–115 days), RNR-15048 (120–125 days), or KrynoveX RS-45 and Rajput-913 (125–130 days in Rabi) helps crops complete flowering while temperatures stay moderate.',
      },
      {
        heading: 'Watching IMD Agromet Bulletins for Unseasonal Hail',
        body: 'March and April thunderstorms can knock down ripe crops unexpectedly. Checking weekly district IMD Agromet advisories lets farmers plan pre-harvest drainage and combine booking ahead of local squalls.',
      },
    ],
    keyTakeaways: [
      'Flood nursery beds lightly at night during cold spells and drain in the morning to protect seedling vigor.',
      'Target short- to medium-duration varieties (Express-100, RNR-15048, RS-45) to finish flowering before peak April heat.',
      'Follow weekly IMD Agromet advisories before scheduling harvest.',
    ],
    references: [VERIFIED_REFS.pjtsau, VERIFIED_REFS.imdAgromet],
  },
  {
    id: 'blog-paddy-13',
    slug: 'paddy-seed-treatment-bioagents-fungicides-guide',
    title: 'Why 10 Minutes of Paddy Seed Treatment Saves Weeks of Nursery Disease',
    category: 'Farmer Awareness',
    cropTag: 'Paddy',
    publishedAt: '2026-11-10',
    readTime: '4 min read',
    excerpt:
      'A practical guide to ICAR-NRRI recommended paddy seed treatment using Trichoderma, Pseudomonas, or Carbendazim to protect germination and seedling health.',
    coverImage: MEDIA_ASSETS.seedLab,
    author: 'Riventa Quality Assurance Team',
    keywords: [
      'paddy seed treatment India',
      'Pseudomonas fluorescens rice seed',
      'Trichoderma viride paddy nursery',
      'ICAR NRRI seed treatment',
    ],
    relatedProductSlugs: ['rnr-15048', 'legend', 'express-100'],
    sections: [
      {
        heading: 'Stopping Seed-Borne Pathogens at the Starting Line',
        body: 'Many destructive rice diseases—including blast, brown spot, and foot rot—can ride invisibly on seed coats or attack emerging roots in warm puddled nurseries. Treating seed before soaking costs a tiny fraction of a single foliar fungicide spray while guarding every seedling during its most fragile three weeks.',
      },
      {
        heading: 'ICAR-NRRI Verified Treatment Options',
        body: 'ICAR–National Rice Research Institute guidelines outline two dependable paths: biological seed priming using Pseudomonas fluorescens or Trichoderma viride formulations, or chemical treatment with Carbendazim 50% WP at 2 g per kg of seed. Never mix chemical fungicides directly with living bio-agents in the same bucket—keep them separate so beneficial microbes stay alive.',
      },
      {
        heading: 'Starting with High-Purity Certified Seed Lots',
        body: 'Seed treatment works best on vigorous, clean seed lots that already meet Indian Minimum Seed Certification Standards (minimum 80% germination and 98% physical purity for paddy). Inspecting sealed Riventa Seeds pouches before opening ensures you start with clean, vigorous genetics.',
      },
    ],
    keyTakeaways: [
      'Treat paddy seed prior to nursery sowing to suppress early blast, brown spot, and seedling blight (ICAR-NRRI).',
      'Do not combine living bio-agents (Trichoderma/Pseudomonas) with chemical fungicides in the same slurry.',
      'Start with high-purity, sealed Riventa paddy seed lots meeting IMSCS germination benchmarks.',
    ],
    references: [VERIFIED_REFS.icarNrri, VERIFIED_REFS.daFw],
  },
  {
    id: 'blog-paddy-14',
    slug: 'green-manuring-dhaincha-sunnhemp-before-kharif-paddy',
    title: 'Green Manuring with Dhaincha Before Paddy: Rebuilding Soil Carbon & Cutting Urea Bills',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-11-05',
    readTime: '5 min read',
    excerpt:
      'Sowing a 45-day dhaincha crop ahead of Kharif transplanting adds natural nitrogen, softens hardpan clay, and boosts response to high-yielding Riventa paddy hybrids.',
    coverImage: MEDIA_ASSETS.researchTrials,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'dhaincha green manure paddy',
      'Sesbania aculeata rice soil health',
      'reduce urea cost paddy India',
      'soil organic carbon rice',
    ],
    relatedProductSlugs: ['rs-45', 'rs-95', 'legend-gold-r75'],
    sections: [
      {
        heading: 'Why Continuous Rice–Rice Fields Slowly Lose Vigor',
        body: 'Across intensively irrigated paddy belts, soil organic carbon often drops below 0.5% after years of double cropping without organic incorporation. Hardened plough pans restrict roots and force farmers to apply more urea just to hold onto past yields.',
      },
      {
        heading: 'How 45 Days of Dhaincha Transforms the Seedbed',
        body: 'Broadcasting Sesbania aculeata (dhaincha) on summer showers in late April or May and ploughing it into moist soil at 40–45 days—just before woody stems form—adds tender nitrogen-rich biomass that decomposes rapidly before transplanting. ICAR–Indian Institute of Soil Science findings show green manuring improves microbial activity, micronutrient availability, and water retention across the entire Kharif cycle.',
      },
      {
        heading: 'Unlocking Top Performance from KrynoveX Hybrids',
        body: 'High-potential F1 hybrids like KrynoveX RS-45, RS-95, and Vajra-493—as well as long-duration Legend Gold R-75—respond visibly to biologically active soils with greener canopies, fuller panicles, and stronger late-season leaf stay-green.',
      },
    ],
    keyTakeaways: [
      'Incorporate dhaincha at 40–45 days (pre-flowering) and allow 7–10 days for decomposition before transplanting.',
      'Green manuring boosts soil organic carbon and cuts basal synthetic nitrogen demand (ICAR-IISS).',
      'Active organic soils help KrynoveX hybrids and fine-grain paddy reach fuller grain filling.',
    ],
    references: [VERIFIED_REFS.icarIiss, VERIFIED_REFS.soilHealthCard],
  },
  {
    id: 'blog-paddy-15',
    slug: 'krynovex-hybrid-paddy-rs95-vajra493-long-duration-guide',
    title: 'Long-Duration KrynoveX Hybrid Paddy (RS-95 & Vajra-493): Agronomy for Maximum Panicle Fill',
    category: 'Seed Selection',
    cropTag: 'Paddy',
    publishedAt: '2026-10-29',
    readTime: '5 min read',
    excerpt:
      'A practical field roadmap for managing 130–140 day KrynoveX hybrid paddy—from nursery seed rate to split nitrogen and timely drainage.',
    coverImage: MEDIA_ASSETS.heroPaddyDawn,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'RS-95 hybrid paddy',
      'Vajra-493 hybrid paddy',
      'KrynoveX long duration rice',
      '130 to 140 day hybrid paddy',
    ],
    relatedProductSlugs: ['rs-95', 'vajra-493', 'rs-45'],
    sections: [
      {
        heading: 'Built for Assured-Irrigation High-Output Plots',
        body: 'When farmers have reliable canal or borewell irrigation across the Kharif season, long-duration hybrids capitalize on extended photosynthesis to pack heavier grain weight per panicle. Riventa’s KrynoveX RS-95 and Vajra-493 mature in 130–140 days, combining vigorous early establishment with strong culm strength and high productive tillering.',
      },
      {
        heading: 'Transplanting Single or Double Seedlings for Wide Tillering',
        body: 'Unlike conventional varieties where workers bunch four or five seedlings together, F1 hybrid paddy performs best with 1–2 vigorous 22–25 day seedlings per hill at 20 × 15 cm spacing. Giving each hill room prevents overcrowded shade and helps air move freely through the lower canopy.',
      },
      {
        heading: 'Feeding the Panicle Without Triggering Late Vegetative Flush',
        body: 'Divide nitrogen cleanly into three stages—basal at transplanting, active tillering (20–25 DAT), and panicle initiation (45–50 DAT)—paired with split potash. This fuels heavy grain filling right down to the base of every panicle.',
      },
    ],
    keyTakeaways: [
      'Transplant only 1–2 young seedlings per hill to let KrynoveX RS-95 and Vajra-493 tiller cleanly.',
      'Use three well-timed nitrogen splits plus split potash for full panicle grain filling.',
      'Reserve 130–140 day hybrids for assured water belts and drain 10–12 days pre-harvest.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.icarIiss],
  },
  {
    id: 'blog-paddy-16',
    slug: 'brown-planthopper-bph-prevention-paddy-alleyways',
    title: 'Preventing Brown Planthopper (BPH) Hopperburn in Paddy Using Simple Field Alleyways',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-10-24',
    readTime: '5 min read',
    excerpt:
      'Leaving a 30 cm alleyway every 2–3 meters lets sunlight reach the base of rice plants, slows BPH buildup, and makes scouting far easier.',
    coverImage: MEDIA_ASSETS.botanicalPaddy,
    author: 'Riventa Field Extension Team',
    keywords: [
      'brown planthopper BPH paddy control',
      'paddy alleyways BPH prevention',
      'hopperburn management India',
      'ICAR rice IPM guidelines',
    ],
    relatedProductSlugs: ['legend', 'sultan-r95', 'rs-45'],
    sections: [
      {
        heading: 'Why BPH Explodes Unnoticed at the Base of Dense Canopies',
        body: 'Brown Planthopper (Nilaparvata lugens) hides near the waterline on shaded lower rice stems. By the time circular dried patches ("hopperburn") become visible from the bund, populations are already massive. Humid stagnant water, dense canopy cover, and indiscriminate early pyrethroid sprays that wipe out friendly spiders all accelerate BPH outbreaks.',
      },
      {
        heading: 'The Zero-Cost Trick: 30 cm Alleyways Every 2–3 Meters',
        body: 'ICAR-IIRR and state agricultural universities strongly recommend forming 30 cm wide alleyways after every 2–3 meters of transplanted rows. Alleyways let breeze and sunlight reach stem bases, drop micro-humidity where hoppers breed, and give farmers clean walking paths to inspect basal stems directly instead of guessing from the border.',
      },
      {
        heading: 'Draining Standing Water When Hoppers Appear',
        body: 'If scouting reveals rising nymph counts at the stem base, drain standing water for 3–4 days immediately to disrupt the humid microclimate, avoid excess urea, and consult local agricultural extension advisories for targeted, natural-enemy-safe interventions.',
      },
    ],
    keyTakeaways: [
      'Leave 30 cm alleyways every 2–3 meters during transplanting to ventilate the lower canopy (ICAR-IIRR).',
      'Avoid unnecessary early broad-spectrum sprays that kill beneficial spiders and mirid bugs.',
      'Drain standing water temporarily if BPH counts rise near the waterline.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.icarNrri],
  },
  {
    id: 'blog-paddy-17',
    slug: 'post-harvest-paddy-moisture-drying-storage-standards',
    title: 'Post-Harvest Paddy Moisture: Why Drying to 13% Protects Both Milling Price & Seed Viability',
    category: 'Farmer Awareness',
    cropTag: 'Paddy',
    publishedAt: '2026-10-19',
    readTime: '4 min read',
    excerpt:
      'Harvesting wet grain and stacking bags immediately causes heating, yellowing, and broken rice. Follow IMSCS and FAO moisture benchmarks for higher returns.',
    coverImage: MEDIA_ASSETS.farmerPortrait,
    author: 'Riventa Quality Assurance Team',
    keywords: [
      'paddy moisture percentage harvest',
      '13 percent rice moisture standard',
      'prevent yellowing stored paddy',
      'IMSCS paddy moisture limit',
    ],
    relatedProductSlugs: ['rnr-15048', 'royal-gold-r109', 'legend'],
    sections: [
      {
        heading: 'What Happens Inside a Warm Bag of 18% Moisture Paddy',
        body: 'Freshly combined paddy often leaves the field at 18–22% moisture. If stacked tightly in gunny bags overnight without aeration, microbial respiration raises internal bag temperatures rapidly—turning fine white grains yellow, triggering musty odors, and slashing market value.',
      },
      {
        heading: 'Gentle Sun Drying to Official Benchmarks',
        body: 'Under Indian Minimum Seed Certification Standards (IMSCS), maximum safe moisture for paddy in standard porous containers is 13.0% (and 8.0% for vapour-proof packaging). FAO grain-handling guidance recommends spreading paddy in thin 3–5 cm layers on clean tarpaulins, stirring every hour, and avoiding abrupt overheating during peak afternoon sun so kernels do not develop internal stress fissures.',
      },
      {
        heading: 'Protecting Grain Quality Across Riventa Fine-Grain Lines',
        body: 'Premium fine-grain harvests such as Riventa RNR-15048, Legend Gold R-75, and Royal Gold R-109 reward patient, even drying with bright grain luster and higher whole-kernel milling output.',
      },
    ],
    keyTakeaways: [
      'Dry freshly harvested paddy promptly in thin, frequently turned layers down to ~13% moisture (IMSCS).',
      'Avoid stacking damp bags tightly overnight to prevent heat yellowing and fungal growth.',
      'Gentle, uniform drying preserves whole-grain head rice recovery in fine-grain varieties.',
    ],
    references: [VERIFIED_REFS.daFw, VERIFIED_REFS.faoSeeds],
  },
  {
    id: 'blog-paddy-18',
    slug: 'saline-alkaline-soil-paddy-management-tips',
    title: 'Managing Paddy in Slightly Saline & Alkaline Soils: Leaching, Gypsum & Vigorous Genetics',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-10-12',
    readTime: '5 min read',
    excerpt:
      'High-pH and salt-affected soils stunt young rice roots quickly. Learn practical reclamation steps from ICAR-IISS alongside vigorous seed establishment practices.',
    coverImage: MEDIA_ASSETS.researchTrials,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'saline soil paddy cultivation',
      'alkaline soil gypsum rice India',
      'high pH paddy management',
      'ICAR IISS sodic soil rice',
    ],
    relatedProductSlugs: ['swaraj', 'tejas-575', 'express-100'],
    sections: [
      {
        heading: 'Why Young Paddy Seedlings Struggle in High-pH Plots',
        body: 'In tail-end canal commands and semi-arid borewell zones, white salt crusts and pH levels above 8.2 restrict water uptake and lock up zinc and iron. Young seedlings turn pale, fail to tiller, and leave bare patches across the plot.',
      },
      {
        heading: 'Soil-Test-Guided Gypsum and Organic Matter',
        body: 'Soil Health Card testing tells you immediately whether salinity (EC) or sodicity (pH/ESP) is the real culprit. For sodic soils, ICAR-IISS recommends soil-test-based gypsum incorporation followed by clean-water leaching and green manuring with dhaincha before transplanting—never guessing doses blindly.',
      },
      {
        heading: 'Adjusting Transplanting Practices in Stress Plots',
        body: 'In mildly affected soils, transplant slightly older (28–30 day) sturdy seedlings with 3–4 seedlings per hill to offset early mortality, apply zinc sulfate separately from phosphate, and keep irrigation water moving gently rather than letting salts evaporate and concentrate on the surface.',
      },
    ],
    keyTakeaways: [
      'Test both soil EC and pH via Soil Health Card before applying gypsum or soil amendments.',
      'Combine gypsum leaching with dhaincha green manuring to rebuild soil structure (ICAR-IISS).',
      'Maintain slightly higher hill density and basal zinc in mildly alkaline paddy plots.',
    ],
    references: [VERIFIED_REFS.icarIiss, VERIFIED_REFS.soilHealthCard, VERIFIED_REFS.faoIrrigation],
  },
  {
    id: 'blog-paddy-19',
    slug: 'rajput-913-hybrid-paddy-kharif-rabi-dual-season-performance',
    title: 'Dual-Season Hybrid Paddy Planning: How RS-45 & Rajput-913 Fit Both Kharif and Rabi',
    category: 'Seasonal Insights',
    cropTag: 'Paddy',
    publishedAt: '2026-10-06',
    readTime: '4 min read',
    excerpt:
      'Managing crop calendars across two annual rice cycles requires predictable maturity. See how 120–125 day Kharif / 125–130 day Rabi hybrids simplify scheduling.',
    coverImage: MEDIA_ASSETS.heroPaddyDawn,
    author: 'Riventa Agronomy Desk',
    keywords: [
      'Rajput-913 hybrid paddy',
      'RS-45 hybrid paddy Kharif Rabi',
      'dual season hybrid rice India',
      'KrynoveX hybrid paddy calendar',
    ],
    relatedProductSlugs: ['rajput-913', 'rs-45', 'express-100'],
    sections: [
      {
        heading: 'Why Double-Rice Farmers Need Predictable Turnaround Days',
        body: 'In irrigated double-cropped rice belts, every extra week Kharif paddy lingers in the field squeezes land preparation for Rabi transplanting. Predictable medium-duration hybrids prevent calendar slippage across both seasons.',
      },
      {
        heading: 'Consistent Performance Across Seasonal Temperature Shifts',
        body: 'Riventa’s KrynoveX RS-45 and Rajput-913 mature in 120–125 days during warm Kharif months and 125–130 days during cooler Rabi cycles. Their vigorous early establishment helps seedlings recover quickly after transplanting even when Rabi nights turn crisp.',
      },
      {
        heading: 'Breaking Pest Cycles Between Back-to-Back Rice Crops',
        body: 'When growing two paddy crops a year, leave at least 20–25 days of clean fallow or shallow summer ploughing between harvests to break stem borer and planthopper carry-over, and rotate organic manure back into the plot annually.',
      },
    ],
    keyTakeaways: [
      'KrynoveX RS-45 and Rajput-913 provide predictable 120–125 day Kharif and 125–130 day Rabi maturity.',
      'Maintain a short clean turnaround between harvests to disrupt stem borer carry-over.',
      'Keep nursery seed rates sparse (3 kg packs) to maximize single-hill hybrid tillering.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.imdAgromet],
  },
  {
    id: 'blog-paddy-20',
    slug: 'paddy-leaf-color-chart-lcc-precision-urea-management',
    title: 'Using a Leaf Color Chart (LCC) in Paddy to Cut Wasted Urea and Reduce Pest Attacks',
    category: 'Crop Management',
    cropTag: 'Paddy',
    publishedAt: '2026-09-29',
    readTime: '4 min read',
    excerpt:
      'Calendar-based urea dumping often wastes fertilizer and invites blast and leaf folder. Learn how a simple Leaf Color Chart matches nitrogen to real crop hunger.',
    coverImage: MEDIA_ASSETS.botanicalPaddy,
    author: 'Riventa Field Extension Team',
    keywords: [
      'leaf color chart LCC paddy',
      'precision nitrogen rice India',
      'save urea fertilizer paddy',
      'real time nitrogen management rice',
    ],
    relatedProductSlugs: ['rnr-15048', 'legend-gold-r75', 'rs-45'],
    sections: [
      {
        heading: 'Why Fixed-Date Urea Schedules Overshoot Real Crop Need',
        body: 'Every paddy plot carries different background fertility depending on previous pulses, FYM application, or soil clay content. Dumping heavy urea strictly by calendar date pushes excess lush leaf growth—wasting money while turning the crop into a magnet for rice blast and leaf folder.',
      },
      {
        heading: 'How Real-Time Leaf Color Matching Works',
        body: 'Promoted widely by ICAR rice institutes, a simple 4- or 6-panel green Leaf Color Chart (LCC) lets farmers compare the middle of the youngest fully expanded leaf on 10 random disease-free hills every 7–10 days starting two weeks after transplanting. When six or more leaves fall lighter than the critical threshold shade, it is time for a measured nitrogen top-dressing; if leaves are still deep green, hold off and save the bag.',
      },
      {
        heading: 'Better Grain Quality Across Improved and Hybrid Varieties',
        body: 'Balanced, demand-driven nitrogen keeps Riventa fine-grain varieties like RNR-15048 and Legend Gold R-75 cleaner from blast pressure while keeping KrynoveX hybrid canopies productive right through grain filling.',
      },
    ],
    keyTakeaways: [
      'Check 10 random healthy leaves against an LCC under body shade every 7–10 days after transplanting.',
      'Apply nitrogen only when leaf greenness dips below the threshold—saving urea and curbing pest buildup.',
      'Stop nitrogen top-dressings once flowering begins to avoid unfilled late tillers.',
    ],
    references: [VERIFIED_REFS.icarIirr, VERIFIED_REFS.icarIiss],
  },
];
