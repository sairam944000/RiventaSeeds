import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  ArrowRight,
  Scale,
  X,
  Download,
  Check,
  Phone,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ProductPackStage } from '../components/ProductPackStage';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/company';
import { resolveAssetUrl } from '../utils/assetUrl';
import {
  CROP_CATEGORIES,
  PRODUCTS,
  getCategoryBySlug,
  type Product,
} from '../data/products';

export function ProductsPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [subTypeFilter, setSubTypeFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'hybrid' | 'improved' | 'krynovex'>('all');
  const [durationFilter, setDurationFilter] = useState<string>('all');
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const vegetableSubTypes = useMemo(() => {
    const set = new Set(
      PRODUCTS.filter((p) => p.categorySlug === 'vegetables').map((p) => p.cropSubType)
    );
    return Array.from(set);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (activeCategory && p.categorySlug !== activeCategory.slug) return false;
      if (activeCategory?.slug === 'vegetables' && subTypeFilter !== 'all') {
        if (p.cropSubType !== subTypeFilter) return false;
      }
      if (typeFilter === 'hybrid' && !p.isHybrid) return false;
      if (typeFilter === 'improved' && p.isHybrid) return false;
      if (typeFilter === 'krynovex' && !p.hasKrynovex) return false;
      if (durationFilter !== 'all' && p.durationCategory !== durationFilter) return false;
      if (q) {
        const haystack = [
          p.name,
          p.code || '',
          p.categoryName,
          p.cropSubType,
          p.classification,
          p.shortDescription,
          p.diseaseTolerance || '',
          p.durationSummary || '',
          p.grainOrFruitType || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, query, subTypeFilter, typeFilter, durationFilter]);

  const compareProducts = useMemo(
    () =>
      compareSlugs
        .map((slug) => PRODUCTS.find((p) => p.slug === slug))
        .filter((p): p is Product => Boolean(p)),
    [compareSlugs]
  );

  function toggleCompare(slug: string) {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return prev;
      return [...prev, slug];
    });
  }

  function handleCategorySwitch(slug: string | null) {
    setSubTypeFilter('all');
    if (!slug) {
      navigate('/products');
    } else {
      navigate(`/products/${slug}`);
    }
  }

  function resetFilters() {
    setQuery('');
    setSubTypeFilter('all');
    setTypeFilter('all');
    setDurationFilter('all');
    setSearchParams({});
  }

  const pageTitle = activeCategory
    ? `${activeCategory.name} Seeds | Riventa Seeds`
    : 'Product Portfolio — Seed Varieties & Hybrids | Riventa Seeds';
  const pageDesc = activeCategory
    ? activeCategory.description
    : 'Explore Riventa Seeds’ verified portfolio of Improved Paddy, Hybrid Paddy, Hybrid Maize, Sweet Corn, Hybrid Vegetables, Jowar, Cotton, and Multi-Cut Fodder seeds.';

  const breadcrumbItems = activeCategory
    ? [
        { label: 'Home', to: '/' },
        { label: 'Products', to: '/products' },
        { label: activeCategory.name },
      ]
    : [{ label: 'Home', to: '/' }, { label: 'Products' }];

  const compareRows = useMemo(() => {
    const labels: string[] = [];
    compareProducts.forEach((p) => {
      p.agronomicTraits.forEach((t) => {
        if (!labels.includes(t.label)) labels.push(t.label);
      });
    });
    return labels;
  }, [compareProducts]);

  const headerHeroImage =
    activeCategory?.slug === 'cotton'
      ? MEDIA_ASSETS.cropCotton
      : activeCategory?.slug === 'jowar'
      ? MEDIA_ASSETS.cropJowar
      : activeCategory
      ? activeCategory.heroImage
      : MEDIA_ASSETS.heroPaddyDawn;

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDesc}
        canonicalPath={activeCategory ? `/products/${activeCategory.slug}` : '/products'}
      />

      {/* DARK GREEN ARCHITECTURAL CATEGORY HEADER */}
      <section className="relative bg-[#064E3B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-24">
          <SafeImage
            src={headerHeroImage}
            alt={activeCategory ? activeCategory.name : 'Riventa Seeds agricultural crop fields'}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#064E3B] via-[#064E3B]/92 to-[#064E3B]/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <Breadcrumbs items={breadcrumbItems} tone="dark" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm font-semibold text-[#86EFAC]">
                {activeCategory ? activeCategory.classification : 'Verified Seed Portfolio'}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight text-white">
                {activeCategory ? activeCategory.name : 'Seed Portfolio for Indian Agriculture'}
              </h1>
              <p className="text-base text-white/80 leading-relaxed max-w-2xl">
                {activeCategory
                  ? activeCategory.description
                  : 'Every product listed reflects verified specifications from the official Riventa Seeds brochure and corporate portfolio—standardized for effortless comparison.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={resolveAssetUrl(MEDIA_ASSETS.brochurePdf)}
                download="Riventa_Seeds_Product_Brochure.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#064E3B] bg-white hover:bg-[#EAF7EE] rounded-xl shadow-sm transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download Brochure PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CROP CATEGORY NAVIGATION STRIP */}
      <section className="bg-white border-b border-[#E5E7EB] sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max">
            <button
              type="button"
              onClick={() => handleCategorySwitch(null)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                !activeCategory
                  ? 'bg-[#202124] text-white'
                  : 'text-[#4B5563] hover:bg-[#EAF7EE] hover:text-[#087443]'
              }`}
            >
              All Crops ({PRODUCTS.length})
            </button>
            {CROP_CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
              const isSelected = activeCategory?.slug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleCategorySwitch(cat.slug)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#16A34A] text-white'
                      : 'text-[#4B5563] hover:bg-[#EAF7EE] hover:text-[#087443]'
                  }`}
                >
                  {cat.shortName}
                  {count > 0 ? ` (${count})` : ''}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAIN CATALOGUE */}
      <section className="py-12 lg:py-16 bg-[#F5F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {activeCategory?.slug === 'cotton' ? (
            <div className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs">
              <div className="lg:col-span-5 min-h-[280px]">
                <SafeImage
                  src={MEDIA_ASSETS.cropCotton}
                  alt="Healthy Indian cotton plants with open white bolls"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-8 lg:p-12 space-y-5 flex flex-col justify-center">
                <p className="text-sm font-semibold text-[#087443]">
                  Fibre Crop Portfolio · Regional Availability
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124]">
                  Cotton Seed Solutions Tailored for Regional Belts
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed">
                  Cotton is an active field-crop vertical of Riventa Seeds, focused on adaptability
                  across Indian agro-climatic zones. Because seasonal cotton hybrid recommendations
                  and technical datasheets vary by state approval and sowing region, individual
                  cotton variety specifications are shared directly by our regional sales and
                  agronomy desk.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact?subject=Cotton%20Seed%20Datasheets"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors whitespace-nowrap"
                  >
                    Request Cotton Variety Datasheets
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#202124] border border-[#E5E7EB] hover:bg-[#F5F7F5] rounded-xl transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#16A34A]" />
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* SEARCH & FILTER BAR */}
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 space-y-4 shadow-xs">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-5 relative">
                    <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search by variety name, grain type, trait (e.g. Express, Blast, TYLCV)..."
                      aria-label="Search seed varieties"
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl text-[#202124] placeholder:text-[#6B7280] focus:border-[#16A34A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="lg:col-span-7 flex flex-wrap items-center gap-3 lg:justify-end">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-[#6B7280] shrink-0" />
                      <select
                        aria-label="Filter by seed classification"
                        value={typeFilter}
                        onChange={(e) =>
                          setTypeFilter(
                            e.target.value as 'all' | 'hybrid' | 'improved' | 'krynovex'
                          )
                        }
                        className="px-3 py-2 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl text-[#202124] focus:border-[#16A34A] focus:outline-none"
                      >
                        <option value="all">All Classifications</option>
                        <option value="hybrid">F1 Hybrids Only</option>
                        <option value="improved">Improved Varieties</option>
                        <option value="krynovex">KrynoveX Technology</option>
                      </select>
                    </div>

                    <select
                      aria-label="Filter by crop duration"
                      value={durationFilter}
                      onChange={(e) => setDurationFilter(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl text-[#202124] focus:border-[#16A34A] focus:outline-none"
                    >
                      <option value="all">All Durations</option>
                      <option value="Early">Early Maturity</option>
                      <option value="Medium">Medium Duration</option>
                      <option value="Long">Long Duration</option>
                      <option value="Multi-Cut">Multi-Cut</option>
                    </select>

                    {(query ||
                      typeFilter !== 'all' ||
                      durationFilter !== 'all' ||
                      subTypeFilter !== 'all') && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="px-3 py-2 text-xs font-semibold text-[#16A34A] hover:text-[#087443] whitespace-nowrap"
                      >
                        Reset filters
                      </button>
                    )}
                  </div>
                </div>

                {activeCategory?.slug === 'vegetables' && (
                  <div className="pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSubTypeFilter('all')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                        subTypeFilter === 'all'
                          ? 'bg-[#202124] text-white'
                          : 'bg-[#F5F7F5] text-[#4B5563] hover:bg-[#EAF7EE] hover:text-[#087443]'
                      }`}
                    >
                      All Vegetables
                    </button>
                    {vegetableSubTypes.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setSubTypeFilter(sub)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                          subTypeFilter === sub
                            ? 'bg-[#16A34A] text-white'
                            : 'bg-[#F5F7F5] text-[#4B5563] hover:bg-[#EAF7EE] hover:text-[#087443]'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#4B5563]">
                <p className="tabular-nums">
                  Showing <strong className="text-[#202124]">{filteredProducts.length}</strong>{' '}
                  {filteredProducts.length === 1 ? 'verified variety' : 'verified varieties'}
                  {activeCategory ? ` in ${activeCategory.name}` : ' across all crops'}
                </p>
                <p className="text-xs text-[#6B7280]">
                  Select up to 3 varieties using Compare to review technical traits side by side.
                </p>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-12 text-center space-y-4">
                  <h3 className="font-display text-2xl font-bold text-[#202124]">
                    No matching varieties found
                  </h3>
                  <p className="text-sm text-[#4B5563] max-w-md mx-auto">
                    Try clearing one of your active filters or searching by crop name such as
                    Paddy, Express-100, Maize, Tomato, Bhendi, Onion, or Fodder.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#16A34A] rounded-xl hover:bg-[#087443] transition-colors"
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                  {filteredProducts.map((product) => {
                    const isCompared = compareSlugs.includes(product.slug);
                    const compareDisabled = !isCompared && compareSlugs.length >= 3;

                    return (
                      <article
                        key={product.slug}
                        className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 saas-transition hover:-translate-y-0.5 hover:border-[#16A34A]/60 hover:shadow-[0_18px_36px_rgba(6,78,59,0.08)]"
                      >
                        <Link
                          to={`/products/${product.categorySlug}/${product.slug}`}
                          className="block border-b border-[#E5E7EB]/80"
                        >
                          <ProductPackStage
                            packImage={product.packImage}
                            cropFallbackImage={product.cropFallbackImage}
                            alt={`${product.name} ${product.classification}`}
                            title={product.name}
                            size="lg"
                          />
                        </Link>

                        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                          <div className="space-y-2.5">
                            <div className="text-xs text-[#6B7280] flex flex-wrap items-center gap-1.5">
                              <span className="font-medium text-[#087443]">
                                {product.cropSubType}
                              </span>
                              {product.packSize && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono tabular-nums text-[#202124] font-medium">
                                    {product.packSize}
                                  </span>
                                </>
                              )}
                              {product.hasKrynovex && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#16A34A] font-semibold">KrynoveX</span>
                                </>
                              )}
                            </div>

                            <Link
                              to={`/products/${product.categorySlug}/${product.slug}`}
                              className="block"
                            >
                              <h2 className="font-display text-xl font-bold text-[#202124] group-hover:text-[#087443] transition-colors">
                                {product.name}
                                {product.code ? ` (${product.code})` : ''}
                              </h2>
                            </Link>

                            <p className="text-sm text-[#4B5563] leading-relaxed">
                              {product.shortDescription}
                            </p>

                            <ul className="pt-1 space-y-1 text-xs text-[#4B5563]">
                              {product.durationSummary && (
                                <li className="flex justify-between gap-2 py-1 border-b border-[#E5E7EB]/70">
                                  <span className="text-[#6B7280]">Duration</span>
                                  <span className="font-mono font-medium text-[#202124] text-right tabular-nums">
                                    {product.durationSummary}
                                  </span>
                                </li>
                              )}
                              {product.grainOrFruitType && (
                                <li className="flex justify-between gap-2 py-1 border-b border-[#E5E7EB]/70">
                                  <span className="text-[#6B7280]">Key Trait</span>
                                  <span className="font-medium text-[#202124] text-right">
                                    {product.grainOrFruitType}
                                  </span>
                                </li>
                              )}
                              {product.diseaseTolerance && (
                                <li className="flex justify-between gap-2 py-1">
                                  <span className="text-[#6B7280]">Tolerance</span>
                                  <span className="font-semibold text-[#087443] text-right">
                                    {product.diseaseTolerance}
                                  </span>
                                </li>
                              )}
                            </ul>
                          </div>

                          <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
                            <button
                              type="button"
                              disabled={compareDisabled}
                              onClick={() => toggleCompare(product.slug)}
                              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                                isCompared
                                  ? 'bg-[#16A34A] border-[#16A34A] text-white'
                                  : compareDisabled
                                  ? 'border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                                  : 'border-[#E5E7EB] text-[#4B5563] hover:border-[#16A34A] hover:text-[#087443]'
                              }`}
                            >
                              {isCompared ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Scale className="w-3.5 h-3.5" />
                              )}
                              {isCompared ? 'Selected' : 'Compare'}
                            </button>

                            <Link
                              to={`/products/${product.categorySlug}/${product.slug}`}
                              className="inline-flex items-center gap-1 text-sm font-semibold text-[#202124] hover:text-[#16A34A] whitespace-nowrap"
                            >
                              View Datasheet
                              <ArrowUpRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* COMPARISON BAR */}
      {compareProducts.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-4xl mx-auto bg-[#202124] text-white rounded-xl shadow-2xl border border-[#16A34A]/50 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-[#4ADE80] whitespace-nowrap">
              Compare ({compareProducts.length}/3):
            </span>
            {compareProducts.map((p) => (
              <span
                key={p.slug}
                className="inline-flex items-center gap-1.5 text-xs bg-white/10 px-2.5 py-1 rounded-md"
              >
                {p.name}
                <button
                  type="button"
                  onClick={() => toggleCompare(p.slug)}
                  aria-label={`Remove ${p.name} from comparison`}
                  className="hover:text-[#4ADE80]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCompareSlugs([])}
              className="text-xs text-white/75 hover:text-white whitespace-nowrap"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              disabled={compareProducts.length < 2}
              className={`px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                compareProducts.length < 2
                  ? 'bg-white/20 text-white/60 cursor-not-allowed'
                  : 'bg-[#16A34A] text-white hover:bg-[#087443]'
              }`}
            >
              Compare Side by Side
            </button>
          </div>
        </div>
      )}

      {/* COMPARISON MODAL */}
      {compareOpen && compareProducts.length >= 2 && (
        <div
          className="fixed inset-0 z-50 bg-[#202124]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden border border-[#E5E7EB]">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between bg-[#064E3B] text-white">
              <h2 id="compare-modal-title" className="font-display text-xl font-bold">
                Side-by-Side Variety Comparison
              </h2>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison dialog"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white/80 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-auto p-6">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB]">
                    <th className="py-3 pr-4 text-xs font-semibold text-[#6B7280] w-44 align-bottom">
                      Specification
                    </th>
                    {compareProducts.map((p) => (
                      <th key={p.slug} className="py-3 px-4 align-bottom min-w-[200px]">
                        <div className="mb-3 rounded-lg overflow-hidden border border-[#E5E7EB]/80">
                          <ProductPackStage
                            packImage={p.packImage}
                            cropFallbackImage={p.cropFallbackImage}
                            alt={p.name}
                            size="md"
                          />
                        </div>
                        <div className="text-xs font-normal text-[#6B7280]">{p.cropSubType}</div>
                        <Link
                          to={`/products/${p.categorySlug}/${p.slug}`}
                          onClick={() => setCompareOpen(false)}
                          className="font-display text-lg font-bold text-[#202124] hover:text-[#16A34A]"
                        >
                          {p.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]/70">
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#6B7280]">Classification</td>
                    {compareProducts.map((p) => (
                      <td key={p.slug} className="py-3 px-4 text-[#202124]">
                        {p.classification}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#6B7280]">Duration / Harvest</td>
                    {compareProducts.map((p) => (
                      <td key={p.slug} className="py-3 px-4 text-[#202124] font-mono text-xs tabular-nums">
                        {p.durationSummary || 'Not specified'}
                      </td>
                    ))}
                  </tr>
                  {compareRows.map((label) => (
                    <tr key={label}>
                      <td className="py-3 pr-4 font-medium text-[#6B7280]">{label}</td>
                      {compareProducts.map((p) => {
                        const trait = p.agronomicTraits.find((t) => t.label === label);
                        return (
                          <td key={p.slug} className="py-3 px-4 text-[#202124] tabular-nums">
                            {trait ? trait.value : '—'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#6B7280]">Verified Source</td>
                    {compareProducts.map((p) => (
                      <td key={p.slug} className="py-3 px-4 text-xs text-[#6B7280]">
                        {p.source}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
