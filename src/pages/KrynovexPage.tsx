import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Dna, ShieldCheck, Sprout } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ProductPackStage } from '../components/ProductPackStage';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/company';
import { PRODUCTS } from '../data/products';

const KRYNOVEX_FAQS = [
  {
    q: 'What is KrynoveX Seed Technology by Riventa Seeds?',
    a: 'KrynoveX is Riventa Seeds’ Next-Gen Seed Technology platform integrated across our commercial F1 Hybrid Paddy, Hybrid Maize, Hybrid F1 Sweet Corn, and Hybrid Vegetable lines to support vigorous early establishment, uniform crop architecture, and dependable harvest quality.',
  },
  {
    q: 'Which Riventa crop categories feature KrynoveX hybrid seeds?',
    a: 'KrynoveX is featured across Riventa’s Hybrid Paddy (including RS-45, RS-95, Rajput-913, and Vajra-493), Hybrid Maize (MX-5075 and MX-9075), Hybrid F1 Sweet Corn (Sweetking), and commercial F1 Vegetable hybrids.',
  },
  {
    q: 'How are KrynoveX hybrid seed lots verified before commercial packing?',
    a: 'Every Riventa commercial seed lot is screened under four core standards documented in our official brochure: High Germination, Pure & Healthy Seed Stocks, Tested for Genetic & Physical Purity, and Better Yield Assurance.',
  },
];

export function KrynovexPage() {
  const krynovexProducts = PRODUCTS.filter((p) => p.hasKrynovex).slice(0, 12);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: KRYNOVEX_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.riventaseeds.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Research & Development',
          item: 'https://www.riventaseeds.com/research-and-development',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'KrynoveX Seed Technology',
          item: 'https://www.riventaseeds.com/krynovex-seed-technology',
        },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title="KrynoveX Next-Gen Hybrid Seed Technology | Riventa Seeds"
        description="Discover KrynoveX Next-Gen Seed Technology by Riventa Seeds—powering high-germination Hybrid Paddy, Hybrid Maize, F1 Sweet Corn, and Virus-Tolerant F1 Vegetable seeds in India."
        canonicalPath="/krynovex-seed-technology"
        keywords="KrynoveX seed technology, Riventa KrynoveX hybrids, hybrid paddy seeds India, KrynoveX maize MX-5075, F1 hybrid vegetable seeds"
        ogImage={MEDIA_ASSETS.seedLab}
        structuredData={structuredData}
      />

      {/* DARK ARCHITECTURAL HERO */}
      <section className="relative bg-[#064E3B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-22">
          <SafeImage
            src={MEDIA_ASSETS.seedLab}
            alt="Riventa Seeds KrynoveX seed germination and purity laboratory"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#064E3B] via-[#064E3B]/92 to-[#064E3B]/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Research & R&D', to: '/research-and-development' },
              { label: 'KrynoveX Technology' },
            ]}
            tone="dark"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#86EFAC]">
                <Dna className="w-4 h-4" />
                <span>{COMPANY_INFO.krynovex.descriptor}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.06] text-white">
                KrynoveX: Precision F1 Hybrid Seed Architecture
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                {COMPANY_INFO.krynovex.summary}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/products/hybrid-paddy"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#064E3B] bg-white hover:bg-[#EAF7EE] rounded-xl transition-colors whitespace-nowrap"
                >
                  Explore KrynoveX Hybrids
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/dealership"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-xl transition-colors whitespace-nowrap"
                >
                  Partner as a Dealer
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/[0.06] border border-white/15 backdrop-blur-sm rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="text-xs font-mono font-semibold text-[#4ADE80] uppercase tracking-wider">
                Four Verified Seed Standards
              </div>
              <div className="space-y-3.5">
                {COMPANY_INFO.qualityPillars.map((pillar) => (
                  <div key={pillar.index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-1" />
                    <div>
                      <div className="text-sm font-semibold text-white">{pillar.title}</div>
                      <p className="text-xs text-white/75 leading-relaxed mt-0.5">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUR KRYNOVEX CROP PILLARS */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#16A34A]">Where KrynoveX Performs</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124]">
              Four commercial crop verticals powered by KrynoveX
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Hybrid Paddy (3 kg Packs)',
                detail:
                  'RS-45, RS-95, Rajput-913, and Vajra-493 engineered for strong culm standability, heavy panicles, and Kharif/Rabi adaptability.',
                to: '/products/hybrid-paddy',
              },
              {
                title: 'Hybrid Maize',
                detail:
                  'MX-5075 (85–87% shelling recovery) and sturdy medium-height MX-9075 bred for uniform cylindrical cob filling.',
                to: '/products/maize',
              },
              {
                title: 'Hybrid F1 Sweet Corn',
                detail:
                  'Sweetking F1 maturing in 80–85 days with bright golden kernels and 15–16% TSS natural sweetness.',
                to: '/products/sweet-corn',
              },
              {
                title: 'Commercial F1 Vegetables',
                detail:
                  'Virus-tolerant Tomato, Bhendi, Chilli, Gourds, Melons, and Pumpkin engineered for Indian fresh markets.',
                to: '/products/vegetables',
              },
            ].map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group bg-[#F5F7F5] border border-[#E5E7EB] hover:border-[#16A34A] rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <Sprout className="w-5 h-5 text-[#16A34A]" />
                  <h3 className="font-display text-lg font-bold text-[#202124] group-hover:text-[#087443]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{card.detail}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#087443]">
                  View varieties
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* KRYNOVEX HYBRID SHOWCASE */}
      <section className="py-16 lg:py-24 bg-[#F5F7F5] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#16A34A]">Verified KrynoveX Catalogue</p>
              <h2 className="font-display text-3xl font-bold text-[#202124]">
                Featured KrynoveX F1 Hybrids
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A] whitespace-nowrap"
            >
              Browse complete seed catalogue
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {krynovexProducts.map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.categorySlug}/${p.slug}`}
                className="group bg-white border border-[#E5E7EB] hover:border-[#16A34A]/70 rounded-2xl overflow-hidden flex flex-col transition-all hover:shadow-md"
              >
                <div className="border-b border-[#E5E7EB]/80">
                  <ProductPackStage
                    packImage={p.packImage}
                    cropFallbackImage={p.cropFallbackImage}
                    alt={`${p.name} KrynoveX ${p.classification}`}
                    title={p.name}
                    size="md"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold text-[#087443]">{p.cropSubType}</div>
                    <h3 className="font-display text-lg font-bold text-[#202124] group-hover:text-[#087443]">
                      {p.name}
                      {p.code ? ` (${p.code})` : ''}
                    </h3>
                    {p.durationSummary && (
                      <div className="text-xs font-mono text-[#6B7280] tabular-nums">
                        {p.durationSummary}
                      </div>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A]">
                    View datasheet
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[#16A34A]">
            <ShieldCheck className="w-4 h-4" />
            <span>KrynoveX Technical FAQs</span>
          </div>
          <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {KRYNOVEX_FAQS.map((faq) => (
              <div key={faq.q} className="py-5 space-y-2">
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#202124]">
                  {faq.q}
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
