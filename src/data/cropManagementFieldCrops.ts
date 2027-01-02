import { MEDIA_ASSETS } from './company.ts';
import { VERIFIED_REFS } from './verifiedReferences.ts';
import type { CropManagementGuide } from './cropManagementTypes.ts';

export const FIELD_CROP_MANAGEMENT_GUIDES: CropManagementGuide[] = [
  {
    slug: 'improved-paddy',
    cropName: 'Improved Paddy (Rice)',
    scientificName: 'Oryza sativa L.',
    group: 'Field Crops',
    categoryIds: ['improved-paddy'],
    heroImage: MEDIA_ASSETS.heroPaddyDawn,
    tagline:
      'Complete land preparation to post-harvest package of practices for short, medium, and long-duration improved paddy varieties across Kharif and Rabi.',
    seoTitle:
      'Improved Paddy Cultivation Guide: Land Preparation to Harvest (ICAR & TNAU Package of Practices) | Riventa Seeds',
    seoDescription:
      'Step-by-step improved paddy (rice) crop management practices from puddling, nursery, seed treatment, spacing, NPK & zinc nutrition, AWD irrigation, blast & BPH IPM to 13% moisture storage. Backed by ICAR-IIRR, TNAU & PJTSAU research.',
    seoKeywords: [
      'improved paddy cultivation guide India',
      'rice package of practices land preparation to harvest',
      'paddy seed rate per acre TNAU PJTSAU',
      'paddy NPK fertilizer schedule and zinc',
      'alternate wetting and drying rice ICAR-IIRR',
      'Riventa Seeds improved paddy management',
    ],
    seasons: 'Kharif (June–Nov) · Rabi / Summer (Dec–May)',
    durationRange: '100 – 150 Days (Variety Dependent)',
    quickSpecs: [
      { label: 'Seed Rate (Transplanted)', value: '30–60 kg/ha (by duration); 25–37 kg/ha (PJTSAU)' },
      { label: 'Recommended Spacing', value: '20 × 15 cm or 20 × 20 cm (SRI: 25 × 25 cm)' },
      { label: 'Soil pH & Type', value: 'Clay loam / silty loam; pH 5.5 – 7.0' },
      { label: 'Nursery Age', value: '21–25 days (conventional); 8–12 days (SRI)' },
      { label: 'Safe Storage Moisture', value: '≤ 13% grain moisture (IMSCS / DA&FW)' },
      { label: 'Water Saving Method', value: 'AWD / DSR saves 25–40% irrigation water' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Soil Selection & Agro-Climatic Fit',
        timing: 'Pre-Season Planning',
        summary:
          'Rice thrives in warm, humid climates with assured water retention and deep clay to silty clay loam soils rich in organic matter.',
        practices: [
          'Select fertile clay loam, silty clay loam, or alluvial soils with low percolation rates and pH between 5.5 and 7.0 (TNAU / ICAR-IIRR).',
          'Match variety duration to water availability: early-maturing types (100–115 days like Express-100) for short water windows, medium (120–130 days like RNR-15048 or Legend), and long duration (135–150 days like Legend Gold R-75 or Swaraj) for assured canal/borewell commands.',
          'Test soil via the Soil Health Card portal every 2–3 years to establish baseline organic carbon, phosphorus, potassium, and zinc status before basal fertilization.',
        ],
        criticalCheck:
          'Avoid poorly drained low-lying pockets for early fine-grain varieties prone to lodging or grain discoloration during late-monsoon rain.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Land Preparation, Green Manuring & Puddling',
        timing: '15–20 Days Before Transplanting',
        summary:
          'Laser leveling and thorough puddling reduce percolation losses, control initial weeds, and create a uniform soft seedbed for root establishment.',
        practices: [
          'Give 1–2 dry summer ploughings after previous harvest to expose soil-borne insect pupae and perennial weed rhizomes to solarization.',
          'Incorporate 12.5 t/ha well-decomposed FYM or in-situ green manure (Dhaincha / Sunnhemp at 6.25 t/ha) 10–14 days before puddling to build soil organic carbon (TNAU / ICAR-IISS).',
          'Flood the field with 5–10 cm standing water and perform 2–3 cross-puddling passes with a cage wheel or rotavator, followed by fine leveling so water depth stays uniform across the plot.',
          'Trim and plaster field bunds cleanly to minimize rat burrows, weed seed banks, and lateral seepage losses.',
        ],
        criticalCheck:
          'Unleveled fields cause uneven standing water — drowning seedlings in depressions while triggering heavy weed emergence on high spots.',
      },
      {
        stageNumber: 3,
        id: 'seed-nursery',
        title: 'Seed Rate, Seed Treatment & Nursery Management',
        timing: '0–25 Days Before Transplanting',
        summary:
          'Vigorous, pest-free seedlings raised in an uncrowded nursery produce higher productive tillers per hill in the main field.',
        practices: [
          'Follow verified institutional seed rates: TNAU recommends 60 kg/ha (short duration), 40 kg/ha (medium), 30 kg/ha (long duration), and 7–8 kg/ha under SRI; PJTSAU recommends 10–15 kg/acre (~25–37 kg/ha) for fine-grain improved varieties.',
          'Prepare 800 m² (20 cents) raised wet nursery beds per hectare with proper drainage channels; apply well-rotted FYM/compost and basal DAP to the nursery bed.',
          'Treat seeds prior to soaking using recommended seed-dressing fungicides (e.g., Carbendazim or Tricyclazole per ICAR-NRRI / TNAU label dosage) or Pseudomonas fluorescens @ 10 g/kg seed to suppress seed-borne blast and brown spot.',
          'Soak treated seeds in clean water for 24 hours, incubate under damp gunny sacks for 24–36 hours until white radicle sprouting, and sow uniformly on drained mud beds.',
        ],
        criticalCheck:
          'Never allow nursery beds to crack dry or stay deeply submerged during the first 5 days after sowing — maintain thin saturation moisture only.',
      },
      {
        stageNumber: 4,
        id: 'transplanting-spacing',
        title: 'Transplanting Age, Depth & Spacing',
        timing: 'Day 0 (Transplanting / Direct Seeding)',
        summary:
          'Shallow transplanting of young seedlings at uniform geometry maximizes synchronous tillering and canopy airflow.',
        practices: [
          'Pull healthy seedlings gently at 21–25 DAS (short/medium duration) or 25–30 DAS (long duration); under SRI, transplant single 8–12 day seedlings with soil intact.',
          'Transplant 2–3 seedlings per hill at a shallow depth of 2–3 cm — deep planting delays tillering and reduces productive panicle count.',
          'Maintain spacing of 15 × 10 cm or 20 × 15 cm for short/medium varieties and 20 × 15 cm to 20 × 20 cm for tall/long-duration varieties (25 × 25 cm for SRI).',
          'Under Direct Seeded Rice (DSR), drill seed at 20–25 kg/ha into laser-leveled moist soil at 20 cm row spacing to save up to 35–40% irrigation water and labor (ICAR-IIRR).',
          'Complete gap filling within 7–10 days after transplanting using reserve seedlings from the same nursery.',
        ],
        criticalCheck:
          'Leave 30 cm wide alleyways every 2–3 meters in BPH-endemic tracts to improve airflow, sunlight penetration, and safe spray coverage.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Integrated Nutrient Management (NPK & Zinc)',
        timing: 'Basal · Active Tillering (20–25 DAT) · Panicle Initiation (40–45 DAT)',
        summary:
          'Split nitrogen aligned to crop demand, basal phosphorus, split potash, and timely zinc prevent vegetative overgrowth and boost grain filling.',
        practices: [
          'Apply soil-test balanced NPK (blanket state guide: ~100–120 kg N, 50–60 kg P2O5, and 40–50 kg K2O per hectare for medium/long varieties; adjust using Soil Health Card and Leaf Colour Chart).',
          'Apply 100% Phosphorus, 50% Potash, and 25–33% Nitrogen as basal dose incorporated before final puddling; top-dress remaining Nitrogen in 2–3 splits at active tillering, panicle initiation (PI), and heading.',
          'Apply the second 50% Potash split at Panicle Initiation to strengthen culm walls against lodging and improve test weight and milling recovery.',
          'In zinc-deficient soils (bronzing / Khaira symptoms), apply Zinc Sulphate (ZnSO4) @ 25 kg/ha basally — NEVER mix directly with phosphatic fertilizers; keep applications separated by 3–5 days, or apply foliar 0.5% ZnSO4 + 0.25% lime.',
        ],
        criticalCheck:
          'Avoid excessive late-season nitrogen after flowering — lush dark-green canopies sharply increase Brown Planthopper (BPH), Leaf Folder, and Neck Blast severity.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Water Management & Alternate Wetting and Drying (AWD)',
        timing: 'Transplanting Through 10 Days Pre-Harvest',
        summary:
          'Rice is semi-aquatic, not continuously flood-dependent — structured AWD saves water while keeping root zones oxygenated.',
        practices: [
          'Maintain a thin 2 cm water film during the first 7 days after transplanting for quick seedling recovery without submerging crowns.',
          'During vegetative tillering, adopt Alternate Wetting and Drying (AWD): irrigate to 5 cm depth only 1–2 days after ponded surface water disappears (or when a perforated field water tube drops 15 cm below soil surface — ICAR-IIRR / TNAU).',
          'Maintain continuous 2–5 cm standing water during moisture-sensitive reproductive phases: Panicle Initiation (PI), Booting, Heading, and Flowering/Anthesis.',
          'Drain the field completely 7–10 days before harvest to accelerate uniform golden ripening and allow clean harvesting machinery access.',
        ],
        criticalCheck:
          'Water stress during flowering and milk filling causes sterile white chaffy spikelets and directly cuts milling head-rice recovery.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Critical-Window Weed Management',
        timing: '0–45 Days After Transplanting',
        summary:
          'Keeping the crop weed-free during the first 35–45 days prevents 30–50% yield loss from grasses, sedges, and broad-leaf weeds.',
        practices: [
          'Apply verified pre-emergence herbicide (e.g., Pretilachlor @ 0.75 kg a.i./ha or Butachlor @ 1.25 kg a.i./ha within 3–5 DAT on thin standing water) per state agricultural university label instructions.',
          'Follow with one mechanical cono-weeding (at 15 and 30 DAT in line-planted/SRI plots) or manual hand weeding around 25–30 DAT to remove escaped Echinochloa and sedges.',
          'Where post-emergence broad-spectrum control is needed (15–20 DAT/DAS), use Bispyribac-sodium strictly at label dose on drained moist soil, re-flooding 24–48 hours later.',
        ],
        criticalCheck:
          'Always maintain thin standing water (2–3 cm) without overflow for 48–72 hours after pre-emergence herbicide application so the soil seal remains intact.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'Integrated Pest & Disease Management (IPM)',
        timing: 'Weekly Field Scouting From 15 DAT',
        summary:
          'Preventive monitoring, biological thresholds, and targeted sprays protect panicles from Blast, BLB, Stem Borer, and BPH without inducing resurgence.',
        practices: [
          'Install pheromone traps @ 5/ha for Yellow Stem Borer (Scirpophaga incertulas) and scout weekly for deadhearts (vegetative) and white ears (reproductive).',
          'For Rice Blast (Pyricularia oryzae), avoid excess urea, monitor spindle-shaped leaf lesions, and spray recommended Tricyclazole or Azoxystrobin preventively at booting/heading if humid weather persists (ICAR-NRRI).',
          'For Brown Planthopper (BPH), check the basal stem just above water level; drain standing water for 3–4 days, preserve mirid bugs/spiders, and avoid broad-spectrum synthetic pyrethroids that trigger BPH resurgence.',
          'For Bacterial Leaf Blight (BLB), avoid clipping seedling tips during transplanting, skip nitrogen top-dressing during active outbreaks, and drain stagnant field water.',
        ],
        criticalCheck:
          'Direct sprays toward the base of the plant for BPH and toward the emerging panicle neck for Neck Blast — spraying only upper leaf tips misses both targets.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Harvest Maturity, Threshing & Post-Harvest Storage',
        timing: '80–85% Panicles Straw-Coloured',
        summary:
          'Timely harvesting and gradual shade-assisted drying maximize head-rice milling percentage and protect seed viability.',
        practices: [
          'Harvest when 80–85% of panicles turn golden straw-coloured and lower grains in the panicle are in the hard-dough stage (typically ~30–35 days after 50% flowering).',
          'Avoid over-ripening in the field, which causes grain shattering, sun-checking (micro-cracks), and broken kernels during milling.',
          'Thresh promptly, winnow out chaff/immature grains, and sun-dry in thin layers (3–5 cm) with frequent turning — avoid rapid afternoon overheating above 42°C.',
          'Dry paddy down to ≤13% moisture content (Indian Minimum Seed Certification Standards / DA&FW) before bagging in clean, moisture-protected gunny or hermetic bags stacked on wooden dunnage.',
        ],
        criticalCheck:
          'Never bag warm freshly dried paddy immediately — cool dried grain to ambient temperature overnight before sealing to prevent condensation and storage moulds.',
      },
    ],
    recommendedProductSlugs: [
      'express-100',
      'legend',
      'rnr-15048',
      'legend-gold-r75',
      'swaraj',
      'tejas-575',
    ],
    faqs: [
      {
        question: 'What is the verified seed rate for transplanted improved paddy per hectare?',
        answer:
          'According to TNAU Agritech Portal guidelines, conventional transplanted paddy uses 60 kg/ha for short-duration varieties, 40 kg/ha for medium-duration varieties, and 30 kg/ha for long-duration varieties (7–8 kg/ha under SRI). PJTSAU recommends 10–15 kg/acre (~25–37 kg/ha) for fine-grain varieties.',
      },
      {
        question: 'When should I stop irrigating paddy before harvest?',
        answer:
          'Drain standing water completely 7–10 days before the expected harvest date (once grain reaches physiological maturity) to promote uniform ripening, reduce lodging, and prevent wet muddy harvesting losses.',
      },
      {
        question: 'What is the safe grain moisture percentage for storing harvested paddy?',
        answer:
          'Under Indian Minimum Seed Certification Standards (IMSCS) and ICAR post-harvest guidelines, paddy must be dried to 13% moisture or below (12% for long-term storage) to prevent fungal heating, aflatoxins, and storage insect build-up.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIirr,
      VERIFIED_REFS.icarNrri,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.pjtsau,
      VERIFIED_REFS.daFw,
    ],
  },
  {
    slug: 'hybrid-paddy',
    cropName: 'KrynoveX Hybrid Paddy (F1 Rice)',
    scientificName: 'Oryza sativa L. (F1 Hybrid)',
    group: 'Field Crops',
    categoryIds: ['hybrid-paddy'],
    heroImage: MEDIA_ASSETS.botanicalPaddy,
    tagline:
      'Precision low-seed-rate nursery, single-seedling geometry, and split potash nutrition engineered to unlock full F1 hybrid vigour.',
    seoTitle:
      'Hybrid Paddy (F1 Rice) Cultivation Guide: Land Preparation to Harvest | Riventa Seeds',
    seoDescription:
      'Complete F1 hybrid paddy package of practices: 15–20 kg/ha sparse nursery, 1–2 seedlings/hill, 175:60:60 kg NPK/ha (TNAU/ICAR-IIRR), AWD irrigation, false smut & BPH IPM, and harvest management.',
    seoKeywords: [
      'hybrid paddy cultivation guide',
      'F1 hybrid rice seed rate per acre',
      'hybrid paddy fertilizer dose NPK TNAU ICAR-IIRR',
      'KrynoveX hybrid paddy RS-45 RS-95',
      'hybrid rice spacing and seedling age',
    ],
    seasons: 'Kharif (June–Nov) · Rabi / Boro (Dec–May)',
    durationRange: '115 – 140 Days (Hybrid Dependent)',
    quickSpecs: [
      { label: 'Seed Rate', value: '15–20 kg/ha (~6–8 kg/acre) — ICAR-IIRR / TNAU' },
      { label: 'Seedlings per Hill', value: '1–2 young seedlings/hill (20–21 DAS)' },
      { label: 'Recommended Spacing', value: '20 × 15 cm (or 20 × 20 cm for vigorous hybrids)' },
      { label: 'NPK Reference (Irrigated)', value: '150–175 : 60 : 60 kg NPK/ha (split N & K)' },
      { label: 'Critical Protection', value: 'False smut, sheath blight, neck blast & BPH' },
      { label: 'Seed Replacement', value: 'Use fresh certified F1 hybrid seed every season' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Field Selection & Hybrid Adaptation',
        timing: 'Pre-Season Planning',
        summary:
          'F1 hybrid paddy delivers its greatest yield advantage on well-leveled, assured-irrigation soils where high panicle weight can be fully supported.',
        practices: [
          'Choose fertile clay loam to silty loam fields with reliable irrigation control and good drainage — avoid chronically waterlogged or severely saline fields unless locally validated.',
          'Always purchase fresh sealed F1 hybrid seed each season (e.g., Riventa RS-45, RS-95, Rajput-913, or Vajra-493); saving grain from an F1 crop causes genetic segregation and severe yield drop.',
          'Plan sowing dates so flowering avoids peak temperatures above 36–38°C or cold spells below 18°C, which induce spikelet sterility in hybrids.',
        ],
        criticalCheck:
          'Verify pack authenticity and batch germination tags before nursery preparation; hybrids rely on high uniform seedling vigour from day one.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Land Preparation & Organic Conditioning',
        timing: '15–20 Days Pre-Transplanting',
        summary:
          'Because F1 hybrids produce heavy panicles and dense tillering, deep well-puddled, laser-leveled soils with organic matter anchor roots firmly.',
        practices: [
          'Plough twice in dry condition and incorporate 12.5 t/ha well-rotted FYM or green leaf manure (Dhaincha) 2 weeks ahead of puddling (TNAU / ICAR-IIRR).',
          'Puddle twice in 5–7 cm standing water and level accurately with a wooden planker or laser leveler for uniform shallow water control.',
          'Construct perimeter drainage channels so excess monsoon water can be evacuated quickly before fertilizer top-dressing or flowering.',
        ],
        criticalCheck:
          'Proper leveling is mandatory for 1–2 seedling transplanting — deep pockets easily submerge tender hybrid seedlings.',
      },
      {
        stageNumber: 3,
        id: 'seed-nursery',
        title: 'Sparse Nursery Preparation (Key to Hybrid Vigour)',
        timing: '21 Days Before Transplanting',
        summary:
          'Thin, sparse seeding in the nursery produces thick-stemmed, multi-tillered seedlings that establish explosively upon transplanting.',
        practices: [
          'Use only 15–20 kg/ha (~6–8 kg/acre) of F1 hybrid seed (ICAR-IIRR / TNAU) — never overcrowd nursery beds at conventional inbred rates.',
          'Allocate a generous 1,000 m² nursery area per hectare (sparse seeding density of 15–20 g/m²) on raised beds enriched with compost and basal DAP.',
          'Treat seeds with recommended fungicide or bio-agent (Pseudomonas fluorescens @ 10 g/kg) prior to 24-hour soaking and 24-hour sprouting.',
          'Protect nursery against thrips, leaf folder, and blast; apply a light nitrogen top-dressing 10 days after sowing only if seedlings appear pale.',
        ],
        criticalCheck:
          'Crowded nurseries produce spindly, weak hybrid seedlings that lose up to 30% of their potential early tillering vigour.',
      },
      {
        stageNumber: 4,
        id: 'transplanting-spacing',
        title: 'Young-Age, Shallow, Single/Double Seedling Transplanting',
        timing: '20–22 Days After Sowing',
        summary:
          'Planting 1–2 young seedlings at 2–3 cm depth unlocks full hybrid tillering without crowding panicles.',
        practices: [
          'Transplant strictly at 20–22 DAS (4–5 leaf stage); aged seedlings (>28 days) drastically suppress hybrid tillering and shorten panicle length.',
          'Plant only 1 to 2 seedlings per hill at 20 × 15 cm spacing (approx. 33 hills/m²), keeping roots shallow at 2–3 cm depth.',
          'Leave 30 cm service alleys every 10–12 rows for micro-climate ventilation, scouting, and uniform fungicide/insecticide coverage.',
          'Gap-fill any missing hills within 7 days using reserve seedlings kept on the nursery edge.',
        ],
        criticalCheck:
          'Instruct transplanting labour clearly: planting 4–5 hybrid seedlings per hill wastes expensive seed and creates excessive unproductive vegetative crowding.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Balanced High-Efficiency NPK & Micronutrient Schedule',
        timing: 'Basal · 18–20 DAT · 38–42 DAT · Booting',
        summary:
          'Hybrids convert nutrients into heavy panicles efficiently when nitrogen and potash are split cleanly across vegetative and reproductive stages.',
        practices: [
          'Apply TNAU / ICAR-IIRR hybrid reference nutrition adjusted to soil tests: ~150–175 kg N, 60 kg P2O5, and 60 kg K2O per hectare.',
          'Split Nitrogen into 4 stages (25% basal + 25% active tillering + 25% panicle initiation + 25% heading/booting) guided by a Leaf Colour Chart (LCC).',
          'Apply 100% Phosphorus basally and split Potash into 2 equal doses (50% basal + 50% at panicle initiation) — split K significantly improves grain filling percentage and lodging resistance in heavy-panicle hybrids.',
          'Apply 25 kg/ha Zinc Sulphate basally (separately from phosphorus) and consider foliar Boron/Potash only if soil testing confirms deficiency.',
        ],
        criticalCheck:
          'Never dump heavy urea doses in a single basal or mid-season split — hybrids respond to steady split feeding, not nitrogen surges.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Precision Water & Drainage Regime',
        timing: 'Transplanting to Hard Dough',
        summary:
          'Controlled thin water and mid-season aeration build stiff culms capable of carrying heavy hybrid panicles upright.',
        practices: [
          'Hold 2 cm water for the first week after transplanting, then practice Alternate Wetting and Drying (AWD) during tillering so roots anchor deeply.',
          'Give a short mid-season drainage (3–4 days until fine hairline cracks just appear) at maximum tillering to check unproductive late tillers and strengthen stems.',
          'Maintain consistent 3–5 cm standing water from Panicle Initiation through Flowering and Milk Filling — hybrids have high spikelet counts and cannot tolerate moisture stress at anthesis.',
          'Drain field 10 days before harvest once 80% of grains reach hard dough.',
        ],
        criticalCheck:
          'Mid-season drainage at maximum tillering is one of the highest-return practices for preventing late-stage lodging in heavy hybrid crops.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Early-Stage Weed Elimination',
        timing: '0–40 Days After Transplanting',
        summary:
          'Because hybrids start with 1–2 seedlings per hill, open inter-row space during the first 3 weeks requires disciplined early weed suppression.',
        practices: [
          'Apply recommended pre-emergence herbicide (Pretilachlor or Bensulfuron-methyl + Pretilachlor) at 3–5 DAT on thin standing water.',
          'Perform mechanical cono-weeding or manual hand weeding at 20–25 DAT to aerate the rhizosphere and eliminate broadleaf weeds and sedges.',
          'Keep bunds weed-free so grassy weeds do not host leaf folders, stem borers, or sheath blight inoculum.',
        ],
        criticalCheck:
          'Never apply pre-emergence herbicides onto dry cracked soil or over deeply submerged seedling crowns.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'Preventive IPM for Hybrid Canopies',
        timing: 'Tillering Through Grain Filling',
        summary:
          'Dense, productive hybrid canopies require proactive scouting for Sheath Blight, False Smut, Stem Borer, and BPH.',
        practices: [
          'Monitor lower leaf sheaths at maximum tillering for Sheath Blight (Rhizoctonia solani) oval lesions; apply recommended Azoxystrobin or Hexaconazole/Validamycin if threshold is crossed (ICAR-NRRI).',
          'For False Smut (Ustilaginoidea virens) — a known risk in high-yielding hybrids during humid booting — apply a preventive spray of Copper Oxychloride or Propiconazole / Trifloxystrobin + Tebuconazole strictly at the booting stage (5–7 days before panicle emergence).',
          'Deploy Stem Borer pheromone traps (5/ha) and inspect basal stems twice weekly for BPH; drain water immediately and avoid pyrethroids.',
        ],
        criticalCheck:
          'Once yellow-green False Smut spore balls appear on emerged panicles, sprays are too late — booting-stage prevention is essential in humid seasons.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Timely Harvest & Milling-Grade Drying',
        timing: '85% Panicle Maturity',
        summary:
          'Harvesting at optimal physiological moisture and drying evenly prevents shattering and preserves head-rice yield.',
        practices: [
          'Harvest when 80–85% of spikelets turn golden yellow and lower grains turn firm (roughly 20–22% grain moisture).',
          'Use properly calibrated combine harvesters or clean manual harvesting with immediate threshing to prevent morning-dew grain discoloration.',
          'Dry paddy gradually in thin layers with frequent stirring down to ≤13% moisture content before clean storage.',
          'Store bagged paddy off the floor on dry wooden pallets in rodent-proof, ventilated godowns.',
        ],
        criticalCheck:
          'Avoid leaving harvested bundles stacked wet in the field overnight — stack heating causes yellowed discoloured grains that lose mandi value.',
      },
    ],
    recommendedProductSlugs: ['rs-45', 'rs-95', 'rajput-913', 'vajra-493'],
    faqs: [
      {
        question: 'Why does hybrid paddy need only 15–20 kg seed per hectare?',
        answer:
          'F1 hybrid rice possesses strong hybrid vigour and profuse tillering. ICAR-IIRR and TNAU recommend 15–20 kg/ha (~6–8 kg/acre) raised in a sparse nursery and transplanted at 1–2 young seedlings per hill so each plant develops maximum productive panicles.',
      },
      {
        question: 'Can farmers save grain from F1 hybrid paddy for next season’s seed?',
        answer:
          'No. Grain harvested from an F1 hybrid segregates genetically in the F2 generation, resulting in uneven height, non-uniform maturity, and substantial yield loss. Always sow fresh certified F1 hybrid seed each season.',
      },
      {
        question: 'When is the right time to protect hybrid paddy against False Smut?',
        answer:
          'ICAR-NRRI and university advisories recommend preventive fungicide protection strictly at the late booting stage (just before panicle emergence), especially when cloudy, humid weather coincides with heading.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIirr,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.icarNrri,
      VERIFIED_REFS.pauLudhiana,
      VERIFIED_REFS.daFw,
    ],
  },
  {
    slug: 'hybrid-maize',
    cropName: 'Hybrid Grain Maize',
    scientificName: 'Zea mays L.',
    group: 'Field Crops',
    categoryIds: ['hybrid-maize'],
    heroImage: MEDIA_ASSETS.cropMaize,
    tagline:
      'Ridge-and-furrow drainage, precision population, split nitrogen, and Fall Armyworm IPM for high-shelling grain maize across Kharif and Rabi.',
    seoTitle:
      'Hybrid Maize Cultivation Guide: Land Preparation to Harvest (ICAR-IIMR & TNAU) | Riventa Seeds',
    seoDescription:
      'Complete hybrid grain maize package of practices: ridge & furrow prep, 20 kg/ha seed rate, 60×20 cm spacing, split NPK, tasseling irrigation, Fall Armyworm IPM & 12% moisture storage.',
    seoKeywords: [
      'hybrid maize cultivation guide India',
      'maize package of practices ICAR-IIMR',
      'hybrid maize seed rate spacing NPK',
      'fall armyworm management maize ICAR',
      'Riventa MX-5075 MX-9075 maize farming',
    ],
    seasons: 'Kharif (June–Oct) · Rabi (Oct–Mar) · Spring (Feb–May)',
    durationRange: '100 – 120 Days (Season Dependent)',
    quickSpecs: [
      { label: 'Seed Rate', value: '20 kg/ha (~8 kg/acre) — ICAR-IIMR / TNAU' },
      { label: 'Spacing', value: '60 × 20–25 cm irrigated (66,000–83,000 plants/ha)' },
      { label: 'Sowing Depth', value: '3–5 cm on side of 60 cm ridges' },
      { label: 'NPK (Irrigated Hybrid)', value: '150–250 : 60–75 : 60–75 kg NPK/ha (soil-test based)' },
      { label: 'Critical Irrigation', value: 'Knee-high, Tasseling, Silking & Grain Filling' },
      { label: 'Safe Storage Moisture', value: 'Harvest 20–25% · Dry to ≤ 12% moisture' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Soil Drainage & Season Fit',
        timing: 'Pre-Season Planning',
        summary:
          'Maize is highly sensitive to waterlogging — well-drained fertile loams with neutral pH produce strong roots and heavy cobs.',
        practices: [
          'Select deep, well-drained sandy loam to silty clay loam soils with pH 5.5–7.5 (ICAR-IIMR / PAU). Avoid low-lying waterlogged plots during Kharif.',
          'Time Kharif sowing immediately with monsoon onset (June–mid July) and Rabi sowing between October and mid-November to avoid severe frost or heat stress during pollination.',
          'Choose proven single-cross grain hybrids such as Riventa MX-5075 or MX-9075 suited for high shelling percentage and tight husk cover.',
        ],
        criticalCheck:
          'Even 24–48 hours of stagnant water during seedling or knee-high stages can permanently stunt maize roots and slash cob size.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Tillage, FYM Incorporation & Ridge-Furrow Formation',
        timing: '7–14 Days Before Sowing',
        summary:
          'Deep friable tilth and raised 60 cm ridges simultaneously provide monsoon drainage and efficient furrow irrigation.',
        practices: [
          'Conduct 1–2 deep disc or mould-board ploughings followed by 2 harrowings and planking to achieve a clod-free, friable seedbed.',
          'Incorporate 10–12.5 t/ha well-decomposed FYM evenly during final harrowing (ICAR-IIMR / TNAU).',
          'Form ridges and furrows at 60 cm spacing (preferred across both Kharif and Rabi) — ridges drain excess rain away from roots while furrows channel irrigation cleanly.',
          'In conservation-agriculture tracts, zero-till maize drilling into anchored residue saves tillage cost and conserves soil moisture.',
        ],
        criticalCheck:
          'Provide cross-drains at the lower edge of the field before monsoon onset so furrows never back up during cloudbursts.',
      },
      {
        stageNumber: 3,
        id: 'seed-treatment',
        title: 'Seed Rate & Preventive Seed Treatment',
        timing: 'Sowing Day',
        summary:
          'Protecting maize seed against downy mildew, Pythium damping-off, and early sucking/whorl pests secures uniform field stand.',
        practices: [
          'Use 20 kg/ha (~8 kg/acre) certified single-cross hybrid seed for optimum irrigated stand (ICAR-IIMR / TNAU).',
          'Where seeds are not pre-treated, treat with Metalaxyl or Thiram/Carbendazim @ 2 g/kg seed against seed rot and downy mildew (check packet treatment label first to avoid double-dosing).',
          'In Fall Armyworm (FAW) endemic belts, ICAR-IIMR approves labeled Cyantraniliprole + Thiamethoxam seed treatment to protect seedlings for the first 2–3 weeks.',
        ],
        criticalCheck:
          'Always verify the batch germination tag (minimum 90% under Indian Minimum Seed Certification Standards for maize) and keep seed packets dry in shade.',
      },
      {
        stageNumber: 4,
        id: 'sowing-spacing',
        title: 'Precision Dibbling, Depth & Plant Population',
        timing: 'Day 0 (Sowing)',
        summary:
          'Uniform plant-to-plant spacing ensures every stalk captures sunlight and produces a full-sized, tip-filled ear.',
        practices: [
          'Dibble 1 seed per hill at 3–5 cm depth on the upper third of the ridge flank (halfway up on irrigated soils) at 60 × 20 cm or 60 × 25 cm spacing (~66,000–83,000 plants/ha); for rainfed plots use 45 × 20 cm (TNAU).',
          'Never sow deeper than 5 cm or shallower than 2.5 cm — shallow seed dries quickly or suffers bird damage, while overly deep seed loses emergence energy.',
          'Thin excess seedlings at 10–12 DAS to strictly 1 strong plant per hill; avoid late gap-filling beyond 7–8 DAS since late seedlings get shaded and remain barren.',
        ],
        criticalCheck:
          'Missing 15% of plants or crowding 2 plants per hill directly creates barren nubbin ears and reduces grain tonnage.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Split NPK, Zinc & Earthing-Up',
        timing: 'Basal · Knee-High (20–25 DAS) · Pre-Tasseling (45–50 DAS)',
        summary:
          'Maize is a heavy feeder whose cob size and kernel rows are determined between V6 (knee-high) and tasseling.',
        practices: [
          'Follow soil-test NPK targets: irrigated grain hybrids typically require 150–250 kg N, 60–75 kg P2O5, and 60–75 kg K2O per ha (TNAU / ICAR-IIMR); rainfed Alfisols 60:30:30 and Vertisols 40:20:0 kg/ha.',
          'Band-place 100% P, 100% K (or 50% K basal + 50% pre-tasseling), and 25–33% N 4–5 cm beside and slightly below the seed row at sowing.',
          'Top-dress remaining Nitrogen in 2–3 splits: knee-high stage (20–25 DAS, V6), pre-tasseling (40–45 DAS), and optional silking split for long Rabi hybrids.',
          'Apply Zinc Sulphate @ 25 kg/ha basally in zinc-deficient soils to prevent "white bud" chlorosis, and earth up soil around stalk bases at 30 DAS to support brace roots against wind lodging.',
        ],
        criticalCheck:
          'Never drop urea granules directly into the central leaf whorl — it scorches tender meristem tissue; place fertilizer 5 cm away from the stem and irrigate lightly.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Critical-Stage Furrow Irrigation',
        timing: 'Sowing Through Milk/Soft Dough',
        summary:
          'Pollen shed and silking are ultra-sensitive to moisture deficit — even 2 days of wilting during pollination causes blank cob tips.',
        practices: [
          'Give a light life-saving irrigation at 3–4 DAS if sowing into dry soil, followed by furrow irrigations up to 2/3 ridge height every 7–10 days depending on rainfall and soil texture.',
          'Prioritize guaranteed soil moisture at 4 critical stages (ICAR-IIMR): seedling emergence, knee-high (V6), tasseling & silking (most sensitive), and milk/grain-filling stage.',
          'Stop irrigation once cobs reach physiological maturity (black layer at kernel base) so husks dry cleanly without ear rot.',
        ],
        criticalCheck:
          'Avoid over-flooding above ridge crests — wet saturated crowns increase stalk rot and uprooting during monsoon gusts.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Weed-Free Early Canopy Window',
        timing: '0–35 Days After Sowing',
        summary:
          'Slow initial maize growth makes the first 30–35 days critical; unchecked weeds rob up to 40% of applied nitrogen and moisture.',
        practices: [
          'Apply pre-emergence Atrazine @ 0.50–0.75 kg a.i./ha in 500 L water/ha within 2–3 DAS onto moist clod-free soil (TNAU / ICAR-IIMR). Do NOT use Atrazine if intercropping with legumes/pulses.',
          'Perform one inter-cultivation / hand weeding combined with earthing-up at 30–35 DAS to eliminate late-flushing weeds and improve soil aeration.',
          'Where post-emergence control is needed (15–20 DAS), use ICAR-recommended Tembotrione or Topramezone strictly per label.',
        ],
        criticalCheck:
          'Ensure uniform flat-fan nozzle spray coverage without overlapping bands when applying Atrazine.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'Fall Armyworm (FAW) & Disease IPM',
        timing: 'Weekly Whorl Scouting From 10 DAS',
        summary:
          'Structured ICAR-IIMR IPM stops Fall Armyworm (Spodoptera frugiperda) at early instar stages before larvae bore into cobs.',
        practices: [
          'Install Fall Armyworm pheromone traps @ 5/acre at sowing and scout 20 plants per plot weekly for papery window-pane scraping on young whorl leaves (ICAR-IIMR).',
          'At 5–10% whorl damage (early 1st–2nd instar), spray Azadirachtin 1500 ppm (5 mL/L) or Bacillus thuringiensis (Bt) / Metarhizium rileyi directed straight into the central whorl.',
          'If infestation exceeds 10–20% whorl damage, rotate ICAR-IIMR labeled whorl sprays (Emamectin benzoate 5% SG @ 0.4 g/L, Spinetoram 11.7% SC @ 0.5 mL/L, or Chlorantraniliprole 18.5% SC @ 0.4 mL/L) — spray in early morning or late evening.',
          'Manage Turcicum Leaf Blight (TLB) and Banded Leaf & Sheath Blight (BLSB) through clean field sanitation, balanced potash, and timely Propiconazole / Azoxystrobin if lower lesions progress.',
        ],
        criticalCheck:
          'Spraying broad-spectrum pesticides blindly kills natural egg parasitoids (Trichogramma) and earwigs; always direct FAW sprays precisely into the leaf whorl.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Physiological Maturity, Shelling & Safe Drying',
        timing: 'Husk Dry & Black Layer Formed',
        summary:
          'Harvesting at 20–25% moisture and drying quickly to ≤12% prevents aflatoxin contamination and preserves bright orange-yellow kernel quality.',
        practices: [
          'Confirm physiological maturity when cob husks turn completely dry and straw-coloured, kernels harden, and a distinct black abscission layer appears at the kernel tip (20–25% grain moisture).',
          'De-husk cobs cleanly and sun-dry cobs on clean tarpaulins or concrete floors (never bare damp soil) down to ~14–15% moisture before mechanical shelling to prevent broken kernels.',
          'Dry shelled grain further down to ≤12% moisture content (IMSCS / ICAR-IIMR) before storage in clean gunny or PICS/hermetic bags.',
          'Keep dried grain stacks elevated on dunnage away from godown walls to prevent moisture uptake and storage weevil infestation.',
        ],
        criticalCheck:
          'Damp cobs heaped outdoors develop Aspergillus moulds and aflatoxins within 48 hours — always spread cobs thinly to dry immediately after harvest.',
      },
    ],
    recommendedProductSlugs: ['mx-5075', 'mx-9075'],
    faqs: [
      {
        question: 'What is the recommended seed rate and spacing for hybrid grain maize?',
        answer:
          'ICAR-IIMR and TNAU recommend 20 kg/ha (~8 kg/acre) sown at 60 × 20 cm to 60 × 25 cm on ridges for irrigated hybrids (66,000–83,000 plants/ha), and 45 × 20 cm for rainfed cultivation.',
      },
      {
        question: 'How do I control Fall Armyworm effectively in maize?',
        answer:
          'Scout whorls from 10 DAS using ICAR-IIMR thresholds: start with neem (Azadirachtin 1500 ppm) or Bt at 5% window-pane damage, and rotate labeled whorl-directed sprays (Emamectin benzoate, Spinetoram, or Chlorantraniliprole) only if damage exceeds 10–20%.',
      },
      {
        question: 'At what moisture level should hybrid maize be harvested and stored?',
        answer:
          'Harvest cobs once husks dry and kernels reach 20–25% moisture (black layer formed), shell around 14–15% moisture to avoid cracked grain, and dry thoroughly to 12% moisture or below for safe storage.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIimrMaize,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.pauLudhiana,
      VERIFIED_REFS.daFw,
      VERIFIED_REFS.soilHealthCard,
    ],
  },
  {
    slug: 'sweet-corn',
    cropName: 'F1 Hybrid Sweet Corn',
    scientificName: 'Zea mays var. saccharata',
    group: 'Field Crops',
    categoryIds: ['sweet-corn'],
    heroImage: MEDIA_ASSETS.cropMaize,
    tagline:
      'Spatial/temporal isolation, rapid cold-chain milk-stage harvesting (15–16% TSS), and green fodder stover monetization for high-margin sweet corn.',
    seoTitle:
      'F1 Sweet Corn Cultivation Guide: Land Prep to Milk-Stage Harvest (ICAR-IIMR) | Riventa Seeds',
    seoDescription:
      'Complete F1 hybrid sweet corn management practices: 250–300m isolation, 10–12 kg/ha seed rate, 60×20 cm spacing, 120–150 NPK, 18–24 days post-silk milky harvest & post-harvest cooling.',
    seoKeywords: [
      'sweet corn cultivation guide India',
      'F1 sweet corn seed rate per acre',
      'sweet corn isolation distance xenia effect',
      'sweet corn harvest days after silking Brix TSS',
      'Riventa Sweetking hybrid sweet corn farming',
    ],
    seasons: 'Year-Round Irrigated (Kharif · Rabi · Spring)',
    durationRange: '70 – 85 Days to Green Cob Harvest',
    quickSpecs: [
      { label: 'Seed Rate', value: '10–12 kg/ha (~4–5 kg/acre) — ICAR-IIMR / TNAU' },
      { label: 'Isolation Distance', value: '250–300 m (or 25–30 days staggering) from field maize' },
      { label: 'Recommended Spacing', value: '60 × 20–25 cm (depth strictly 2.5–3.5 cm)' },
      { label: 'NPK Reference', value: '120–150 : 60–75 : 60–75 kg NPK/ha' },
      { label: 'Harvest Window', value: '18–24 days after silk emergence (milky sap stage)' },
      { label: 'Dual Income Bonus', value: 'Green juicy stover harvested right after cobs for dairy' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Isolation Planning, Soil & Market Timing',
        timing: 'Pre-Season Planning',
        summary:
          'Preventing cross-pollination from regular field maize is the single most important rule for preserving sweet corn sugar (TSS) and tenderness.',
        practices: [
          'Isolate F1 sweet corn plots by at least 250–300 meters from any regular grain/fodder maize — or stagger flowering by 25–30 days — to prevent the Xenia effect, where field-maize pollen converts sweet kernels into starchy, tough grains (ICAR-IIMR).',
          'Select well-drained, warm sandy loam to loamy soils (pH 6.0–7.0) with assured drip or furrow irrigation; sweet corn shrunken-seed genotypes germinate poorly in cold (<15°C) or waterlogged soils.',
          'Plan staggered weekly sowing blocks (e.g., 1 acre per week) so fresh cobs hit urban mandis, hotels, and processors over an extended market window.',
        ],
        criticalCheck:
          'Even one adjacent strip of field maize flowering in the same week will noticeably degrade sweetness and kernel skin tenderness.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Fine Seedbed, FYM & Ridge Formation',
        timing: '7–10 Days Before Sowing',
        summary:
          'Because sweet corn seeds have smaller starch reserves than dent maize, a fine clod-free ridge bed is vital for rapid emergence.',
        practices: [
          'Plough once deeply and follow with 2–3 fine harrowings/rotavator passes to break all soil clods.',
          'Incorporate 12–15 t/ha well-rotted FYM or vermicompost before forming 60 cm ridges and furrows (or raised drip beds with 60 cm row centers).',
          'Pre-irrigate dry soil lightly before sowing if temperatures are high so seeds emerge evenly into moist soil.',
        ],
        criticalCheck:
          'Heavy crusting after rain can trap delicate sweet corn coleoptiles — organic matter and ridge planting keep surface soil friable.',
      },
      {
        stageNumber: 3,
        id: 'seed-treatment',
        title: 'Seed Rate & Damping-Off Protection',
        timing: 'Sowing Day',
        summary:
          'Shrunken high-sugar sweet corn seeds attract soil fungi rapidly; clean seed handling and gentle depth control guarantee 90%+ stand.',
        practices: [
          'Sow 10–12 kg/ha (~4–5 kg/acre) of genuine F1 hybrid seed such as Riventa Sweetking (ICAR-IIMR / TNAU).',
          'Verify whether the pouch is already fungicide-treated; if untreated, dress lightly with Thiram or Metalaxyl @ 2 g/kg seed to prevent Pythium seed rot.',
          'Never soak sweet corn seed overnight before sowing — high-sugar endosperm absorbs water too rapidly and cracks or rots in soil.',
        ],
        criticalCheck:
          'Always sow into moist soil (not bone-dry soil followed by heavy flooding) to prevent seed coat bursting and patchy emergence.',
      },
      {
        stageNumber: 4,
        id: 'sowing-spacing',
        title: 'Shallow Sowing, Block Pollination & Thinning',
        timing: 'Day 0 – 12 DAS',
        summary:
          'Planting in multi-row blocks rather than long single rows ensures thick pollen clouds and 100% tip-filled sweet cobs.',
        practices: [
          'Dibble 1 seed per hill at 60 × 20 cm or 60 × 25 cm spacing at a shallow depth of 2.5–3.5 cm (shallower than field maize).',
          'Always plant at least 4–6 parallel rows together in a block so wind-borne pollen lands uniformly on every emerging silk.',
          'Remove weak side tillers/suckers gently if excessive, and maintain uniform single-stem spacing so every stalk produces 1–2 premium uniform marketable cobs.',
        ],
        criticalCheck:
          'Missing pollination on just 10% of silks creates "skip-row" gappy cobs that buyers discount sharply in fresh markets.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Balanced NPK & Sugar-Supporting Potash',
        timing: 'Basal · 20 DAS · 40 DAS',
        summary:
          'Balanced nitrogen builds lush green husks while adequate phosphorus and potassium drive ear length and 15–16% TSS sweetness.',
        practices: [
          'Apply 120–150 kg N, 60–75 kg P2O5, and 60–75 kg K2O per ha (ICAR-IIMR / TNAU), adjusted to Soil Health Card reports.',
          'Apply 100% P, 50% K, and 1/3 N basally placed 4–5 cm beside the row; top-dress 1/3 N at knee-high (20–25 DAS) and final 1/3 N + 50% K at pre-tasseling (40–45 DAS).',
          'Under drip fertigation, supply water-soluble NPK (19:19:19, Urea, 0:0:50) in small frequent intervals from 10 to 55 DAS for uniform ear girth and bright golden kernels.',
        ],
        criticalCheck:
          'Potassium deficiency directly impairs sugar translocation into kernels and produces poorly filled cob tips.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Uniform Moisture Management',
        timing: 'Emergence Through Harvest',
        summary:
          'Steady, stress-free soil moisture keeps kernels plump, juicy, and crisp all the way to the cob tip.',
        practices: [
          'Irrigate lightly at 3–4 DAS if needed for uniform emergence, then every 6–8 days via furrows (2/3 ridge height) or alternate-day drip irrigation.',
          'Never allow moisture stress during tasseling, silk emergence, and the 18–24 day milk-filling period — water stress immediately dries silks and shrinks cob tip fill.',
          'Give a light irrigation 2–3 days before green cob harvest so cobs harvest crisp, heavy, and fully turgid.',
        ],
        criticalCheck:
          'Avoid overhead sprinklers during peak morning pollen shed (7–11 AM) as water droplets wash pollen off silks.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Early Weed Control & Earthing-Up',
        timing: '0–30 DAS',
        summary:
          'Short 75–80 day crop cycles mean early weed competition leaves zero time for recovery.',
        practices: [
          'Apply pre-emergence Atrazine @ 0.5 kg a.i./ha at 2–3 DAS on moist soil (sole crop only), or use black-silver plastic mulch on drip beds.',
          'Conduct one shallow inter-cultivation and earthing-up at 25–30 DAS to support stalks and suppress mid-season weeds.',
        ],
        criticalCheck:
          'Keep inter-cultivation shallow (<5 cm) near rows so surface feeder roots are never severed.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'Residue-Conscious Cob Borer & FAW IPM',
        timing: '10 DAS Until 15 Days Pre-Harvest',
        summary:
          'Fresh-market sweet corn requires clean, unblemished cob tips AND strict respect for pre-harvest waiting periods (PHI).',
        practices: [
          'Use FAW pheromone traps (5/acre) and scout whorls from 10 DAS; prioritize neem (Azadirachtin 1500 ppm), Bt, and biologicals during vegetative growth.',
          'Protect emerging silks against Corn Earworm (Helicoverpa armigera) and FAW early in silk emergence using ICAR-approved bio-agents (Bt / HaNPV) or short-PHI labeled molecules strictly respecting the label Pre-Harvest Interval.',
          'Never spray chemical insecticides within the label PHI before green cob harvest.',
        ],
        criticalCheck:
          'Strict adherence to Pre-Harvest Intervals (PHI) protects consumers and preserves buyer trust in fresh sweet corn supply chains.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Milk-Stage Harvest, Rapid Cooling & Stover Sale',
        timing: '18–24 Days After Silking (~72–82 DAS)',
        summary:
          'Sweet corn sugars convert rapidly to starch at warm ambient temperatures — dawn harvesting with husks intact locks in peak Brix sweetness.',
        practices: [
          'Verify harvest readiness 18–24 days after silk emergence: silks turn dark brown and dry, husks stay tight and fresh green, and pressing a kernel with a thumbnail releases thick creamy milky sap (15–16% TSS on Riventa Sweetking).',
          'Harvest strictly in the cool early morning (5:00–9:00 AM) by snapping cobs downward with green husks intact to prevent moisture loss.',
          'Move harvested cobs immediately out of direct sun into shade or pre-cooling (0–4°C if cold-chain available) — sugar loss runs up to 4× faster at 30°C than under cool storage (ICAR-IIMR).',
          'Immediately harvest the remaining lush green stalks as high-value nutritious green dairy fodder for additional farm revenue.',
        ],
        criticalCheck:
          'Waiting even 3–4 days past peak milk stage causes skins to turn chewy and sweetness to fade into starch.',
      },
    ],
    recommendedProductSlugs: ['sweetking'],
    faqs: [
      {
        question: 'Why must F1 sweet corn be isolated from regular field maize?',
        answer:
          'Sweet corn owes its high sweetness to recessive sugar genes. If wind-borne pollen from ordinary grain maize fertilizes sweet corn silks (the Xenia effect), the resulting kernels become starchy and lose sweetness. Maintain 250–300 m distance or 25–30 days flowering separation.',
      },
      {
        question: 'How do I know the exact day to harvest sweet corn?',
        answer:
          'Harvest 18–24 days after silk emergence when silks brown at the tip, husks remain tight green, and piercing a mid-cob kernel with a thumbnail releases rich milky juice (not watery clear liquid and not thick dough).',
      },
      {
        question: 'Why should sweet corn be harvested early in the morning?',
        answer:
          'Cool morning cobs contain lower field heat, slowing post-harvest enzymatic conversion of sucrose into starch and preserving crisp sweetness during transport to market.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIimrMaize,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.pauLudhiana,
    ],
  },
  {
    slug: 'fodder-and-jowar',
    cropName: 'Multi-Cut Fodder (SSG & Bajra) & Dual-Purpose Jowar',
    scientificName: 'Sorghum bicolor × sudanense · Pennisetum glaucum · Sorghum bicolor',
    group: 'Fodder & Industrial',
    categoryIds: ['fodder', 'jowar'],
    heroImage: MEDIA_ASSETS.cropFodder,
    tagline:
      'High-tonnage multi-cut green forage (4–6 cuts), strict ICAR-IGFRI HCN safety protocols, and drought-resilient dual-purpose hybrid jowar management.',
    seoTitle:
      'Multi-Cut Fodder (SSG & Bajra) & Jowar Cultivation Guide: Land Prep to Harvest | Riventa Seeds',
    seoDescription:
      'Complete ICAR-IGFRI & ICAR-IIMR package of practices for multi-cut SSG fodder, hybrid fodder bajra, and grain/dual-purpose jowar: seed rate, spacing, post-cut nitrogen, HCN safety & harvest.',
    seoKeywords: [
      'multi cut SSG fodder cultivation guide',
      'fodder bajra package of practices ICAR-IGFRI',
      'sorghum HCN toxicity prevention dairy cattle',
      'jowar sorghum cultivation guide ICAR-IIMR',
      'Riventa Feedking Feedmax RJ Virat management',
    ],
    seasons: 'Summer (Feb–May) · Kharif (June–Oct) · Rabi Jowar (Sept–Jan)',
    durationRange: 'First Cut 35–45 Days (Fodder) · 105–120 Days (Grain Jowar)',
    quickSpecs: [
      { label: 'Seed Rate (SSG / Bajra / Jowar)', value: 'SSG 5–10 kg/ha · Bajra 10–15 kg/ha · Jowar 8–10 kg/ha' },
      { label: 'Recommended Spacing', value: 'SSG 30×15 cm · Bajra 30–45 cm rows · Jowar 45×15 cm' },
      { label: 'Stubble Cut Height (Multi-Cut)', value: 'Leave 8–10 cm (3–4 in) stubble for rapid regrowth' },
      { label: 'Post-Cut Top-Dressing', value: '30–45 kg N/ha + light irrigation after every cut' },
      { label: 'ICAR-IGFRI HCN Safety Rule', value: 'Never graze/feed drought-stressed SSG <50–75 cm tall' },
      { label: 'Grain Jowar Storage Moisture', value: 'Harvest at 25–30% · Dry to 11–12% moisture' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Soil Choice, Climate & Crop Purpose',
        timing: 'Pre-Season Planning',
        summary:
          'Sorghum-Sudan Grass (SSG), Fodder Bajra, and Dual-Purpose Jowar thrive under heat and moderate rainfall where maize struggles.',
        practices: [
          'Select well-drained light loam to medium black clay loam soils (pH 6.0–8.0) — avoid waterlogged fields which stall tillering and trigger root rot.',
          'Choose Riventa Feedking (Multi-Cut SSG, first cut in ~35 days) for juicy leafy multi-cut dairy forage, Riventa Feedmax (Multi-Cut Fodder Bajra, ~45 days first cut) for heat/dryland summer forage, and Riventa RJ Virat for dual-purpose grain + sweet fodder jowar.',
          'Sow summer multi-cut fodder from late February to April for continuous green biomass through peak dry dairy months.',
        ],
        criticalCheck:
          'Fodder Bajra is naturally free of HCN (prussic acid) risk, making it an ideal ultra-safe summer companion alongside SSG.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Tillage, Moisture Conservation & Organic Basal',
        timing: '10–14 Days Before Sowing',
        summary:
          'Deep moisture-conserving tillage and abundant FYM fuel vigorous regrowth across 4 to 6 consecutive fodder cuts.',
        practices: [
          'Give 2–3 cross ploughings followed by harrowing and planking to build a firm, fine seedbed suitable for small sorghum/bajra seeds.',
          'Apply 20–25 t/ha well-rotted FYM for multi-cut SSG, 15–20 t/ha for Fodder Bajra, and 10–12 t/ha for grain/dual-purpose Jowar (ICAR-IGFRI / TNAU).',
          'In rainfed dryland jowar belts, form compartmental bunds or ridges-and-furrows ahead of monsoon to capture rainwater in-situ (ICAR-CRIDA).',
        ],
        criticalCheck:
          'Small fodder seeds require a firm, clod-free surface — loose cloddy beds cause erratic emergence and thin stands.',
      },
      {
        stageNumber: 3,
        id: 'seed-treatment',
        title: 'Seed Rate & Seed Protection',
        timing: 'Sowing Day',
        summary:
          'Seed treatment prevents covered kernel smut, seedling blight, and early shoot fly attack.',
        practices: [
          'Follow ICAR-IGFRI / ICAR-IIMR / TNAU seed rates: Multi-Cut SSG 5–10 kg/ha (line sown; up to 15–20 kg/ha for dense leafy broadcast), Multi-Cut Fodder Bajra 10–15 kg/ha, and Grain/Dual-Purpose Jowar 8–10 kg/ha.',
          'Treat sorghum/jowar seed with Thiram or Carbendazim @ 2–3 g/kg against grain smut and seedling rot; in shoot-fly endemic Kharif/Rabi jowar belts, use ICAR-IIMR recommended Imidacloprid seed dressing.',
          'For bajra in downy-mildew prone regions, verify Metalaxyl seed protection on the pack.',
        ],
        criticalCheck:
          'Sow Kharif jowar within 7–10 days of monsoon onset — delayed sowing multiplies Shoot Fly (Atherigona soccata) deadhearts dramatically.',
      },
      {
        stageNumber: 4,
        id: 'sowing-spacing',
        title: 'Line Sowing Geometry & Shallow Depth',
        timing: 'Day 0 (Sowing)',
        summary:
          'Line sowing produces uniform light interception, faster post-cut regeneration, and cleaner weeding than random broadcasting.',
        practices: [
          'Multi-Cut SSG: sow along both sides of 60 cm ridges or flat lines at 30 × 15 cm spacing at 2–3 cm depth (TNAU / ICAR-IGFRI).',
          'Multi-Cut Fodder Bajra: drill in lines spaced 30–45 cm apart at a very shallow 1.5–2.5 cm depth.',
          'Grain / Dual-Purpose Jowar: sow at 45 × 15 cm spacing (maintaining 1.35–1.8 lakh plants/ha) and thin to 1 healthy seedling per hill at 12–15 DAS (ICAR-IIMR).',
        ],
        criticalCheck:
          'Never drill bajra deeper than 2.5 cm — small seeds exhaust energy before breaking through crusted topsoil.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Basal & Post-Cut Regeneration Nutrition',
        timing: 'Basal · 30 DAS · After Every Cut',
        summary:
          'Multi-cut forage removes large quantities of nitrogen with every harvest; timely post-cut urea restores rapid dark-green regrowth.',
        practices: [
          'Multi-Cut SSG (TNAU / ICAR-IGFRI): apply 45:40:40 kg NPK/ha basally + 45 kg N/ha at 30 DAS + 30–45 kg N/ha top-dressed immediately after each cut followed by irrigation.',
          'Fodder Bajra: apply 40:20:20 kg NPK/ha basally + 30–40 kg N/ha at 30 DAS and after every subsequent cut.',
          'Grain / Dual-Purpose Jowar (ICAR-IIMR): apply 60–80 kg N, 30–40 kg P2O5, and 30–40 kg K2O per ha (50% N + 100% P & K basal; remaining 50% N top-dressed at 30 DAS around booting).',
        ],
        criticalCheck:
          'Avoid applying heavy urea to drought-stressed sorghum without immediate irrigation, as high nitrate + moisture stress raises HCN and nitrate levels in young shoots.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Irrigation & Pre-Cut Safety Watering',
        timing: 'Every 8–12 Days (Summer) / Critical Stages (Jowar)',
        summary:
          'Adequate soil moisture maximizes succulent leaf-to-stem ratio in fodder and eliminates drought-induced HCN spikes.',
        practices: [
          'Irrigate summer SSG and Fodder Bajra immediately after sowing, lightly at 4–5 DAS for emergence, and every 8–12 days during hot dry weather.',
          'In SSG, always provide a light irrigation 4–5 days before cutting during dry spells to ensure low HCN and high palatability (ICAR-IGFRI).',
          'For Grain Jowar, critical moisture stages are seedling establishment (15 DAS), primordial initiation/booting (30–40 DAS), flowering (55–65 DAS), and grain filling (75–85 DAS).',
        ],
        criticalCheck:
          'Provide good surface drainage during monsoon — standing water for >24 hours turns bajra and sorghum leaves yellow immediately.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Early Weed Control & Dust Mulching',
        timing: '0–35 DAS',
        summary:
          'Fast early canopy closure suppresses weeds naturally after 35 days if the establishment month is kept clean.',
        practices: [
          'In sole grain jowar or SSG, pre-emergence Atrazine @ 0.5 kg a.i./ha at 2–3 DAS controls annual weeds cleanly (ICAR-IIMR) — omit Atrazine if intercropped with cowpea/legumes.',
          'Perform 1–2 shallow inter-cultivations / hoeings at 20 and 35 DAS to eliminate weeds and create a moisture-saving soil dust mulch in rainfed jowar.',
        ],
        criticalCheck:
          'When mixing fodder cowpea with SSG/bajra for higher dairy protein, rely strictly on shallow hand/mechanical weeding instead of Atrazine.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'Low-Residue Forage & Jowar IPM',
        timing: 'Establishment Through Flowering',
        summary:
          'Forage crops fed directly to dairy animals require cultural and biological pest suppression to keep milk completely residue-free.',
        practices: [
          'In multi-cut fodder, avoid chemical insecticides completely whenever possible — rely on timely sowing, clean bunds, balanced nitrogen, and biological neem/Bt sprays if caterpillars appear.',
          'In grain jowar, control Shoot Fly via timely monsoon sowing + seed treatment; manage Stem Borer (Chilo partellus) via whorl application of neem or ICAR-recommended granules/sprays at 20–30 DAS.',
          'For Kharif Jowar Grain Mold, harvest promptly at physiological maturity rather than leaving ripe panicles exposed to late October rains.',
        ],
        criticalCheck:
          'Never feed green fodder harvested within any chemical spray waiting period to dairy cattle or buffaloes.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Multi-Cut Stubble Height, HCN Rules & Grain Harvest',
        timing: '35–45 DAS First Cut (Fodder) · Physiological Maturity (Jowar)',
        summary:
          'Cutting above the basal regrowth nodes unlocks 4–6 heavy fodder cuts, while strict HCN adherence protects dairy herd health.',
        practices: [
          'Multi-Cut SSG & Bajra Stubble Rule: cut strictly 8–10 cm (3–4 inches) above ground level so basal meristem nodes regenerate rapidly for subsequent cuts every 25–35 days (first cut at ~35 days for Feedking SSG / ~45 days for Feedmax Bajra, or at boot-to-50% flowering for maximum digestible nutrients).',
          'ICAR-IGFRI HCN Safety Protocol for SSG: NEVER feed young tender regrowth shorter than 50–75 cm or severely drought-stressed/wilted standing SSG shoots; irrigate before cutting, sun-wilt chopped forage for 3–4 hours or ensile (silage drops HCN sharply) if any doubt exists.',
          'Grain / Dual-Purpose Jowar: harvest earheads at physiological maturity (black spot at grain base, ~25–30% grain moisture), thresh cleanly, sun-dry grain down to 11–12% moisture for safe storage, and cut sweet green/semi-green stalks for stover.',
        ],
        criticalCheck:
          'Cutting multi-cut fodder flush with the ground destroys regeneration buds and cuts total seasonal biomass nearly in half.',
      },
    ],
    recommendedProductSlugs: ['feedking', 'feedmax', 'rj-virat'],
    faqs: [
      {
        question: 'How do farmers prevent HCN (prussic acid) poisoning in multi-cut SSG fodder?',
        answer:
          'ICAR-IGFRI guidelines are clear: never harvest or graze SSG younger than 35–45 days or shorter than 50–75 cm, avoid feeding severely drought-stressed plants, irrigate 4–5 days prior to cutting during dry spells, and chop/wilt or ensile suspect forage before feeding.',
      },
      {
        question: 'How high above the ground should multi-cut SSG and Fodder Bajra be cut?',
        answer:
          'Leave 8–10 cm (3–4 inches) of stubble above soil level during every harvest so the basal regrowth nodes remain intact, then top-dress 30–45 kg N/ha and irrigate promptly.',
      },
      {
        question: 'What is the safe storage moisture for harvested grain jowar?',
        answer:
          'ICAR-IIMR recommends harvesting grain sorghum at physiological maturity (25–30% moisture) and drying threshed grain thoroughly to 11–12% moisture to prevent grain mold and storage pests.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIgfri,
      VERIFIED_REFS.icarIimrMillets,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.icarCrida,
    ],
  },
  {
    slug: 'cotton',
    cropName: 'Cotton (Regional Crop Support)',
    scientificName: 'Gossypium hirsutum L.',
    group: 'Fodder & Industrial',
    categoryIds: ['cotton'],
    heroImage: MEDIA_ASSETS.cropCotton,
    tagline:
      'Deep black-soil moisture retention, square & boll nutrition, and ICAR-CICR Pink Bollworm IPM with timely 150–160 day crop termination.',
    seoTitle:
      'Cotton Cultivation Guide: Land Preparation to Picking & Pink Bollworm IPM (ICAR-CICR) | Riventa Seeds',
    seoDescription:
      'Complete ICAR-CICR & TNAU cotton management practices: deep summer ploughing, hybrid spacing, split NPK & magnesium/boron boll retention, sucking pest & pink bollworm IPM, and clean picking.',
    seoKeywords: [
      'cotton cultivation guide India ICAR-CICR',
      'cotton package of practices land prep to picking',
      'pink bollworm management cotton ICAR-CICR',
      'cotton NPK fertilizer and boll retention',
      'Riventa Seeds cotton agronomy support',
    ],
    seasons: 'Kharif Irrigated (May–Nov) · Rainfed (June–Dec)',
    durationRange: '150 – 170 Days (Clean Termination Window)',
    quickSpecs: [
      { label: 'Seed Rate', value: 'Hybrids 1.5–2.5 kg/ha · Varieties 10–15 kg/ha (ICAR-CICR)' },
      { label: 'Spacing (Hybrids)', value: '90 × 45–60 cm to 120 × 60 cm (soil fertility based)' },
      { label: 'Soil Preference', value: 'Deep well-drained black cotton soils / red loams (pH 6–8)' },
      { label: 'NPK Reference', value: '80–120 : 40–60 : 40–60 kg NPK/ha (split N)' },
      { label: 'Key IPM Focus', value: 'Pink Bollworm pheromone traps & 150–160 day termination' },
      { label: 'Picking Standard', value: '3–4 dry-boll pickings after morning dew evaporates' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Soil Suitability & Timely Sowing Window',
        timing: 'Pre-Season Planning',
        summary:
          'Cotton requires warm temperatures (21–35°C), abundant sunshine during boll opening, and deep well-drained black or red loamy soils.',
        practices: [
          'Choose deep, well-drained black vertisols or medium-deep red loams with pH 6.0–8.0; avoid waterlogged pockets that trigger parawilt and root rot.',
          'Practice strict crop rotation with cereals (maize/jowar) or pulses — never take ratoon cotton, which acts as a breeding reservoir for Pink Bollworm (ICAR-CICR).',
          'Sow strictly within the state-recommended window (May in North India irrigated belts; June–early July with monsoon onset in Central/South India) to synchronize bolls ahead of peak late-season pest waves.',
        ],
        criticalCheck:
          'Avoid extending cotton beyond 160–170 days — late extra pickings multiply Pink Bollworm carry-over into the next season.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Deep Summer Ploughing & Ridge-Furrow Beds',
        timing: '3–4 Weeks Before Sowing',
        summary:
          'Deep taproot penetration requires breaking hard subsoil pans and solarizing overwintering bollworm pupae.',
        practices: [
          'Perform one deep summer ploughing (20–25 cm) to expose hibernating insect pupae and weed tubers to hot summer sun, followed by 2–3 harrowings (ICAR-CICR / TNAU).',
          'Incorporate 12.5 t/ha well-decomposed FYM or compost evenly prior to final harrowing.',
          'Prepare ridges and furrows at 90–120 cm spacing for irrigated hybrids (or broad-bed furrows in rainfed Vertisols) to optimize both rainwater harvesting and surface drainage.',
        ],
        criticalCheck:
          'Destroy all previous-season cotton stalks and unopened bolls promptly after harvest — never stack old stalks around field borders.',
      },
      {
        stageNumber: 3,
        id: 'seed-treatment',
        title: 'Seed Rate & Sucking-Pest / Root-Rot Readiness',
        timing: 'Sowing Day',
        summary:
          'Protecting germinating cotton against Rhizoctonia seedling rot and early jassids/aphids establishes a strong symmetrical canopy.',
        practices: [
          'Use verified seed rates: 1.5–2.5 kg/ha for hybrid cotton (approx. 2 packets/acre depending on spacing) and 10–15 kg/ha for straight varieties (ICAR-CICR / TNAU).',
          'Check manufacturer seed treatment on packet; where untreated, apply recommended Trichoderma viride or fungicide seed dressing against seedling damping-off.',
          'Plant recommended refuge rows (if specified on approved hybrid packets) strictly per regulatory resistance-management guidelines.',
        ],
        criticalCheck:
          'Store seed packets in cool dry shade prior to sowing; high soil surface heat (>42°C) during dry sowing drastically cuts emergence.',
      },
      {
        stageNumber: 4,
        id: 'sowing-spacing',
        title: 'Dibbling Geometry & Gap Filling',
        timing: 'Day 0 – 10 DAS',
        summary:
          'Balanced canopy spacing lets sunlight penetrate lower fruiting branches where the heaviest bolls form.',
        practices: [
          'Dibble 1–2 seeds per hill at 3–4 cm depth: 90 × 45–60 cm for medium soils or 120 × 60 cm for deep fertile irrigated hybrids (60 × 30 cm for straight varieties).',
          'Thin strictly to 1 vigorous seedling per hill at 12–15 DAS and complete gap filling within 7–10 DAS so crop maturity stays uniform.',
          'In rainfed areas, intercrop 1–2 rows of short-duration greengram, blackgram, or soybean between wide cotton rows for bonus income, weed suppression, and natural-enemy conservation (ICAR-CICR).',
        ],
        criticalCheck:
          'Overly dense spacing shades lower sympodial branches, causing heavy square and young-boll shedding.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Split NPK & Boll-Retention Foliar Nutrition',
        timing: 'Basal · Squaring (35 DAS) · Flowering (60 DAS) · Boll Dev (80 DAS)',
        summary:
          'Measured nitrogen splits combined with potassium, magnesium, and boron curb leaf reddening and prevent square/boll drop.',
        practices: [
          'Apply soil-test balanced NPK: typically 80–120 kg N, 40–60 kg P2O5, and 40–60 kg K2O per ha (ICAR-CICR / TNAU; higher irrigated hybrids up to 120:60:60).',
          'Apply 100% P, 50% K, and 25% N basally; top-dress remaining Nitrogen across 3 splits at squaring (30–35 DAS), flowering (55–60 DAS), and peak boll formation (75–85 DAS) along with the remaining 50% K.',
          'Prevent physiological leaf reddening (Lalya) and improve boll weight with foliar 1% Magnesium Sulphate (MgSO4) + 1–2% Potassium Nitrate (13:0:45) or DAP + 0.1–0.2% Boron at flowering and boll development stages.',
        ],
        criticalCheck:
          'Excessive early nitrogen builds rank leafy plants that attract jassids/whiteflies and shed squares — balance N strictly with K and Mg.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Controlled Furrow/Drip Irrigation & Parawilt Care',
        timing: 'Squaring Through Boll Development',
        summary:
          'Avoid both prolonged drought stress and sudden heavy flooding after a dry spell, which triggers acute cotton parawilt.',
        practices: [
          'Prioritize irrigation at critical reproductive windows: squaring (35–45 DAS), flowering (60–75 DAS), and peak boll development (85–110 DAS).',
          'Use alternate-furrow irrigation or drip irrigation to conserve water and maintain aerated root zones.',
          'Drain excess monsoon water within 24 hours; if sudden wilting (parawilt) appears after bright sunshine following rain, drench affected root zones promptly with ICAR-CICR recommended Cobalt Chloride or Carbendazim + Urea solution per local extension guidance.',
        ],
        criticalCheck:
          'Terminate irrigation once 30–40% of bolls begin opening so bolls burst dry and clean without rot.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: '60-Day Weed-Free Window',
        timing: '0–60 DAS',
        summary:
          'Wide cotton rows remain exposed to sunlight for nearly 2 months, requiring structured early weed management.',
        practices: [
          'Apply pre-emergence Pendimethalin @ 1.0 kg a.i./ha within 24–48 hours of sowing onto moist soil (safe even with pulse intercrops).',
          'Conduct 2–3 inter-cultivations with blade harrows / bullock or tractor cultivators at 20, 40, and 60 DAS coupled with earthing-up to conserve moisture and keep rows clean.',
        ],
        criticalCheck:
          'Never allow Parthenium or Abutilon weeds on bunds — they serve as alternate hosts for cotton mealybug and leaf curl virus vectors.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'ICAR-CICR Pink Bollworm & Sucking Pest IPM',
        timing: 'Weekly Scouting From 30 DAS',
        summary:
          'Window-based ICAR-CICR IPM protects beneficial predators early in the season and intercepts Pink Bollworm precisely from flowering onward.',
        practices: [
          'From 0–60 DAS, conserve natural enemies (ladybird beetles, lacewings, spiders); use yellow sticky traps (10–12/acre) and neem oil (Azadirachtin 1500 ppm) against whitefly, thrips, and aphids — strictly avoid synthetic pyrethroids early in the season.',
          'Install Pink Bollworm pheromone traps @ 5/ha at 45 DAS (flowering start) for monitoring (or mass-trapping/mating disruption per ICAR-CICR advisory).',
          'Inspect 20 green flowers/bolls weekly from 60 DAS for "rosette flowers" (petals spun shut by larvae); destroy rosette flowers manually and spray ICAR-CICR recommended molecules strictly upon crossing the Economic Threshold Level (ETL: 8 moths/trap/night for 3 consecutive nights or 10% rosette flowers/green boll damage).',
        ],
        criticalCheck:
          'Avoid tank-mixing 3–4 arbitrary pesticides — cocktails destroy beneficial insects and trigger severe whitefly outbreaks.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Clean Dry Picking, Grading & Timely Termination',
        timing: '120–160 DAS (3–4 Pickings)',
        summary:
          'Picking clean, dry, fully opened bolls separately from stained bolls commands top ginning grades and breaks pest cycles.',
        practices: [
          'Pick fully burst, dry cotton bolls only after morning dew completely evaporates (typically after 9:30 AM) in 3–4 rounds at 12–15 day intervals.',
          'Use clean cotton cloth picking bags (never synthetic polypropylene bags whose plastic fibres contaminate lint quality) and keep stained/insect-damaged bolls strictly separate from clean white kapas.',
          'Sun-dry harvested kapas lightly on clean tarpaulins down to ~8% moisture before clean dry storage.',
          'Terminate the crop cleanly by 150–160 days, graze sheep/goats on leftover unopened bolls or shred stalks cleanly into soil to eliminate Pink Bollworm carry-over (ICAR-CICR).',
        ],
        criticalCheck:
          'Even a handful of yellow stained or trashy bolls mixed into clean white kapas downgrades the entire market lot.',
      },
    ],
    recommendedProductSlugs: [],
    faqs: [
      {
        question: 'What is the most effective way to stop Pink Bollworm in cotton?',
        answer:
          'ICAR-CICR emphasizes a four-pillar strategy: timely sowing in the recommended window, pheromone trap monitoring from 45 DAS with ETL-based sprays + rosette flower removal, zero ratoon extension, and clean crop termination by 150–160 days with stalk shredding.',
      },
      {
        question: 'How can farmers reduce cotton leaf reddening (Lalya) and boll drop?',
        answer:
          'Split nitrogen cleanly rather than overloading early vegetative growth, maintain adequate potassium and soil drainage, and apply foliar 1% Magnesium Sulphate + 1–2% Potassium Nitrate during flowering and boll development.',
      },
      {
        question: 'Why should cotton be picked in cotton bags after morning dew dries?',
        answer:
          'Damp morning-picked kapas heats up and yellows in storage, while woven synthetic plastic sacks shed synthetic fibres that cause severe ginning contamination penalties.',
      },
    ],
    references: [
      VERIFIED_REFS.icarCicr,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.icarCrida,
      VERIFIED_REFS.soilHealthCard,
    ],
  },
];
