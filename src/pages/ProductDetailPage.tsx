import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Info,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ProductPackStage } from '../components/ProductPackStage';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/company';
import { getCategoryBySlug, getProductBySlugs, getRelatedProducts } from '../data/products';
import { getCropManagementForProduct } from '../data/cropManagement';
import { resolveAssetUrl } from '../utils/assetUrl';

export function ProductDetailPage() {
  const { categorySlug = '', productSlug = '' } = useParams<{
    categorySlug: string;
    productSlug: string;
  }>();
  const [imageMode, setImageMode] = useState<'pack' | 'crop'>('pack');

  const product = getProductBySlugs(categorySlug, productSlug);
  const category = getCategoryBySlug(categorySlug);

  if (!product || !category) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <SEOHead
          title="Variety Not Found | Riventa Seeds"
          description="The requested seed variety could not be found in the Riventa Seeds verified catalogue."
        />
        <h1 className="font-display text-3xl font-bold text-[#202124]">
          Variety not found in catalogue
        </h1>
        <p className="text-base text-[#4B5563]">
          The product page you requested may have moved or is not listed in our current verified
          catalogue.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#16A34A] rounded-xl hover:bg-[#087443]"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Product Portfolio
        </Link>
      </section>
    );
  }

  const related = getRelatedProducts(product, 4);
  const displayName = product.code ? `${product.name} (${product.code})` : product.name;

  const productStructuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${displayName} — ${product.classification}`,
      brand: {
        '@type': 'Brand',
        name: 'Riventa Seeds',
      },
      manufacturer: {
        '@type': 'Organization',
        name: COMPANY_INFO.brandName,
      },
      category: product.categoryName,
      description: product.overview,
      image: product.packImage || product.cropFallbackImage,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: window.location.origin + '/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Products',
          item: window.location.origin + '/products',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: category.name,
          item: `${window.location.origin}/products/${category.slug}`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: displayName,
          item: `${window.location.origin}/products/${category.slug}/${product.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title={`${displayName} ${product.cropSubType} Seeds | Riventa Seeds`}
        description={product.overview}
        canonicalPath={`/products/${category.slug}/${product.slug}`}
        structuredData={productStructuredData}
      />

      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: category.name, to: `/products/${category.slug}` },
              { label: displayName },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* LEFT: UNIFORM STICKY STUDIO PACKAGING STAGE */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <div className="border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-xs">
                {imageMode === 'pack' && product.packImage ? (
                  <ProductPackStage
                    packImage={product.packImage}
                    cropFallbackImage={product.cropFallbackImage}
                    alt={`${displayName} ${product.classification} official packaging`}
                    title={displayName}
                    size="xl"
                    eager
                  />
                ) : (
                  <div className="h-[400px] sm:h-[450px] w-full bg-[#F5F7F5]">
                    <SafeImage
                      src={product.cropFallbackImage}
                      alt={`${displayName} crop reference`}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {product.packImage && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setImageMode('pack')}
                    className={`flex-1 py-2.5 px-3 text-xs font-semibold rounded-xl border transition-colors ${
                      imageMode === 'pack'
                        ? 'bg-[#202124] text-white border-[#202124]'
                        : 'bg-white text-[#4B5563] border-[#E5E7EB] hover:border-[#16A34A]'
                    }`}
                  >
                    Official Packaging
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageMode('crop')}
                    className={`flex-1 py-2.5 px-3 text-xs font-semibold rounded-xl border transition-colors ${
                      imageMode === 'crop'
                        ? 'bg-[#202124] text-white border-[#202124]'
                        : 'bg-white text-[#4B5563] border-[#E5E7EB] hover:border-[#16A34A]'
                    }`}
                  >
                    Crop Reference Field
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT: OVERVIEW & TECHNICAL DATASHEET */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
                  <Link
                    to={`/products/${category.slug}`}
                    className="font-semibold text-[#087443] hover:text-[#16A34A]"
                  >
                    {category.name}
                  </Link>
                  <span aria-hidden="true">·</span>
                  <span>{product.classification}</span>
                  {product.packSize && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-[#202124] font-medium">
                        Net Wt. {product.packSize}
                      </span>
                    </>
                  )}
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#202124] tracking-tight">
                  {displayName}
                </h1>

                <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                  {product.overview}
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-3.5">
                  <Link
                    to={`/dealership?product=${encodeURIComponent(displayName)}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl shadow-[0_8px_20px_rgba(22,163,74,0.22)] transition-colors whitespace-nowrap"
                  >
                    Dealer & Availability Enquiry
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#202124] border border-[#E5E7EB] hover:bg-[#F5F7F5] rounded-xl transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#16A34A]" />
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="pt-8 border-t border-[#E5E7EB] space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#202124]">
                  Key Agronomic Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {product.keyFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#202124] leading-relaxed bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl p-3.5"
                    >
                      <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-[#E5E7EB] space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl font-bold text-[#202124]">
                    Technical Specifications
                  </h2>
                  <span className="text-xs font-mono text-[#6B7280]">Verified Datasheet</span>
                </div>

                <div className="border border-[#E5E7EB] rounded-xl overflow-hidden">
                  <table className="w-full text-sm text-left border-collapse">
                    <tbody className="divide-y divide-[#E5E7EB]">
                      <tr className="bg-[#EAF7EE]/70">
                        <th className="py-3.5 px-5 font-medium text-[#374151] w-2/5">
                          Crop / Segment
                        </th>
                        <td className="py-3.5 px-5 font-semibold text-[#202124]">
                          {product.cropSubType}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-3.5 px-5 font-medium text-[#4B5563]">Classification</th>
                        <td className="py-3.5 px-5 text-[#202124]">{product.classification}</td>
                      </tr>
                      {product.agronomicTraits.map((trait, index) => (
                        <tr
                          key={trait.label}
                          className={index % 2 === 0 ? 'bg-[#F5F7F5]' : 'bg-white'}
                        >
                          <th className="py-3.5 px-5 font-medium text-[#4B5563]">{trait.label}</th>
                          <td className="py-3.5 px-5 text-[#202124] font-mono text-[13px] tabular-nums">
                            {trait.value}
                          </td>
                        </tr>
                      ))}
                      {product.hasKrynovex && (
                        <tr className="bg-[#EAF7EE]">
                          <th className="py-3.5 px-5 font-semibold text-[#087443]">
                            Seed Technology
                          </th>
                          <td className="py-3.5 px-5 font-semibold text-[#087443]">
                            KrynoveX Next-Gen Seed Technology
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="pt-8 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#202124]">
                    Growing Conditions & Seasonality
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {product.recommendedConditions ||
                      product.seasonality ||
                      'Contact your authorized Riventa Seeds dealer or call our Hyderabad agronomy desk for localized sowing window recommendations.'}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#202124]">
                    Suitable Regions & Packaging
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {product.suitableRegions
                      ? `Documented regional suitability: ${product.suitableRegions}. `
                      : 'Regional suitability confirmed through local dealer network. '}
                    {product.packSize
                      ? `Official pack size: ${product.packSize}.`
                      : 'Commercial pack weights available through authorized Riventa distributors.'}
                  </p>
                </div>
              </div>

              {(() => {
                const guide = getCropManagementForProduct(product);
                if (!guide) return null;
                return (
                  <div className="rounded-2xl bg-[#064E3B] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#86EFAC]">
                        Verified University &amp; ICAR Package of Practices
                      </p>
                      <h3 className="font-display text-lg font-bold text-white">
                        {guide.cropName}: Land Preparation to Harvest Guide
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                        Complete 9-stage protocol covering soil prep, seed rate, spacing, NPK
                        splits, irrigation, weed control, IPM &amp; safe post-harvest storage.
                      </p>
                    </div>
                    <Link
                      to={`/crop-management/${guide.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-3 text-sm font-semibold text-[#064E3B] bg-white hover:bg-[#EAF7EE] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      Open 9-Stage Guide
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                );
              })()}

              <div className="bg-[#EAF7EE] border border-[#D1E7D8] rounded-xl p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#087443] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs text-[#374151] leading-relaxed">
                    <div className="font-semibold text-[#202124]">
                      Verified Source: {product.source}
                      {product.brochurePage ? ` (Page ${product.brochurePage})` : ''}
                    </div>
                    <p>
                      Riventa Seeds evaluates every commercial seed lot for germination, genetic
                      purity, and physical health. Always purchase sealed packs from authorized
                      dealers.
                    </p>
                  </div>
                </div>

                {product.note && (
                  <div className="flex items-start gap-2.5 pt-3 border-t border-[#D1E7D8] text-xs text-[#374151]">
                    <Info className="w-4 h-4 text-[#087443] shrink-0 mt-0.5" />
                    <span>{product.note}</span>
                  </div>
                )}

                <div className="pt-2">
                  <a
                    href={resolveAssetUrl(MEDIA_ASSETS.brochurePdf)}
                    download="Riventa_Seeds_Product_Brochure.pdf"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087443] hover:text-[#16A34A]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download complete Riventa Seeds brochure (PDF)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS (UNIFORM STAGE) */}
      {related.length > 0 && (
        <section className="py-16 lg:py-20 bg-[#F5F7F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-sm font-semibold text-[#16A34A]">Related Varieties</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124] mt-1">
                  More from {category.name}
                </h2>
              </div>
              <Link
                to={`/products/${category.slug}`}
                className="text-sm font-semibold text-[#087443] hover:text-[#16A34A] whitespace-nowrap inline-flex items-center gap-1"
              >
                All {category.shortName}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/products/${rel.categorySlug}/${rel.slug}`}
                  className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col hover:border-[#16A34A]/60 hover:shadow-md transition-all"
                >
                  <div className="border-b border-[#E5E7EB]/80">
                    <ProductPackStage
                      packImage={rel.packImage}
                      cropFallbackImage={rel.cropFallbackImage}
                      alt={rel.name}
                      title={rel.name}
                      size="md"
                    />
                  </div>
                  <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-[#6B7280]">{rel.cropSubType}</div>
                      <h3 className="font-display text-lg font-bold text-[#202124] group-hover:text-[#087443] mt-0.5">
                        {rel.name}
                        {rel.code ? ` (${rel.code})` : ''}
                      </h3>
                      {rel.durationSummary && (
                        <p className="text-xs text-[#4B5563] mt-1.5 font-mono tabular-nums">
                          {rel.durationSummary}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-[#16A34A] group-hover:text-[#087443] inline-flex items-center gap-1 pt-2">
                      View datasheet
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
