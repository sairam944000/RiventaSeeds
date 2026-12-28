import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, CloudRain, Sun, Sprout, Phone } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/company';
import { PRODUCTS, type Product } from '../data/products';

type SeasonKey = 'kharif' | 'rabi' | 'summer';

interface SeasonCropEntry {
  crop: string;
  sowingWindow: string;
  harvestWindow: string;
  durationRange: string;
  agronomicFocus: string;
  varietySlugs: string[];
  categorySlug: string;
}

const SEASON_DATA: Record<
  SeasonKey,
  {
    label: string;
    months: string;
    headline: string;
    description: string;
    entries: SeasonCropEntry[];
  }
> = {
  kharif: {
    label: 'Kharif Season',
    months: 'June – October',
    headline: 'Monsoon sowing calendar for Paddy, Hybrid Maize, Jowar, Vegetables & Fodder',
    description:
      'Kharif is India’s primary monsoon cropping cycle. Match variety duration to canal water release and onset rains—using long-duration fine-grain paddy for assured irrigation or blast-resistant 120–125 day lines for late transplanting.',
    entries: [
      {
        crop: 'Improved Paddy (Normal & Late Sowing)',
        sowingWindow: 'June – July (Late: up to mid-August)',
        harvestWindow: 'October – November',
        durationRange: '100–145 Days',
        agronomicFocus:
          'Select 130–145 day fine-grain varieties for assured irrigation, or RNR-15048 / Garuda (blast resistant) and Express-100 for tighter water windows.',
        varietySlugs: ['express-100', 'rnr-15048', 'legend-gold-r75', 'garuda'],
        categorySlug: 'improved-paddy',
      },
      {
        crop: 'KrynoveX Hybrid Paddy',
        sowingWindow: 'June – July',
        harvestWindow: 'October – November',
        durationRange: '120–140 Days',
        agronomicFocus:
          'Lower seed rate per acre (3 kg pack architecture), profuse productive tillering, and strong culm standability against monsoon winds.',
        varietySlugs: ['rs-45', 'rs-95', 'rajput-913', 'vajra-493'],
        categorySlug: 'hybrid-paddy',
      },
      {
        crop: 'Hybrid Maize & Sweet Corn',
        sowingWindow: 'June – July',
        harvestWindow: 'September – October',
        durationRange: '80–125 Days',
        agronomicFocus:
          'High shelling recovery (85–87% in MX-5075) and early 80–85 day cash turnover with Sweetking F1 Sweet Corn.',
        varietySlugs: ['mx-5075', 'mx-9075', 'sweetking'],
        categorySlug: 'maize',
      },
      {
        crop: 'Kharif Hybrid Vegetables (Tomato, Bhendi, Gourds)',
        sowingWindow: 'June – August',
        harvestWindow: 'August – November',
        durationRange: '40–75 Days to First Pick',
        agronomicFocus:
          'Prioritize viral field tolerance (TYLCV in Tomato, YVMV & OLCV in Bhendi) and raised-bed drainage during humid monsoon weeks.',
        varietySlugs: ['indradev-r559', 'vajra-997', 'supreme', 'sunny-gold'],
        categorySlug: 'vegetables',
      },
      {
        crop: 'Dual-Purpose Jowar & Multi-Cut Fodder',
        sowingWindow: 'June – July',
        harvestWindow: 'First cut 35–45 days; Grain Oct',
        durationRange: 'Multi-Cut / 100–115 Days',
        agronomicFocus:
          'RJ Virat for dryland grain & stover; Feedking SSG (low HCN, 35-day first cut) and Feedmax Bajra for high-output dairy herds.',
        varietySlugs: ['rj-virat', 'feedking', 'feedmax'],
        categorySlug: 'fodder',
      },
    ],
  },
  rabi: {
    label: 'Rabi Season',
    months: 'November – March',
    headline: 'Post-monsoon & winter sowing calendar for Rabi Paddy, Winter Maize & Vegetables',
    description:
      'Cooler nights and clear winter sunlight support heavy grain test weights in Rabi Hybrid Maize, fine-grain Rabi Paddy in southern and eastern river basins, and high-marketability winter vegetables.',
    entries: [
      {
        crop: 'Rabi Improved & Hybrid Paddy',
        sowingWindow: 'November – December',
        harvestWindow: 'March – April',
        durationRange: '120–140 Days',
        agronomicFocus:
          'Choose cold-tolerant seedling vigor and blast-resistant varieties such as RNR-15048, Express-100, RS-45, and Rajput-913.',
        varietySlugs: ['rnr-15048', 'express-100', 'rs-45', 'rajput-913'],
        categorySlug: 'hybrid-paddy',
      },
      {
        crop: 'Rabi Hybrid Maize',
        sowingWindow: 'October – December',
        harvestWindow: 'March – April',
        durationRange: '130–165 Days (Cooler Cycle)',
        agronomicFocus:
          'Extended Rabi grain-filling duration supports deep golden kernels, heavy cobs, and high shelling percentages when irrigated evenly through silking.',
        varietySlugs: ['mx-5075', 'mx-9075'],
        categorySlug: 'maize',
      },
      {
        crop: 'Rabi Hybrid Vegetables & Sweet Corn',
        sowingWindow: 'October – December',
        harvestWindow: 'January – March',
        durationRange: '45–85 Days',
        agronomicFocus:
          'Ideal clear-sky window for high-firmness transport tomatoes (Vajra-997), TYLCV-tolerant Indradev (R-559), and 15–16% TSS Sweetking Sweet Corn.',
        varietySlugs: ['vajra-997', 'indradev-r559', 'sweetking', 'shakti-55'],
        categorySlug: 'vegetables',
      },
    ],
  },
  summer: {
    label: 'Summer / Zaid',
    months: 'February – May',
    headline: 'Short-window summer forage, sweet corn & heat-adapted vegetable calendar',
    description:
      'Between Rabi harvest and monsoon onset, farmers with assured borewell or drip irrigation capture strong off-season prices with green dairy fodder, fast sweet corn, okra, and cucurbits.',
    entries: [
      {
        crop: 'Summer Multi-Cut Dairy Fodder',
        sowingWindow: 'February – April',
        harvestWindow: 'First cut in 35–45 Days',
        durationRange: 'Multi-Cut (4–8 Tillers)',
        agronomicFocus:
          'Maintain steady green dairy rations through peak summer scarcity with low-HCN Feedking SSG and Feedmax Hybrid Fodder Bajra.',
        varietySlugs: ['feedking', 'feedmax'],
        categorySlug: 'fodder',
      },
      {
        crop: 'Summer Bhendi & Cucurbits',
        sowingWindow: 'February – March',
        harvestWindow: 'April – June',
        durationRange: '40–55 Days to First Pick',
        agronomicFocus:
          'Virus-tolerant Supreme, Sunny Gold, and Shakti-55 Bhendi thrive in warm weather with frequent light drip or furrow irrigation.',
        varietySlugs: ['supreme', 'sunny-gold', 'shakti-55'],
        categorySlug: 'vegetables',
      },
      {
        crop: 'Early-Maturity Sweet Corn',
        sowingWindow: 'February – March',
        harvestWindow: 'May',
        durationRange: '80–85 Days',
        agronomicFocus:
          'Fast 80–85 day harvest window before peak monsoon arrival with strong market demand for tender sweet corn cobs.',
        varietySlugs: ['sweetking'],
        categorySlug: 'sweet-corn',
      },
    ],
  },
};

