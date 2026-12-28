import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ProductPackStage } from '../components/ProductPackStage';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/company';
import { CROP_CATEGORIES, PRODUCTS, type CropCategorySlug } from '../data/products';

const FARMER_FAQS = [
  {
    q: 'How do I choose between Improved Paddy and Hybrid Paddy?',
    a: 'Improved paddy varieties such as Express-100, Legend, Legend Gold R-75, Royal Gold R-109, and RNR-15048 are widely preferred when fine cooking quality, low-GI grain preference, or late-sowing blast resistance is your priority (packed in 10 kg bags). KrynoveX Hybrid Paddy varieties such as RS-45, RS-95, Rajput-913, and Vajra-493 (packed in 3 kg bags) are chosen for vigorous establishment, high productive tillering, and strong culm standability across Kharif and Rabi.',
  },
  {
    q: 'Which Riventa paddy varieties are documented as suitable for late sowing?',
    a: 'In the official Riventa Seeds brochure, both RNR-15048 (120–125 days, short-slender, low GI, blast resistant) and Garuda (120–125 days, profuse tillering, blast resistant) are specifically documented as suitable for late sowing.',
  },
  {
    q: 'What should dairy farmers keep in mind when cutting Feedking SSG or Feedmax Fodder Bajra?',
    a: 'Feedking SSG is ready for its first cut in 35 days with low HCN and 4–8 productive green tillers, while Feedmax Hybrid Fodder Bajra reaches first cutting at 45 days. Maintain clean 8–10 cm stubble height during cutting and avoid harvesting severely drought-stressed young shoots.',
  },
  {
    q: 'Which vegetable hybrids offer documented virus tolerance?',
    a: 'Indradev (R-559) F1 Tomato is documented as tolerant to TYLCV; Supreme and Sunny Gold F1 Bhendi are documented as tolerant to YVMV and OLCV; Shakti-55 Bhendi is documented as virus tolerant; and Jumbostar F1 Pumpkin offers field tolerance to virus.',
  },
  {
    q: 'How can I locate an authorized Riventa Seeds dealer near my village or district?',
    a: 'Call our Hyderabad support desk directly at +91 9010003497 or submit your village, district, and crop below. Our regional team will connect you with the nearest authorized Riventa Seeds dealer.',
  },
];

