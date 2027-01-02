export interface BlogReference {
  title: string;
  organization: string;
  url: string;
}

/**
 * Verified public institutional web references for Indian agronomy, seed science,
 * crop management, soil health, and regulatory compliance.
 */
export const VERIFIED_REFS = {
  icarIirr: {
    title: 'Rice Research, Direct Seeded Rice (DSR) & SRI Agronomy Guidelines',
    organization: 'ICAR–Indian Institute of Rice Research (ICAR-IIRR), Hyderabad',
    url: 'https://www.icar-iirr.org',
  },
  icarNrri: {
    title: 'Rice Blast Management, Seed Treatment & Crop Protection Advisories',
    organization: 'ICAR–National Rice Research Institute (ICAR-NRRI), Cuttack',
    url: 'https://icar-crri.in',
  },
  pjtsau: {
    title: 'Telangana Sona (RNR-15048) & State Agricultural Agronomy Portal',
    organization: 'Professor Jayashankar Telangana State Agricultural University (PJTSAU)',
    url: 'https://pjtsau.edu.in',
  },
  icarIimrMaize: {
    title: 'Kharif & Rabi Maize Cultivation, Hybrid Agronomy & Pest Advisories',
    organization: 'ICAR–Indian Institute of Maize Research (ICAR-IIMR), Ludhiana',
    url: 'https://www.iimr.res.in',
  },
  icarIivr: {
    title: 'Hybrid Vegetable Breeding & Virus-Tolerant Cultivation Practices',
    organization: 'ICAR–Indian Institute of Vegetable Research (ICAR-IIVR), Varanasi',
    url: 'https://icariivr.org.in',
  },
  icarIihr: {
    title: 'Horticultural Crop Production & Vegetable Seed Research Portal',
    organization: 'ICAR–Indian Institute of Horticultural Research (ICAR-IIHR), Bengaluru',
    url: 'https://iihr.res.in',
  },
  icarDogr: {
    title: 'Kharif, Rangda & Rabi Onion Production, Curing & Storage Guidelines',
    organization: 'ICAR–Directorate of Onion and Garlic Research (ICAR-DOGR), Pune',
    url: 'https://www.dogr.res.in',
  },
  icarIgfri: {
    title: 'Multi-Cut Forage Production & HCN Toxicity Mitigation Guidelines',
    organization: 'ICAR–Indian Grassland and Fodder Research Institute (ICAR-IGFRI), Jhansi',
    url: 'https://igfri.org.in',
  },
  icarIimrMillets: {
    title: 'Sorghum (Jowar) & Pearl Millet Cultivation Technologies for India',
    organization: 'ICAR–Indian Institute of Millets Research (ICAR-IIMR), Hyderabad',
    url: 'https://www.millets.res.in',
  },
  icarCicr: {
    title: 'Cotton Agronomy, Boll Retention & Integrated Pest Management',
    organization: 'ICAR–Central Institute for Cotton Research (ICAR-CICR), Nagpur',
    url: 'https://www.cicr.org.in',
  },
  icarCrida: {
    title: 'Dryland Moisture Conservation & Rainfed Contingency Planning',
    organization: 'ICAR–Central Research Institute for Dryland Agriculture (ICAR-CRIDA), Hyderabad',
    url: 'https://www.icar-crida.res.in',
  },
  icarIiss: {
    title: 'Soil Organic Carbon, Micronutrients & Integrated Nutrient Management',
    organization: 'ICAR–Indian Institute of Soil Science (ICAR-IISS), Bhopal',
    url: 'https://iiss.res.in',
  },
  daFw: {
    title: 'Seeds Act 1966, Seeds (Control) Order 1983 & Indian Seed Standards',
    organization: 'Department of Agriculture & Farmers Welfare, Government of India',
    url: 'https://agriwelfare.gov.in',
  },
  sathiSeednet: {
    title: 'SATHI Portal – Seed Authentication, Traceability & Holistic Inventory',
    organization: 'Ministry of Agriculture & Farmers Welfare (SeedNet India)',
    url: 'https://sathi.seednet.gov.in',
  },
  soilHealthCard: {
    title: 'Soil Health Card Scheme & Balanced Fertilization Portal',
    organization: 'Department of Agriculture & Farmers Welfare, Government of India',
    url: 'https://soilhealth.dac.gov.in',
  },
  pmfby: {
    title: 'Pradhan Mantri Fasal Bima Yojana – Crop Risk & Insurance Portal',
    organization: 'Ministry of Agriculture & Farmers Welfare, Government of India',
    url: 'https://pmfby.gov.in',
  },
  imdAgromet: {
    title: 'District-Level Agromet Weather Advisories & Monsoon Bulletins',
    organization: 'India Meteorological Department (IMD Agrimet)',
    url: 'https://imdagrimet.gov.in',
  },
  faoSeeds: {
    title: 'Seed Quality Assurance, Germination Testing & Storage Principles',
    organization: 'Food and Agriculture Organization of the United Nations (FAO)',
    url: 'https://www.fao.org/seeds/en/',
  },
  faoIrrigation: {
    title: 'Water Quality for Agriculture & Crop Irrigation Guidelines (Paper 29)',
    organization: 'Food and Agriculture Organization of the United Nations (FAO)',
    url: 'https://www.fao.org/3/t0234e/t0234e00.htm',
  },
  tnauAgritech: {
    title: 'Crop Production Guide & Package of Practices (Cereals, Vegetables, Fodder & Cotton)',
    organization: 'Tamil Nadu Agricultural University (TNAU) Agritech Portal, Coimbatore',
    url: 'https://agritech.tnau.ac.in',
  },
  pauLudhiana: {
    title: 'Package of Practices for Kharif & Rabi Crops (Rice, Maize, Vegetables & Fodder)',
    organization: 'Punjab Agricultural University (PAU), Ludhiana',
    url: 'https://www.pau.edu',
  },
} as const satisfies Record<string, BlogReference>;
