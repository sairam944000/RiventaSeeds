import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  GraduationCap,
  Briefcase,
  Building2,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { COMPANY_INFO, LEADERSHIP_INFO, MEDIA_ASSETS } from '../data/company';

export function AboutPage() {
  const { founder, boardOfDirectors } = LEADERSHIP_INFO;

  return (
    <>
      <SEOHead
        title="Company & Founder — Reddy Crop Science Pvt Ltd | Riventa Seeds"
        description="Learn about Riventa Seeds, the flagship agricultural seed brand of Reddy Crop Science Pvt Ltd in Hyderabad, Telangana—founded by Mr. Bollipally Sai Ram Reddy."
        canonicalPath="/about"
      />

      {/* LAYER 1: EDITORIAL COMPANY HERO */}
      <section className="relative bg-white border-b border-[#E5E7EB] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-45 [mask-image:linear-gradient(to_bottom,white_35%,transparent_100%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Riventa' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#16A34A]">{COMPANY_INFO.parentCompany}</p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#202124] leading-[1.06] tracking-tight">
                A research-driven seed enterprise built for Indian farming realities
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#4B5563] leading-relaxed">
                Riventa Seeds is the flagship seed brand of{' '}
                <strong className="font-semibold text-[#202124]">
                  {COMPANY_INFO.parentCompany}
                </strong>
                , headquartered in Hyderabad, Telangana. Founded in {founder.foundedYear} by{' '}
                <strong className="font-semibold text-[#202124]">{founder.honorificName}</strong>{' '}
                and guided by our commitment—<em>{COMPANY_INFO.tagline}</em>—we deliver verified
                seed genetics and dependable field support across India.
              </p>
            </div>
          </div>

          <div className="mt-12 aspect-[21/9] rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-[0_20px_50px_rgba(32,33,36,0.08)]">
            <SafeImage
              src={MEDIA_ASSETS.heroPaddyDawn}
              alt="Indian paddy fields at sunrise representing Riventa Seeds commitment to agriculture"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* LAYER 2: PROMINENT FOUNDER PROFILE & REAL PORTRAIT (#EAF7EE) */}
      <section
        id="founder"
        className="py-20 lg:py-28 bg-[#EAF7EE] border-b border-[#D1E7D8] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#087443]">Founder & Executive Leadership</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124] leading-tight">
              Meet {founder.honorificName}
            </h2>
            <p className="text-base text-[#374151]">
              Uniting formal Indian agricultural science education with structured corporate
              management to build a transparent, farmer-first seed enterprise.
            </p>
          </div>

          <div className="bg-white border border-[#D1E7D8] rounded-2xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(6,78,59,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* LEFT: REAL PORTRAIT PHOTO + CREDENTIALS */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#202124] text-white">
                  <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#F5F7F5]">
                    <SafeImage
                      src={MEDIA_ASSETS.founderPortrait}
                      alt={`${founder.honorificName}, ${founder.role} — Riventa Seeds`}
                      loading="eager"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-[#4ADE80]">{founder.role}</p>
                        <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                          {founder.honorificName}
                        </h3>
                        <p className="text-xs text-[#D1D5DB] mt-0.5">{founder.organization}</p>
                      </div>
                      <span className="font-mono text-xs text-[#86EFAC] tabular-nums shrink-0">
                        Est. {founder.foundedYear}
                      </span>
                    </div>

                    <div className="pt-4 border-t border-white/10 space-y-3 text-xs text-white/85">
                      {founder.education.map((edu) => (
                        <div key={edu.degree} className="flex items-start gap-2.5">
                          <GraduationCap className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                          <div>
                            <div className="font-semibold text-white">{edu.degree}</div>
                            <div className="text-[#9CA3AF]">{edu.institution}</div>
                          </div>
                        </div>
                      ))}
                      <div className="flex items-start gap-2.5 pt-2 border-t border-white/10">
                        <Briefcase className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                        <div>
                          <div className="font-semibold text-white">Prior Corporate Experience</div>
                          <div className="text-[#9CA3AF]">{founder.priorExperience}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: MESSAGE, BIOGRAPHY, PRINCIPLES & BOARD */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#087443]">Founder’s Message</p>
                  <blockquote className="font-display text-2xl sm:text-[28px] font-bold text-[#202124] leading-snug">
                    “{founder.quote}”
                  </blockquote>
                </div>

                <div className="space-y-4 pt-6 border-t border-[#E5E7EB] text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {founder.bioParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5E7EB]">
                  {founder.principles.map((p) => (
                    <div
                      key={p.index}
                      className="bg-[#F5F7F5] border border-[#E5E7EB] rounded-xl p-5 space-y-1.5"
                    >
                      <div className="font-mono text-xs font-semibold text-[#16A34A] tabular-nums">
                        {p.index}
                      </div>
                      <h4 className="font-display text-base font-bold text-[#202124]">
                        {p.title}
                      </h4>
                      <p className="text-xs text-[#4B5563] leading-relaxed">{p.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#E5E7EB] space-y-3">
                  <div className="text-xs font-semibold text-[#087443]">
                    Board of Directors · {COMPANY_INFO.parentCompany}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {boardOfDirectors.map((director) => (
                      <div
                        key={director.name}
                        className="bg-[#EAF7EE]/70 border border-[#D1E7D8] rounded-xl px-4 py-3.5 flex items-center gap-3"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#064E3B] text-[#86EFAC] flex items-center justify-center shrink-0">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-display text-base font-bold text-[#202124]">
                            {director.name}
                          </div>
                          <div className="text-xs text-[#4B5563]">
                            {director.role} · {director.entity}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LAYER 3: VISION & MISSION SPREAD (#FFFFFF) */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            <div className="bg-[#F5F7F5] border border-[#E5E7EB] rounded-2xl p-8 lg:p-10 space-y-4">
              <p className="text-sm font-semibold text-[#16A34A]">Our Vision</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124] leading-snug">
                Consistent yield, climate resilience, and lasting agricultural prosperity
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">{COMPANY_INFO.vision}</p>
            </div>

            <div className="bg-[#064E3B] text-white rounded-2xl p-8 lg:p-10 space-y-4">
              <p className="text-sm font-semibold text-[#86EFAC]">Our Mission</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                Tailored seed genetics backed by research and dependable distribution
              </h2>
              <p className="text-base text-white/80 leading-relaxed">{COMPANY_INFO.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* LAYER 4: OPERATING PHILOSOPHY (#F5F7F5) */}
      <section className="py-20 lg:py-24 bg-[#F5F7F5] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#E5E7EB]">
                <SafeImage
                  src={MEDIA_ASSETS.farmerPortrait}
                  alt="Indian farmer inspecting healthy grain panicles"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#16A34A]">
                  Our Story & Operating Philosophy
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124] leading-tight">
                  Rooted in Hyderabad’s seed corridor, serving diverse Indian cropping systems
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed">
                  Indian agriculture is never uniform—rainfall patterns, soil structure, pest
                  pressure, and consumer cooking preferences shift from one district to the next.
                  Reddy Crop Science Pvt Ltd established Riventa Seeds to address that diversity
                  with discipline rather than one-size-fits-all seed offerings.
                </p>
                <p className="text-base text-[#4B5563] leading-relaxed">
                  Across our field crop and horticulture range—spanning Improved Paddy, KrynoveX
                  Hybrid Paddy, Hybrid Maize, Hybrid Sweet Corn, nineteen commercial vegetable
                  crops, multi-cut fodder, jowar, and cotton—we focus on traits that protect the
                  farmer’s seasonal investment: germination strength, uniform standability, disease
                  tolerance, and harvest marketability.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E5E7EB]">
                <div>
                  <h3 className="text-sm font-bold text-[#202124]">Farmer Relationships First</h3>
                  <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">
                    Clear variety specifications, honest maturity ranges, and accessible support so
                    growers make informed seasonal choices.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#202124]">
                    Distribution & Market Presence
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B5563] leading-relaxed">
                    Expanding across Indian agricultural markets through authorized dealers,
                    regional distributors, and field-level agronomy engagement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LAYER 5: QUALITY COMMITMENT (4 VERIFIED BROCHURE PILLARS - #FFFFFF) */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-semibold text-[#16A34A]">Quality Commitment</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124]">
              Four standards behind every Riventa seed pack
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_INFO.qualityPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-[#F5F7F5] border border-[#E5E7EB] rounded-2xl p-6 space-y-3"
              >
                <div className="font-mono text-xs font-semibold text-[#16A34A] tabular-nums">
                  {pillar.index}
                </div>
                <h3 className="font-display text-xl font-bold text-[#202124]">{pillar.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{pillar.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LAYER 6: PARENT COMPANY & CORPORATE DETAILS (#F5F7F5) */}
      <section className="py-20 bg-[#F5F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm font-semibold text-[#16A34A]">Corporate Structure</p>
              <h2 className="font-display text-3xl font-bold text-[#202124]">
                {COMPANY_INFO.parentCompany}
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Riventa Seeds operates under the corporate governance and agricultural operations of{' '}
                <strong className="font-semibold text-[#202124]">
                  {COMPANY_INFO.parentCompany}
                </strong>
                . All product stewardship, channel partnerships, human resources, and farmer support
                are coordinated from our registered office in Hyderabad, Telangana.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/research-and-development"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors whitespace-nowrap"
                >
                  Explore R&D Approach
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#202124] bg-white border border-[#D1D5DB] hover:border-[#202124] rounded-xl transition-colors whitespace-nowrap"
                >
                  Contact Corporate Office
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-2xl p-8 space-y-5 shadow-[0_8px_24px_rgba(32,33,36,0.04)]">
              <h3 className="font-display text-xl font-bold text-[#202124]">
                Registered Corporate Office
              </h3>
              <div className="space-y-4 text-sm text-[#4B5563]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  <p className="leading-relaxed">{COMPANY_INFO.address.full}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono font-semibold text-[#202124] hover:text-[#16A34A] tabular-nums"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div>
                      Support:{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.emails.support}`}
                        className="text-[#202124] hover:text-[#16A34A] font-medium"
                      >
                        {COMPANY_INFO.emails.support}
                      </a>
                    </div>
                    <div>
                      Human Resources:{' '}
                      <a
                        href={`mailto:${COMPANY_INFO.emails.hr}`}
                        className="text-[#202124] hover:text-[#16A34A] font-medium"
                      >
                        {COMPANY_INFO.emails.hr}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