export function FarmerSupportPage() {
  const [selectedCrop, setSelectedCrop] = useState<CropCategorySlug>('improved-paddy');
  const [selectedDuration, setSelectedDuration] = useState<string>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Farmer assistance form
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [state, setState] = useState('Telangana');
  const [district, setDistrict] = useState('');
  const [productName, setProductName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successRef, setSuccessRef] = useState('');

  const matchingVarieties = PRODUCTS.filter((p) => {
    if (p.categorySlug !== selectedCrop) return false;
    if (selectedDuration !== 'all' && p.durationCategory !== selectedDuration) return false;
    return true;
  }).slice(0, 6);

  async function handleFarmerSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccessRef('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'farmer',
          name,
          mobile,
          state,
          district,
          productName,
          message,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setError(
          `Direct online form submission is unavailable on this static mirror. Please call ${COMPANY_INFO.phone} or message us on WhatsApp.`
        );
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit your request. Please check your details.');
      } else {
        setSuccessRef(data.referenceId);
        setName('');
        setMobile('');
        setDistrict('');
        setProductName('');
        setMessage('');
      }
    } catch {
      setError(`Network error while submitting. Please call ${COMPANY_INFO.phone} directly.`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SEOHead
        title="Farmer Support — Crop Finder & Agronomic Guidance | Riventa Seeds"
        description="Practical seed selection help, crop variety finder, frequently asked farmer questions, and direct support from Riventa Seeds for Indian farmers."
        canonicalPath="/farmer-support"
      />

      {/* CLEAN EDITORIAL SPLIT HERO */}
      <section className="relative bg-white border-b border-[#E5E7EB] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-45 [mask-image:linear-gradient(to_bottom,white_40%,transparent_100%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Farmer Support' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-sm font-semibold text-[#16A34A]">
                Farmer Support & Field Guidance
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#202124] leading-[1.06]">
                Simple, dependable seed guidance for every sowing season
              </h1>
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-2xl">
                Find the right Riventa variety for your crop duration and water conditions, read
                practical field answers, or speak directly with our farmer support team.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl shadow-[0_8px_20px_rgba(22,163,74,0.22)] transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  Call Support: {COMPANY_INFO.phone}
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#202124] bg-white border border-[#D1D5DB] hover:border-[#16A34A] rounded-xl transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#16A34A]" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm">
                <SafeImage
                  src={MEDIA_ASSETS.farmerPortrait}
                  alt="Indian farmer examining golden paddy panicles in field"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE QUICK VARIETY FINDER */}
      <section className="py-16 lg:py-24 bg-[#F5F7F5] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#16A34A]">Quick Crop Finder</p>
            <h2 className="font-display text-3xl font-bold text-[#202124]">
              Pick your crop and maturity window
            </h2>
            <p className="text-sm text-[#4B5563]">
              Select your crop below to quickly view matching verified Riventa varieties and open
              their technical datasheet.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 space-y-6 shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              {CROP_CATEGORIES.filter((c) => c.slug !== 'cotton').map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    setSelectedCrop(cat.slug);
                    setSelectedDuration('all');
                  }}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    selectedCrop === cat.slug
                      ? 'bg-[#202124] text-white'
                      : 'bg-[#F5F7F5] text-[#4B5563] hover:bg-[#EAF7EE] hover:text-[#087443]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5E7EB]">
              <span className="text-xs font-semibold text-[#4B5563]">Duration preference:</span>
              {['all', 'Early', 'Medium', 'Long', 'Multi-Cut'].map((dur) => (
                <button
                  key={dur}
                  type="button"
                  onClick={() => setSelectedDuration(dur)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                    selectedDuration === dur
                      ? 'border-[#16A34A] bg-[#EAF7EE] text-[#087443]'
                      : 'border-[#E5E7EB] text-[#4B5563] hover:text-[#202124]'
                  }`}
                >
                  {dur === 'all' ? 'All Durations' : dur}
                </button>
              ))}
            </div>

            {matchingVarieties.length === 0 ? (
              <p className="text-sm text-[#4B5563] py-4">
                No varieties in this crop match that duration filter. Select "All Durations" above
                to see all options.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
                {matchingVarieties.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/products/${p.categorySlug}/${p.slug}`}
                    className="group flex items-center gap-4 p-4 rounded-xl border border-[#E5E7EB] hover:border-[#16A34A]/60 bg-[#F5F7F5] hover:bg-white transition-colors"
                  >
                    <div className="shrink-0 w-24 rounded-lg overflow-hidden border border-[#E5E7EB]/80">
                      <ProductPackStage
                        packImage={p.packImage}
                        cropFallbackImage={p.cropFallbackImage}
                        alt={p.name}
                        title={p.name}
                        size="sm"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="text-xs text-[#6B7280] truncate">{p.cropSubType}</div>
                      <div className="font-display text-base font-bold text-[#202124] group-hover:text-[#087443] truncate">
                        {p.name}
                        {p.code ? ` (${p.code})` : ''}
                      </div>
                      <div className="text-xs font-mono text-[#4B5563] truncate tabular-nums">
                        {p.durationSummary || p.grainOrFruitType}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="pt-2">
              <Link
                to={`/products/${selectedCrop}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
              >
                See all varieties in this category
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + DIRECT FARMER ASSISTANCE FORM */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* FAQs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#16A34A]">Common Questions</p>
              <h2 className="font-display text-3xl font-bold text-[#202124]">
                Frequently asked by Indian farmers
              </h2>
            </div>

            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {FARMER_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="text-base font-semibold text-[#202124]">{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#16A34A] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 text-sm text-[#4B5563] leading-relaxed">{item.a}</div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                to="/knowledge-centre"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
              >
                Explore seasonal crop management guides in Knowledge Centre
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Direct Farmer Request Form */}
          <div className="lg:col-span-6 bg-[#F5F7F5] border border-[#E5E7EB] rounded-2xl p-7 sm:p-9 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#202124]">
                Ask for Variety or Dealer Assistance
              </h2>
              <p className="text-sm text-[#4B5563]">
                Share your crop and location to get help finding an authorized dealer or selecting a
                variety for your next sowing cycle.
              </p>
            </div>

            {successRef && (
              <div
                role="status"
                className="bg-[#EAF7EE] border border-[#16A34A]/35 rounded-xl p-4 flex items-start gap-3 text-sm text-[#064E3B]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold">Support request recorded ({successRef})</div>
                  <p className="mt-1 text-[#064E3B]/80">
                    Thank you. Our team has logged your query. For urgent sowing help, call{' '}
                    <span className="font-mono font-medium text-[#064E3B]">
                      {COMPANY_INFO.phone}
                    </span>
                    .
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-2.5 text-sm text-red-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleFarmerSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-name" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Farmer Name *
                  </label>
                  <input
                    id="f-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="f-mobile" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="f-mobile"
                    required
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="f-state" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    State
                  </label>
                  <select
                    id="f-state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  >
                    {COMPANY_INFO.indianStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="f-district" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    District / Village
                  </label>
                  <input
                    id="f-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="e.g. Karimnagar / Guntur"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="f-product" className="block text-xs font-semibold text-[#202124] mb-1.5">
                  Crop or Variety Name (Optional)
                </label>
                <input
                  id="f-product"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. Express-100, RNR-15048, RS-45, MX-5075"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="f-message" className="block text-xs font-semibold text-[#202124] mb-1.5">
                  How can we help? *
                </label>
                <textarea
                  id="f-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your sowing season, crop question, or request nearby dealer details..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] disabled:opacity-60 rounded-xl shadow-[0_8px_20px_rgba(22,163,74,0.22)] transition-colors"
              >
                {submitting ? 'Submitting Request...' : 'Submit Farmer Support Request'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
