import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Sprout, Phone } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/company';
import { PRODUCTS, type Product } from '../data/products';

interface RegionGuide {
  id: string;
  label: string;
  states: string;
  soilAndClimate: string;
  primarySeasons: string;
  agronomyOverview: string;
  keyPressures: string[];
  varietySlugs: string[];
}

const REGIONS: RegionGuide[] = [
  {
    id: 'telangana-ap',
    label: 'Telangana & Andhra Pradesh',
    states: 'Telangana, Andhra Pradesh (Godavari, Krishna & Deccan Basins)',
    soilAndClimate: 'Red chalka, black cotton soils & alluvial canal deltas',
    primarySeasons: 'Kharif (Vanakalam) & Rabi (Yasangi)',
    agronomyOverview:
      'Headquartered in Hyderabad, Riventa Seeds serves growers across Telangana and Andhra Pradesh with fine-grain low-GI paddy (RNR-15048), fast-maturing Express-100, KrynoveX Hybrid Paddy (RS-45, RS-95), high-shelling Maize (MX-5075), and commercial Chilli & Tomato hybrids.',
    keyPressures: [
      'Delayed canal release / late transplanting windows',
      'Endemic leaf & neck blast in fine-grain paddy',
      'Whitefly-borne TYLCV in commercial tomato belts',
    ],
    varietySlugs: ['express-100', 'rnr-15048', 'legend-gold-r75', 'rs-45', 'mx-5075', 'indradev-r559'],
  },
  {
    id: 'up-bihar-bengal',
    label: 'Uttar Pradesh, Bihar & West Bengal',
    states: 'Eastern UP, Bihar, Jharkhand & West Bengal (Indo-Gangetic Belt)',
    soilAndClimate: 'Fertile alluvial plains with multi-crop rotations',
    primarySeasons: 'Kharif Paddy · Rabi Maize & Year-Round Vegetables',
    agronomyOverview:
      'High-intensity paddy–wheat and paddy–maize cropping systems across the Gangetic plains benefit from high-tillering KrynoveX Hybrid Paddy, strong-stalk winter Maize, 80–85 day Sweetking Sweet Corn, and virus-tolerant F1 Vegetables.',
    keyPressures: [
      'Lodging in tall paddy during late-monsoon storms',
      'Extended cool-season grain filling in Rabi maize',
      'Viral pressure in summer & rainy bhendi and cucurbits',
    ],
    varietySlugs: ['rs-95', 'rajput-913', 'vajra-493', 'mx-5075', 'sweetking', 'supreme'],
  },
  {
    id: 'maharashtra-mp',
    label: 'Maharashtra & Madhya Pradesh',
    states: 'Maharashtra, Madhya Pradesh & Chhattisgarh',
    soilAndClimate: 'Deep & medium black cotton soils (Vertisols) & plateau tracts',
    primarySeasons: 'Kharif Rainfed & Protective Irrigation · Rabi Horticulture',
    agronomyOverview:
      'Farmers across Central India balance dual-purpose dryland crops like Hybrid Jowar (RJ Virat) and regional Cotton with irrigated commercial Tomato (Indradev R-559, Vajra-997), Bhendi, Hybrid Maize, and Multi-Cut Dairy Fodder.',
    keyPressures: [
      'Mid-season monsoon dry spells in rainfed soils',
      'Long-distance transport firmness in wholesale tomato markets',
      'Year-round green fodder supply for dairy cooperatives',
    ],
    varietySlugs: ['rj-virat', 'vajra-997', 'indradev-r559', 'mx-9075', 'feedking', 'sunny-gold'],
  },
  {
    id: 'karnataka-tn',
    label: 'Karnataka & Tamil Nadu',
    states: 'Karnataka, Tamil Nadu & Southern Coastal Belts',
    soilAndClimate: 'Red loams, black soils & tropical coastal plains',
    primarySeasons: 'Multi-Season Tropical Paddy, Maize & Horticulture',
    agronomyOverview:
      'Southern growers value superior cooking quality in short- and medium-slender paddy (RNR-15048, Royal Gold R-109, Legend Gold R-75), crisp Sweetking F1 Sweet Corn for urban markets, and dependable F1 vegetables.',
    keyPressures: [
      'High cooking & milling quality standards in local mandis',
      'Continuous whitefly and sucking pest pressure in year-round vegetables',
      'Water-efficient duration choices across varied tank & borewell zones',
    ],
    varietySlugs: ['rnr-15048', 'royal-gold-r109', 'garuda', 'sweetking', 'vajra-997', 'shakti-55'],
  },
  {
    id: 'punjab-haryana-gujarat',
    label: 'Punjab, Haryana & Gujarat',
    states: 'Punjab, Haryana, Rajasthan & Gujarat',
    soilAndClimate: 'Irrigated alluvial plains, sandy loams & progressive dairy belts',
    primarySeasons: 'Kharif Paddy & Forage · Spring/Summer Multi-Cut Fodder & Vegetables',
    agronomyOverview:
      'Intensive dairy and commercial farming hubs across North-West and Western India demand low-HCN multi-cut fodder hybrids (Feedking SSG & Feedmax Hybrid Bajra), early-duration paddy, and high-bearing F1 okra and tomato.',
    keyPressures: [
      'Peak summer green fodder shortage & HCN safety for high-yield dairy cattle',
      'Short turnaround windows between successive field crops',
      'Uniform fruit grading for organized mandi supply',
    ],
    varietySlugs: ['feedking', 'feedmax', 'express-100', 'supreme', 'sunny-gold', 'indradev-r559'],
  },
];

