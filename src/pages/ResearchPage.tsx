import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ProductPackStage } from '../components/ProductPackStage';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/company';

const TRAIT_EVIDENCE = [
  {
    crop: 'Improved Paddy',
    trait: 'Blast Disease Resistance & Late-Sowing Adaptability',
    varieties: 'RNR-15048 (Low GI, Blast Resistant), Garuda, Express-100',
    links: [
      { label: 'Express-100', to: '/products/improved-paddy/express-100' },
      { label: 'RNR-15048', to: '/products/improved-paddy/rnr-15048' },
      { label: 'Garuda', to: '/products/improved-paddy/garuda' },
    ],
  },
  {
    crop: 'Hybrid Paddy · KrynoveX',
    trait: 'Strong Culm Standability & High Productive Tillering',
    varieties: 'RS - 45, Rajput - 913, RS - 95, Vajra - 493',
    links: [
      { label: 'RS - 45', to: '/products/hybrid-paddy/rs-45' },
      { label: 'RS - 95', to: '/products/hybrid-paddy/rs-95' },
    ],
  },
  {
    crop: 'Hybrid Maize · KrynoveX',
    trait: 'Complete Tip Filling & 85–87% Shelling Recovery',
    varieties: 'MX-5075, MX-9075 across Kharif & Rabi windows',
    links: [
      { label: 'MX-5075', to: '/products/hybrid-maize/mx-5075' },
      { label: 'MX-9075', to: '/products/hybrid-maize/mx-9075' },
    ],
  },
  {
    crop: 'Hybrid Vegetables · KrynoveX',
    trait: 'Field Virus Tolerance (TYLCV, YVMV, OLCV) & Heat Set',
    varieties: 'Indradev R-559 (TYLCV), Sandhya-11 (Heat Set), Supreme & Sunny Gold (YVMV/OLCV)',
    links: [
      { label: 'Indradev R-559', to: '/products/vegetables/indradev-r559' },
      { label: 'Supreme', to: '/products/vegetables/supreme' },
    ],
  },
  {
    crop: 'Multi-Cut Fodder',
    trait: 'Low HCN Forage Safety & Rapid Regeneration',
    varieties: 'Feedking SSG (35-day 1st cut, 190–200 mt/ha), Feedmax Bajra',
    links: [
      { label: 'Feedking', to: '/products/fodder/feedking' },
      { label: 'Feedmax', to: '/products/fodder/feedmax' },
    ],
  },
];

const KRYNOVEX_SHOWCASE = [
  {
    src: '/assets/products/rs-45.png',
    fallback: MEDIA_ASSETS.heroPaddyDawn,
    name: 'RS-45 Hybrid Paddy',
    to: '/products/hybrid-paddy/rs-45',
  },
  {
    src: '/assets/products/mx-5075.png',
    fallback: MEDIA_ASSETS.cropMaize,
    name: 'MX-5075 Hybrid Maize',
    to: '/products/hybrid-maize/mx-5075',
  },
  {
    src: '/assets/products/vajra-997.png',
    fallback: MEDIA_ASSETS.cropVegetables,
    name: 'Vajra-997 F1 Tomato',
    to: '/products/vegetables/vajra-997',
  },
  {
    src: '/assets/products/sweetking.png',
    fallback: MEDIA_ASSETS.cropMaize,
    name: 'Sweetking F1 Sweet Corn',
    to: '/products/sweet-corn/sweetking',
  },
];

