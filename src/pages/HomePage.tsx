import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Phone,
  Search,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SafeImage } from '../components/SafeImage';
import { ProductPackStage } from '../components/ProductPackStage';
import { ScrollReveal } from '../components/ScrollReveal';
import { COMPANY_INFO, LEADERSHIP_INFO, MEDIA_ASSETS } from '../data/company';
import { PRODUCTS, type Product } from '../data/products';
import { INITIAL_ARTICLES } from '../data/articles';
import { CROP_MANAGEMENT_GUIDES } from '../data/cropManagement';
import { resolveAssetUrl } from '../utils/assetUrl';

const FEATURED_VARIETY_SLUGS = [
  'express-100',
  'rnr-15048',
  'rs-45',
  'mx-5075',
  'sweetking',
  'vajra-997',
  'supreme',
  'feedking',
  'rj-virat',
];

const SHOWCASE_FILTERS = [
  { id: 'all', label: 'All Featured' },
  { id: 'improved-paddy', label: 'Improved Paddy' },
  { id: 'hybrid-paddy', label: 'Hybrid Paddy' },
  { id: 'maize', label: 'Maize & Sweet Corn' },
  { id: 'vegetables', label: 'Vegetables' },
  { id: 'fodder-jowar', label: 'Fodder & Jowar' },
] as const;

const FIELD_PROFILES = [
  {
    slug: 'express-100',
    categorySlug: 'improved-paddy',
    name: 'Express-100',
    crop: 'Improved Paddy',
    season: 'Kharif & Rabi',
    pack: '10 kg Pouch',
    image: MEDIA_ASSETS.heroPaddyDawn,
    observation:
      'Commercial improved paddy engineered for high germination, strong plant standability, and quality-assured harvest reliability.',
  },
  {
    slug: 'rnr-15048',
    categorySlug: 'improved-paddy',
    name: 'RNR-15048',
    crop: 'Improved Paddy',
    season: 'Early / Late Sowing',
    pack: '125–130 Days',
    image: MEDIA_ASSETS.botanicalPaddy,
    observation:
      'Documented blast resistance paired with fine Telangana Sona grain quality and adaptability across early and late sowing windows.',
  },
  {
    slug: 'rs-45',
    categorySlug: 'hybrid-paddy',
    name: 'RS-45 (KrynoveX)',
    crop: 'Hybrid Paddy',
    season: 'Kharif Hybrid',
    pack: '3 kg Pack',
    image: MEDIA_ASSETS.researchTrials,
    observation:
      'KrynoveX F1 hybrid paddy bred for vigorous early establishment, sturdy culm strength, and productive panicle tillering.',
  },
  {
    slug: 'mx-5075',
    categorySlug: 'hybrid-maize',
    name: 'MX-5075',
    crop: 'Hybrid Maize',
    season: 'Kharif & Rabi',
    pack: '85–87% Shelling',
    image: MEDIA_ASSETS.cropMaize,
    observation:
      'Uniform golden-orange cylindrical cobs with complete tip filling, strong root anchorage, and high shelling recovery.',
  },
  {
    slug: 'indradev-r559',
    categorySlug: 'vegetables',
    name: 'Indradev R-559',
    crop: 'Hybrid F1 Tomato',
    season: 'Multi-Season',
    pack: 'TYLCV Tolerant',
    image: MEDIA_ASSETS.cropVegetables,
    observation:
      'Vigorous semi-determinate F1 tomato offering documented TYLCV tolerance and firm deep-red fruits suited for long-distance transport.',
  },
  {
    slug: 'feedking',
    categorySlug: 'fodder',
    name: 'Feedking SSG',
    crop: 'Multi-Cut Fodder',
    season: 'Dairy Forage',
    pack: 'First Cut 35 Days',
    image: MEDIA_ASSETS.cropFodder,
    observation:
      'Low-HCN multi-cut sorghum-sudan grass hybrid delivering rapid regeneration and documented 190–200 mt/ha green fodder potential.',
  },
];

const QUICK_FAQS = [
  {
    question: 'How should I choose between Improved Paddy and KrynoveX Hybrid Paddy?',
    answer:
      'Improved Paddy varieties (10 kg packs such as Express-100, RNR-15048, and Legend Gold R-75) excel for fine grain cooking quality and regional market demand, while KrynoveX F1 Hybrid Paddy (3 kg packs such as RS-45 and RS-95) is selected for vigorous tillering, strong culms, and high hybrid yield potential.',
  },
  {
    question: 'Where can I confirm authentic Riventa Seeds packaging and seed lots?',
    answer:
      'Every commercial pouch is sealed with Riventa Seeds branding, crop classification, net weight, and KrynoveX mark on applicable F1 hybrids. Purchase strictly through authorized dealers or call our Hyderabad desk on +91 9010003497 to locate a verified stockist.',
  },
  {
    question: 'Are Cotton and regional varieties available across all districts?',
    answer:
      'Variety recommendations depend on local soil type, rainfall, and Kharif/Rabi windows. Contact our agronomy and dealer support desk with your district and state to confirm regional availability and sowing guidance.',
  },
];

const WHY_RIVENTA_PILLARS = [
  {
    number: '01',
    title: 'Research-driven varieties',
    metric: '10–13 yr cycle',
    description:
      'Every commercial variety undergoes multi-season agronomic screening across germination strength, standability, and biotic stress tolerance—backed by KrynoveX Next-Gen Seed Technology on flagship F1 hybrids.',
  },
  {
    number: '02',
    title: 'Regional adaptability',
    metric: 'Kharif & Rabi',
    description:
      'From blast-tolerant and late-sowing paddy to heat-set tomatoes, YVMV-tolerant bhendi, and multi-cut dairy fodder, our 48-variety catalogue is matched to India’s diverse agro-climatic zones.',
  },
  {
    number: '03',
    title: 'Quality-focused seed selection',
    metric: '4 Quality Pillars',
    description:
      'High Germination, Pure & Healthy stocks, Tested for Purity, and Better Yield Assurance govern every commercial seed lot packed in moisture-protected pouches.',
  },
  {
    number: '04',
    title: 'Farmer-oriented support',
    metric: 'Direct Desk',
    description:
      'Plain-language crop datasheets, accurate maturity windows, and direct telephone access to our Hyderabad team help growers make confident sowing decisions before every season.',
  },
];

