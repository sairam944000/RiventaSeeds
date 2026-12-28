import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, AlertCircle, Phone, Mail, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_INFO } from '../data/company';

const CROP_OPTIONS = [
  'Improved Paddy',
  'Hybrid Paddy',
  'Hybrid Maize',
  'Hybrid Sweet Corn',
  'Hybrid Vegetables',
  'Hybrid Fodder (SSG & Bajra)',
  'Hybrid Jowar',
  'Cotton',
];

const BUSINESS_TYPES = [
  'Agri-Input Retail Dealer',
  'District / Regional Distributor',
  'Wholesale Seed Stockist',
  'FPO / Cooperative Society',
  'Institutional / Bulk Buyer',
  'New Agri-Business Entrant',
];

export function DealershipPage() {
  const [searchParams] = useSearchParams();
  const prefilledProduct = searchParams.get('product') || '';

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');
  const [town, setTown] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [cropInterests, setCropInterests] = useState<string[]>(['Improved Paddy', 'Hybrid Paddy']);
  const [message, setMessage] = useState(
    prefilledProduct ? `Enquiring regarding dealership availability for ${prefilledProduct}.` : ''
  );

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState('');

  function toggleCrop(crop: string) {
    setCropInterests((prev) =>
      prev.includes(crop) ? prev.filter((c) => c !== crop) : [...prev, crop]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setReferenceId('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'dealer',
          name,
          mobile,
          email,
          state,
          district,
          town,
          businessName,
          businessType,
          cropInterests,
          productName: prefilledProduct || undefined,
          message,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setError(
          `Direct online form submission is unavailable on this static mirror. Please call ${COMPANY_INFO.phone} or email ${COMPANY_INFO.emails.support} for immediate dealership assistance.`
        );
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Please check the required fields and try again.');
      } else {
        setReferenceId(data.referenceId);
        setName('');
        setMobile('');
        setEmail('');
        setState('');
        setDistrict('');
        setTown('');
        setBusinessName('');
        setMessage('');
      }
    } catch {
      setError(`Unable to reach server right now. Please call ${COMPANY_INFO.phone} directly.`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SEOHead
        title="Dealership & Distribution Enquiry | Riventa Seeds"
        description="Apply to become an authorized dealer or distributor for Riventa Seeds across Paddy, Maize, Vegetable, Sweet Corn, Jowar, Cotton, and Fodder crops."
        canonicalPath="/dealership"
      />

      {/* HEADER BAND */}
      <section className="relative bg-[#064E3B] text-white py-14 lg:py-20 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dark-grid opacity-55" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Dealership & Distribution' }]}
            tone="dark"
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#86EFAC]">
              Channel Partnerships · {COMPANY_INFO.brandName}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.08]">
              Partner with Riventa Seeds in your territory
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              We collaborate with committed agri-input dealers, regional distributors, and
              cooperatives to make quality-tested field crop and F1 vegetable seeds reliably
              accessible to Indian farmers across Kharif and Rabi seasons.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN TWO-COLUMN LAYOUT */}
      <section className="py-16 lg:py-24 bg-[#F5F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: PARTNERSHIP OVERVIEW */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#16A34A]">Why Partner With Riventa</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124]">
                A balanced year-round portfolio built for farmer retention
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Dealers succeed when farmers return next season confident in germination, purity,
                and field performance. Riventa’s breadth across staple cereals, high-value
                vegetables, and dairy fodder supports steady seasonal demand.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#E5E7EB] pt-6">
              {[
                {
                  title: 'Multi-Crop Kharif & Rabi Depth',
                  desc: 'Improved Paddy, KrynoveX Hybrid Paddy, Hybrid Maize, Sweet Corn, 27 F1 Vegetable hybrids, Multi-Cut Fodder, Jowar, and regional Cotton.',
                },
                {
                  title: 'KrynoveX Hybrid Positioning',
                  desc: 'Clear pack architecture and distinctive KrynoveX hybrid branding across paddy, maize, and vegetable lines.',
                },
                {
                  title: 'Four-Point Quality Focus',
                  desc: 'High germination, genetic and physical purity screening, healthy seed lots, and dependable yield orientation.',
                },
                {
                  title: 'Direct Corporate Coordination',
                  desc: 'Coordinated directly from our Hyderabad, Telangana headquarters with dedicated sales and agronomy support.',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#202124]">{item.title}</h3>
                    <p className="text-sm text-[#4B5563] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 space-y-4 shadow-xs">
              <h3 className="font-display text-lg font-bold text-[#202124]">
                Direct Distribution Desk
              </h3>
              <div className="space-y-2.5 text-sm text-[#4B5563]">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-2.5 font-mono font-medium text-[#202124] hover:text-[#16A34A] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#16A34A]" />
                  {COMPANY_INFO.phone}
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.emails.support}`}
                  className="flex items-center gap-2.5 text-[#202124] hover:text-[#087443]"
                >
                  <Mail className="w-4 h-4 text-[#16A34A]" />
                  {COMPANY_INFO.emails.support}
                </a>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087443] hover:text-[#16A34A] pt-1"
              >
                Review complete verified product catalogue
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT: COMPLETE 10-FIELD DEALER ENQUIRY FORM */}
          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-2xl p-7 sm:p-10 space-y-6 shadow-xs">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124]">
                Dealer & Distributor Enquiry Form
              </h2>
              <p className="text-sm text-[#4B5563]">
                Complete your regional business details below. Fields marked with * are required.
              </p>
            </div>

            {referenceId && (
              <div
                role="status"
                className="bg-[#EAF7EE] border border-[#16A34A]/35 rounded-xl p-5 flex items-start gap-3 text-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-semibold text-[#064E3B]">
                    Dealership enquiry submitted — Reference {referenceId}
                  </div>
                  <p className="text-[#064E3B]/80">
                    Thank you for your interest in partnering with Riventa Seeds. Our Hyderabad
                    distribution team has recorded your application and will contact you on your
                    mobile number or email.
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

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="d-name" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="d-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Applicant full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="d-mobile" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="d-mobile"
                    required
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="d-email" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="d-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@business.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="d-state" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    State *
                  </label>
                  <select
                    id="d-state"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  >
                    <option value="">Select state</option>
                    {COMPANY_INFO.indianStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="d-district" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    District *
                  </label>
                  <input
                    id="d-district"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="District name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="d-town" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Town / Village
                  </label>
                  <input
                    id="d-town"
                    value={town}
                    onChange={(e) => setTown(e.target.value)}
                    placeholder="Town, mandal, or village"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="d-bizname" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Existing Business Name
                  </label>
                  <input
                    id="d-bizname"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Shop or firm name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="d-biztype" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Business Type *
                  </label>
                  <select
                    id="d-biztype"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  >
                    {BUSINESS_TYPES.map((bt) => (
                      <option key={bt} value={bt}>
                        {bt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#202124] mb-2">
                  Interested Crop Categories *
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CROP_OPTIONS.map((crop) => {
                    const checked = cropInterests.includes(crop);
                    return (
                      <button
                        key={crop}
                        type="button"
                        onClick={() => toggleCrop(crop)}
                        aria-pressed={checked}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border text-left transition-colors ${
                          checked
                            ? 'bg-[#16A34A] text-white border-[#16A34A]'
                            : 'bg-[#F5F7F5] text-[#4B5563] border-[#E5E7EB] hover:border-[#16A34A]'
                        }`}
                      >
                        {crop}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="d-msg" className="block text-xs font-semibold text-[#202124] mb-1.5">
                  Additional Message
                </label>
                <textarea
                  id="d-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share territory coverage, existing seed license details, or target varieties..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] disabled:opacity-60 rounded-xl shadow-[0_8px_20px_rgba(22,163,74,0.22)] transition-colors"
              >
                {submitting ? 'Submitting Dealership Enquiry...' : 'Submit Dealership Enquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