export function ResearchPage() {
  return (
    <>
      <SEOHead
        title="Research & Development — KrynoveX & Field Trials | Riventa Seeds"
        description="Discover Riventa Seeds’ research philosophy, 10–13 year variety evaluation approach, regional field trials, stress screening, and KrynoveX Next-Gen Seed Technology."
        canonicalPath="/research-and-development"
      />

      {/* DARK GREEN IMMERSIVE RESEARCH HERO */}
      <section className="relative bg-[#064E3B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-24">
          <SafeImage
            src={MEDIA_ASSETS.seedLab}
            alt="Seed germination testing and scientific evaluation laboratory"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#064E3B] via-[#064E3B]/92 to-[#064E3B]/72" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Research & Development' }]}
            tone="dark"
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold text-[#86EFAC]">Research & Development Philosophy</p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.08]">
              Science focused on field resilience, regional fit, and harvest consistency
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              A dependable seed variety is built over seasons of disciplined selection—not shortcuts.
              Riventa Seeds aligns plant breeding collaboration, real-world field evaluation, and
              KrynoveX seed technology to deliver crops suited for India’s diverse climates.
            </p>
          </div>
        </div>
      </section>

      {/* MULTI-STAGE EVALUATION PROCESS */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm font-semibold text-[#16A34A]">Variety Evaluation Discipline</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124] leading-tight">
                From early breeding selection to farmer field performance
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Developing and validating a new agricultural seed variety is a rigorous multi-year
                journey—often spanning 10 to 13 years of parent selection, environmental screening,
                and seasonal field trials in partnership with agricultural experts and research
                institutions.
              </p>
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E5E7EB]">
                <SafeImage
                  src={MEDIA_ASSETS.researchTrials}
                  alt="Structured multi-plot paddy trial evaluation fields"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {COMPANY_INFO.researchFocus.map((stage) => (
                <div
                  key={stage.number}
                  className="bg-[#F5F7F5] border border-[#E5E7EB] rounded-2xl p-6 space-y-2.5"
                >
                  <div className="font-mono text-xs font-semibold text-[#16A34A] tabular-nums">
                    Stage {stage.number}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#202124]">{stage.title}</h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KRYNOVEX SEED TECHNOLOGY SPOTLIGHT */}
      <section className="py-20 lg:py-24 bg-[#EAF7EE] border-b border-[#D1E7D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#087443]">
                {COMPANY_INFO.krynovex.name} · {COMPANY_INFO.krynovex.descriptor}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124] leading-tight">
                Powering Riventa’s flagship F1 hybrid portfolio
              </h2>
              <p className="text-base text-[#374151] leading-relaxed">
                {COMPANY_INFO.krynovex.summary}
              </p>

              <ul className="space-y-3 pt-2">
                {[
                  'Featured on Hybrid Paddy lines (RS-45, RS-95, Rajput-913, Vajra-493) for culm standability and productive tillering.',
                  'Integrated into Hybrid Maize (MX-5075, MX-9075) and Sweet Corn (Sweetking) for vigorous crop establishment and uniform cob filling.',
                  'Applied across our commercial F1 Hybrid Vegetable portfolio spanning Tomato, Bhendi, Chilli, Brinjal, Watermelon, Onion, Gourds, Root, and Cole crops.',
                ].map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#202124]">
                    <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  to="/products/hybrid-paddy"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
                >
                  Explore KrynoveX hybrid varieties
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {KRYNOVEX_SHOWCASE.map((pack) => (
                <Link
                  key={pack.name}
                  to={pack.to}
                  className="group bg-white border border-[#D1E7D8] hover:border-[#16A34A] rounded-2xl overflow-hidden flex flex-col shadow-xs transition-all"
                >
                  <ProductPackStage
                    packImage={pack.src}
                    cropFallbackImage={pack.fallback}
                    alt={`${pack.name} KrynoveX pack`}
                    title={pack.name}
                    size="md"
                  />
                  <div className="px-4 py-3 text-center border-t border-[#E5E7EB]/70">
                    <div className="text-xs font-semibold text-[#202124] group-hover:text-[#087443] transition-colors">
                      {pack.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRAIT EVIDENCE MATRIX */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-sm font-semibold text-[#16A34A]">Agronomic Focus in Practice</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#202124]">
              Documented field traits across our commercial portfolio
            </h2>
          </div>

          <div className="border border-[#E5E7EB] rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm min-w-[680px]">
              <thead>
                <tr className="bg-[#F5F7F5] border-b border-[#E5E7EB] text-xs font-semibold text-[#202124]">
                  <th className="py-4 px-6">Crop Segment</th>
                  <th className="py-4 px-6">Target Agronomic Trait</th>
                  <th className="py-4 px-6">Verified Varieties</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {TRAIT_EVIDENCE.map((row) => (
                  <tr key={row.crop} className="hover:bg-[#F5F7F5]/70">
                    <td className="py-4 px-6 font-semibold text-[#202124] whitespace-nowrap">
                      {row.crop}
                    </td>
                    <td className="py-4 px-6 text-[#4B5563]">{row.trait}</td>
                    <td className="py-4 px-6">
                      <div className="text-[#202124] mb-1.5">{row.varieties}</div>
                      <div className="flex flex-wrap gap-3 text-xs">
                        {row.links.map((lnk) => (
                          <Link
                            key={lnk.to}
                            to={lnk.to}
                            className="font-semibold text-[#087443] hover:text-[#16A34A] hover:underline"
                          >
                            View {lnk.label}
                          </Link>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY & FARMER FEEDBACK */}
      <section className="py-16 lg:py-20 bg-[#F5F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124]">
              Sustainable agriculture through resilient genetics and field feedback
            </h2>
            <p className="text-base text-[#4B5563] leading-relaxed">
              Breeding for disease tolerance, efficient maturity cycles, and strong plant vigor
              helps farmers reduce unnecessary crop losses and build more resilient harvests over
              time. Our agronomy team welcomes seasonal feedback directly from growers and channel
              partners.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/contact?subject=Agronomy%20and%20Trial%20Feedback"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl shadow-[0_8px_20px_rgba(22,163,74,0.22)] transition-colors whitespace-nowrap"
            >
              Connect with Agronomy Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