function matchesFilter(product: Product, filterId: string): boolean {
  if (filterId === 'all') return true;
  if (filterId === 'improved-paddy') return product.categorySlug === 'improved-paddy';
  if (filterId === 'hybrid-paddy') return product.categorySlug === 'hybrid-paddy';
  if (filterId === 'maize') {
    return product.categorySlug === 'hybrid-maize' || product.categorySlug === 'sweet-corn';
  }
  if (filterId === 'vegetables') return product.categorySlug === 'vegetables';
  if (filterId === 'fodder-jowar') {
    return product.categorySlug === 'fodder' || product.categorySlug === 'jowar';
  }
  return true;
}

export function HomePage() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroScrollY, setHeroScrollY] = useState(0);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
      if (!prefersReduced) {
        setHeroScrollY(Math.min(y, 520));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Inline Dealer Enquiry Form State
  const [dealerForm, setDealerForm] = useState({
    name: '',
    phone: '',
    district: '',
    state: 'Telangana',
    businessDetails: '',
  });
  const [dealerSubmitting, setDealerSubmitting] = useState(false);
  const [dealerStatus, setDealerStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const express100 = PRODUCTS.find((p) => p.slug === 'express-100');
  const { founder } = LEADERSHIP_INFO;

  const baseShowcaseProducts = FEATURED_VARIETY_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  ).filter((p): p is Product => Boolean(p));

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = (trimmedQuery ? PRODUCTS : baseShowcaseProducts)
    .filter((p) => matchesFilter(p, activeFilter))
    .filter((p) => {
      if (!trimmedQuery) return true;
      return (
        p.name.toLowerCase().includes(trimmedQuery) ||
        p.categoryName.toLowerCase().includes(trimmedQuery) ||
        p.cropSubType.toLowerCase().includes(trimmedQuery) ||
        p.shortDescription.toLowerCase().includes(trimmedQuery) ||
        (p.durationSummary || '').toLowerCase().includes(trimmedQuery)
      );
    })
    .slice(0, 6);

  const scrollGallery = (direction: 'left' | 'right') => {
    if (!galleryRef.current) return;
    const distance = direction === 'left' ? -380 : 380;
    galleryRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const handleDealerSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setDealerStatus(null);

    const cleanPhone = dealerForm.phone.replace(/[\s-]/g, '');
    if (dealerForm.name.trim().length < 2) {
      setDealerStatus({ type: 'error', message: 'Please enter your full name.' });
      return;
    }
    if (!/^\+?\d{10,13}$/.test(cleanPhone)) {
      setDealerStatus({
        type: 'error',
        message: 'Please enter a valid 10-digit Indian mobile number.',
      });
      return;
    }
    if (dealerForm.district.trim().length < 2) {
      setDealerStatus({ type: 'error', message: 'Please enter your district or operating town.' });
      return;
    }

    setDealerSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'dealer',
          name: dealerForm.name.trim(),
          mobile: dealerForm.phone.trim(),
          district: dealerForm.district.trim(),
          state: dealerForm.state,
          message:
            dealerForm.businessDetails.trim() ||
            'Submitted via Homepage Dealer Network partnership form.',
        }),
      });
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          `Direct online form submission is unavailable on this static mirror. Please call ${COMPANY_INFO.phone} or email ${COMPANY_INFO.emails.support}.`
        );
      }
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Unable to submit enquiry right now.');
      }
      setDealerStatus({
        type: 'success',
        message:
          'Thank you. Your dealership enquiry has been logged with Riventa Seeds in Hyderabad. Our territory desk will contact you shortly.',
      });
      setDealerForm({
        name: '',
        phone: '',
        district: '',
        state: 'Telangana',
        businessDetails: '',
      });
    } catch (err) {
      setDealerStatus({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : `Submission failed. Please call ${COMPANY_INFO.phone} directly.`,
      });
    } finally {
      setDealerSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Riventa Seeds | Better Seeds. Better Tomorrow."
        description="Official website of Riventa Seeds. Research-backed Improved Paddy, Hybrid Paddy, Hybrid Maize, Vegetable, Sweet Corn, Cotton, Jowar, and Multi-Cut Fodder seeds for Indian agriculture."
        canonicalPath="/"
      />

      {/* Subtle Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#16A34A] via-[#087443] to-[#4ADE80] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ===================================================================== */}
      {/* SECTION 01: ASYMMETRIC SPLIT-SCREEN HERO                              */}
      {/* ===================================================================== */}
      <section className="relative bg-white overflow-hidden">
        {/* Subtle Stripe/Linear-inspired emerald ambient gradient + fine grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-55 [mask-image:linear-gradient(to_bottom,white_35%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle_at_center,rgba(22,163,74,0.11),rgba(234,247,238,0.4)_45%,transparent_72%)] blur-2xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 lg:pt-16 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy & Actions */}
            <div className="lg:col-span-6 space-y-7">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#087443]">
                <span>Hyderabad, India</span>
                <span aria-hidden="true" className="text-[#D1D5DB]">
                  /
                </span>
                <span className="text-[#6B7280] font-medium">{COMPANY_INFO.tagline}</span>
              </div>

              <h1 className="font-display text-[40px] sm:text-5xl lg:text-[60px] font-extrabold text-[#202124] leading-[1.04] tracking-[-0.03em]">
                Growing Better Seeds.{' '}
                <span className="text-[#087443]">Building a Better Tomorrow.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-xl">
                Research-backed Improved Paddy, KrynoveX F1 Hybrids, Hybrid Maize, F1 Vegetables,
                Sweet Corn, Jowar, and Multi-Cut Fodder—selected for uniform germination, field
                resilience, and consistent Indian harvest quality.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl shadow-[0_10px_28px_rgba(22,163,74,0.22)] transition-all duration-200 saas-transition whitespace-nowrap"
                >
                  Explore Our Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/dealership"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#202124] bg-white border border-[#D1D5DB] hover:border-[#202124] hover:bg-[#F5F7F5] rounded-xl transition-colors whitespace-nowrap"
                >
                  Become a Dealer
                </Link>
              </div>

              <div className="pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs text-[#6B7280]">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono font-medium text-[#202124] hover:text-[#16A34A] tabular-nums transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#16A34A]" />
                  {COMPANY_INFO.phone}
                </a>
                <a
                  href={resolveAssetUrl(MEDIA_ASSETS.brochurePdf)}
                  download="Riventa_Seeds_Product_Brochure.pdf"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#087443] hover:text-[#16A34A] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Official Brochure PDF
                </a>
              </div>
            </div>

            {/* Right Asymmetric Layered Crop & Seed Packet Visual Composition */}
            <div className="lg:col-span-6">
              <div className="relative lg:pl-4 pb-8 sm:pb-10">
                {/* Main High-Resolution Field Image */}
                <div
                  className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-[0_28px_70px_rgba(32,33,36,0.12)] bg-[#064E3B] will-change-transform"
                  style={{ transform: `translate3d(0, ${heroScrollY * 0.04}px, 0)` }}
                >
                  <SafeImage
                    src={MEDIA_ASSETS.heroPaddyDawn}
                    alt="Sunlit Indian paddy fields representing Riventa Seeds agricultural quality"
                    loading="eager"
                    className="w-full h-full object-cover scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#064E3B]/55 via-transparent to-transparent" />
                </div>

                {/* Top-Right Floating Technical Card */}
                <div
                  className="hidden sm:block absolute -top-4 right-4 bg-white/95 backdrop-blur-md border border-[#E5E7EB] rounded-xl px-4 py-3 shadow-[0_14px_34px_rgba(32,33,36,0.10)] will-change-transform"
                  style={{ transform: `translate3d(0, ${heroScrollY * -0.05}px, 0)` }}
                >
                  <div className="text-[11px] font-mono font-semibold text-[#087443]">
                    KrynoveX Technology
                  </div>
                  <div className="text-xs font-medium text-[#4B5563] mt-0.5">
                    Next-Gen F1 Hybrid Seed Line
                  </div>
                </div>

                {/* Bottom-Left Overlapping Real Seed Pouch Highlight Card */}
                {express100 && (
                  <Link
                    to={`/products/${express100.categorySlug}/${express100.slug}`}
                    className="group absolute left-3 sm:-left-4 bottom-0 max-w-[300px] sm:max-w-[330px] bg-white/95 backdrop-blur-md border border-[#E5E7EB] hover:border-[#16A34A] rounded-2xl p-3.5 shadow-[0_20px_50px_rgba(32,33,36,0.14)] flex items-center gap-3.5 transition-all duration-200 saas-transition will-change-transform"
                    style={{ transform: `translate3d(0, ${heroScrollY * -0.07}px, 0)` }}
                  >
                    <div className="w-16 h-20 rounded-xl bg-gradient-to-b from-[#FAFCFA] to-[#EAF7EE] p-1.5 flex items-center justify-center shrink-0">
                      <SafeImage
                        src={MEDIA_ASSETS.express100Pack}
                        alt="Riventa Express-100 10 kg Improved Paddy Seed Pouch"
                        loading="eager"
                        className="h-full w-auto object-contain drop-shadow-[0_8px_14px_rgba(6,78,59,0.2)] transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 pr-1">
                      <div className="text-[11px] font-medium text-[#087443]">
                        Flagship Improved Paddy
                      </div>
                      <div className="font-display text-sm font-bold text-[#202124] group-hover:text-[#16A34A] transition-colors truncate">
                        {express100.name} · 10 kg
                      </div>
                      <div className="text-xs text-[#6B7280] mt-0.5 line-clamp-1">
                        High germination & strong plants
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#16A34A] shrink-0 self-start mt-0.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 02: MINIMALIST TRUST & BRAND STATISTICS STRIP                 */}
      {/* ===================================================================== */}
      <section className="relative bg-[#F5F7F5] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E7EB]">
            {[
              {
                value: '48',
                label: 'Verified Seed Varieties',
                detail: 'Documented in our official brochure & catalogue',
              },
              {
                value: '08',
                label: 'Core Crop Verticals',
                detail: 'Paddy, Maize, Vegetables, Cotton, Jowar & Fodder',
              },
              {
                value: '27',
                label: 'F1 Vegetable Hybrids',
                detail: 'Spanning 19 commercial horticulture crops',
              },
              {
                value: '10–13 yrs',
                label: 'Evaluation Horizon',
                detail: 'Multi-season breeding & field validation focus',
              },
            ].map((stat, idx) => (
              <ScrollReveal
                key={stat.label}
                variant="fade-up"
                delay={idx * 75}
                className="py-8 sm:py-10 px-4 sm:px-7 first:pl-0 last:pr-0"
              >
                <div className="w-7 h-0.5 bg-[#16A34A] mb-4" aria-hidden="true" />
                <div className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#202124] tracking-tight tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#202124]">{stat.label}</div>
                <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">{stat.detail}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 03: ABOUT RIVENTA — EDITORIAL SPLIT-SCREEN                    */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
            {/* Left Overlapping Field Photography Composition */}
            <ScrollReveal variant="fade-right" className="lg:col-span-6 relative pb-10 sm:pb-12">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F5F7F5]">
                <SafeImage
                  src={MEDIA_ASSETS.researchTrials}
                  alt="Structured Indian agricultural trial plots evaluated by Riventa Seeds"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Overlapping Botanical Detail Panel */}
              <div className="absolute right-3 sm:-right-4 bottom-0 w-44 sm:w-56 rounded-2xl overflow-hidden border-4 border-white shadow-[0_18px_40px_rgba(32,33,36,0.14)] bg-[#064E3B]">
                <div className="aspect-[16/10]">
                  <SafeImage
                    src={MEDIA_ASSETS.botanicalPaddy}
                    alt="Close-up of dew-covered green paddy grain panicles"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-3.5 py-2.5 bg-[#202124] text-white">
                  <div className="text-[11px] font-mono text-[#4ADE80]">Hyderabad, Telangana</div>
                  <div className="text-xs font-medium text-white/90 truncate">
                    {COMPANY_INFO.brandName} HQ
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Editorial Narrative */}
            <ScrollReveal variant="fade-left" delay={100} className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#16A34A]">Who We Are</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#202124] leading-[1.1] tracking-tight">
                Growing With Purpose. Innovating For Agriculture.
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                <strong className="font-semibold text-[#202124]">
                  {COMPANY_INFO.brandName}
                </strong>{' '}
                was established in {founder.foundedYear} by{' '}
                <strong className="font-semibold text-[#202124]">{founder.honorificName}</strong> in
                Hyderabad, Telangana. We unite formal Indian agricultural science with disciplined
                enterprise execution so growers and regional dealers receive dependable, verified
                seed genetics every season.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#E5E7EB]">
                <div>
                  <div className="text-xs font-semibold text-[#087443]">Our Vision</div>
                  <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">
                    Consistent yield potential, field stress resilience, and lasting agricultural
                    prosperity across Kharif and Rabi seasons.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#087443]">Executive Leadership</div>
                  <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">
                    Led by {founder.honorificName} (B.Sc. Agriculture, Baramati; MBA, IBS Hyderabad)
                    from our Hyderabad headquarters.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#202124] hover:bg-[#087443] rounded-xl transition-colors whitespace-nowrap"
                >
                  Discover Riventa
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about#founder"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A] transition-colors whitespace-nowrap"
                >
                  Meet Our Founder
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 04: PRODUCT CATEGORIES — ASYMMETRIC IMAGE-LED BENTO GRID      */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-28 bg-[#F5F7F5] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-[#16A34A]">Crop Portfolio</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#202124] leading-[1.1] tracking-tight">
                Engineered across India’s core crop ecosystems
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A] whitespace-nowrap shrink-0"
            >
              View full 48-variety catalogue
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          {/* 12-Column Asymmetric Bento Grid — Varied Spans & Light/Dark Contrast */}
          <ScrollReveal variant="scale-in" delay={60}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
            {/* Tile 1: Large Featured Paddy Tile (7 cols) */}
            <Link
              to="/products/improved-paddy"
              className="group md:col-span-7 relative min-h-[340px] lg:min-h-[380px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#064E3B] flex flex-col justify-end p-7 sm:p-8"
            >
              <SafeImage
                src={MEDIA_ASSETS.heroPaddyDawn}
                alt="Golden Indian paddy fields"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 saas-transition group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/92 via-[#064E3B]/45 to-transparent" />
              <div className="relative z-10 max-w-lg space-y-2.5 text-white">
                <div className="text-xs font-mono text-[#86EFAC] tabular-nums">
                  14 Varieties · Improved & KrynoveX Hybrid
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                  Paddy Seeds
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Fine-grain Improved Paddy including Express-100 and blast-tolerant RNR-15048,
                  alongside sturdy KrynoveX F1 Hybrids (RS-45, RS-95).
                </p>
                <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-white group-hover:text-[#86EFAC] transition-colors">
                  Explore Varieties
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>

            {/* Tile 2: Maize & Sweet Corn Light Card (5 cols) */}
            <Link
              to="/products/hybrid-maize"
              className="group md:col-span-5 rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white hover:border-[#16A34A]/50 hover:shadow-[0_18px_40px_rgba(32,33,36,0.07)] transition-all duration-200 flex flex-col"
            >
              <div className="h-52 overflow-hidden bg-[#F5F7F5]">
                <SafeImage
                  src={MEDIA_ASSETS.cropMaize}
                  alt="Golden orange Indian hybrid maize cobs"
                  className="w-full h-full object-cover transition-transform duration-500 saas-transition group-hover:scale-[1.05]"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#087443] tabular-nums">
                    04 Hybrids · 85–87% Shelling
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#202124] group-hover:text-[#087443] transition-colors">
                    Maize & Sweet Corn
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    Deep-kernel KrynoveX maize (MX-5075, MX-9075) and high-TSS Sweetking sweet corn.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16A34A]">
                  Explore Varieties
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>

            {/* Tile 3: Cotton Dark Visual Tile (4 cols) */}
            <Link
              to="/products/cotton"
              className="group md:col-span-4 relative min-h-[300px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#202124] flex flex-col justify-end p-6 sm:p-7"
            >
              <SafeImage
                src={MEDIA_ASSETS.cropCotton}
                alt="Healthy Indian cotton plants with bright open bolls"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 saas-transition group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#202124]/92 via-[#202124]/45 to-transparent" />
              <div className="relative z-10 space-y-2 text-white">
                <div className="text-xs font-mono text-[#86EFAC]">Regional Commercial Line</div>
                <h3 className="font-display text-2xl font-bold">Cotton Seeds</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Regionally adapted Indian cotton offerings distributed through authorized stockists.
                </p>
                <span className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-white group-hover:text-[#86EFAC]">
                  Explore Category
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            {/* Tile 4: Wide Vegetable Seeds Asymmetric Split Tile (8 cols — Light Green #EAF7EE) */}
            <Link
              to="/products/vegetables"
              className="group md:col-span-8 rounded-2xl overflow-hidden border border-[#D1E7D8] bg-[#EAF7EE] hover:border-[#16A34A] transition-all duration-200 grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="text-xs font-mono font-semibold text-[#087443] tabular-nums">
                    27 F1 Hybrids · 19 Vegetable Crops
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#202124] group-hover:text-[#087443] transition-colors">
                    Vegetable Seeds
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    Commercial horticulture hybrids spanning Tomato, Bhendi, Chilli, Brinjal,
                    Watermelon, Onion, Gourds, Leafy, Root, and Cole crops—selected for mandi
                    firmness and viral tolerance.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443]">
                  Explore All 27 Hybrids
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
              <div className="sm:col-span-5 min-h-[220px] sm:min-h-full overflow-hidden">
                <SafeImage
                  src={MEDIA_ASSETS.cropVegetables}
                  alt="Freshly harvested Indian hybrid vegetables"
                  className="w-full h-full object-cover transition-transform duration-500 saas-transition group-hover:scale-[1.05]"
                />
              </div>
            </Link>

            {/* Tile 5: Fodder Seeds Light Tile (6 cols) */}
            <Link
              to="/products/fodder"
              className="group md:col-span-6 rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white hover:border-[#16A34A]/50 hover:shadow-[0_14px_32px_rgba(32,33,36,0.06)] transition-all duration-200 grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 min-h-[200px] overflow-hidden bg-[#F5F7F5]">
                <SafeImage
                  src={MEDIA_ASSETS.cropFodder}
                  alt="Lush multi-cut green fodder fields for Indian dairy farming"
                  className="w-full h-full object-cover transition-transform duration-500 saas-transition group-hover:scale-[1.05]"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-[#087443] tabular-nums">
                    02 Multi-Cut Hybrids
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#202124] group-hover:text-[#087443]">
                    Fodder Seeds
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    Feedking Hybrid SSG (low HCN, 35-day first cut) and Feedmax Multi-Cut Bajra for
                    nutritious dairy forage.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16A34A]">
                  Explore Varieties
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            {/* Tile 6: Jowar Charcoal Architectural Tile (6 cols) */}
            <Link
              to="/products/jowar"
              className="group md:col-span-6 rounded-2xl overflow-hidden border border-[#202124] bg-[#202124] text-white grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 min-h-[200px] overflow-hidden">
                <SafeImage
                  src={MEDIA_ASSETS.cropJowar}
                  alt="Mature Indian Jowar sorghum grain panicles"
                  className="w-full h-full object-cover transition-transform duration-500 saas-transition group-hover:scale-[1.05]"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-[#4ADE80]">Dual-Purpose Sorghum</div>
                  <h3 className="font-display text-xl font-bold text-white">Jowar Seeds</h3>
                  <p className="text-sm text-[#D1D5DB] leading-relaxed">
                    RJ Virat Hybrid Jowar—dependable pearly grain panicles and nutritious fodder
                    stover for dryland and irrigated fields.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4ADE80] group-hover:text-white transition-colors">
                  Explore Jowar
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 05: FEATURED SEED VARIETIES — REAL PACKETS + FILTER/SEARCH    */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-[#16A34A]">Featured Varieties</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#202124] leading-[1.1] tracking-tight">
                Actual seed packets built for commercial performance
              </h2>
            </div>

            {/* Clean Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search variety, crop, or trait..."
                aria-label="Search featured seed varieties"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] focus:bg-white focus:border-[#16A34A] rounded-xl text-[#202124] placeholder:text-[#6B7280] transition-colors"
              />
            </div>
          </div>

          {/* Segmented Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter featured seed varieties by crop"
            className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#E5E7EB]"
          >
            {SHOWCASE_FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#202124] text-white'
                      : 'bg-[#F5F7F5] text-[#4B5563] hover:bg-[#EAF7EE] hover:text-[#087443]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <Link
              to="/products"
              className="ml-auto hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#087443] hover:text-[#16A34A]"
            >
              Browse all 48 products
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product, idx) => (
                <ScrollReveal key={product.slug} variant="fade-up" delay={(idx % 3) * 80}>
                <Link
                  to={`/products/${product.categorySlug}/${product.slug}`}
                  className="group h-full bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 saas-transition hover:-translate-y-1 hover:border-[#16A34A]/60 hover:shadow-[0_18px_36px_rgba(6,78,59,0.08)]"
                >
                  <div className="border-b border-[#E5E7EB]/80">
                    <ProductPackStage
                      packImage={product.packImage}
                      cropFallbackImage={product.cropFallbackImage}
                      alt={`${product.name} ${product.classification} seed packet`}
                      title={product.name}
                      size="lg"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="text-xs text-[#6B7280] flex flex-wrap items-center gap-1.5">
                        <span className="font-medium text-[#087443]">{product.categoryName}</span>
                        {product.packSize && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums text-[#202124]">
                              {product.packSize}
                            </span>
                          </>
                        )}
                        {product.hasKrynovex && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#16A34A]">KrynoveX</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#202124] group-hover:text-[#087443] transition-colors">
                        {product.name}
                        {product.code ? ` (${product.code})` : ''}
                      </h3>

                      <p className="text-sm text-[#4B5563] leading-relaxed line-clamp-2">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-3 text-xs">
                      <span className="font-mono text-[#4B5563] tabular-nums truncate">
                        {product.durationSummary || product.grainOrFruitType}
                      </span>
                      <span className="font-semibold text-[#16A34A] group-hover:text-[#087443] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        View Product
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5F7F5] p-12 text-center space-y-3">
              <p className="text-sm font-semibold text-[#202124]">
                No varieties matched “{searchQuery}” in this category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="text-xs font-semibold text-[#16A34A] hover:text-[#087443]"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 06: IMMERSIVE DARK GREEN RESEARCH & DEVELOPMENT (#064E3B)     */}
      {/* ===================================================================== */}
      <section className="relative py-24 lg:py-32 bg-[#064E3B] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dark-grid opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(22,163,74,0.28),transparent_68%)] blur-2xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ScrollReveal variant="fade-right" className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#86EFAC]">
                Research & KrynoveX Seed Technology
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.08] tracking-tight text-white">
                Science At The Root Of Every Seed.
              </h2>
              <p className="text-base text-white/80 leading-relaxed max-w-xl">
                Reliable Indian harvests start long before sowing day. Riventa combines multi-season
                regional screening, biotic stress evaluation, and{' '}
                <strong className="font-semibold text-white">
                  KrynoveX Next-Gen Seed Technology
                </strong>{' '}
                across our flagship F1 hybrids to deliver vigorous emergence and consistent harvest
                uniformity.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/research-and-development"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#064E3B] bg-white hover:bg-[#EAF7EE] rounded-xl transition-colors whitespace-nowrap"
                >
                  Explore Our Research
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products/hybrid-paddy"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#86EFAC] hover:text-white transition-colors whitespace-nowrap"
                >
                  Inspect KrynoveX Hybrids
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Layered Lab & Scientific Inspection Visual */}
            <ScrollReveal variant="fade-left" delay={100} className="lg:col-span-6 relative pb-8 sm:pb-10">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.32)]">
                <SafeImage
                  src={MEDIA_ASSETS.seedLab}
                  alt="Seed germination testing and seedling evaluation laboratory trays"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:absolute sm:-left-6 sm:bottom-0 mt-4 sm:mt-0 sm:max-w-xs bg-[#202124] border border-white/15 rounded-xl p-5 shadow-2xl">
                <div className="text-[11px] font-mono text-[#4ADE80]">
                  {COMPANY_INFO.krynovex.descriptor}
                </div>
                <div className="font-display text-lg font-bold text-white mt-1">
                  {COMPANY_INFO.krynovex.name} Platform
                </div>
                <p className="text-xs text-[#D1D5DB] leading-relaxed mt-1.5">
                  Active across F1 Hybrid Paddy, Hybrid Maize, Sweet Corn, and Commercial Hybrid
                  Vegetables.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Precision 4-Stage Horizontal Research Track (Hairline Divided) */}
          <div className="pt-12 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {COMPANY_INFO.researchFocus.map((stage, idx) => (
              <ScrollReveal key={stage.number} variant="fade-up" delay={idx * 80} className="space-y-2.5">
                <div className="font-mono text-xs font-semibold text-[#86EFAC] tabular-nums">
                  Stage {stage.number}
                </div>
                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {stage.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">{stage.detail}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 07: WHY RIVENTA — ASYMMETRIC NUMBERED EDITORIAL COMPOSITION   */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Editorial Left Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <p className="text-sm font-semibold text-[#16A34A]">Why Riventa</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#202124] leading-[1.1] tracking-tight">
                Precision agronomy built for consistent farm economics.
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Every variety in our catalogue is evaluated on traits that protect the farmer’s
                seasonal investment—from nursery emergence to final mandi recovery.
              </p>

              {/* Compact Quality Standards Strip */}
              <div className="rounded-2xl bg-[#EAF7EE] border border-[#D1E7D8] p-6 space-y-3">
                <div className="text-xs font-semibold text-[#087443]">
                  Four Verified Quality Standards
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {COMPANY_INFO.qualityPillars.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="flex items-center gap-2 text-xs font-semibold text-[#202124]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                      <span>{pillar.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Structured Numbered Right Index */}
            <div className="lg:col-span-7 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {WHY_RIVENTA_PILLARS.map((pillar, idx) => (
                <ScrollReveal
                  key={pillar.number}
                  variant="fade-up"
                  delay={idx * 75}
                  className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#16A34A] tabular-nums">
                      {pillar.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#202124]">
                        {pillar.title}
                      </h3>
                      <span className="font-mono text-xs text-[#087443] font-medium tabular-nums">
                        {pillar.metric}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 08: CROP PERFORMANCE / FIELD STORIES — HORIZONTAL GALLERY     */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-28 bg-[#F5F7F5] border-b border-[#E5E7EB] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-[#16A34A]">Field Performance Profiles</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124] leading-tight">
                Verified agronomic observations across key Indian seasons
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollGallery('left')}
                aria-label="Scroll field profiles left"
                className="w-10 h-10 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#16A34A] text-[#202124] hover:text-[#16A34A] inline-flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollGallery('right')}
                aria-label="Scroll field profiles right"
                className="w-10 h-10 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#16A34A] text-[#202124] hover:text-[#16A34A] inline-flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={galleryRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {FIELD_PROFILES.map((story) => (
              <Link
                key={story.slug}
                to={`/products/${story.categorySlug}/${story.slug}`}
                className="group snap-start shrink-0 w-[300px] sm:w-[350px] bg-white border border-[#E5E7EB] hover:border-[#16A34A]/60 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:shadow-[0_14px_32px_rgba(32,33,36,0.07)]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EAF7EE]">
                  <SafeImage
                    src={story.image}
                    alt={`${story.name} ${story.crop} field visual`}
                    className="w-full h-full object-cover transition-transform duration-500 saas-transition group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#087443]">{story.crop}</span>
                      <span className="font-mono text-[#6B7280] tabular-nums">{story.season}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#202124] group-hover:text-[#087443] transition-colors">
                      {story.name}
                    </h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">{story.observation}</p>
                  </div>
                  <div className="pt-3.5 border-t border-[#E5E7EB] flex items-center justify-between text-xs">
                    <span className="font-mono text-[#202124] tabular-nums">{story.pack}</span>
                    <span className="font-semibold text-[#16A34A] inline-flex items-center gap-1">
                      Inspect Spec
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 09: FARMER SUPPORT — SPLIT LAYOUT WITH INTERACTIVE FAQS       */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Farmer Portrait with Floating Direct Support Bar */}
            <ScrollReveal variant="fade-right" className="lg:col-span-5 relative">
              <div className="h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F5F7F5]">
                <SafeImage
                  src={MEDIA_ASSETS.farmerPortrait}
                  alt="Indian farmer inspecting healthy grain panicles at sunrise"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute left-4 right-4 bottom-4 bg-white/95 backdrop-blur-md border border-[#E5E7EB] rounded-xl p-4 shadow-lg flex items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-semibold text-[#087443]">
                    Direct Farmer Agronomy Desk
                  </div>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono text-base font-bold text-[#202124] hover:text-[#16A34A] tabular-nums"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#16A34A] hover:bg-[#087443] text-white transition-colors shrink-0"
                  aria-label="Call Riventa Farmer Support Desk"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>

            {/* Right Support Copy + Interactive Quick FAQs */}
            <ScrollReveal variant="fade-left" delay={100} className="lg:col-span-7 flex flex-col justify-center space-y-7">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#16A34A]">Farmer Support</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#202124] leading-[1.1] tracking-tight">
                  Your Growth Is Our Priority.
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed">
                  From crop duration matching and sowing windows to verifying authentic seed packs
                  through authorized stockists, our agronomy support hub is built around practical
                  farm outcomes.
                </p>
              </div>

              {/* Clean Hairline Accordion */}
              <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {QUICK_FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left"
                      >
                        <span className="font-display text-sm sm:text-base font-semibold text-[#202124]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#16A34A] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed pr-6">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/farmer-support"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors whitespace-nowrap"
                >
                  Get Support
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/crop-management"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#202124] bg-[#F5F7F5] border border-[#E5E7EB] hover:border-[#202124]/40 rounded-xl transition-colors whitespace-nowrap"
                >
                  Crop Management Guides
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 10: DEALER NETWORK — GREEN & WHITE INTERACTIVE ENQUIRY        */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-28 bg-[#EAF7EE] border-y border-[#D1E7D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Partnership Proposition */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#087443]">Dealer & Distributor Network</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#202124] leading-[1.1] tracking-tight">
                Grow With Riventa. Become Our Partner.
              </h2>
              <p className="text-base text-[#374151] leading-relaxed">
                Partner with{' '}
                <strong className="font-semibold text-[#202124]">
                  {COMPANY_INFO.brandName}
                </strong>{' '}
                to represent a comprehensive multi-crop seed catalogue across Kharif and Rabi
                seasons—backed by clear commercial governance and technical product documentation.
              </p>

              <ul className="space-y-3.5 pt-2">
                {[
                  '48 documented varieties across Paddy, Maize, Sweet Corn, Vegetables, Jowar & Fodder',
                  'KrynoveX Next-Gen F1 Hybrid product line in moisture-protected retail packaging',
                  'Direct territory onboarding and dispatch coordination from Hyderabad headquarters',
                  'Farmer-ready datasheets, seasonal sowing guidance, and transparent trade policies',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#202124]">
                    <span className="w-5 h-5 rounded-md bg-[#16A34A] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Link
                  to="/dealership"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
                >
                  Review full dealership requirements & onboarding process
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Live Dealer Enquiry Form */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleDealerSubmit}
                className="bg-white border border-[#D1E7D8] rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(6,78,59,0.08)] space-y-5"
                noValidate
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#202124]">
                    Submit Territory Dealer Enquiry
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-1">
                    Our channel team responds directly from our Hyderabad corporate office.
                  </p>
                </div>

                {dealerStatus && (
                  <div
                    role="status"
                    className={`rounded-xl px-4 py-3 text-xs sm:text-sm leading-relaxed border ${
                      dealerStatus.type === 'success'
                        ? 'bg-[#EAF7EE] border-[#16A34A]/40 text-[#064E3B]'
                        : 'bg-red-50 border-red-200 text-red-800'
                    }`}
                  >
                    {dealerStatus.message}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="home-dealer-name" className="block text-xs font-semibold text-[#202124]">
                      Full Name *
                    </label>
                    <input
                      id="home-dealer-name"
                      type="text"
                      required
                      value={dealerForm.name}
                      onChange={(e) => setDealerForm({ ...dealerForm, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] focus:bg-white focus:border-[#16A34A] rounded-xl text-[#202124]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="home-dealer-phone" className="block text-xs font-semibold text-[#202124]">
                      Mobile Number *
                    </label>
                    <input
                      id="home-dealer-phone"
                      type="tel"
                      required
                      value={dealerForm.phone}
                      onChange={(e) => setDealerForm({ ...dealerForm, phone: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] focus:bg-white focus:border-[#16A34A] rounded-xl text-[#202124] font-mono tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="home-dealer-district" className="block text-xs font-semibold text-[#202124]">
                      District / Town *
                    </label>
                    <input
                      id="home-dealer-district"
                      type="text"
                      required
                      value={dealerForm.district}
                      onChange={(e) => setDealerForm({ ...dealerForm, district: e.target.value })}
                      placeholder="e.g., Karimnagar, Guntur"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] focus:bg-white focus:border-[#16A34A] rounded-xl text-[#202124]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="home-dealer-state" className="block text-xs font-semibold text-[#202124]">
                      State *
                    </label>
                    <select
                      id="home-dealer-state"
                      value={dealerForm.state}
                      onChange={(e) => setDealerForm({ ...dealerForm, state: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] focus:bg-white focus:border-[#16A34A] rounded-xl text-[#202124]"
                    >
                      {COMPANY_INFO.indianStates.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="home-dealer-details" className="block text-xs font-semibold text-[#202124]">
                    Business Details & Crops of Interest
                  </label>
                  <textarea
                    id="home-dealer-details"
                    rows={3}
                    value={dealerForm.businessDetails}
                    onChange={(e) =>
                      setDealerForm({ ...dealerForm, businessDetails: e.target.value })
                    }
                    placeholder="Share your firm name, seed licence status, and primary crops (Paddy, Maize, Vegetables, Fodder)..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] focus:bg-white focus:border-[#16A34A] rounded-xl text-[#202124]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={dealerSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] disabled:opacity-60 rounded-xl shadow-[0_8px_20px_rgba(22,163,74,0.22)] transition-colors"
                >
                  {dealerSubmitting ? 'Submitting Enquiry...' : 'Submit Dealer Enquiry'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 10B: LAND-TO-HARVEST CROP MANAGEMENT & AGRONOMY BLOGS         */}
      {/* ===================================================================== */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-[#16A34A]">
                Crop Management Practices &amp; Agronomy Blogs
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124] leading-[1.1] tracking-tight">
                Land preparation to harvest — backed by university &amp; ICAR research
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <Link
                to="/crop-management"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A] whitespace-nowrap"
              >
                All {CROP_MANAGEMENT_GUIDES.length} Crop Playbooks
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/blogs"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4B5563] hover:text-[#16A34A] whitespace-nowrap"
              >
                {INITIAL_ARTICLES.length} Agronomy Blogs
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {/* 4 Flagship SEO Resource Hub Cards — Leading with Land-to-Harvest Crop Management */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                tag: 'Land Prep → Harvest',
                title: 'Complete Crop Management Practices',
                desc: '9-stage ICAR & university packages of practices for Paddy, Maize, Sweet Corn, Vegetables, Fodder, Jowar & Cotton.',
                to: '/crop-management',
                cta: 'Open Crop Playbooks',
                featured: true,
              },
              {
                tag: 'Seasonal Planner',
                title: 'Kharif, Rabi & Summer Crop Calendar',
                desc: 'Match sowing windows, maturity durations, and verified Riventa seed varieties across all three Indian seasons.',
                to: '/crop-calendar',
                cta: 'Open Crop Calendar',
                featured: false,
              },
              {
                tag: 'Seed Innovation',
                title: 'KrynoveX Next-Gen Hybrid Technology',
                desc: 'Explore how KrynoveX powers high-germination Hybrid Paddy, Hybrid Maize, Sweet Corn, and F1 Vegetables.',
                to: '/krynovex-seed-technology',
                cta: 'Explore KrynoveX',
                featured: false,
              },
              {
                tag: 'State-Wise Fit',
                title: 'Regional Indian State Seed Guide',
                desc: 'Discover region-adapted seed recommendations for Telangana, AP, UP, Bihar, Maharashtra, Karnataka & Punjab.',
                to: '/seed-guide',
                cta: 'View State Guide',
                featured: false,
              },
            ].map((hub, idx) => (
              <ScrollReveal key={hub.to} variant="fade-up" delay={idx * 75}>
                <Link
                  to={hub.to}
                  className={`group h-full rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all ${
                    hub.featured
                      ? 'bg-[#064E3B] text-white border border-[#064E3B] hover:bg-[#087443] shadow-md'
                      : 'bg-[#F5F7F5] border border-[#E5E7EB] hover:border-[#16A34A] hover:bg-[#EAF7EE]/55'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div
                      className={`text-xs font-mono font-semibold ${
                        hub.featured ? 'text-[#86EFAC]' : 'text-[#087443]'
                      }`}
                    >
                      {hub.tag}
                    </div>
                    <h3
                      className={`font-display text-lg font-bold leading-snug ${
                        hub.featured
                          ? 'text-white'
                          : 'text-[#202124] group-hover:text-[#087443]'
                      }`}
                    >
                      {hub.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        hub.featured ? 'text-emerald-100/85' : 'text-[#4B5563]'
                      }`}
                    >
                      {hub.desc}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                      hub.featured ? 'text-[#86EFAC] group-hover:text-white' : 'text-[#16A34A]'
                    }`}
                  >
                    {hub.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Latest 4 Agronomy Blog Articles */}
          <div className="pt-8 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INITIAL_ARTICLES.slice(0, 4).map((article, idx) => (
              <ScrollReveal key={article.id} variant="fade-up" delay={idx * 70}>
                <Link
                  to={`/blogs/${article.slug}`}
                  className="group h-full flex flex-col justify-between gap-3 rounded-xl border border-[#E5E7EB] hover:border-[#16A34A]/70 p-5 bg-white hover:shadow-xs transition-all"
                >
                  <div className="space-y-2">
                    <div className="text-[11px] font-medium text-[#6B7280] flex items-center gap-1.5">
                      <span className="font-semibold text-[#087443]">{article.cropTag}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#202124] group-hover:text-[#087443] leading-snug line-clamp-3">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#4B5563] leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A] pt-1">
                    Read guide
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 11: FINAL CTA — FULL-WIDTH DEEP GREEN BOTANICAL STATEMENT     */}
      {/* ===================================================================== */}
      <section className="relative py-24 lg:py-28 bg-[#087443] text-white overflow-hidden">
        <SafeImage
          src={MEDIA_ASSETS.botanicalPaddy}
          alt="Emerald paddy leaves dusted with morning dew"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#064E3B]/95 via-[#087443]/88 to-[#064E3B]/95"
        />

        <ScrollReveal
          variant="scale-in"
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6"
        >
          <p className="text-sm font-semibold text-[#86EFAC]">{COMPANY_INFO.brandName}</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-white">
            Let’s Grow A Better Tomorrow.
          </h2>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            Explore our complete 48-variety seed catalogue or connect directly with our Hyderabad
            team for agronomy guidance and authorized dealership support.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#064E3B] bg-white hover:bg-[#EAF7EE] rounded-xl shadow-lg transition-colors whitespace-nowrap"
            >
              Explore Products
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-xl transition-colors whitespace-nowrap"
            >
              Contact Riventa
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
