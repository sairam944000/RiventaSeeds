import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY_INFO } from '../data/company';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState('');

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
          type: 'contact',
          name,
          mobile,
          email,
          state,
          subject,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Please verify all required fields and try again.');
      } else {
        setReferenceId(data.referenceId);
        setName('');
        setMobile('');
        setEmail('');
        setState('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setError('Unable to connect right now. Please call +91 9010003497 directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SEOHead
        title="Contact Us — Corporate Office Hyderabad | Riventa Seeds"
        description="Contact Riventa Seeds (Reddy Crop Science Pvt Ltd) in Alwal, Hyderabad, Telangana. Call +91 9010003497 or email support@riventaseeds.com for farmer support, product specs, or dealership enquiries."
        canonicalPath="/contact"
      />

      <section className="relative bg-white border-b border-[#E5E7EB] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-45 [mask-image:linear-gradient(to_bottom,white_40%,transparent_100%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#16A34A]">{COMPANY_INFO.parentCompany}</p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#202124] leading-[1.08]">
              Get in touch with Riventa Seeds
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              Reach our Hyderabad corporate office for product availability, regional agronomic
              assistance, institutional partnerships, or media inquiries.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: VERIFIED CONTACT CHANNELS & LOCATION */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-7 space-y-6 shadow-xs">
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl font-bold text-[#202124]">Corporate Office</h2>
                <p className="text-xs font-semibold text-[#087443]">{COMPANY_INFO.parentCompany}</p>
              </div>

              <div className="space-y-5 text-sm text-[#4B5563]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  <div className="space-y-1.5">
                    <p className="leading-relaxed text-[#202124]">
                      {COMPANY_INFO.address.line1}
                      <br />
                      {COMPANY_INFO.address.line2}, {COMPANY_INFO.address.district}
                      <br />
                      {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} —{' '}
                      {COMPANY_INFO.address.pin}, India
                    </p>
                    <a
                      href={COMPANY_INFO.address.mapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#087443] hover:text-[#16A34A]"
                    >
                      Open in Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#E5E7EB]">
                  <Phone className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <div className="text-xs text-[#6B7280]">Telephone & Farmer Desk</div>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-mono text-base font-medium text-[#202124] hover:text-[#16A34A] tabular-nums block"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    <a
                      href={COMPANY_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087443] hover:text-[#16A34A] pt-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Message on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#E5E7EB]">
                  <Mail className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  <div className="space-y-2">
                    <div>
                      <div className="text-xs text-[#6B7280]">Customer & Product Support</div>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.support}`}
                        className="font-medium text-[#202124] hover:text-[#16A34A]"
                      >
                        {COMPANY_INFO.emails.support}
                      </a>
                    </div>
                    <div>
                      <div className="text-xs text-[#6B7280]">Careers & HR</div>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.hr}`}
                        className="font-medium text-[#202124] hover:text-[#16A34A]"
                      >
                        {COMPANY_INFO.emails.hr}
                      </a>
                    </div>
                    <div>
                      <div className="text-xs text-[#6B7280]">Corporate Desk</div>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.corporate}`}
                        className="font-medium text-[#202124] hover:text-[#16A34A]"
                      >
                        {COMPANY_INFO.emails.corporate}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Map Frame */}
            <div className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-xs">
              <iframe
                title="Reddy Crop Science Pvt Ltd — Alwal, Hyderabad Location Map"
                src="https://www.google.com/maps?q=Machabollaram,+Alwal,+Hyderabad,+Telangana+500010&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-64 border-0"
              />
            </div>
          </div>

          {/* RIGHT: CONTACT ENQUIRY FORM */}
          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-2xl p-7 sm:p-10 space-y-6 shadow-xs">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124]">
                Send an Enquiry
              </h2>
              <p className="text-sm text-[#4B5563]">
                Messages submitted here are recorded directly by our Hyderabad support desk.
              </p>
            </div>

            {referenceId && (
              <div
                role="status"
                className="bg-[#EAF7EE] border border-[#16A34A]/35 rounded-xl p-5 flex items-start gap-3 text-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#064E3B]">
                    Enquiry recorded — Reference {referenceId}
                  </div>
                  <p className="text-[#064E3B]/80 mt-1">
                    Thank you for contacting Riventa Seeds. Our team will respond via phone or email.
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
                  <label htmlFor="ct-name" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="ct-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ct-mobile" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="ct-mobile"
                    required
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-email" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ct-state" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    State / Region
                  </label>
                  <select
                    id="ct-state"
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

              <div>
                <label htmlFor="ct-subject" className="block text-xs font-semibold text-[#202124] mb-1.5">
                  Subject
                </label>
                <input
                  id="ct-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Product enquiry, cotton datasheets, agronomy support, institutional partnership..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ct-msg" className="block text-xs font-semibold text-[#202124] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="ct-msg"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your enquiry details..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl focus:bg-white focus:border-[#16A34A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] disabled:opacity-60 rounded-xl shadow-[0_8px_20px_rgba(22,163,74,0.22)] transition-colors"
              >
                {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
