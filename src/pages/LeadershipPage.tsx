import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Briefcase, Building2, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { COMPANY_INFO, LEADERSHIP_INFO, MEDIA_ASSETS } from '../data/company';

export function LeadershipPage() {
  const { founder, boardOfDirectors } = LEADERSHIP_INFO;

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: founder.name,
    jobTitle: founder.role,
    image: MEDIA_ASSETS.founderPortrait,
    worksFor: {
      '@type': 'Organization',
      name: COMPANY_INFO.parentCompany,
    },
    alumniOf: founder.education.map((edu) => ({
      '@type': 'CollegeOrUniversity',
      name: edu.institution,
    })),
  };

  return (
    <>
      <SEOHead
        title={`Founder & Leadership — ${founder.name} | Riventa Seeds`}
        description={`Meet ${founder.honorificName}, Founder & CEO of Riventa Seeds (${COMPANY_INFO.parentCompany}), and explore our corporate governance and leadership principles.`}
        canonicalPath="/leadership"
        structuredData={personSchema}
      />

      {/* EXECUTIVE DARK GREEN HERO BAND */}
      <section className="relative bg-[#064E3B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <SafeImage
            src={MEDIA_ASSETS.heroPaddyDawn}
            alt="Indian agricultural landscape at dawn"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#064E3B] via-[#064E3B]/92 to-[#064E3B]/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'About', to: '/about' },
              { label: 'Founder & Leadership' },
            ]}
            tone="dark"
          />

          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold text-[#86EFAC]">
              Executive Leadership · {COMPANY_INFO.parentCompany}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.08] text-white">
              Leadership anchored in agricultural science and disciplined governance
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Riventa Seeds brings together formal Indian agronomic education, enterprise account
              stewardship, and institutional commitment to serve farmers and distribution partners
              for the long term.
            </p>
          </div>
        </div>
      </section>

      {/* FOUNDER EXECUTIVE DOSSIER WITH REAL PORTRAIT */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#202124] text-white shadow-[0_20px_50px_rgba(32,33,36,0.10)]">
                <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#F5F7F5]">
                  <SafeImage
                    src={MEDIA_ASSETS.founderPortrait}
                    alt={`${founder.honorificName}, ${founder.role} — Riventa Seeds`}
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="p-7 space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#4ADE80]">{founder.role}</p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                        {founder.honorificName}
                      </h2>
                      <p className="text-xs text-[#D1D5DB] mt-1">{founder.organization}</p>
                    </div>
                    <span className="font-mono text-xs text-[#86EFAC] tabular-nums shrink-0">
                      Est. {founder.foundedYear}
                    </span>
                  </div>

                  <div className="pt-5 border-t border-white/10 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                      <div className="space-y-2">
                        {founder.education.map((edu) => (
                          <div key={edu.degree}>
                            <div className="font-medium text-white">{edu.degree}</div>
                            <div className="text-xs text-[#9CA3AF]">{edu.institution}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-3 pt-3 border-t border-white/10">
                      <Briefcase className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-[#9CA3AF]">Prior Corporate Experience</div>
                        <div className="font-medium text-white mt-0.5">
                          {founder.priorExperience}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: FOUNDER'S MESSAGE & BIOGRAPHY */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-5">
                <p className="text-sm font-semibold text-[#16A34A]">Founder’s Message</p>
                <blockquote className="font-display text-2xl sm:text-3xl font-bold text-[#202124] leading-snug">
                  “{founder.quote}”
                </blockquote>
                <div className="text-sm font-medium text-[#6B7280]">
                  {founder.honorificName} · {founder.role}, {COMPANY_INFO.brandName}
                </div>
              </div>

              <div className="pt-8 border-t border-[#E5E7EB] space-y-5 text-base text-[#4B5563] leading-relaxed">
                <h2 className="font-display text-2xl font-bold text-[#202124]">
                  Bridging Agricultural Science and Modern Enterprise Execution
                </h2>
                {founder.bioParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-8 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 gap-6">
                {founder.principles.map((p) => (
                  <div
                    key={p.index}
                    className="bg-[#F5F7F5] border border-[#E5E7EB] rounded-2xl p-6 space-y-2"
                  >
                    <div className="font-mono text-xs font-semibold text-[#16A34A] tabular-nums">
                      {p.index}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#202124]">{p.title}</h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">{p.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOARD OF DIRECTORS & CORPORATE GOVERNANCE */}
      <section className="py-20 lg:py-24 bg-[#EAF7EE] border-b border-[#D1E7D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#087443]">Corporate Governance</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124]">
                Board of Directors · {COMPANY_INFO.parentCompany}
              </h2>
              <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                Riventa Seeds operates under the registered corporate governance of Reddy Crop
                Science Private Limited, headquartered in Hyderabad, Telangana.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A] whitespace-nowrap shrink-0"
            >
              Read Company Profile
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {boardOfDirectors.map((dir) => (
              <div
                key={dir.name}
                className="bg-white border border-[#D1E7D8] rounded-2xl p-7 space-y-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-[#86EFAC] flex items-center justify-center">
                  <Building2 className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#16A34A]">{dir.role}</div>
                  <h3 className="font-display text-xl font-bold text-[#202124] mt-1">{dir.name}</h3>
                  <p className="text-xs text-[#6B7280] mt-1">{dir.entity}</p>
                </div>
              </div>
            ))}

            <div className="bg-[#202124] text-white rounded-2xl p-7 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-white/10 text-[#4ADE80] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div className="text-xs font-semibold text-[#86EFAC]">
                  Quality & Channel Stewardship
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Direct Accountability to Farmers & Partners
                </h3>
                <p className="text-sm text-[#D1D5DB] leading-relaxed">
                  Every dealership partnership, agronomic query, and quality commitment is backed
                  directly by our Hyderabad corporate office.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4ADE80] hover:text-white pt-3"
              >
                Connect with Corporate Desk
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM PARTNERSHIP CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124]">
              Explore our verified seed portfolio or partner as a regional distributor
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              Review all 48 documented paddy, maize, vegetable, jowar, and multi-cut fodder
              varieties or submit a territory dealership enquiry.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors whitespace-nowrap"
            >
              Explore Products
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/dealership"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#202124] border border-[#D1D5DB] hover:bg-[#F5F7F5] rounded-xl transition-colors whitespace-nowrap"
            >
              Become a Dealer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
