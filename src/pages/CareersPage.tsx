import { useState } from 'react';
import { CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/company';

const FUNCTIONAL_AREAS = [
  {
    index: '01',
    name: 'Market Development & Sales',
    desc: 'Field officers, territory managers, and dealer development specialists engaging directly with growers and channel partners across Indian agricultural districts.',
  },
  {
    index: '02',
    name: 'Research, Breeding & Agronomy',
    desc: 'Plant scientists, trial coordinators, and crop specialists conducting seasonal variety evaluations, stress screening, and regional adaptability assessments.',
  },
  {
    index: '03',
    name: 'Seed Production & Quality Assurance',
    desc: 'Seed production supervisors and quality analysts ensuring germination strength, genetic purity, and clean commercial conditioning.',
  },
  {
    index: '04',
    name: 'Corporate Operations, Finance & IT',
    desc: 'Supply-chain planners, HR, finance, and digital systems professionals supporting operations from our Hyderabad headquarters.',
  },
];

export function CareersPage() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [applicationType, setApplicationType] = useState<'Full-Time' | 'Internship'>('Full-Time');
  const [department, setDepartment] = useState('Market Development & Sales');
  const [location, setLocation] = useState('');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [summary, setSummary] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setReferenceId('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          mobile,
          email,
          applicationType,
          department,
          location,
          qualification,
          experience,
          summary,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setError(
          `Please send your resume directly to ${COMPANY_INFO.emails.hr} or call ${COMPANY_INFO.phone}.`
        );
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Please check the required application fields.');
      } else {
        setReferenceId(data.referenceId);
        setName('');
        setMobile('');
        setEmail('');
        setLocation('');
        setQualification('');
        setExperience('');
        setSummary('');
      }
    } catch {
      setError(`Network error. You can send your resume directly to ${COMPANY_INFO.emails.hr}.`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SEOHead
        title="Careers — Work at Riventa Seeds"
        description="Build a meaningful agricultural career or internship with Riventa Seeds across Market Development, Agronomy, Seed Quality, and Operations."
        canonicalPath="/careers"
      />

      {/* EDITORIAL HERO */}
      <section className="relative bg-white border-b border-[#E5E7EB] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-45 [mask-image:linear-gradient(to_bottom,white_40%,transparent_100%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Careers' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-sm font-semibold text-[#16A34A]">
                Careers at {COMPANY_INFO.brandName}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#202124] leading-[1.08]">
                Build work that directly strengthens Indian agriculture
              </h1>
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-2xl">
                At Riventa Seeds, our teams operate close to the soil—connecting plant science,
                quality seed conditioning, and farmer outreach across regions. We welcome
                applications from experienced agri-professionals as well as agricultural science
                students seeking hands-on internships.
              </p>
              <div className="text-sm text-[#4B5563] flex items-center gap-2 pt-1">
                <Mail className="w-4 h-4 text-[#16A34A]" />
                <span>Direct HR Desk:</span>
                <a
                  href={`mailto:${COMPANY_INFO.emails.hr}`}
                  className="font-semibold text-[#202124] hover:text-[#16A34A]"
                >
                  {COMPANY_INFO.emails.hr}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm">
                <SafeImage
                  src={MEDIA_ASSETS.researchTrials}
                  alt="Agricultural scientists and field professionals working in crop trials"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CULTURE & FUNCTIONAL AREAS */}
      <section className="py-16 lg:py-24 bg-[#F5F7F5] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#16A34A]">Functional Pathways</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124]">
              Where talent makes an impact at Riventa
            </h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Rather than listing speculative or outdated job openings, our HR desk reviews active
              profiles continuously across four core areas—including Market Development Officer
              tracks, field agronomy, quality assurance, and corporate operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FUNCTIONAL_AREAS.map((area) => (
              <div
                key={area.index}
                className="bg-white border border-[#E5E7EB] rounded-2xl p-7 space-y-2.5 shadow-xs"
              >
                <div className="font-mono text-xs font-semibold text-[#16A34A] tabular-nums">
                  {area.index}
                </div>
                <h3 className="font-display text-xl font-bold text-[#202124]">{area.name}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNSHIPS & APPLICATION FORM */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-semibold text-[#16A34A]">Full-Time & Student Internships</p>
            <h2 className="font-display text-3xl font-bold text-[#202124] leading-tight">
              Submit your profile to our Human Resources team
            </h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              We encourage B.Sc. / M.Sc. Agriculture graduates, agribusiness management students, and
              experienced seed industry professionals to apply for upcoming field and corporate
              opportunities.
            </p>

            <div className="bg-[#EAF7EE] border border-[#D1E7D8] rounded-2xl p-6 space-y-3 text-sm text-[#374151]">
              <h3 className="font-semibold text-[#202124]">Internship Program</h3>
              <p className="leading-relaxed">
                Seasonal internships in crop demonstrations, farmer outreach, and seed quality
                documentation are offered subject to seasonal Kharif and Rabi schedules. Select{' '}
                <strong className="text-[#202124]">Internship</strong> in the form to be
                considered.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F5F7F5] border border-[#E5E7EB] rounded-2xl p-7 sm:p-10 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#202124]">
              Career & Internship Application
            </h2>

            {referenceId && (
              <div
                role="status"
                className="bg-[#EAF7EE] border border-[#16A34A]/35 rounded-xl p-4 flex items-start gap-3 text-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#064E3B]">
                    Application recorded — Reference {referenceId}
                  </div>
                  <p className="text-[#064E3B]/80 mt-1">
                    Thank you for applying to Riventa Seeds. You may also attach a detailed CV
                    referencing <span className="font-mono">{referenceId}</span> by emailing{' '}
                    <span className="font-medium">{COMPANY_INFO.emails.hr}</span>.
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

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-2 p-1 bg-white border border-[#E5E7EB] rounded-xl w-fit">
                {(['Full-Time', 'Internship'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setApplicationType(mode)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                      applicationType === mode
                        ? 'bg-[#202124] text-white'
                        : 'text-[#4B5563] hover:text-[#202124]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Candidate name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-mobile" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="c-mobile"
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
                  <label htmlFor="c-email" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="candidate@email.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-dept" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Functional Area *
                  </label>
                  <select
                    id="c-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  >
                    {FUNCTIONAL_AREAS.map((a) => (
                      <option key={a.name} value={a.name}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="c-loc" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Preferred Location
                  </label>
                  <input
                    id="c-loc"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City / State"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-qual" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Qualification
                  </label>
                  <input
                    id="c-qual"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    placeholder="e.g. B.Sc. Agriculture"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-exp" className="block text-xs font-semibold text-[#202124] mb-1.5">
                    Experience
                  </label>
                  <input
                    id="c-exp"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g. Fresher / 3 years"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-summary" className="block text-xs font-semibold text-[#202124] mb-1.5">
                  Profile Summary & Motivation *
                </label>
                <textarea
                  id="c-summary"
                  required
                  rows={4}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Share your agricultural experience, crop focus, territory familiarity, or internship goals..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:border-[#16A34A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] disabled:opacity-60 rounded-xl shadow-[0_8px_20px_rgba(22,163,74,0.22)] transition-colors"
              >
                {submitting ? 'Submitting Application...' : 'Submit Career Application'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