const REGIONAL_FAQS = [
  {
    q: 'How can I find an authorized Riventa Seeds dealer in my state or district?',
    a: 'Call our Hyderabad support desk at +91 9010003497 or submit your village, district, and target crop through our Farmer Support page to be connected with an authorized regional dealer.',
  },
  {
    q: 'Which paddy seeds perform well for fine cooking quality in Telangana and Andhra Pradesh?',
    a: 'Riventa Seeds offers verified fine-grain improved paddy lines including RNR-15048 (120–125 days, low GI, blast resistant), Express-100 (100–115 days), Legend Gold (R-75), and Royal Gold (R-109).',
  },
  {
    q: 'Can dealers across India apply for Riventa Seeds territory distribution?',
    a: 'Yes. Agri-input retailers, district distributors, and cooperatives with valid state seed licenses can submit a territory enquiry on our Dealership page for direct evaluation by our Hyderabad channel desk.',
  },
];

export function RegionalGuidePage() {
  const [selectedId, setSelectedId] = useState<string>(REGIONS[0].id);
  const activeRegion = REGIONS.find((r) => r.id === selectedId) || REGIONS[0];

  const regionProducts = activeRegion.varietySlugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: REGIONAL_FAQS.map((item) => ({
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
          name: 'Regional State Seed Guide',
          item: 'https://www.riventaseeds.com/seed-guide',
        },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title="Regional Seed Selection Guide by Indian State | Riventa Seeds"
        description="Find recommended Paddy, Hybrid Maize, F1 Vegetable, Jowar, and Multi-Cut Fodder seed varieties for Telangana, Andhra Pradesh, UP, Bihar, Maharashtra, Karnataka, Punjab & Gujarat."
        canonicalPath="/seed-guide"
        keywords="best paddy seeds Telangana Andhra Pradesh, hybrid paddy UP Bihar, vegetable seeds Maharashtra Karnataka, multi-cut fodder seeds Punjab Haryana, Riventa Seeds India"
        ogImage={MEDIA_ASSETS.researchTrials}
        structuredData={structuredData}
      />

      {/* HEADER BAND */}
      <section className="relative bg-white border-b border-[#E5E7EB] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-45 [mask-image:linear-gradient(to_bottom,white_40%,transparent_100%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Regional Seed Guide' }]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#16A34A]">
              Agro-Climatic Variety Matching · India
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#202124] leading-[1.08]">
              Regional Seed Selection Guide for Indian Farming States
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              Select your state cluster below to review regional cropping pressures and explore
              verified Riventa varieties suited to your local Kharif and Rabi seasons.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {REGIONS.map((reg) => (
              <button
                key={reg.id}
                type="button"
                onClick={() => setSelectedId(reg.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap ${
                  activeRegion.id === reg.id
                    ? 'bg-[#16A34A] text-white border-[#16A34A] shadow-xs'
                    : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#16A34A] hover:text-[#087443]'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                {reg.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE REGION PROFILE */}
      <section className="py-16 lg:py-24 bg-[#F5F7F5] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-10 shadow-xs space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-mono font-semibold text-[#087443] uppercase tracking-wider">
                  {activeRegion.states}
                </p>
                <h2 className="font-display text-3xl font-bold text-[#202124]">
                  {activeRegion.label}
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed">
                  {activeRegion.agronomyOverview}
                </p>
              </div>

              <div className="lg:col-span-5 bg-[#EAF7EE] border border-[#D1E7D8] rounded-xl p-6 space-y-4">
                <div>
                  <div className="text-xs font-semibold text-[#087443]">Soil & Climate Profile</div>
                  <p className="text-sm font-medium text-[#202124] mt-1">
                    {activeRegion.soilAndClimate}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#D1E7D8]">
                  <div className="text-xs font-semibold text-[#087443]">Primary Cropping Cycles</div>
                  <p className="text-sm font-medium text-[#202124] mt-1">
                    {activeRegion.primarySeasons}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#D1E7D8]">
                  <div className="text-xs font-semibold text-[#087443]">
                    Key Agronomic Considerations
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#374151]">
                    {activeRegion.keyPressures.map((kp) => (
                      <li key={kp} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] mt-1.5 shrink-0" />
                        <span>{kp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-[#E5E7EB] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#202124]">
                  Recommended Verified Riventa Varieties
                </h3>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
                >
                  Explore all 48 varieties
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {regionProducts.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/products/${p.categorySlug}/${p.slug}`}
                    className="group rounded-xl border border-[#E5E7EB] hover:border-[#16A34A] bg-[#F5F7F5] hover:bg-[#EAF7EE]/55 p-4 flex items-start justify-between gap-3 transition-colors"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#087443]">
                        <Sprout className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{p.cropSubType}</span>
                      </div>
                      <div className="font-display text-base font-bold text-[#202124] group-hover:text-[#087443] truncate">
                        {p.name}
                        {p.code ? ` (${p.code})` : ''}
                      </div>
                      <div className="text-xs text-[#4B5563] line-clamp-2">
                        {p.shortDescription}
                      </div>
                      {p.durationSummary && (
                        <div className="text-[11px] font-mono text-[#6B7280] pt-0.5 tabular-nums">
                          {p.durationSummary}
                        </div>
                      )}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* STATIC SEO OVERVIEW OF ALL REGIONS FOR FULL CRAWLABILITY */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#202124]">
              All Indian Regional Agricultural Profiles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {REGIONS.map((reg) => (
                <div
                  key={`summary-${reg.id}`}
                  className="bg-white border border-[#E5E7EB] rounded-2xl p-6 space-y-2.5"
                >
                  <div className="text-xs font-semibold text-[#16A34A]">{reg.primarySeasons}</div>
                  <h3 className="font-display text-lg font-bold text-[#202124]">{reg.label}</h3>
                  <p className="text-xs text-[#4B5563] leading-relaxed">{reg.agronomyOverview}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQS + DEALERSHIP CTA */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#202124]">
              Regional Availability & Seed Selection FAQs
            </h2>
            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {REGIONAL_FAQS.map((faq) => (
                <div key={faq.q} className="py-5 space-y-2">
                  <h3 className="font-display text-lg font-bold text-[#202124]">{faq.q}</h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#202124] text-white rounded-2xl p-7 sm:p-8 space-y-5">
            <p className="text-xs font-semibold text-[#4ADE80]">Channel Expansion Across India</p>
            <h2 className="font-display text-2xl font-bold text-white">
              Represent Riventa Seeds in your district
            </h2>
            <p className="text-sm text-[#D1D5DB] leading-relaxed">
              We welcome enquiries from licensed agri-input retailers, regional distributors, and
              farmer producer organizations across India.
            </p>
            <div className="flex flex-col gap-3 pt-1">
              <Link
                to="/dealership"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors"
              >
                Apply for Territory Dealership
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#4ADE80]" />
                {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
