import type { BlogReference } from './verifiedReferences';
import type { CropCategorySlug } from './products';

export interface CropManagementStage {
  stageNumber: number;
  id: string;
  title: string;
  timing: string;
  summary: string;
  practices: string[];
  criticalCheck: string;
}

export interface CropQuickSpec {
  label: string;
  value: string;
}

export interface CropManagementFAQ {
  question: string;
  answer: string;
}

export interface CropManagementGuide {
  slug: string;
  cropName: string;
  scientificName: string;
  group: 'Field Crops' | 'Vegetable Crops' | 'Fodder & Industrial';
  categoryIds: CropCategorySlug[];
  subCropKeywords?: string[];
  heroImage: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  seasons: string;
  durationRange: string;
  quickSpecs: CropQuickSpec[];
  stages: CropManagementStage[];
  recommendedProductSlugs: string[];
  faqs: CropManagementFAQ[];
  references: BlogReference[];
}
