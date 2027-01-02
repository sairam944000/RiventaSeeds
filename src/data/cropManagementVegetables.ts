import { MEDIA_ASSETS } from './company.ts';
import { VERIFIED_REFS } from './verifiedReferences.ts';
import type { CropManagementGuide } from './cropManagementTypes.ts';

export const VEGETABLE_CROP_MANAGEMENT_GUIDES: CropManagementGuide[] = [
  {
    slug: 'hybrid-tomato',
    cropName: 'Hybrid Tomato (F1)',
    scientificName: 'Solanum lycopersicum L.',
    group: 'Vegetable Crops',
    categoryIds: ['vegetables'],
    subCropKeywords: ['tomato'],
    heroImage: MEDIA_ASSETS.cropVegetables,
    tagline:
      '40-mesh insect-proof pro-tray nursery, raised drip mulch beds, calcium-boron fruit firmness, and TYLCV / blight IPM for high-transportability F1 tomatoes.',
    seoTitle:
      'Hybrid Tomato Cultivation Guide: Land Preparation to Harvest (ICAR-IIVR & IIHR) | Riventa Seeds',
    seoDescription:
      'Complete F1 hybrid tomato package of practices: 100–125 g/ha pro-tray nursery, spacing, staking, 125:75:75 NPK + calcium/boron, drip fertigation, TYLCV & blight IPM, and grading.',
    seoKeywords: [
      'hybrid tomato cultivation guide India',
      'tomato package of practices ICAR-IIVR IIHR',
      'tomato seed rate spacing NPK fertigation',
      'tomato leaf curl virus whitefly management',
      'Riventa Vajra-997 Sandhya-11 Indradev tomato',
    ],
    seasons: 'Kharif (June–Oct) · Rabi (Oct–Feb) · Summer (Jan–May)',
    durationRange: '60 – 75 DAT First Picking · 120–150 Days Total',
    quickSpecs: [
      { label: 'Seed Rate (F1 Hybrids)', value: '100–125 g/ha (Varieties: 400–500 g/ha) — ICAR-IIVR' },
      { label: 'Spacing', value: '60×45 / 75×60 cm (Determinate) · 100×50 cm (Staked)' },
      { label: 'Nursery Protection', value: '98-cell pro-trays inside 40-mesh insect-proof net' },
      { label: 'NPK Reference', value: '25 t/ha FYM + 125:75:75 kg NPK/ha (+ fertigation splits)' },
      { label: 'Firmness Nutrition', value: 'Calcium Nitrate + Boron prevent Blossom End Rot' },
      { label: 'Harvest Stage', value: 'Mature green / Breaker stage for distant transport' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Soil Drainage & Fruit-Set Temperature Window',
        timing: 'Pre-Season Planning',
        summary:
          'Tomato sets heavy uniform trusses between 20°C and 28°C on deep, well-drained sandy loam to clay loam soils.',
        practices: [
          'Choose fertile, well-drained loamy soils with pH 6.0–7.0; strictly avoid fields where tomato, brinjal, chilli, or potato suffered bacterial wilt or root-knot nematode in the previous 2 seasons (ICAR-IIHR).',
          'Match Riventa F1 hybrids to season & transport needs: Vajra-997, Sandhya-11, and Indradev (R-559) are bred for firm, uniform fruits suited to Indian market transport.',
          'Note that night temperatures persistently above 26–28°C or below 12°C reduce pollen viability — time transplanting around optimal seasonal windows.',
        ],
        criticalCheck:
          'Rotating tomato after non-solanaceous crops (paddy, maize, marigold, or onion) dramatically reduces soil-borne Fusarium and Bacterial Wilt.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Raised Beds, Organic Basal & Silver-Black Mulch',
        timing: '10–14 Days Before Transplanting',
        summary:
          'Raised beds keep stems dry against collar rot, while silver-black mulch conserves water and repels virus-carrying whiteflies.',
        practices: [
          'Plough deeply 2–3 times, harrow finely, and incorporate 25 t/ha well-rotted FYM enriched with Trichoderma harzianum and Neem Cake (250–500 kg/ha) to suppress soil pathogens and nematodes (ICAR-IIHR).',
          'Form 15–20 cm high raised beds (90–100 cm top width, 120–150 cm center-to-center) with inline drip laterals along bed centers.',
          'Lay 25–30 micron silver-black reflective plastic mulch (silver side up) — silver reflection confuses whiteflies/thrips, suppresses weeds, and keeps fruit clean off wet soil.',
        ],
        criticalCheck:
          'Pre-irrigate mulched beds thoroughly 24 hours before transplanting so root zones are cool and uniformly moist.',
      },
      {
        stageNumber: 3,
        id: 'seed-nursery',
        title: '40-Mesh Pro-Tray Virus-Free Nursery',
        timing: '25–28 Days Before Transplanting',
        summary:
          'Raising seedlings in sterilized coco-peat pro-trays under 40-mesh net is the #1 defense against Tomato Leaf Curl Virus (TYLCV).',
        practices: [
          'Use 100–125 g/ha of F1 hybrid seed (approx. 40–50 g/acre) sown 1 seed per cell in 98-cell pro-trays filled with buffered, Trichoderma-enriched coco-peat (ICAR-IIVR / ICAR-IIHR).',
          'Keep pro-trays strictly inside a 40-mesh UV insect-proof net house to block whiteflies (Bemisia tabaci) and thrips during the most virus-vulnerable first 25 days.',
          'Drench trays once at 12–15 DAS with soluble 19:19:19 (2 g/L) and harden seedlings gently with morning sunlight 3–4 days before transplanting.',
        ],
        criticalCheck:
          'A single whitefly bite in an open nursery can infect a seedling with TYLCV before it ever reaches the main field — never skip insect-proof netting.',
      },
      {
        stageNumber: 4,
        id: 'transplanting-spacing',
        title: 'Evening Transplanting, Spacing & Bamboo/Wire Staking',
        timing: '25–28 Days After Sowing',
        summary:
          'Staking and proper spacing keep fruit trusses clean off wet soil, improve spray reach, and extend picking duration.',
        practices: [
          'Transplant sturdy 4–5 true-leaf seedlings during late afternoon (4:00–6:00 PM) at 60 × 45 cm or 75 × 60 cm (determinate) or 100 × 50 cm (semi-indeterminate staked hybrids) — TNAU / ICAR-IIVR.',
          'Drench root zones lightly with Copper Oxychloride or Trichoderma solution 2–3 days post-transplanting if damping-off history exists.',
          'Install bamboo/GI poles and horizontal twine staking at 25–30 DAT before heavy fruiting branches lodge onto the ground.',
          'Plant 1 border row of African Marigold (Tagetes erecta) around tomato plots 15 days ahead as a verified ICAR-IIHR trap crop for Helicoverpa fruit borer and root-knot nematodes.',
        ],
        criticalCheck:
          'Always punch mulch planting holes cleanly so hot trapped air from under the plastic does not scorch tender seedling stems.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Balanced NPK, Fertigation & Calcium-Boron Firmness',
        timing: 'Basal · Vegetative · Flowering · Fruit Bulking',
        summary:
          'Switching from balanced vegetative NPK to high-potassium, calcium, and boron nutrition during fruiting produces heavy, crack-free, long-shelf-life fruits.',
        practices: [
          'Basal & soil-applied baseline (ICAR-IIVR / TNAU): ~125 kg N, 75 kg P2O5, and 75 kg K2O per ha (high-yielding staked F1 hybrids under drip fertigation often split up to 180–200:100:150 kg NPK/ha based on soil testing).',
          'Under drip fertigation, shift ratios by growth stage: phosphorus-rich starter (12:61:0) in Weeks 1–3, balanced 19:19:19 in Weeks 4–6, and potassium-rich 13:0:45 / 0:0:50 during fruit sizing and picking.',
          'Supply Calcium Nitrate (via drip — NEVER mixed in the same tank with phosphates or sulphates) and foliar Solubor/Boron (0.1–0.2%) from flowering onward to eliminate Blossom End Rot (BER) and radial fruit cracking.',
        ],
        criticalCheck:
          'Mixing Calcium Nitrate with Phosphorus or Sulphate fertilizers in one tank causes instant insoluble white gypsum precipitation that clogs drip emitters.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Consistent Moisture to Prevent Cracking & BER',
        timing: 'Transplanting Through Final Harvest',
        summary:
          'Irregular watering swings (dry spells followed by heavy flooding) directly cause fruit cracking and calcium-transport failure (Blossom End Rot).',
        practices: [
          'Run daily or alternate-day drip irrigation calibrated to crop evapotranspiration (typically 30–45 minutes depending on emitter discharge and season) so root zones stay evenly moist, never soggy.',
          'Under furrow irrigation, irrigate every 5–7 days in summer and 8–10 days in winter — avoid wetting foliage late in the evening to limit blight.',
        ],
        criticalCheck:
          'Blossom End Rot (black sunken fruit bottom) is almost always triggered by uneven irrigation interrupting calcium flow, even when soil calcium is adequate.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Mulch & Inter-Bed Weed Hygiene',
        timing: '0–45 DAT',
        summary:
          'Weed-free furrows remove alternate hosts for whiteflies, leaf miners, and fungal blight spores.',
        practices: [
          'Rely on silver-black plastic mulch on beds and keep inter-bed walkways clean via shallow hand hoeing or directed weeding at 20 and 40 DAT.',
          'Remove solanaceous weeds (Datura, Solanum nigrum, Parthenium) from field bunds continuously — they harbor TYLCV and Tospo/GBNV viruses.',
        ],
        criticalCheck:
          'Avoid deep hoeing close to tomato roots, as root wounds allow Soil Bacterial Wilt (Ralstonia solanacearum) rapid entry.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'TYLCV, Tuta absoluta, Borer & Blight IPM',
        timing: 'Weekly Scouting From Transplanting',
        summary:
          'Proactive vector suppression, pheromone traps, and preventive fungicides protect fruit clusters without chemical residue buildup.',
        practices: [
          'Install yellow sticky traps (whitefly) and blue sticky traps (thrips) @ 10–12/acre plus pheromone traps for Helicoverpa armigera and South American Tomato Pinworm (Tuta absoluta) @ 5/acre (ICAR-IIHR).',
          'Rogue out and bury any early TYLCV-infected curled plants immediately during the first 30 days to halt in-field spread.',
          'For Early Blight (Alternaria) and Late Blight (Phytophthora), prune bottom senescing leaves touching soil for airflow and rotate preventive Mancozeb/Chlorothalonil with systemic Cymoxanil + Mancozeb or Azoxystrobin during cool humid spells.',
          'Manage fruit borers cleanly with HaNPV, Bt, or labeled short-PHI Spinosad / Chlorantraniliprole strictly respecting pre-harvest intervals.',
        ],
        criticalCheck:
          'Check undersides of upper leaves and flower calyxes weekly — Tuta absoluta mines inside leaves and tiny fruit pinholes escalate rapidly if missed.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Maturity-Stage Picking, Shade Cooling & Crate Grading',
        timing: '60–75 DAT Onward (Every 3–4 Days)',
        summary:
          'Picking at the right colour stage for target market distance maximizes mandi realization and minimizes transit bruising.',
        practices: [
          'Pick at Mature Green / Breaker Stage (first blush of pink-orange at blossom end) for distant interstate shipping, Pink Stage for regional wholesale markets, and Firm Red Ripe for local markets or processing (ICAR-IIHR).',
          'Harvest in cool morning hours with clean twisting motion (leaving no sharp stems that puncture neighboring fruits) into ventilated plastic crates lined softly — never overfill woven gunny sacks.',
          'Move crates immediately into shade, sort out cracked or bored fruits, and grade by uniform size and colour.',
        ],
        criticalCheck:
          'Never pack wet rain-soaked tomatoes directly into stacked crates — surface moisture accelerates soft rot (Erwinia) overnight in transit.',
      },
    ],
    recommendedProductSlugs: ['vajra-997', 'sandhya-11', 'indradev-r559'],
    faqs: [
      {
        question: 'How much F1 hybrid tomato seed is needed per hectare?',
        answer:
          'ICAR-IIVR and TNAU recommend 100–125 g/ha (~40–50 g/acre) for F1 hybrid tomatoes raised in pro-trays (compared to 400–500 g/ha for open-pollinated varieties).',
      },
      {
        question: 'What causes black sunken spots at the bottom of tomato fruits?',
        answer:
          'That is Blossom End Rot (BER), a physiological calcium deficiency triggered primarily by erratic watering or excess ammonium nitrogen. Maintain uniform drip irrigation and supply Calcium Nitrate separately from phosphate/sulphate fertilizers.',
      },
      {
        question: 'How do farmers prevent Tomato Leaf Curl Virus (TYLCV)?',
        answer:
          'Start with tolerant F1 hybrids, raise seedlings strictly inside 40-mesh insect-proof net houses, lay silver-black reflective mulch, install yellow sticky traps, and rogue out any early infected plants promptly.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIivr,
      VERIFIED_REFS.icarIihr,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.pauLudhiana,
    ],
  },
  {
    slug: 'hybrid-bhendi',
    cropName: 'Hybrid Bhendi (Okra)',
    scientificName: 'Abelmoschus esculentus (L.) Moench',
    group: 'Vegetable Crops',
    categoryIds: ['vegetables'],
    subCropKeywords: ['bhendi', 'okra'],
    heroImage: MEDIA_ASSETS.cropVegetables,
    tagline:
      'Season-calibrated spacing, YVMV/OLCV whitefly management, and strict 48-hour tender picking for glossy dark-green 5-ridged F1 okra pods.',
    seoTitle:
      'Hybrid Bhendi (Okra) Cultivation Guide: Land Preparation to Harvest (ICAR-IIVR & TNAU) | Riventa Seeds',
    seoDescription:
      'Complete hybrid okra (bhendi) package of practices: summer vs Kharif seed rate (4.5–10 kg/ha) & spacing, 50:50:50 NPK, YVMV/jassid IPM, and 48-hour tender pod harvesting.',
    seoKeywords: [
      'hybrid bhendi okra cultivation guide India',
      'okra package of practices ICAR-IIVR TNAU',
      'bhendi seed rate summer vs kharif',
      'okra yellow vein mosaic virus YVMV control',
      'Riventa Shakti-55 Supreme Sunny Gold bhendi',
    ],
    seasons: 'Kharif (June–Oct) · Summer (Feb–May)',
    durationRange: '45 – 50 DAS First Picking · 100–120 Days Total',
    quickSpecs: [
      { label: 'Seed Rate', value: 'Kharif 4.5–5.0 kg/ha · Summer 8–10 kg/ha (ICAR-IIVR / TNAU)' },
      { label: 'Spacing', value: 'Kharif 45–60 × 30 cm · Summer 30–45 × 15 cm' },
      { label: 'NPK Reference', value: '20–25 t/ha FYM + 50–100 : 50 : 50 kg NPK/ha' },
      { label: 'First Harvest', value: '45–50 DAS (4–6 days after flower opening)' },
      { label: 'Picking Cadence', value: 'Every 2nd day strictly (keeps pods tender & fruiting)' },
      { label: 'Key Protection', value: 'YVMV / OLCV (Whitefly), Jassids & Shoot/Fruit Borer' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Warm-Season Adaptation & Soil Prep',
        timing: 'Pre-Season Planning',
        summary:
          'Okra thrives in warm, sunny climates (25–35°C) on fertile, well-drained sandy loam to clay loam soils with pH 6.0–7.5.',
        practices: [
          'Avoid cold sowing when soil temperature drops below 18°C — okra seed germinates slowly and rots in chilly soils (ICAR-IIVR).',
          'Select virus-tolerant F1 hybrids with short internodes and glossy dark-green 5-ridged pods such as Riventa Shakti-55, Supreme, or Sunny Gold.',
          'Ensure rapid field drainage during Kharif — stagnant water quickly induces leaf yellowing and root rot.',
        ],
        criticalCheck:
          'Never sow okra continuously in the same plot without rotation; root-knot nematodes build rapidly under continuous monocropping.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Deep Tillage, Organic Basal & Ridge Beds',
        timing: '7–12 Days Before Sowing',
        summary:
          'Deep friable soils with rich organic matter support okra’s deep taproot through hot summer picking cycles.',
        practices: [
          'Give 2–3 deep ploughings and harrowings to create a fine, weed-free seedbed.',
          'Incorporate 20–25 t/ha well-decomposed FYM + 250 kg/ha Neem Cake during final tillage (TNAU / ICAR-IIVR).',
          'Form 45–60 cm ridges and furrows for Kharif drainage (or flat/drip beds for Summer) to streamline irrigation and picking walkways.',
        ],
        criticalCheck:
          'Firmly leveled ridges prevent seed washout during sudden June monsoon showers.',
      },
      {
        stageNumber: 3,
        id: 'seed-treatment',
        title: 'Seasonal Seed Rate & Gentle Soaking',
        timing: 'Sowing Day',
        summary:
          'Adjusting seed rate by season balances Kharif branching against compact summer plant canopies.',
        practices: [
          'Follow ICAR-IIVR / TNAU seasonal seed rates: 4.5–5.0 kg/ha (~2 kg/acre) in Kharif when plants grow tall and bushy, and 8–10 kg/ha (~3.5–4 kg/acre) in Summer when canopy growth is more compact.',
          'Check packet for factory seed treatment; for untreated seed in dry summer heat, lightly soak in clean water for 6–8 hours (not >12 hours) and shade-dry slightly before dibbling for faster uniform germination.',
        ],
        criticalCheck:
          'Never soak pre-treated coated hybrid seeds for long periods, as soaking washes away the protective seed dressing.',
      },
      {
        stageNumber: 4,
        id: 'sowing-spacing',
        title: 'Precision Dibbling & Thinning',
        timing: 'Day 0 – 12 DAS',
        summary:
          'Accurate spacing prevents overcrowded tall stems and keeps every node productive.',
        practices: [
          'Dibble 1–2 seeds per hill at 2–3 cm depth: 45–60 × 30 cm in Kharif and 30–45 × 15–20 cm in Summer (ICAR-IIVR / TNAU).',
          'Thin to 1 vigorous plant per hill at 12–15 DAS to maximize stem girth and node density.',
          'Sow 2 border rows of maize/sorghum around the okra perimeter to act as a physical windbreak and barrier against immigrating whiteflies.',
        ],
        criticalCheck:
          'Leaving 2 plants per hill produces thin spindly stems with fewer, shorter pods.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Split NPK for Continuous 60-Day Fruiting',
        timing: 'Basal · 30 DAS · 55 DAS',
        summary:
          'Steady split nitrogen and adequate potassium keep pods dark green, slender, and productive across 25–30 pickings.',
        practices: [
          'Apply TNAU / ICAR-IIVR baseline nutrition: 50:50:50 kg NPK/ha for open-pollinated varieties, scaling up to 80–100:50:50 kg NPK/ha for high-yielding F1 hybrids based on soil testing.',
          'Apply 50% N + 100% P + 100% K basally before sowing; top-dress the remaining 50% N at 30 DAS (and a light booster at 55 DAS during heavy fruiting if leaves pale) followed by earthing-up and irrigation.',
          'Foliar 1% Water-Soluble 19:19:19 or Micronutrient mix during peak picking prevents curved or pale pods.',
        ],
        criticalCheck:
          'Over-applying urea in Kharif drives tall rank vegetation with long internodes and lower pod count per meter of stem.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Regular Moisture for Tender Fibres',
        timing: 'Sowing Through Final Picking',
        summary:
          'Moisture stress makes okra pods tough, fibrous, and stunted within 48 hours.',
        practices: [
          'Irrigate immediately after sowing if soil is dry, lightly at 4–5 DAS for emergence, then every 4–5 days in Summer and 8–10 days in Kharif (as rainfall dictates).',
          'Under drip irrigation, maintain consistent light daily moisture — avoid overhead sprinklers during flowering.',
        ],
        criticalCheck:
          'Moisture fluctuations directly trigger blossom drop and premature lignification (woody pods).',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Early Weed Suppression & Earthing-Up',
        timing: '0–40 DAS',
        summary:
          'Keeping rows weed-free for the first 40 days protects early flowering nodes.',
        practices: [
          'Apply pre-emergence Pendimethalin @ 0.75–1.0 kg a.i./ha within 24–48 hours of sowing onto moist soil.',
          'Follow with 1–2 shallow hand weedings / inter-cultivations at 20 and 35 DAS along with gentle earthing-up.',
        ],
        criticalCheck:
          'Eliminate wild malvaceous weeds (Sida, Abutilon) around bunds — they serve as year-round reservoirs for YVMV and shoot/fruit borer.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'YVMV / OLCV, Jassid & Fruit Borer IPM',
        timing: 'Weekly Scouting From 15 DAS',
        summary:
          'Strict whitefly/jassid suppression and early rogueing safeguard yields while respecting short harvest-interval food safety.',
        practices: [
          'Install yellow sticky traps @ 10–12/acre from 15 DAS to monitor and trap whiteflies (vector of Yellow Vein Mosaic Virus & Enation Leaf Curl Virus) and jassids (Amrasca biguttula).',
          'Rogue out and destroy any early YVMV-yellowed plants immediately before whiteflies transmit the virus across the plot (ICAR-IIVR).',
          'Install pheromone traps @ 5/acre for Shoot & Fruit Borer (Earias vittella); clip and destroy wilted drooping shoot tips manually.',
          'Rotate neem oil (Azadirachtin 1500 ppm), Bt, and short-PHI labeled sprays ONLY immediately AFTER a picking round so full Pre-Harvest Intervals are honored before the next harvest.',
        ],
        criticalCheck:
          'Because okra is picked every 2 days, NEVER use long-persistence toxic insecticides during picking — always spray immediately post-harvest using short-PHI approved molecules or neem/Bt.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: '48-Hour Tender Picking & Gentle Handling',
        timing: '45–50 DAS Onward (Every 2 Days)',
        summary:
          'Strict alternate-day picking maximizes both pod tenderness and total season yield by continuously stimulating new flower nodes.',
        practices: [
          'Begin harvesting 45–50 DAS when pods reach 8–10 cm length (4–6 days after flower opening) and their tips snap crisply with slight finger pressure.',
          'Pick strictly every 2 days (daily in peak hot summer!) using clean cotton gloves and small pruning shears/snips to avoid hand irritation and stem tearing.',
          'Never leave over-mature fibrous pods on the plant — even 2–3 mature seed pods signal the plant hormonally to slow new flowering.',
          'Keep picked pods shaded in ventilated crates or perforated baskets; avoid splashing excessive water onto packed pods which causes blackening and rot.',
        ],
        criticalCheck:
          'Skipping a single 48-hour picking turns premium Grade-A tender okra into woody Grade-C rejects.',
      },
    ],
    recommendedProductSlugs: ['shakti-55', 'supreme', 'sunny-gold'],
    faqs: [
      {
        question: 'Why is bhendi seed rate higher in Summer than in Kharif?',
        answer:
          'In Summer, okra plants grow shorter with fewer side branches, so ICAR-IIVR and TNAU recommend closer spacing (30–45 × 15 cm) and 8–10 kg/ha seed. In Kharif, vigorous branching requires wider 45–60 × 30 cm spacing and only 4.5–5.0 kg/ha seed.',
      },
      {
        question: 'How often should hybrid okra pods be harvested?',
        answer:
          'Pick strictly every 2 days (every 48 hours) once pods reach 8–10 cm and snap cleanly at the tip. Leaving over-mature pods on stems slows subsequent flowering and cuts total yield.',
      },
      {
        question: 'How should pest sprays be timed during active bhendi picking?',
        answer:
          'Always prioritize neem (Azadirachtin), sticky traps, and Bt, and apply any labeled short-PHI spray immediately AFTER completing a harvest round so waiting periods are strictly honored.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIivr,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.icarIihr,
    ],
  },
  {
    slug: 'chilli-and-brinjal',
    cropName: 'Hybrid Chilli & Brinjal (Eggplant)',
    scientificName: 'Capsicum annuum L. · Solanum melongena L.',
    group: 'Vegetable Crops',
    categoryIds: ['vegetables'],
    subCropKeywords: ['chilli', 'brinjal', 'eggplant'],
    heroImage: MEDIA_ASSETS.cropVegetables,
    tagline:
      'Insect-proof pro-tray seedlings, distinguishing thrips vs mites leaf curl, pheromone-led shoot & fruit borer IPM, and multi-picking nutrition.',
    seoTitle:
      'Hybrid Chilli & Brinjal Cultivation Guide: Land Prep to Harvest (ICAR-IIVR & IIHR) | Riventa Seeds',
    seoDescription:
      'Complete hybrid chilli and brinjal package of practices: pro-tray nursery, spacing, 100–120:50–60:50–60 NPK, thrips vs mites leaf curl IPM, Leucinodes shoot & fruit borer control, and harvest.',
    seoKeywords: [
      'hybrid chilli cultivation guide India',
      'brinjal cultivation package of practices ICAR-IIVR',
      'chilli leaf curl thrips vs mites identification',
      'brinjal shoot and fruit borer pheromone IPM',
      'Riventa Rajput Manju Royal Purple Durga',
    ],
    seasons: 'Kharif (June–Jan) · Rabi (Sept–Apr) · Summer (Jan–June)',
    durationRange: '60–75 DAT First Picking · 150–180 Days Long Harvest',
    quickSpecs: [
      { label: 'Seed Rate (Hybrids)', value: 'Chilli 400–500 g/ha · Brinjal 200–250 g/ha (ICAR-IIVR)' },
      { label: 'Spacing', value: 'Chilli 60×45 / 75×60 cm · Brinjal 75×60 / 90×60 cm' },
      { label: 'NPK Reference', value: 'Chilli 120:60:60 · Brinjal 100:50:50 kg NPK/ha + 25 t FYM' },
      { label: 'Chilli Curl Rule', value: 'Upward boat curl = Thrips · Downward curl = Yellow Mites' },
      { label: 'Brinjal Borer IPM', value: 'Clip wilted shoots + 12–15 Lucilure pheromone traps/ha' },
      { label: 'Harvest Index', value: 'Chilli green 60–75 DAT or full red · Brinjal glossy tender' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Well-Drained Soils & Bacterial Wilt Rotation',
        timing: 'Pre-Season Planning',
        summary:
          'Both chilli and brinjal are long-duration solanaceous crops that reward strict drainage and clean non-solanaceous crop rotations.',
        practices: [
          'Select well-drained sandy loam to medium black clay loam soils (pH 6.0–7.0); chilli roots suffocate rapidly under standing water, triggering Phytophthora root rot and blossom drop.',
          'Rotate away from tomato, potato, chilli, or brinjal for at least 2 seasons to break Bacterial Wilt (Ralstonia solanacearum) and root-knot nematode cycles (ICAR-IIHR).',
          'Choose proven F1 hybrids tailored to regional market segments: Riventa Rajput Chilli & Manju (CX-45) for pungent glossy chillies, and Royal Purple & Durga for uniform glossy brinjals.',
        ],
        criticalCheck:
          'Never plant chilli in poorly drained low-lying basins during heavy monsoon — raised beds are mandatory.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Raised Drip Beds, Neem Cake & Bio-Enriched FYM',
        timing: '10–15 Days Pre-Transplanting',
        summary:
          'Enriching raised beds with Trichoderma-colonized organic manure establishes resilient root systems for 5–6 months of picking.',
        practices: [
          'Plough 2–3 times deeply, harrow finely, and incorporate 25 t/ha well-rotted FYM + 250–500 kg/ha Neem Cake enriched with Trichoderma viride / Pseudomonas fluorescens (ICAR-IIVR / TNAU).',
          'Form 20 cm high raised beds with inline drip lines and optional silver-black mulch to keep root zones airy, suppress weeds, and repel thrips/aphids.',
        ],
        criticalCheck:
          'Ensure perimeter drainage trenches are deeper than inter-bed furrows so cloudburst runoff exits the plot immediately.',
      },
      {
        stageNumber: 3,
        id: 'seed-nursery',
        title: 'Protected Pro-Tray Nursery (30–35 Days)',
        timing: '30–35 Days Before Transplanting',
        summary:
          'Virus-free, strong-rooted pro-tray seedlings dramatically cut transplanting shock and early Gemini/CMV virus losses.',
        practices: [
          'Seed rates (ICAR-IIVR / TNAU): Hybrid Chilli 400–500 g/ha (varieties 1.0–1.5 kg/ha); Hybrid Brinjal 200–250 g/ha (varieties 375–500 g/ha).',
          'Sow 1 seed per cell in 98-cell coco-peat pro-trays under 40-mesh insect-proof netting to protect seedlings from thrips, whiteflies, and aphids.',
          'Avoid over-watering trays late in the afternoon (prevents Pythium damping-off) and harden seedlings gently 4–5 days prior to transplanting.',
        ],
        criticalCheck:
          'Chilli seedlings take 30–35 days (slightly longer than tomato) to form sturdy woody stems; never transplant soft leggy seedlings.',
      },
      {
        stageNumber: 4,
        id: 'transplanting-spacing',
        title: 'Evening Transplanting & Barrier Crops',
        timing: '30–35 Days After Sowing',
        summary:
          'Proper spacing and maize/sorghum perimeter barriers keep wind-borne sucking pests out of the main crop.',
        practices: [
          'Transplant in cool late afternoons at 60 × 45 cm or 75 × 60 cm for hybrid chilli and 75 × 60 cm to 90 × 60 cm for bushy hybrid brinjal (ICAR-IIVR / TNAU).',
          'Plant 2 border rows of tall maize or sorghum 15 days before transplanting around chilli fields to intercept incoming thrips and aphids.',
          'Provide light bamboo staking for heavy-fruiting tall brinjal or chilli hybrids so laden branches do not break in monsoon winds.',
        ],
        criticalCheck:
          'Give a light life-saving irrigation immediately after transplanting and again at 3 DAT for 98%+ field establishment.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Multi-Split NPK & Fruit-Set Micronutrients',
        timing: 'Basal · 30 DAT · 60 DAT · 90 DAT',
        summary:
          'Chilli and brinjal harvest over many flushes; steady split nitrogen, phosphorus, potassium, and boron sustain continuous flowering.',
        practices: [
          'Baseline soil-test NPK (TNAU / ICAR-IIVR): Chilli 120:60:60 kg NPK/ha (split N in 3–4 doses at basal, 30, 60, and 90 DAT); Brinjal 100:50:50 kg NPK/ha (higher-yielding fertigated F1 hybrids adjusted per Soil Health Card).',
          'Supply 100% P and 50% K basally, and top-dress remaining K during peak fruit bulking to enhance glossy brinjal skin and bright red chilli capsaicin/colour.',
          'Prevent chilli flower drop during hot weather via balanced soil moisture and foliar Calcium + Boron (0.1%) or NAA (Planofix strictly at labeled 10–20 ppm concentration — never overdose).',
        ],
        criticalCheck:
          'Overdosing synthetic PGRs or excessive urea causes deformed leaves and heavy flower abscission.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Regulated Moisture Without Root Saturation',
        timing: 'Transplanting Through Final Flush',
        summary:
          'Chilli needs light, frequent, aerated watering; brinjal requires steady moisture for bitter-free, glossy fruits.',
        practices: [
          'Maintain light, consistent moisture via drip or shallow alternate furrows every 5–7 days in dry weather (8–10 days in winter).',
          'Avoid both severe wilting (triggers chilli flower drop and bitter/seedy brinjal) and prolonged root saturation (causes Phytophthora wilt).',
        ],
        criticalCheck:
          'If chilli leaves droop at midday despite wet soil, check roots immediately for fungal/bacterial wilt rather than adding more water.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Clean Furrows & Early Earthing-Up',
        timing: '0–50 DAT',
        summary:
          'Clean alleys limit sucking pest reservoirs and ease repeated hand picking.',
        practices: [
          'Use plastic mulch on raised beds or apply pre-emergence Pendimethalin @ 1.0 kg a.i./ha 2–3 days before transplanting onto moist soil.',
          'Conduct 2 shallow inter-cultivations / hand weedings at 25 and 45 DAT with gentle earthing-up around stem collars.',
        ],
        criticalCheck:
          'Always sanitize hands/tools if working near any wilted plants to avoid spreading bacterial wilt across rows.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'Precision IPM: Thrips vs Mites & Brinjal Shoot/Fruit Borer',
        timing: 'Weekly Scouting From 15 DAT',
        summary:
          'Correct pest diagnosis prevents wasted sprays — thrips and yellow mites cause opposite chilli leaf curls and require different chemistries.',
        practices: [
          'Chilli Leaf Curl Diagnosis (ICAR-IIVR / IIHR): UPWARD boat-shaped leaf curling = Thrips (Scirtothrips dorsalis) -> use blue sticky traps + neem / Spinosad / Fipronil rotation. DOWNWARD inverted curling with elongated petioles & bronzed undersides = Yellow Mites (Polyphagotarsonemus latus) -> use dedicated acaricides (Wettable Sulphur, Spiromesifen, or Propargite; standard insecticides do NOT kill mites!).',
          'Chilli Anthracnose / Dieback (Colletotrichum): treat seeds cleanly, avoid overhead watering, and rotate preventive Azoxystrobin / Tebuconazole + Trifloxystrobin during humid fruiting.',
          'Brinjal Shoot & Fruit Borer (Leucinodes orbonalis — ICAR-IIVR IPM): clip and destroy drooping wilted shoots weekly BEFORE larvae pupate, install Lucilure pheromone traps @ 12–15/ha (mass trapping), and rotate neem / Bt / labeled short-PHI Spinetoram or Emamectin benzoate only when crossing 5% damage.',
        ],
        criticalCheck:
          'Spraying generic insecticides for downward mite curl makes mite outbreaks worse by killing predatory mites — inspect leaf undersides with a 10× lens first.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Timely Glossy Picking & Hygienic Chilli Drying',
        timing: '60–75 DAT Onward',
        summary:
          'Harvesting brinjal while seeds stay soft and drying red chillies hygienically off bare soil delivers top market value.',
        practices: [
          'Green Chilli: harvest firm, full-sized, glossy green pods with intact green pedicels from 60–70 DAT every 7–10 days.',
          'Red Dry Chilli: pick fully ripe, deep-red pods and sun-dry cleanly on elevated mesh/tarpaulins (never bare soil) down to 8–10% moisture to preserve bright ASTA colour and prevent aflatoxin.',
          'Brinjal: harvest glossy, tender fruits with fresh green calyx every 4–5 days BEFORE skin turns dull matte and internal seeds harden.',
          'Pack both crops gently into ventilated plastic crates in shade to avoid bruising and heat sweating.',
        ],
        criticalCheck:
          'Harvesting brinjal just 3 days too late turns glossy sweet fruits dull, spongy, and seedy.',
      },
    ],
    recommendedProductSlugs: ['rajput-chilli', 'manju-cx45', 'royal-purple', 'durga'],
    faqs: [
      {
        question: 'How can I tell if chilli leaf curl is caused by Thrips or Mites?',
        answer:
          'Thrips cause UPWARD boat-shaped leaf curling, whereas Yellow Mites cause DOWNWARD inverted curling with elongated leaf stalks and bronze undersides. Mites require specific acaricides (such as wettable sulphur or spiromesifen), not ordinary insecticides.',
      },
      {
        question: 'What is the ICAR-IIVR IPM method for Brinjal Shoot & Fruit Borer?',
        answer:
          'Combine weekly manual clipping and burial of wilted shoots, mass trapping with 12–15 pheromone traps (Lucilure) per hectare, clean disposal of bored fruits, and rotational neem/Bt/labeled short-PHI sprays only when thresholds are crossed.',
      },
      {
        question: 'When should hybrid brinjal be harvested for best mandi price?',
        answer:
          'Harvest every 4–5 days when fruits attain full varietal size and glossy colour while flesh still yields slightly to thumb pressure and internal seeds remain soft and immature.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIivr,
      VERIFIED_REFS.icarIihr,
      VERIFIED_REFS.tnauAgritech,
    ],
  },
  {
    slug: 'onion',
    cropName: 'Onion (Kharif, Rangda & Rabi)',
    scientificName: 'Allium cepa L.',
    group: 'Vegetable Crops',
    categoryIds: ['vegetables'],
    subCropKeywords: ['onion', 'nasik', 'ganga white', 'light red'],
    heroImage: MEDIA_ASSETS.cropVegetables,
    tagline:
      '15 cm Broad Bed Furrow (BBF) drainage, Sulphur-balanced nutrition, Stemphylium/Thrips IPM, and ICAR-DOGR windrow curing for long-shelf-life bulbs.',
    seoTitle:
      'Onion Cultivation Guide: Land Prep, BBF, Sulphur NPK, Curing & Storage (ICAR-DOGR) | Riventa Seeds',
    seoDescription:
      'Complete ICAR-DOGR onion package of practices for Kharif, Rangda & Rabi: 8–10 kg/ha nursery, 15 cm BBF beds, 15×10 cm spacing, NPK + 20–30 kg Sulphur/ha, thrips/purple blotch IPM & 2.5 cm neck curing.',
    seoKeywords: [
      'onion cultivation guide India ICAR-DOGR',
      'Kharif and Rabi onion package of practices',
      'onion sulphur fertilizer dose pungency',
      'onion curing and storage neck length ICAR-DOGR',
      'Riventa Nasik Red N-53 Ganga White Light Red onion',
    ],
    seasons: 'Kharif (June–Nov) · Late Kharif/Rangda (Aug–Feb) · Rabi (Nov–May)',
    durationRange: '100 – 130 DAT (Season & Variety Dependent)',
    quickSpecs: [
      { label: 'Seed Rate (Transplanted)', value: '8–10 kg/ha (~3–4 kg/acre) — ICAR-DOGR' },
      { label: 'Bed Architecture', value: '15 cm Raised Broad Bed Furrow (BBF), 120 cm wide' },
      { label: 'Spacing', value: '15 × 10 cm (shallow 1–1.5 cm planting depth)' },
      { label: 'NPK + Sulphur', value: '75–110 : 40–50 : 40–50 kg NPK + 20–30 kg S/ha' },
      { label: 'Harvest Index', value: '50–75% natural neck fall (Rabi); stop water 10–15d prior' },
      { label: 'Curing & Neck Cut', value: '3–5 days windrow + 10–15d shade; leave 2–2.5 cm neck' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Season-Matched Variety & Well-Drained Loam',
        timing: 'Pre-Season Planning',
        summary:
          'Onion bulb initiation responds strictly to day length and temperature — matching variety to Kharif, Rangda, or Rabi prevents premature bolting and doubles.',
        practices: [
          'Select deep, friable, well-drained sandy loam to silt loam soils rich in humus (pH 6.0–7.5) — heavy waterlogged clays cause misshapen bulbs and basal rot (ICAR-DOGR).',
          'Match variety to season: Riventa Nasik Red (N-53) is iconic for Kharif / Rangda dark red bulbs, Light Red excels in high-storage Rabi belts, and Ganga White targets dehydration and fresh white-onion markets.',
          'Avoid using over-aged seedlings (>55 days) or exposing young transplants to cold spells, which induce premature flowering (bolting).',
        ],
        criticalCheck:
          'Planting a strict Rabi variety in peak Kharif causes poor bulbing and heavy neck-thick doubles — always align variety with season.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Broad Bed Furrow (BBF) Raised Beds & Organic Matter',
        timing: '10–15 Days Before Transplanting',
        summary:
          'ICAR-DOGR research confirms 15 cm raised BBF beds dramatically reduce Kharif bulb rot and raise marketable bulb size by 15–25%.',
        practices: [
          'Plough 2–3 times deeply, crush clods thoroughly, and incorporate 15–20 t/ha well-rotted FYM enriched with Trichoderma viride (never fresh undecomposed manure, which triggers root maggots and thick necks).',
          'Form 15 cm high, 120 cm wide Broad Bed Furrows (BBF) with 30–45 cm drainage furrows between beds — mandatory in Kharif and ideal for drip/micro-sprinkler Rabi plots (ICAR-DOGR).',
        ],
        criticalCheck:
          'Onion has a shallow fibrous root system concentrated in the top 15–20 cm — fine, level, non-compacted topsoil is essential.',
      },
      {
        stageNumber: 3,
        id: 'seed-nursery',
        title: 'Raised Nursery Beds & Damping-Off Control',
        timing: '40–50 Days Before Transplanting',
        summary:
          'Sturdy pencil-thick 45-day seedlings raised on solarized raised beds survive transplanting cleanly without basal rot.',
        practices: [
          'Sow 8–10 kg/ha (~3–4 kg/acre) fresh certified seed in 500 m² raised nursery beds (1 m wide, 15 cm high) enriched with sieved compost + Trichoderma (ICAR-DOGR / TNAU).',
          'Treat seed with Thiram or Carbendazim @ 2 g/kg before line-sowing at 5–7 cm row spacing and 1 cm shallow depth; mulch lightly with straw until germination (6–8 DAS), then remove promptly.',
          'Never store leftover onion seed beyond 1 year — onion seed loses germination vigour faster than almost any other vegetable crop.',
        ],
        criticalCheck:
          'Drain nursery beds cleanly and avoid evening watering to stop Pythium damping-off patches.',
      },
      {
        stageNumber: 4,
        id: 'transplanting-spacing',
        title: 'Shallow Transplanting & Precision Spacing',
        timing: '40–45 DAS (Kharif) · 45–50 DAS (Rabi)',
        summary:
          'Planting onion crowns too deep produces elongated bottle-necked bulbs that split and rot in storage.',
        practices: [
          'Uproot healthy 40–50 day seedlings gently (pencil-lead thickness), dip roots briefly in Carbendazim (0.1%) + Carbosulfan solution if soil pests/rot history exists (ICAR-DOGR), and transplant at 15 × 10 cm spacing.',
          'Plant shallowly (1.0–1.5 cm depth) — deep planting delays bulbing and creates thick necks.',
          'Keep transplanting date uniform within a plot so neck-fall maturity arrives synchronously.',
        ],
        criticalCheck:
          'Avoid clipping seedling tops excessively during Kharif rain — open cut tips invite Stemphylium and Purple Blotch spores.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'NPK + Essential Sulphur (20–30 kg S/ha) Nutrition',
        timing: 'Basal · 30 DAT · 45 DAT (Stop N After 50 DAT!)',
        summary:
          'Sulphur is the signature nutrient of onion pungency, bulb firmness, and storage life — while late nitrogen ruins storability.',
        practices: [
          'Apply ICAR-DOGR recommended NPK: 75–110 kg N, 40–50 kg P2O5, and 40–50 kg K2O per ha (Kharif ~75:40:40; Rabi ~110:40:60) PLUS 20–30 kg elemental Sulphur (or via Single Super Phosphate / Gypsum / Bentonite Sulphur) per ha.',
          'Apply 100% P, 100% K, 100% S, and 1/3 N basally; split remaining Nitrogen at 30 DAT and 45 DAT strictly.',
          'STOP all nitrogen applications completely after 45–50 DAT — late nitrogen produces thick succulent necks, bolters, and severe post-harvest rotting in storage (ICAR-DOGR).',
        ],
        criticalCheck:
          'High late-season urea makes bulbs look big at harvest but causes up to 40% rotting losses within 60 days of storage.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Light Frequent Irrigation & Pre-Harvest Cut-Off',
        timing: 'Transplanting Until 10–15 Days Before Harvest',
        summary:
          'Shallow onion roots need frequent light watering during bulbing, followed by a strict dry finish for tight skin curing.',
        practices: [
          'Irrigate lightly via drip or micro-sprinkler (preferred by ICAR-DOGR for 30–40% water saving and lower thrips pressure) every 3–4 days, or surface irrigate every 6–8 days in Rabi.',
          'Maintain steady moisture during bulb initiation and bulking (45–85 DAT) — drought followed by sudden irrigation splits bulbs into doubles.',
          'STOP irrigation completely 10–15 days before harvest (once 25–50% tops start softening) to dry outer skins tightly.',
        ],
        criticalCheck:
          'Irrigating close to harvest washes away dry outer tunic skins and triggers bacterial soft rot in storage.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Early Weed Suppression (Non-Competitive Canopy)',
        timing: '0–45 DAT',
        summary:
          'Narrow upright onion leaves provide almost zero shade against weeds — early weed competition slashes bulb size severely.',
        practices: [
          'Apply ICAR-DOGR recommended pre-emergence Pendimethalin @ 1.0 kg a.i./ha or Oxyfluorfen @ 0.15–0.20 kg a.i./ha right before transplanting (or within 3 DAT followed by light irrigation).',
          'Follow with 1–2 shallow hand weedings at 30 and 45 DAT to keep BBF beds clean without bruising swelling bulbs.',
        ],
        criticalCheck:
          'Avoid deep hoeing after 45 DAT — nicking developing onion bulbs invites Aspergillus black mould and soft rot.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'Thrips, Purple Blotch & Stemphylium Blight IPM',
        timing: 'Weekly Scouting From 20 DAT',
        summary:
          'Onion Thrips create silvery leaf scars that directly open entry wounds for Purple Blotch and Stemphylium — controlling both together is critical.',
        practices: [
          'Plant 2 border rows of maize around onion plots 15 days before transplanting and install blue sticky traps to intercept Onion Thrips (Thrips tabaci) — ICAR-DOGR.',
          'Always include a non-ionic silicone spreader/sticker (0.5 mL/L) when spraying onions — waxy vertical onion leaves shed plain water droplets right off!',
          'Rotate thrips sprays (Fipronil, Spinosad, Carbosulfan, or Profenofos) and combine with preventive Mancozeb / Tebuconazole / Azoxystrobin + Difenoconazole when humid dew favors Purple Blotch (Alternaria porri) or Stemphylium blight.',
          'In Kharif, guard against Anthracnose (Twister disease) via BBF drainage and timely Carbendazim/Tebuconazole sprays.',
        ],
        criticalCheck:
          'Spraying onion without a sticker/spreader wastes over 50% of the spray solution off the waxy leaves.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Natural Neck-Fall Harvest, Windrow Curing & 2.5 cm Neck Storage',
        timing: '50–75% Natural Neck Fall (Rabi)',
        summary:
          'Proper two-stage curing (field windrow + shade) and leaving a 2–2.5 cm neck cut are ICAR-DOGR’s gold standard for 4–6 month Rabi storage.',
        practices: [
          'Harvest Rabi onions when 50–75% of plant tops naturally fall over (neck fall) and leaves turn yellowish; harvest Kharif onions once bulbs reach full size and necks soften (as Kharif onions often do not topple completely).',
          'Field Windrow Curing (3–5 days): lay harvested bulbs in neat rows so the green leaves of each row shade the bulbs of the previous row from direct sunscald (ICAR-DOGR).',
          'Cut dried foliage cleanly leaving strictly a 2.0–2.5 cm neck above the bulb shoulder — cutting flush into the bulb opens a direct highway for storage rot!',
          'Shade-cure bulbs in a well-ventilated shed for 10–15 days until outer skins rustle dry and necks seal tight; grade out doubles, bolters, and bruised bulbs before storing in ventilated bamboo/bottom-aerated chawls (65–70% RH).',
        ],
        criticalCheck:
          'Never force-flatten green onion tops prematurely by rolling barrels — wait for natural physiological neck softening.',
      },
    ],
    recommendedProductSlugs: ['nasik-red-n53', 'ganga-white', 'light-red'],
    faqs: [
      {
        question: 'Why does ICAR-DOGR recommend 20–30 kg Sulphur per hectare in onions?',
        answer:
          'Sulphur is a core building block of onion allyl-propyl disulphide compounds, directly increasing pungency, dry-matter firmness, skin colour, and post-harvest storage durability.',
      },
      {
        question: 'How long should the neck be left when cutting cured onion tops?',
        answer:
          'Always leave 2.0 to 2.5 cm of dry neck above the bulb shoulder after 3–5 days of windrow curing. Cutting the neck flush exposes fleshy scales to bacterial and fungal storage rot.',
      },
      {
        question: 'Why should nitrogen fertilization stop after 45–50 DAT in onions?',
        answer:
          'Late nitrogen keeps necks thick, green, and fleshy past maturity, delaying neck seal and causing severe sprouting and rotting inside storage structures.',
      },
    ],
    references: [
      VERIFIED_REFS.icarDogr,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.icarIivr,
    ],
  },
  {
    slug: 'cucurbits-and-watermelon',
    cropName: 'Watermelon, Pumpkin & Gourds (Cucurbits)',
    scientificName: 'Citrullus lanatus · Cucurbita moschata · Momordica · Lagenaria · Luffa · Cucumis',
    group: 'Vegetable Crops',
    categoryIds: ['vegetables'],
    subCropKeywords: [
      'watermelon',
      'pumpkin',
      'gourd',
      'cucumber',
      'kranti',
      'amrut',
      'supermax',
      'jumbostar',
      'kavya',
      'nita gold',
      'divya',
      'jayanti',
      'surya',
    ],
    heroImage: MEDIA_ASSETS.cropVegetables,
    tagline:
      'Pit/drip bed preparation, pandal trellising, morning honeybee pollination protection, Cue-Lure Fruit Fly IPM, and Brix-peak harvesting across all cucurbits.',
    seoTitle:
      'Watermelon, Pumpkin & Gourd Cultivation Guide: Land Prep to Harvest (ICAR-IIHR & IIVR) | Riventa Seeds',
    seoDescription:
      'Complete cucurbit package of practices for watermelon, pumpkin, bitter, bottle, ridge & sponge gourds and cucumber: pit/mulch prep, 3.5–5 kg/ha seed rate, pandal trellis, honeybee safety, cue-lure fruit fly IPM & harvest.',
    seoKeywords: [
      'watermelon cultivation guide India ICAR-IIHR',
      'bitter bottle ridge sponge gourd pandal trellis',
      'cucurbit fruit fly cue lure trap IPM',
      'watermelon harvest maturity tendril ground spot Brix',
      'Riventa Kranti Amrut Red Supermax-75 Kavya Nita Gold',
    ],
    seasons: 'Summer (Jan–May) · Kharif (June–Oct) · Mild Rabi South India',
    durationRange: '45–60 DAS (Cucumber/Gourds) · 75–95 DAS (Watermelon/Pumpkin)',
    quickSpecs: [
      { label: 'Seed Rate', value: 'Watermelon & Gourds 3.5–5.0 kg/ha (Hybrids ~1–2 kg/ha)' },
      { label: 'Spacing', value: 'Watermelon/Pumpkin 2.0–2.5 × 1.0–1.5 m · Trellis Gourds 2.0 × 1.5 m' },
      { label: 'NPK Reference', value: 'Watermelon 100:50:50 · Gourds 60–80:40–50:40–50 kg/ha + FYM' },
      { label: 'Pollination Rule', value: 'Never spray insecticides 6–11 AM when honeybees pollinate!' },
      { label: 'Fruit Fly IPM', value: 'Cue-Lure pheromone traps @ 10–15/ha + protein bait sprays' },
      { label: 'Watermelon Harvest', value: 'Dry adjacent tendril · Creamy ground spot · Dull hollow thud' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Warm Sandy Loams & Sunshine Needs',
        timing: 'Pre-Season Planning',
        summary:
          'Cucurbits thrive in warm, dry, bright sunshine (24–32°C) on deep well-drained sandy loam to alluvial soils that build high fruit sugars.',
        practices: [
          'Choose light, well-drained sandy loam or river-bed alluvial soils (pH 6.0–7.0) — heavy waterlogged soils trigger Fusarium wilt and bland, watery watermelons (ICAR-IIHR / TNAU).',
          'Select high-performing F1 cucurbit hybrids: Riventa Kranti, Amrut Red, and Supermax-75 (Watermelon); Jumbostar (Pumpkin); Kavya (Bottle Gourd); Nita Gold RG-413 (Bitter Gourd); Divya (Ridge Gourd); Jayanti (Sponge Gourd); Surya-722 (Cucumber).',
          'For summer watermelon, sow January–February so ripening occurs during dry sunny April–May days for peak 11–13% Brix sweetness.',
        ],
        criticalCheck:
          'Excessive rain during watermelon ripening dilutes fruit sugar (Brix) and increases gummy stem blight and fruit cracking.',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Enriched Pits, Raised Drip Mulch Beds & Pandal Structure',
        timing: '10–14 Days Before Sowing',
        summary:
          'Localized pit enrichment or raised plastic-mulch drip beds maximize root oxygen while pandal trellises double marketable straight gourd yields.',
        practices: [
          'Traditional Basin/Channel method: dig 30 × 30 × 30 cm pits along irrigation channels and fill each pit with 3–5 kg well-rotted FYM + 100 g Neem Cake + Trichoderma + basal NPK (TNAU / ICAR-IIVR).',
          'Modern Commercial Watermelon / Cucumber: prepare 90 cm wide raised beds spaced 2.0–2.5 m center-to-center with inline drip and silver-black mulch to keep vines off damp soil and repel virus-carrying thrips/aphids.',
          'For Bitter, Bottle, Ridge, and Sponge Gourds, erect a sturdy 2-meter overhead bamboo/GI wire Pandal (bower) or vertical trellis — trellised gourds stay straight, blemish-free, and suffer far less fruit rot than ground-trailing vines (ICAR-IIHR).',
        ],
        criticalCheck:
          'Ensure watermelon vine-running alleys between raised beds are dry and clean so resting fruits do not rot on wet mud.',
      },
      {
        stageNumber: 3,
        id: 'seed-treatment',
        title: 'Seed Rate, Treatment & Optional Pro-Tray Start',
        timing: 'Sowing Day (or 14 Days Ahead in Pro-Trays)',
        summary:
          'Quick warm germination prevents Pythium damping-off in thick-coated gourd and watermelon seeds.',
        practices: [
          'Seed rates (ICAR-IIVR / TNAU): standard open-pollinated 3.5–5.0 kg/ha; high-precision F1 hybrid watermelon and gourds ~0.8–2.0 kg/ha depending on seed size and bed spacing.',
          'For hard-coated bitter gourd and bottle gourd (untreated seed only), soak in clean lukewarm water for 12–24 hours and keep in moist cloth 24 hours for uniform rapid emergence; do not soak pre-treated coated F1 seeds excessively.',
          'Raising expensive F1 watermelon or gourd seedlings in 50-cell coco-peat pro-trays for 12–15 days (transplant before roots coil!) gives 98% uniform stand and avoids rodent seed theft.',
        ],
        criticalCheck:
          'Never hold cucurbit seedlings in pro-trays past 15–18 days — root-bound cucurbit seedlings stall permanently after transplanting.',
      },
      {
        stageNumber: 4,
        id: 'sowing-spacing',
        title: 'Spacing, Vine Training & Pollination Protection',
        timing: 'Day 0 – Flowering',
        summary:
          'Cucurbits carry separate male and female flowers — healthy honeybee activity is mandatory for straight, full-sized fruit set.',
        practices: [
          'Spacing benchmarks: Watermelon 2.0–2.5 m × 0.6–1.0 m (drip bed) or 2.5 × 2.0 m pits; Pumpkin 2.5–3.0 × 2.0 m; Pandal Gourds 2.0 × 1.5 m; Cucumber 1.5 × 0.6 m (ICAR-IIHR / TNAU).',
          'For Bottle and Bitter Gourds on pandals, train the main stem cleanly up to the overhead wire by pinching lower side shoots up to 1.5 m height, allowing productive fruiting laterals to spread across the canopy (2G/3G training).',
          'Protect honeybees strictly: cucurbit flowers open in the morning (6:00–11:00 AM; bottle gourd in evening) and require multiple bee visits per female flower for symmetrical pollination.',
        ],
        criticalCheck:
          'Poor pollination causes crooked, pinched-end cucumbers/gourds and misshapen small watermelons — place 2–3 bee hives/ha in large watermelon blocks.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Stage-Matched NPK, Potash & Boron Sweetness Program',
        timing: 'Basal · Vine Running (20 DAS) · Flowering (35 DAS) · Fruit Bulking',
        summary:
          'Balanced early nitrogen drives healthy vines, while elevated potassium and boron during fruit sizing maximize watermelon Brix and gourd shelf life.',
        practices: [
          'Apply soil-test baseline NPK: Watermelon ~100:50:50 kg NPK/ha (fertigated F1 hybrids adjusted per Soil Health Card); Gourds & Cucumber 60–80:40–50:40–50 kg NPK/ha + pit FYM (ICAR-IIVR / TNAU).',
          'Split Nitrogen into basal + vine-running + fruit-set doses; avoid excess late nitrogen in watermelon which makes vines overly lush and reduces sweetness.',
          'Boost fruit-bulking Potassium (0:0:50 or 13:0:45 via drip/foliar) plus Calcium and Boron (0.1%) at flowering and fruit sizing to prevent watermelon hollow-heart, cracking, and bitter gourd cracking.',
        ],
        criticalCheck:
          'Excessive urea during flowering skews the sex ratio toward excess male flowers and fewer female fruiting blossoms.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Drip Moisture & Watermelon Pre-Harvest Sugar Finish',
        timing: 'Sowing Through Maturity',
        summary:
          'Steady irrigation during sizing followed by gentle water tapering before watermelon harvest concentrates natural fruit sugars.',
        practices: [
          'Keep soil evenly moist during emergence, flowering, and rapid fruit expansion — gourds and cucumbers need frequent watering every 3–5 days in summer to prevent bitterness and curved fruits.',
          'For Watermelon, gradually reduce irrigation volume 7–10 days before harvest (without letting vines wilt) to concentrate Brix sweetness and prevent fruit bursting (ICAR-IIHR).',
          'Always keep fruit resting spots dry — place a thin dry paddy-straw pad beneath ripening watermelons/pumpkins on bare soil.',
        ],
        criticalCheck:
          'Sudden heavy irrigation right before watermelon harvest causes catastrophic fruit cracking overnight.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Clean Vine Alleys Before Canopy Spread',
        timing: '0–30 DAS',
        summary:
          'Control weeds thoroughly during the first 30 days before spreading vines make inter-cultivation impossible.',
        practices: [
          'Use silver-black mulch on beds and perform 1–2 shallow hand weedings in inter-bed alleys at 15 and 30 DAS before tendrils anchor across rows.',
          'Clear wild cucurbit weeds near bunds to eliminate Melon Fruit Fly and Mosaic Virus reservoirs.',
        ],
        criticalCheck:
          'Never flip or disturb anchored cucurbit vines roughly during weeding — damaged vines wilt rapidly.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'Cue-Lure Fruit Fly, Virus Vectors & Mildew IPM',
        timing: 'Emergence Through Fruiting',
        summary:
          'Melon Fruit Fly (Zeugodacus cucurbitae), Thrips/Aphid viruses, and Downy/Powdery Mildew are the primary cucurbit threats — all manageable via ICAR-IIHR IPM.',
        practices: [
          'Melon Fruit Fly IPM (ICAR-IIHR): install Cue-Lure pheromone traps @ 10–15/ha right at flowering onset, collect and bury all stung/dropped fruits deep in soil, and apply localized jaggery + protein hydrolysate + Spinosad/Malathion bait splashes on border leaves rather than cover-spraying the whole field.',
          'Red Pumpkin Beetle (seedling stage): protect cotyledons cleanly at 5–15 DAS with neem/mechanical morning collection or recommended soil drench.',
          'Distinguish mildews accurately: Downy Mildew (angular yellow-brown spots on upper leaves with purplish fuzz underneath in wet/humid weather -> Metalaxyl + Mancozeb / Cymoxanil / Azoxystrobin) vs Powdery Mildew (white flour-like coating on dry leaves -> Wettable Sulphur [CAUTION: avoid sulphur on sensitive melons in >35°C heat!], Azoxystrobin, or Myclobutanil).',
          'NEVER spray insecticides in the morning when honeybees are foraging — spray strictly after 4:30 PM.',
        ],
        criticalCheck:
          'Spraying systemic insecticides during morning blossom hours kills honeybee pollinators and collapses fruit set for the next 10 days.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Verified Maturity Indices & Market Handling',
        timing: '45–60 DAS (Gourds/Cucumber) · 75–95 DAS (Watermelon/Pumpkin)',
        summary:
          'Harvesting cucurbits at peak tenderness (gourds) or peak Brix (watermelon) determines buyer repeat demand.',
        practices: [
          'Watermelon Harvest Triple-Check (ICAR-IIHR): (1) the curly tendril directly opposite the fruit stalk dries completely brown, (2) the ground spot touching soil turns rich creamy yellow (not pale white), and (3) tapping the melon emits a dull, low-pitched hollow thud rather than a sharp metallic ping.',
          'Cut watermelons with a sharp knife leaving a 3–5 cm stem stub; handle gently without tossing to avoid internal flesh bruising.',
          'Bitter, Bottle, Ridge & Sponge Gourds and Cucumber: harvest every 2–3 days while fruits are young, tender, glossy, and fingernail pierces the rind easily before internal seeds harden or flesh turns fibrous.',
          'Pumpkin: harvest fully mature fruits with hardened rind and corky dry stem for multi-month ambient storage.',
        ],
        criticalCheck:
          'Watermelons do NOT sweeten further after harvest (non-climacteric fruit) — always confirm the triple maturity check before cutting.',
      },
    ],
    recommendedProductSlugs: [
      'kranti',
      'amrut-red',
      'supermax-75',
      'jumbostar',
      'kavya',
      'nita-gold-rg413',
      'divya',
      'jayanti',
      'surya-722',
    ],
    faqs: [
      {
        question: 'How do I check if a watermelon is fully ripe and sweet before cutting?',
        answer:
          'Use the three ICAR-IIHR maturity checks together: the tendril nearest the fruit stem has dried completely brown, the underside resting spot has turned rich creamy yellow, and tapping produces a dull hollow sound. Watermelons do not gain sugar after harvest.',
      },
      {
        question: 'What is the most effective control for Fruit Fly in gourds and melons?',
        answer:
          'Install Cue-Lure pheromone traps at 10–15 per hectare from the start of flowering, collect and deep-bury every stung fruit immediately, and apply targeted bait sprays on border foliage rather than blanket spraying.',
      },
      {
        question: 'Why should insecticides never be sprayed in the morning on cucurbits?',
        answer:
          'Cucurbit flowers open in the morning and depend completely on honeybees for cross-pollination. Morning insecticide sprays kill or repel bees, directly causing crooked, misshapen, or aborted fruits.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIihr,
      VERIFIED_REFS.icarIivr,
      VERIFIED_REFS.tnauAgritech,
    ],
  },
  {
    slug: 'cole-roots-coriander-legumes',
    cropName: 'Cole Crops, Root Crops, Coriander & Vegetable Legumes',
    scientificName: 'Brassica oleracea · Daucus carota · Beta vulgaris · Coriandrum sativum · Lablab · Cyamopsis',
    group: 'Vegetable Crops',
    categoryIds: ['vegetables'],
    subCropKeywords: [
      'cabbage',
      'cauliflower',
      'carrot',
      'beetroot',
      'coriander',
      'dolichos',
      'cluster',
      'riddhi',
      'preeti',
      'cr-27',
      'bt-491',
      'teja-30',
      'raja-445',
      'ujwal',
    ],
    heroImage: MEDIA_ASSETS.cropVegetables,
    tagline:
      'Specialized ICAR-IIVR & IIHR packages for Cabbage & Cauliflower (Mustard trap crop + Boron/Molybdenum), Fork-Free Carrot & Beetroot, Multi-Cut Coriander, and Nitrogen-Fixing Dolichos & Cluster Beans.',
    seoTitle:
      'Cabbage, Cauliflower, Carrot, Beetroot, Coriander & Bean Cultivation Guide (ICAR-IIVR & IIHR) | Riventa Seeds',
    seoDescription:
      'Complete university-verified crop management guides for hybrid cabbage, cauliflower, carrot, beetroot, multi-cut coriander, dolichos bean & cluster bean: seed rate, spacing, NPK, boron, Indian mustard trap crop IPM & harvest.',
    seoKeywords: [
      'cabbage cauliflower cultivation guide ICAR-IIHR mustard trap crop',
      'carrot beetroot cultivation guide forking prevention boron',
      'coriander multi cut leafy cultivation seed rate',
      'dolichos bean cluster bean cultivation package of practices',
      'Riventa Riddhi Preeti CR-27 BT-491 Teja-30 Raja-445 Ujwal',
    ],
    seasons: 'Rabi / Cool Season (Cole & Roots) · Pan-Season (Coriander & Beans)',
    durationRange: '30–40 DAS (Coriander) · 55–110 Days (Beans, Roots & Cole)',
    quickSpecs: [
      { label: 'Cabbage / Cauliflower', value: 'Seed 300–500 g/ha · 45–60×45 cm · 120:75:75 NPK + B/Mo' },
      { label: 'Carrot / Beetroot', value: 'Carrot 4–5 kg/ha · Beet 6–8 kg/ha · NO fresh raw manure!' },
      { label: 'Coriander (Leafy)', value: '20–30 kg/ha split seed · 20–30 cm rows · 1st cut 30–40 DAS' },
      { label: 'Dolichos / Cluster Bean', value: 'Cluster 15–20 kg/ha · Dolichos 10–30 kg/ha · 25:50:25 NPK' },
      { label: 'Cole Crop DBM IPM', value: 'Indian Mustard trap crop (2 rows per 25 rows — ICAR-IIHR)' },
      { label: 'Root Crop Key Rule', value: 'Deep loose stone-free ridges + Boron prevent splitting/rot' },
    ],
    stages: [
      {
        stageNumber: 1,
        id: 'soil-climate',
        title: 'Matching Soil Texture & Temperature Windows',
        timing: 'Pre-Season Planning',
        summary:
          'Cool-season cole and root crops demand loose, stone-free soils and moderate temperatures, while coriander and legume pods adapt broadly across Indian seasons.',
        practices: [
          'Cabbage (Riventa Riddhi) & Cauliflower (Preeti CF-799): thrive in cool moist weather (15–25°C) on fertile loamy soils (pH 6.0–6.8); avoid acid soils (<5.5) that trigger Clubroot and Molybdenum deficiency (Whiptail).',
          'Carrot (CR-27) & Beetroot (BT-491): require deep, loose, stone-free sandy loam soils (pH 6.0–7.0) — compacted stony clays cause crooked, forked unmarketable roots (ICAR-IIVR / TNAU).',
          'Coriander (Teja-30): slow-bolting multi-cut hybrid adaptable across Kharif, Rabi, and shaded Summer on well-drained loams; Dolichos (Raja-445) & Cluster Bean (Ujwal) thrive in warm dry-to-moderate climates on sandy loams with strong drought tolerance.',
        ],
        criticalCheck:
          'Never apply fresh, undecomposed farmyard manure right before sowing Carrot or Beetroot — it directly causes hairy, forked, split roots!',
      },
      {
        stageNumber: 2,
        id: 'land-preparation',
        title: 'Deep Loose Ridges (Roots) & Raised Beds (Cole/Coriander)',
        timing: '10–15 Days Before Planting',
        summary:
          'Tailor tillage depth to the harvested organ: 25–30 cm deep friable ridges for roots, clean raised beds for cole crops and leafy coriander.',
        practices: [
          'Carrot & Beetroot: deep-plough 25–30 cm, remove all stones/clods, incorporate ONLY thoroughly rotted FYM (20 t/ha applied ideally to the previous crop or 4 weeks ahead), and form smooth 30–45 cm ridges.',
          'Cabbage & Cauliflower: incorporate 25 t/ha well-rotted FYM + Trichoderma and form well-drained ridges/raised beds.',
          'Coriander & Beans: prepare fine leveled beds with clean drainage channels (coriander seeds need fine crumbly topsoil for uniform emergence).',
        ],
        criticalCheck:
          'Fine soil tilth is non-negotiable for small carrot and coriander seeds — clods bury seeds unevenly and ruin plant stand.',
      },
      {
        stageNumber: 3,
        id: 'seed-nursery',
        title: 'Seed Preparation, Splitting & Rhizobium Inoculation',
        timing: 'Sowing / Nursery Start',
        summary:
          'Each crop group uses a distinct proven seed-preparation step backed by ICAR-IIVR and TNAU research.',
        practices: [
          'Cabbage & Cauliflower: raise 300–500 g/ha seed in sterilized pro-trays or raised nursery beds under insect-proof net for 25–30 days (ICAR-IIVR / TNAU).',
          'Coriander (20–30 kg/ha leafy; 10–15 kg/ha seed crop): gently rub/crush whole round coriander fruits into two halves (mericarps) without damaging the embryo, soak 8–12 hours, and shade-dry slightly to double germination speed and uniformity.',
          'Carrot (4–5 kg/ha) & Beetroot (6–8 kg/ha): mix tiny carrot seeds with fine dry sand (1:4) for uniform line-drilling; note each beetroot seedball contains 2–4 embryos requiring thinning after emergence.',
          'Dolichos Bean (bush 25–30 kg/ha; pole 10–15 kg/ha) & Cluster Bean (15–20 kg/ha): inoculate seed with crop-specific Rhizobium culture (@ 200 g per 10 kg seed) before sowing to boost biological nitrogen fixation (ICAR-IIVR).',
        ],
        criticalCheck:
          'Do not over-crush coriander seeds into powder — split cleanly into two intact halves by rubbing gently under a light wooden plank or sole.',
      },
      {
        stageNumber: 4,
        id: 'sowing-spacing',
        title: 'Spacing, Thinning & Staking Geometry',
        timing: 'Day 0 – 20 DAS/DAT',
        summary:
          'Thinning root crops on time is the single biggest factor separating uniform Grade-A carrots/beets from pencil-thin rejects.',
        practices: [
          'Cabbage & Cauliflower: transplant sturdy 4–5 leaf seedlings at 45 × 45 cm (early) or 60 × 45 cm (mid/late hybrids) in late afternoon.',
          'Carrot & Beetroot: line-sow shallowly (1.0–1.5 cm) on 30–45 cm ridges; thin strictly at 15–20 DAS to 5–7 cm intra-row for Carrot and 10–15 cm for Beetroot so roots expand symmetrically without crowding.',
          'Coriander: sow in 20–30 cm rows (or dense flat beds) at 1.5 cm shallow depth; Cluster Bean 30–45 × 15–20 cm; Dolichos Bush 45 × 30 cm (Pole types 90 × 45 cm to 1.5 × 1.0 m with staking).',
        ],
        criticalCheck:
          'Skipping thinning in beetroot leaves 3–4 fused tiny roots per cluster that fetch minimal market value.',
      },
      {
        stageNumber: 5,
        id: 'nutrient-management',
        title: 'Balanced NPK + Boron & Molybdenum Physiology Care',
        timing: 'Basal · 25–30 DAS/DAT · Bulking',
        summary:
          'Boron and Molybdenum prevent costly physiological disorders (Hollow Stem, Browning, Heart Rot, Whiptail), while legumes need phosphorus-dominant low-N nutrition.',
        practices: [
          'Cabbage & Cauliflower: 100–125 kg N, 60–80 kg P2O5, and 60–80 kg K2O per ha (split N at basal, 30 DAT, and 45 DAT) PLUS Borax @ 10–15 kg/ha (prevents Cauliflower curd browning & hollow stem) and foliar Ammonium Molybdate (0.05%) in acidic soils to prevent Whiptail (ICAR-IIVR / TNAU).',
          'Carrot (50–90:50–90:50–90 kg NPK/ha) & Beetroot (60:50:50 kg NPK/ha): emphasize Phosphorus and Potassium for deep colour and sweetness + 10–15 kg/ha Borax to prevent Beetroot internal black heart rot (TNAU).',
          'Coriander: 30–40:20–25:20–25 kg NPK/ha (apply light top-dressing of 10–15 kg N/ha after each multi-cut harvest for rapid lush regrowth).',
          'Dolichos & Cluster Bean: low Nitrogen, high Phosphorus (20–25:40–50:20–25 kg NPK/ha) — excess nitrogen builds rank foliage with poor pod set while phosphorus drives root nodulation.',
        ],
        criticalCheck:
          'Cauliflower curds showing brown water-soaked patches or hollow stems signal acute Boron deficiency — apply basal Borax or 0.2% Solubor foliar spray before curd initiation.',
      },
      {
        stageNumber: 6,
        id: 'irrigation',
        title: 'Even Moisture for Tender Curds, Split-Free Roots & Crisp Leaves',
        timing: 'Emergence Through Harvest',
        summary:
          'Steady irrigation prevents carrot/beetroot cracking, premature coriander bolting, and bitter/loose cauliflower curds.',
        practices: [
          'Cabbage & Cauliflower: irrigate every 6–8 days evenly; sudden heavy watering after a dry spell splits firm cabbage heads.',
          'Carrot & Beetroot: give light frequent moisture during emergence (critical for 10–12 days until carrots sprout!) and steady moderate moisture during root expansion — wet-dry swings crack roots lengthwise.',
          'Coriander: light frequent moisture every 4–6 days keeps leaves aromatic, tender, and slow to bolt; Beans: critical moisture at flowering and pod-filling stages.',
        ],
        criticalCheck:
          'Never allow surface crusting over newly sown carrot or coriander rows — light misting/micro-sprinkler irrigation secures 90%+ germination.',
      },
      {
        stageNumber: 7,
        id: 'weed-management',
        title: 'Early Weed Control & Shoulder Earthing-Up',
        timing: '0–35 DAS/DAT',
        summary:
          'Covering exposed carrot/beetroot shoulders with loose soil prevents green chlorophyll discoloration at the root crown.',
        practices: [
          'Keep slow-germinating Carrot, Beetroot, and Coriander strictly weed-free during the first 30 days via pre-emergence Pendimethalin (per label) and shallow hand weeding at 20 and 35 DAS.',
          'Earth up loose soil gently over exposed Carrot and Beetroot shoulders at 35–45 DAS so crowns stay rich orange/crimson rather than turning bitter green.',
          'Earth up Cabbage and Cauliflower stems at 25–30 DAT to keep heavy heads/curds upright.',
        ],
        criticalCheck:
          'Even 1 week of exposed sunlight turns carrot shoulders green — gentle earthing-up keeps 100% of the root marketable.',
      },
      {
        stageNumber: 8,
        id: 'ipm',
        title: 'ICAR-IIHR Indian Mustard Trap Crop & Clean Vegetable IPM',
        timing: 'Weekly Scouting',
        summary:
          'Cultural trap cropping and biologicals dramatically reduce pesticide sprays across cole crops, roots, leafy greens, and pod legumes.',
        practices: [
          'Diamondback Moth (DBM — Plutella xylostella) in Cabbage & Cauliflower (ICAR-IIHR Gold Standard): sow 2 paired rows of Indian Mustard (Brassica juncea) as a trap crop for every 25 rows of cabbage/cauliflower (first mustard row 15 days before transplanting, second row 25 days later) — 80%+ of DBM moths lay eggs preferentially on mustard, which is managed cleanly while protecting the main crop with Bt / Neem Seed Kernel Extract (5% NSKE).',
          'Blanching Cauliflower Curds: fold/tie 2–3 outer leaves loosely over developing white curds 4–5 days before harvest to protect curds from sun yellowing.',
          'Coriander: avoid chemical pesticides completely near cutting; control powdery mildew/aphids early with neem oil and clean airflow spacing.',
          'Dolichos & Cluster Bean: scout for pod borers and aphids at flowering; use neem oil, Bt, and yellow sticky traps while honoring pre-harvest intervals.',
        ],
        criticalCheck:
          'In leafy coriander harvested at 30–40 DAS, zero-residue cultural & neem practices are essential for consumer safety.',
      },
      {
        stageNumber: 9,
        id: 'harvest-storage',
        title: 'Peak-Quality Harvest Across All Four Crop Groups',
        timing: '30–110 Days (Crop Dependent)',
        summary:
          'Harvesting compact curds, crisp roots, aromatic multi-cut coriander, and snap-tender pods maximizes fresh market premium.',
        practices: [
          'Cabbage (60–90 DAT): harvest with 2–3 clean wrapper leaves when heads feel solid and rock-firm. Cauliflower: cut compact white curds cleanly BEFORE segments separate ("ricey" or loose curds).',
          'Carrot (90–110 DAS) & Beetroot (60–80 DAS, 5–7 cm diameter): give a light irrigation 24 hours prior so roots pull cleanly without snapping; wash gently, trim tops neatly (leaving 2–3 cm on beetroot to prevent bleeding!).',
          'Coriander (30–40 DAS): cut leafy stems 3–4 cm above the crown in early morning for Teja-30 multi-cut regeneration (2–3 cuts), bunch neatly, and mist lightly in shade.',
          'Dolichos Bean (70–90 DAS) & Cluster Bean (55–75 DAS): pick tender, succulent green pods every 3–4 days before stringy fibres or bulging hard seeds develop.',
        ],
        criticalCheck:
          'Never cut beetroot tops flush into the crown or scrub skins roughly — nicked beets "bleed" red juice and wilt rapidly in markets.',
      },
    ],
    recommendedProductSlugs: [
      'riddhi',
      'preeti-cf799',
      'cr-27',
      'bt-491',
      'teja-30',
      'raja-445',
      'ujwal',
    ],
    faqs: [
      {
        question: 'How does the ICAR-IIHR Indian Mustard trap crop work for Cabbage and Cauliflower?',
        answer:
          'Planting 2 rows of Indian Mustard for every 25 rows of cabbage or cauliflower (staggered 15 days before and 25 days after transplanting) attracts over 80% of Diamondback Moth (DBM) egg-laying onto the mustard rows, cutting insecticide sprays in the main crop dramatically.',
      },
      {
        question: 'Why do carrots and beetroots fork or split in the field?',
        answer:
          'Forked roots are caused primarily by applying fresh undecomposed manure right before sowing or planting in shallow, compacted, stony soils. Longitudinal splitting is caused by erratic wet-dry irrigation swings or Boron deficiency.',
      },
      {
        question: 'Why should coriander seeds be split before sowing?',
        answer:
          'Whole coriander fruits actually hold two seeds fused together. Gently rubbing them into two halves (mericarps) and soaking briefly breaks mechanical dormancy and produces much faster, more uniform leafy stands.',
      },
    ],
    references: [
      VERIFIED_REFS.icarIivr,
      VERIFIED_REFS.icarIihr,
      VERIFIED_REFS.tnauAgritech,
      VERIFIED_REFS.pauLudhiana,
    ],
  },
];