const CALENDAR_FAQS = [
  {
    q: 'Which Riventa paddy varieties are best for late Kharif sowing in India?',
    a: 'RNR-15048 (120–125 days, short-slender, low GI, blast resistant) and Garuda (120–125 days, profuse tillering, blast resistant) are documented in the official Riventa Seeds brochure as suitable for late sowing, while Express-100 provides an early 100–115 day duration.',
  },
  {
    q: 'Why does Hybrid Maize take longer to mature in Rabi than in Kharif?',
    a: 'Maize development follows accumulated thermal heat units. Under warmer Kharif temperatures, hybrids like MX-5075 and MX-9075 mature in roughly 120–125 days, whereas cooler Rabi winters stretch grain filling to 130–165 days—supporting full cob weight and strong shelling recovery.',
  },
  {
    q: 'When is the best time to sow multi-cut fodder seeds like Feedking SSG and Feedmax Bajra?',
    a: 'Both Feedking SSG (first cut in 35 days) and Feedmax Hybrid Fodder Bajra (first cut in 45 days) can be sown in Spring/Summer (February–April) under irrigation and again during Kharif (June–July) to maintain continuous green dairy forage.',
  },
];

export function CropCalendarPage() {
  const [season, setSeason] = useState<SeasonKey>('kharif');
  const active = SEASON_DATA[season];

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: CALENDAR_FAQS.map((item) => ({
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
          name: 'Kharif & Rabi Crop Calendar',
          item: 'https://www.riventaseeds.com/crop-calendar',
        },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title="India Kharif & Rabi Crop Sowing Calendar & Seed Guide | Riventa Seeds"
        description="Plan Kharif, Rabi, and Summer sowing across India with Riventa Seeds’ crop calendar. Match Paddy, Hybrid Maize, F1 Vegetable, Jowar, and Multi-Cut Fodder durations to your season."
        canonicalPath="/crop-calendar"
        keywords="Kharif crop calendar India, Rabi sowing guide, paddy seed duration chart, hybrid maize Kharif Rabi, multi-cut fodder sowing time, Riventa Seeds"
        ogImage={MEDIA_ASSETS.heroPaddyDawn}
        structuredData={structuredData}
      />

      {/* HERO BAND */}
      <section className="relative bg-[#064E3B] text-white py-14 lg:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dark-grid opacity-50"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Kharif & Rabi Crop Calendar' }]}
            tone="dark"
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#86EFAC]">
              Seasonal Agronomy Planning · Indian Cropping Cycles
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.08] text-white">
              India Kharif, Rabi & Summer Crop Sowing Calendar
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Match crop maturity windows, water availability, and verified Riventa seed varieties
              across India’s three major agricultural seasons.
            </p>
          </div>

          {/* SEASON TABS */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-white/10 border border-white/15">
            {(
              [
                { key: 'kharif', label: 'Kharif (Jun–Oct)', Icon: CloudRain },
                { key: 'rabi', label: 'Rabi (Nov–Mar)', Icon: Calendar },
                { key: 'summer', label: 'Summer / Zaid (Feb–May)', Icon: Sun },
              ] as const
            ).map(({ key, label, Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => setSeason(key)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  season === key
                    ? 'bg-white text-[#064E3B] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE SEASON MATRIX */}
      <section className="py-16 lg:py-24 bg-[#F5F7F5] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-mono font-semibold text-[#087443] uppercase tracking-wider">
              {active.label} · {active.months}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124] leading-tight">
              {active.headline}
            </h2>
            <p className="text-base text-[#4B5563] leading-relaxed">{active.description}</p>
          </div>

          <div className="space-y-6">
            {active.entries.map((entry) => {
              const matched = entry.varietySlugs
                .map((slug) => PRODUCTS.find((p) => p.slug === slug))
                .filter((p): p is Product => Boolean(p));

              return (
                <article
                  key={entry.crop}
                  className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5 space-y-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#202124]">
                        {entry.crop}
                      </h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {entry.agronomicFocus}
                      </p>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl p-4">
                        <div className="text-[11px] font-semibold text-[#6B7280]">
                          Sowing Window
                        </div>
                        <div className="text-sm font-semibold text-[#202124] mt-1">
                          {entry.sowingWindow}
                        </div>
                      </div>
                      <div className="bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl p-4">
                        <div className="text-[11px] font-semibold text-[#6B7280]">
                          Harvest Window
                        </div>
                        <div className="text-sm font-semibold text-[#202124] mt-1">
                          {entry.harvestWindow}
                        </div>
                      </div>
                      <div className="bg-[#EAF7EE] border border-[#D1E7D8] rounded-xl p-4">
                        <div className="text-[11px] font-semibold text-[#087443]">
                          Crop Duration
                        </div>
                        <div className="font-mono text-sm font-bold text-[#064E3B] mt-1 tabular-nums">
                          {entry.durationRange}
                        </div>
                      </div>
                    </div>
                  </div>

                  {matched.length > 0 && (
                    <div className="pt-5 border-t border-[#E5E7EB] space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-semibold text-[#6B7280]">
                          Verified Riventa Varieties for This Window
                        </span>
                        <Link
                          to={`/products/${entry.categorySlug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#087443] hover:text-[#16A34A]"
                        >
                          View full crop category
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {matched.map((p) => (
                          <Link
                            key={p.slug}
                            to={`/products/${p.categorySlug}/${p.slug}`}
                            className="group rounded-xl border border-[#E5E7EB] hover:border-[#16A34A] bg-[#F5F7F5] hover:bg-[#EAF7EE]/60 px-4 py-3 flex items-start justify-between gap-2 transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="inline-flex items-center gap-1 text-[11px] text-[#087443] font-medium">
                                <Sprout className="w-3 h-3 shrink-0" />
                                <span className="truncate">{p.cropSubType}</span>
                              </div>
                              <div className="font-display text-sm font-bold text-[#202124] group-hover:text-[#087443] truncate">
                                {p.name}
                                {p.code ? ` (${p.code})` : ''}
                              </div>
                              {p.durationSummary && (
                                <div className="text-[11px] font-mono text-[#6B7280] mt-0.5 truncate tabular-nums">
                                  {p.durationSummary}
                                </div>
                              )}
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEO FAQ + DIRECT CTA */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#16A34A]">Seasonal Sowing FAQs</p>
              <h2 className="font-display text-3xl font-bold text-[#202124]">
                Common Kharif & Rabi planning questions
              </h2>
            </div>
            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {CALENDAR_FAQS.map((faq) => (
                <div key={faq.q} className="py-5 space-y-2">
                  <h3 className="font-display text-lg font-bold text-[#202124]">{faq.q}</h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#EAF7EE] border border-[#D1E7D8] rounded-2xl p-7 sm:p-8 space-y-5">
            <p className="text-xs font-semibold text-[#087443]">Localized Agronomy Support</p>
            <h2 className="font-display text-2xl font-bold text-[#202124]">
              Need sowing timing advice for your district?
            </h2>
            <p className="text-sm text-[#374151] leading-relaxed">
              Because canal releases, soil type, and local rainfall vary across districts, speak
              with our agronomy desk or review our State Seed Guide to confirm the right duration.
            </p>
            <div className="flex flex-col gap-3 pt-1">
              <Link
                to="/seed-guide"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors"
              >
                Open Regional State Seed Guide
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#202124] bg-white border border-[#D1E7D8] hover:border-[#16A34A] rounded-xl transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#16A34A]" />
                Call Agronomy Desk: {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
