import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight, Camera } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ProductPackStage } from '../components/ProductPackStage';
import { MEDIA_ASSETS } from '../data/company';

type GalleryCategory =
  | 'All'
  | 'Paddy'
  | 'Maize'
  | 'Vegetables'
  | 'Fodder'
  | 'Research & Trials'
  | 'Events & Meetings';

interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  caption: string;
  isPack?: boolean;
  linkTo?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-paddy-dawn',
    title: 'Kharif Paddy Landscape',
    category: 'Paddy',
    image: MEDIA_ASSETS.heroPaddyDawn,
    caption: 'Ripening Indian paddy fields illustrating golden panicle uniformity at sunrise.',
    linkTo: '/products/improved-paddy',
  },
  {
    id: 'g-seed-lab',
    title: 'Seed Germination & Purity Testing',
    category: 'Research & Trials',
    image: MEDIA_ASSETS.seedLab,
    caption: 'Controlled laboratory germination trays verifying seedling vigor before commercial release.',
    linkTo: '/research-and-development',
  },
  {
    id: 'g-trials',
    title: 'Multi-Plot Field Evaluation',
    category: 'Research & Trials',
    image: MEDIA_ASSETS.researchTrials,
    caption: 'Agronomists assessing panicle density and standability across structured paddy plots.',
    linkTo: '/research-and-development',
  },
  {
    id: 'g-maize-field',
    title: 'Hybrid Maize Harvest',
    category: 'Maize',
    image: MEDIA_ASSETS.cropMaize,
    caption: 'Uniform golden-orange maize cobs showing tight tip filling in morning light.',
    linkTo: '/products/hybrid-maize',
  },
  {
    id: 'g-cotton-field',
    title: 'Cotton Boll Development',
    category: 'Research & Trials',
    image: MEDIA_ASSETS.cropCotton,
    caption: 'Healthy open cotton bolls thriving in sunlit Indian field conditions.',
    linkTo: '/products/cotton',
  },
  {
    id: 'g-jowar-field',
    title: 'Mature Jowar Panicles',
    category: 'Fodder',
    image: MEDIA_ASSETS.cropJowar,
    caption: 'Compact pearly grain panicles representing Riventa’s dual-purpose Jowar line.',
    linkTo: '/products/jowar',
  },
  {
    id: 'g-veg-harvest',
    title: 'Commercial Vegetable Portfolio',
    category: 'Vegetables',
    image: MEDIA_ASSETS.cropVegetables,
    caption: 'Freshly harvested tomatoes, bhendi, brinjal, chillies, and striped watermelons.',
    linkTo: '/products/vegetables',
  },
  {
    id: 'g-fodder-field',
    title: 'Multi-Cut Green Fodder Fields',
    category: 'Fodder',
    image: MEDIA_ASSETS.cropFodder,
    caption: 'Dense leafy multi-cut sorghum and bajra fodder stands supporting dairy nutrition.',
    linkTo: '/products/fodder',
  },
  {
    id: 'g-farmer-field',
    title: 'Field Inspection at Harvest',
    category: 'Paddy',
    image: MEDIA_ASSETS.farmerPortrait,
    caption: 'Evaluating ripening panicles and grain filling directly in the paddy field.',
    linkTo: '/farmer-support',
  },
  {
    id: 'g-pack-express100',
    title: 'EXPRESS-100 Improved Paddy Pack',
    category: 'Paddy',
    image: MEDIA_ASSETS.express100Pack,
    caption: 'Official Riventa Seeds 10 kg Improved Paddy pouch — High Germination, Strong Plants, Quality Assured.',
    isPack: true,
    linkTo: '/products/improved-paddy/express-100',
  },
  {
    id: 'g-pack-legend-gold',
    title: 'LEGEND GOLD (R-75) Official Pack',
    category: 'Paddy',
    image: '/assets/products/legend-gold-r75.jpg',
    caption: 'Genuine Riventa Seeds 10 kg Improved Paddy packaging — long duration fine grain.',
    isPack: true,
    linkTo: '/products/improved-paddy/legend-gold-r75',
  },
  {
    id: 'g-pack-rs45',
    title: 'RS - 45 KrynoveX Hybrid Paddy',
    category: 'Paddy',
    image: '/assets/products/rs-45.jpg',
    caption: 'Genuine Riventa Seeds 3 kg F1 Hybrid Paddy packaging with KrynoveX technology.',
    isPack: true,
    linkTo: '/products/hybrid-paddy/rs-45',
  },
  {
    id: 'g-pack-mx5075',
    title: 'MX-5075 Hybrid Maize Pack',
    category: 'Maize',
    image: '/assets/products/mx-5075.jpg',
    caption: 'Genuine Riventa Seeds 4 kg KrynoveX Hybrid Maize packaging — 85–87% shelling.',
    isPack: true,
    linkTo: '/products/hybrid-maize/mx-5075',
  },
  {
    id: 'g-pack-sweetking',
    title: 'SWEETKING Hybrid Sweet Corn',
    category: 'Maize',
    image: '/assets/products/sweetking.jpg',
    caption: 'Genuine Riventa Seeds 1 kg KrynoveX F1 Sweet Corn packaging — 15–16% TSS.',
    isPack: true,
    linkTo: '/products/sweet-corn/sweetking',
  },
  {
    id: 'g-pack-vajra997',
    title: 'VAJRA-997 Hybrid F1 Tomato',
    category: 'Vegetables',
    image: '/assets/products/vajra-997.jpg',
    caption: 'Genuine Riventa Seeds KrynoveX F1 Hybrid Tomato packaging.',
    isPack: true,
    linkTo: '/products/vegetables/vajra-997',
  },
  {
    id: 'g-pack-kranti',
    title: 'KRANTI F1 Hybrid Watermelon',
    category: 'Vegetables',
    image: '/assets/products/kranti.jpg',
    caption: 'Genuine Riventa Seeds KrynoveX F1 Hybrid Watermelon packaging — 5–7 kg striped melons.',
    isPack: true,
    linkTo: '/products/vegetables/kranti',
  },
  {
    id: 'g-pack-feedking',
    title: 'FEEDKING Hybrid SSG Fodder',
    category: 'Fodder',
    image: '/assets/products/feedking.jpg',
    caption: 'Genuine Riventa Seeds 3 kg multi-cut SSG hybrid packaging.',
    isPack: true,
    linkTo: '/products/fodder/feedking',
  },
  {
    id: 'g-pack-teja30',
    title: 'TEJA-30 Hybrid Coriander',
    category: 'Vegetables',
    image: '/assets/products/teja-30.jpg',
    caption: 'Genuine Riventa Seeds 2 kg pan-India multi-cut hybrid coriander packaging.',
    isPack: true,
    linkTo: '/products/vegetables/teja-30',
  },
];

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Paddy',
  'Maize',
  'Vegetables',
  'Fodder',
  'Research & Trials',
  'Events & Meetings',
];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <SEOHead
        title="Gallery — Crop Fields, Trials & Packaging | Riventa Seeds"
        description="Explore Riventa Seeds’ visual gallery featuring genuine seed packaging including Express-100, paddy, maize, vegetable, cotton, jowar, and fodder crop visuals, and agricultural field evaluations."
        canonicalPath="/gallery"
      />

      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#16A34A]">Visual Archive</p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#202124] leading-[1.08]">
              Crops, field evaluations, and authentic seed packaging
            </h1>
            <p className="text-base text-[#4B5563] leading-relaxed">
              Browse genuine Riventa Seeds packaging alongside agricultural crop photography across
              our core field and vegetable portfolios.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#202124] text-white'
                    : 'bg-[#F5F7F5] text-[#4B5563] hover:bg-[#EAF7EE] hover:text-[#087443]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F5F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeCategory === 'Events & Meetings' ? (
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-10 lg:p-14 text-center max-w-2xl mx-auto space-y-4">
              <Camera className="w-8 h-8 text-[#16A34A] mx-auto" strokeWidth={1.5} />
              <h2 className="font-display text-2xl font-bold text-[#202124]">
                Official Field Day & Farmer Meeting Photography
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                To maintain strict authenticity, Riventa Seeds publishes only genuine field-day,
                dealer convention, and farmer-meeting photographs captured by our regional teams.
                Verified company event photography will be published here directly from our media
                archive.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
              >
                Contact media & marketing desk
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group text-left bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col hover:border-[#16A34A]/60 hover:shadow-md transition-all"
                >
                  {item.isPack ? (
                    <div className="w-full border-b border-[#E5E7EB]/70">
                      <ProductPackStage
                        packImage={item.image}
                        cropFallbackImage={MEDIA_ASSETS.heroPaddyDawn}
                        alt={item.title}
                        title={item.title}
                        size="lg"
                      />
                    </div>
                  ) : (
                    <div className="h-64 w-full overflow-hidden bg-[#EAF7EE]">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 saas-transition group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-5 space-y-1.5">
                    <div className="text-xs text-[#6B7280]">
                      <span className="font-medium text-[#087443]">{item.category}</span> ·{' '}
                      {item.isPack ? 'Official Packaging' : 'Crop Photography'}
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#202124] group-hover:text-[#087443] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#4B5563] leading-relaxed">{item.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* LIGHTBOX */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#202124]/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden border border-[#E5E7EB]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <div>
                <div className="text-xs text-[#087443] font-medium">{selected.category}</div>
                <h3 className="font-display text-lg font-bold text-[#202124]">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close image preview"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#4B5563] hover:bg-[#F5F7F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div
              className={`max-h-[65vh] flex items-center justify-center ${
                selected.isPack
                  ? 'bg-gradient-to-b from-[#FFFFFF] via-[#F9FBF9] to-[#EFF5F0] p-8'
                  : 'bg-[#202124]'
              }`}
            >
              <SafeImage
                src={selected.image}
                alt={selected.title}
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>
            <div className="px-6 py-4 bg-[#F5F7F5] border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-[#4B5563]">{selected.caption}</p>
              {selected.linkTo && (
                <Link
                  to={selected.linkTo}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#087443] hover:text-[#16A34A] whitespace-nowrap shrink-0"
                >
                  Explore related page
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
