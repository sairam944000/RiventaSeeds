import { FIELD_CROP_MANAGEMENT_GUIDES } from './cropManagementFieldCrops.ts';
import { VEGETABLE_CROP_MANAGEMENT_GUIDES } from './cropManagementVegetables.ts';
import type { CropManagementGuide } from './cropManagementTypes.ts';
import type { Product } from './products.ts';

export * from './cropManagementTypes.ts';

export const CROP_MANAGEMENT_GUIDES: CropManagementGuide[] = [
  ...FIELD_CROP_MANAGEMENT_GUIDES,
  ...VEGETABLE_CROP_MANAGEMENT_GUIDES,
];

export function getCropManagementBySlug(
  slug: string
): CropManagementGuide | undefined {
  return CROP_MANAGEMENT_GUIDES.find((g) => g.slug === slug);
}

/**
 * Matches any Riventa product directly to its exact Land-to-Harvest
 * Crop Management Package of Practices guide.
 */
export function getCropManagementForProduct(
  product: Product
): CropManagementGuide | undefined {
  const byDirectSlug = CROP_MANAGEMENT_GUIDES.find((g) =>
    g.recommendedProductSlugs.includes(product.slug)
  );
  if (byDirectSlug) return byDirectSlug;

  if (product.categorySlug === 'vegetables') {
    const haystack = `${product.name} ${product.cropSubType ?? ''} ${product.slug}`.toLowerCase();
    const byKeyword = CROP_MANAGEMENT_GUIDES.find(
      (g) =>
        g.categoryIds.includes('vegetables') &&
        g.subCropKeywords?.some((kw) => haystack.includes(kw))
    );
    if (byKeyword) return byKeyword;
  }

  return CROP_MANAGEMENT_GUIDES.find((g) =>
    g.categoryIds.includes(product.categorySlug)
  );
}
