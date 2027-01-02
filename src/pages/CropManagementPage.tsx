import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Search,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SafeImage } from '../components/SafeImage';
import { ProductPackStage } from '../components/ProductPackStage';
import { ScrollReveal } from '../components/ScrollReveal';
import { CANONICAL_SITE_URL, COMPANY_INFO, MEDIA_ASSETS } from '../data/company';
import {
  CROP_MANAGEMENT_GUIDES,
  getCropManagementBySlug,
  type CropManagementGuide,
} from '../data/cropManagement';
import { PRODUCTS } from '../data/products';

type GroupFilter = 'All' | CropManagementGuide['group'];
const GROUP_FILTERS: GroupFilter[] = [
  'All',
  'Field Crops',
  'Vegetable Crops',
  'Fodder & Industrial',
];

function CropManagementDetailView({ guide }: { guide: CropManagementGuide }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const recommendedProducts = useMemo(
    () =>
      guide.recommendedProductSlugs
        .map((slug) => PRODUCTS.find((p) => p.slug === slug))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [guide.recommendedProductSlugs]
  );

  const otherGuides = useMemo(
    () => CROP_MANAGEMENT_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 4),
    [guide.slug]
  );

  const canonicalPath = `/crop-management/${guide.slug}`;

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: `${guide.cropName} Cultivation: Land Preparation to Harvest`,
        description: guide.seoDescription,
        image: `${CANONICAL_SITE_URL}${guide.heroImage}`,
        url: `${CANONICAL_SITE_URL}${canonicalPath}`,
        step: guide.stages.map((stage) => ({
          '@type': 'HowToStep',
          position: stage.stageNumber,
          name: `${stage.title} (${stage.timing})`,
          text: `${stage.summary} ${stage.practices.join(' ')}`,
          url: `${CANONICAL_SITE_URL}${canonicalPath}#stage-${stage.id}`,
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Crop Management Practices',
            item: `${CANONICAL_SITE_URL}/crop-management`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: guide.cropName,
            item: `${CANONICAL_SITE_URL}${canonicalPath}`,
          },
        ],
      },
    ],
    [guide, canonicalPath]
  );

  return (
    <>
      <SEOHead
        title={guide.seoTitle}
        description={guide.seoDescription}
        canonicalPath={canonicalPath}
        keywords={guide.seoKeywords.join(', ')}
        ogType="article"
        ogImage={guide.heroImage}
        author="Riventa Seeds Agronomy Desk"
        structuredData={structuredData}
      />

      {/* Editorial Dark Green Header Band */}
      <section className="relative bg-[#064E3B] text-white pt-28 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(22,163,74,0.28),transparent_55%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-200/90 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/crop-management" className="hover:text-white transition-colors">
              Crop Management Practices
            </Link>
            <span>/</span>
            <span className="text-white">{guide.cropName}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-emerald-300 mb-3">
                {guide.group} · Verified University & ICAR Package of Practices
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white mb-4">
                {guide.cropName}
                <span className="block text-xl sm:text-2xl font-normal italic text-emerald-200/90 mt-2">
                  {guide.scientificName}
                </span>
              </h1>
              <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-2xl mb-6">
                {guide.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-emerald-200 border-t border-white/15 pt-5">
                <span>
                  <strong className="text-white font-semibold">Seasons:</strong> {guide.seasons}
                </span>
                <span>·</span>
                <span>
                  <strong className="text-white font-semibold">Duration:</strong>{' '}
                  {guide.durationRange}
                </span>
                <span>·</span>
                <span>
                  <strong className="text-white font-semibold">Coverage:</strong> 9 Lifecycle Stages
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-[16/10]">
                <SafeImage
                  src={guide.heroImage}
                  alt={`${guide.cropName} cultivation from land preparation to harvest`}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-xs text-emerald-100 flex items-center justify-between">
                  <span className="font-semibold text-white">
                    Land Preparation → Harvest Protocol
                  </span>
                  <span>{guide.references.length} Institutional Sources</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick-Glance Agronomic Specification Strip */}
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E7EB] border border-[#E5E7EB] rounded-2xl overflow-hidden">
            {guide.quickSpecs.map((spec) => (
              <div key={spec.label} className="bg-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087443] mb-1.5">
                  {spec.label}
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#202124] leading-snug">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Two-Column Land-to-Harvest Playbook */}
      <section className="bg-[#F5F7F5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Sticky Left Stage Navigator */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#087443] mb-4">
                  9-Stage Lifecycle Index
                </p>
                <nav aria-label="Crop management stages" className="space-y-1.5">
                  {guide.stages.map((stage) => (
                    <a
                      key={stage.id}
                      href={`#stage-${stage.id}`}
                      className="group flex items-start gap-3 px-3 py-2 rounded-lg text-sm text-[#4B5563] hover:bg-[#EAF7EE] hover:text-[#064E3B] transition-colors"
                    >
                      <span className="text-xs font-bold tabular-nums text-[#16A34A] mt-0.5 shrink-0">
                        {String(stage.stageNumber).padStart(2, '0')}
                      </span>
                      <span className="font-medium leading-snug">{stage.title}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="bg-[#064E3B] text-white rounded-2xl p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-300 mb-2">
                  Field Agronomy Support
                </p>
                <h2 className="text-lg font-bold mb-2">
                  Need season-specific advice for your district?
                </h2>
                <p className="text-sm text-emerald-100/85 leading-relaxed mb-5">
                  Connect with Riventa’s agronomy team or an authorized local dealer for seed
                  selection, Soil Health Card alignment, and regional sowing dates.
                </p>
                <div className="flex flex-col gap-2.5">
                  <Link
                    to="/dealers"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm px-4 py-2.5 transition-colors"
                  >
                    Find a Riventa Dealer
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 hover:bg-white/10 text-white font-medium text-sm px-4 py-2.5 transition-colors"
                  >
                    Call {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Column: Detailed 9 Stages */}
            <div className="lg:col-span-8 space-y-6">
              {guide.stages.map((stage) => (
                <article
                  key={stage.id}
                  id={`stage-${stage.id}`}
                  className="scroll-mt-24 bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#F3F4F6]">
                    <div className="flex items-baseline gap-3">
                      <span className="text-sm font-bold tabular-nums text-[#16A34A]">
                        STAGE {String(stage.stageNumber).padStart(2, '0')}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#202124] tracking-tight">
                        {stage.title}
                      </h2>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                      {stage.timing}
                    </span>
                  </div>

                  <p className="text-base text-[#374151] font-medium leading-relaxed mb-5">
                    {stage.summary}
                  </p>

                  <ul className="space-y-3.5 mb-6">
                    {stage.practices.map((practice, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#374151] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                        <span>{practice}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-xl bg-[#EAF7EE]/70 border border-[#16A34A]/20 p-4 flex items-start gap-3">
                    <ShieldAlert className="w-4 h-4 text-[#087443] shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-[#064E3B] leading-relaxed">
                      <strong className="font-semibold">Critical Field Check:</strong>{' '}
                      {stage.criticalCheck}
                    </p>
                  </div>
                </article>
              ))}

              {/* Recommended Riventa Varieties */}
              {recommendedProducts.length > 0 && (
                <section className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
                  <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#087443] mb-1">
                        Riventa Seed Portfolio
                      </p>
                      <h2 className="text-2xl font-bold text-[#202124] tracking-tight">
                        Recommended Riventa Varieties for {guide.cropName}
                      </h2>
                    </div>
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
                    >
                      Explore Full Catalogue
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {recommendedProducts.slice(0, 6).map((product) => (
                      <Link
                        key={product.slug}
                        to={`/products/${product.categorySlug}/${product.slug}`}
                        className="group rounded-xl border border-[#E5E7EB] hover:border-[#16A34A]/50 bg-white overflow-hidden transition-all hover:shadow-md flex flex-col"
                      >
                        <ProductPackStage
                          packImage={product.packImage}
                          cropFallbackImage={product.cropFallbackImage}
                          alt={`${product.name} Riventa Seeds official pack`}
                          size="sm"
                        />
                        <div className="p-4 flex-1 flex flex-col justify-between border-t border-[#F3F4F6]">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#087443] mb-1">
                              {product.cropSubType || product.categoryName}
                            </p>
                            <h3 className="text-base font-bold text-[#202124] group-hover:text-[#087443] transition-colors">
                              {product.name}
                            </h3>
                            {product.durationSummary && (
                              <p className="text-xs text-[#6B7280] mt-1">
                                Duration: {product.durationSummary}
                              </p>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A] mt-3">
                            View Specifications
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Agronomy FAQ Accordion */}
              <section className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#087443] mb-1">
                  Field Questions Answered
                </p>
                <h2 className="text-2xl font-bold text-[#202124] tracking-tight mb-6">
                  Frequently Asked Questions — {guide.cropName}
                </h2>
                <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
                  {guide.faqs.map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div key={faq.question} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 text-left"
                        >
                          <span className="text-base font-semibold text-[#202124]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-[#6B7280] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#16A34A]' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-3 text-sm sm:text-[15px] text-[#4B5563] leading-relaxed pr-6">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Verified University & ICAR Institutional References */}
              <section className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-2">
                  <BookOpen className="w-4 h-4 text-[#087443]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#087443]">
                    Verified Scientific & University Sources
                  </p>
                </div>
                <p className="text-sm text-[#6B7280] mb-5 leading-relaxed">
                  All seed rates, spacing benchmarks, nutrient schedules, IPM thresholds, and
                  post-harvest moisture specifications in this guide are compiled from public
                  agricultural university packages of practices and ICAR research institutes.
                  Always align fertilizer doses with your local Soil Health Card and state KVK
                  advisory.
                </p>
                <ul className="divide-y divide-[#F3F4F6] border-t border-[#F3F4F6]">
                  {guide.references.map((ref) => (
                    <li key={ref.url} className="py-3.5 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#202124]">{ref.title}</p>
                        <p className="text-xs text-[#6B7280] mt-0.5">{ref.organization}</p>
                      </div>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#087443] hover:text-[#16A34A] shrink-0 mt-0.5"
                      >
                        Source
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Crop Guides */}
      <section className="bg-white py-14 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#087443] mb-1">
                Continue Exploring
              </p>
              <h2 className="text-2xl font-bold text-[#202124]">
                More Land-to-Harvest Crop Playbooks
              </h2>
            </div>
            <Link
              to="/crop-management"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
            >
              <ArrowLeft className="w-4 h-4" />
              All {CROP_MANAGEMENT_GUIDES.length} Crop Management Guides
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherGuides.map((item) => (
              <Link
                key={item.slug}
                to={`/crop-management/${item.slug}`}
                className="group rounded-xl border border-[#E5E7EB] hover:border-[#16A34A]/50 p-5 transition-all hover:shadow-md flex flex-col justify-between bg-white"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087443] mb-1.5">
                    {item.group}
                  </p>
                  <h3 className="text-base font-bold text-[#202124] group-hover:text-[#087443] transition-colors mb-2">
                    {item.cropName}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-3">
                    {item.tagline}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A] mt-4">
                  Read 9-Stage Guide
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CropManagementHubView() {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('All');
  const [query, setQuery] = useState('');

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CROP_MANAGEMENT_GUIDES.filter((g) => {
      if (groupFilter !== 'All' && g.group !== groupFilter) return false;
      if (!q) return true;
      return (
        g.cropName.toLowerCase().includes(q) ||
        g.scientificName.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q) ||
        g.seoKeywords.some((k) => k.toLowerCase().includes(q)) ||
        (g.subCropKeywords ?? []).some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [groupFilter, query]);

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Crop Management Practices — Land Preparation to Harvest | Riventa Seeds',
        description:
          'Verified university and ICAR packages of practices from land preparation to harvest for Paddy, Hybrid Maize, Sweet Corn, Vegetables, Multi-Cut Fodder, Jowar, and Cotton.',
        url: `${CANONICAL_SITE_URL}/crop-management`,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: CROP_MANAGEMENT_GUIDES.length,
          itemListElement: CROP_MANAGEMENT_GUIDES.map((g, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${g.cropName} Management Guide (Land Preparation to Harvest)`,
            url: `${CANONICAL_SITE_URL}/crop-management/${g.slug}`,
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: CANONICAL_SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Crop Management Practices',
            item: `${CANONICAL_SITE_URL}/crop-management`,
          },
        ],
      },
    ],
    []
  );

  return (
    <>
      <SEOHead
        title="Crop Management Practices — Land Preparation to Harvest (ICAR & University Guides) | Riventa Seeds"
        description="Complete scientific crop management practices from land preparation to harvest for Improved Paddy, Hybrid Paddy, Maize, Sweet Corn, Tomato, Bhendi, Chilli, Brinjal, Onion, Watermelon, Gourds, Cole Crops, Roots, Coriander, Fodder, Jowar & Cotton. Backed by ICAR, TNAU, PAU & PJTSAU."
        canonicalPath="/crop-management"
        keywords="crop management practices India, land preparation to harvest guide, ICAR package of practices, TNAU agritech crop production guide, paddy maize vegetable cultivation schedule, Riventa Seeds agronomy"
        ogImage={MEDIA_ASSETS.researchTrials}
        structuredData={structuredData}
      />

      {/* Editorial Hero */}
      <section className="relative bg-[#064E3B] text-white pt-28 pb-16 lg:pt-36 lg:pb-22 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(22,163,74,0.28),transparent_55%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 mb-4">
            Scientific Package of Practices · ICAR · TNAU · PJTSAU · PAU
          </p>
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-white mb-5">
                Crop Management Practices.
                <span className="block text-emerald-300 font-semibold mt-1">
                  Land Preparation to Harvest.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-2xl">
                Every stage of every Riventa crop — soil fit, tillage, seed rate, treatment,
                spacing, split NPK, irrigation, weed control, IPM thresholds, and post-harvest
                drying — compiled strictly from verified Indian agricultural universities and ICAR
                institutes.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <div className="inline-grid grid-cols-3 gap-6 text-left border-t lg:border-t-0 lg:border-l border-white/15 pt-5 lg:pt-0 lg:pl-8">
                <div>
                  <p className="text-3xl font-bold text-white tabular-nums">
                    {CROP_MANAGEMENT_GUIDES.length}
                  </p>
                  <p className="text-xs text-emerald-200 mt-0.5">Crop Playbooks</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white tabular-nums">9</p>
                  <p className="text-xs text-emerald-200 mt-0.5">Lifecycle Stages</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white tabular-nums">100%</p>
                  <p className="text-xs text-emerald-200 mt-0.5">Verified Sources</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-white border-b border-[#E5E7EB] sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {GROUP_FILTERS.map((group) => {
              const active = groupFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setGroupFilter(group)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#064E3B] text-white'
                      : 'bg-[#F5F7F5] text-[#374151] hover:bg-[#EAF7EE] hover:text-[#064E3B]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search crop (e.g. Paddy, Tomato, Onion)..."
              aria-label="Search crop management guides"
              className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-[#D1D5DB] bg-white text-[#202124] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/15"
            />
          </div>
        </div>
      </section>

      {/* Crop Playbooks Grid */}
      <section className="bg-[#F5F7F5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredGuides.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-12 text-center">
              <Sprout className="w-8 h-8 text-[#16A34A] mx-auto mb-3" />
              <h2 className="text-lg font-bold text-[#202124] mb-1">
                No crop guides match “{query}”
              </h2>
              <p className="text-sm text-[#6B7280] mb-5">
                Try searching for Paddy, Maize, Sweet Corn, Tomato, Bhendi, Chilli, Onion,
                Watermelon, Cabbage, Carrot, Coriander, Fodder, Jowar, or Cotton.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setGroupFilter('All');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#064E3B] text-white text-sm font-semibold px-4 py-2"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filteredGuides.map((guide, index) => (
                <ScrollReveal key={guide.slug} variant="fade-up" delay={(index % 2) * 80}>
                  <Link
                    to={`/crop-management/${guide.slug}`}
                    className="group h-full bg-white rounded-2xl border border-[#E5E7EB] hover:border-[#16A34A]/50 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
                  >
                    <div className="relative h-52 overflow-hidden bg-[#064E3B]">
                      <SafeImage
                        src={guide.heroImage}
                        alt={`${guide.cropName} land preparation to harvest guide`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#202124]/80 via-[#202124]/25 to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-300 mb-1">
                            {guide.group} · 9 Lifecycle Stages
                          </p>
                          <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                            {guide.cropName}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs italic text-[#6B7280] mb-2">
                          {guide.scientificName} · {guide.seasons}
                        </p>
                        <p className="text-sm text-[#374151] leading-relaxed mb-5">
                          {guide.tagline}
                        </p>

                        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#F3F4F6] mb-5">
                          {guide.quickSpecs.slice(0, 2).map((spec) => (
                            <div key={spec.label}>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#087443]">
                                {spec.label}
                              </p>
                              <p className="text-xs font-medium text-[#202124] mt-0.5 leading-snug">
                                {spec.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#F3F4F6]">
                        <span className="text-xs text-[#6B7280]">
                          {guide.references.length} Verified Institutional Sources
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] group-hover:text-[#16A34A]">
                          Open Full Guide
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Institutional Credibility Strip */}
      <section className="bg-white py-14 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087443] mb-2">
              Evidence-First Agronomy
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#202124] tracking-tight mb-3">
              Grounded in Public University & ICAR Research
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-6">
              Every agronomic practice published on Riventa Seeds references verified institutional
              sources including ICAR-IIRR, ICAR-NRRI, ICAR-IIMR (Maize & Millets), ICAR-IIVR,
              ICAR-IIHR, ICAR-DOGR, ICAR-IGFRI, ICAR-CICR, ICAR-CRIDA, TNAU Agritech Portal, PAU
              Ludhiana, PJTSAU, and DA&FW (IMSCS). Pair these field protocols with our{' '}
              <Link to="/blogs" className="text-[#087443] font-semibold underline underline-offset-2">
                100 Agronomy Blogs
              </Link>{' '}
              for deep seasonal troubleshooting.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function CropManagementPage() {
  const { cropSlug } = useParams<{ cropSlug?: string }>();

  if (cropSlug) {
    const guide = getCropManagementBySlug(cropSlug);
    if (guide) {
      return <CropManagementDetailView guide={guide} />;
    }
    return (
      <section className="min-h-[60vh] flex items-center justify-center bg-[#F5F7F5] pt-28 pb-20 px-4">
        <div className="max-w-lg text-center bg-white rounded-2xl border border-[#E5E7EB] p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087443] mb-2">
            Guide Not Found
          </p>
          <h1 className="text-2xl font-bold text-[#202124] mb-3">
            We couldn’t find that crop management guide
          </h1>
          <p className="text-sm text-[#6B7280] mb-6">
            Browse all {CROP_MANAGEMENT_GUIDES.length} verified Land-to-Harvest crop playbooks
            covering every Riventa crop category.
          </p>
          <Link
            to="/crop-management"
            className="inline-flex items-center gap-2 rounded-lg bg-[#064E3B] hover:bg-[#087443] text-white text-sm font-semibold px-5 py-2.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            View All Crop Management Guides
          </Link>
        </div>
      </section>
    );
  }

  return <CropManagementHubView />;
}
