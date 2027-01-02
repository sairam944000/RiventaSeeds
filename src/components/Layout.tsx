import { useState, useEffect, useRef, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Download,
  ArrowUpRight,
} from 'lucide-react';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/company';
import { CROP_CATEGORIES, PRODUCTS } from '../data/products';
import { resolveAssetUrl } from '../utils/assetUrl';

const MAIN_NAV = [
  { label: 'About', to: '/about' },
  { label: 'Crop Guides', to: '/crop-management' },
  { label: 'Research', to: '/research-and-development' },
  { label: 'Farmers', to: '/farmer-support' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Contact', to: '/contact' },
];

export function Layout({ children }: { children?: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const megaMenuRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const openMegaMenu = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    setMegaMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => setMegaMenuOpen(false), 160);
  };

  const isProductsActive = location.pathname.startsWith('/products');

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#202124]">
      {/* MINIMALIST SAAS STICKY HEADER — Transparent-to-White on scroll */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 saas-transition ${
          scrolled || megaMenuOpen || mobileMenuOpen
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] shadow-[0_1px_3px_rgba(32,33,36,0.04)]'
            : 'bg-white/75 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-6">
            {/* Zone 1: Enlarged Official Brand Logo */}
            <Link
              to="/"
              aria-label="Riventa Seeds Home"
              className="flex items-center shrink-0 group py-1"
            >
              <img
                src={resolveAssetUrl(MEDIA_ASSETS.logo)}
                alt="Riventa Seeds"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </Link>

            {/* Zone 2: Minimalist Single-Row Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1"
            >
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#087443] font-semibold bg-[#EAF7EE]/80'
                      : 'text-[#374151] hover:text-[#202124] hover:bg-[#F5F7F5]'
                  }`
                }
              >
                About
              </NavLink>

              {/* Products Mega Menu Trigger */}
              <div
                ref={megaMenuRef}
                className="relative"
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleCloseMegaMenu}
              >
                <button
                  type="button"
                  onClick={() => setMegaMenuOpen((prev) => !prev)}
                  aria-expanded={megaMenuOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    isProductsActive || megaMenuOpen
                      ? 'text-[#087443] font-semibold bg-[#EAF7EE]/80'
                      : 'text-[#374151] hover:text-[#202124] hover:bg-[#F5F7F5]'
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      megaMenuOpen ? 'rotate-180 text-[#16A34A]' : 'text-[#6B7280]'
                    }`}
                  />
                </button>

                {megaMenuOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[780px] z-50">
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-[0_24px_60px_rgba(32,33,36,0.12)] overflow-hidden">
                      <div className="grid grid-cols-12">
                        {/* Crop Categories Column */}
                        <div className="col-span-8 p-6">
                          <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#E5E7EB]">
                            <span className="text-xs font-semibold text-[#6B7280]">
                              Seed Portfolio by Crop
                            </span>
                            <Link
                              to="/products"
                              className="text-xs font-semibold text-[#16A34A] hover:text-[#087443] inline-flex items-center gap-1 whitespace-nowrap"
                            >
                              All 48 varieties
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {CROP_CATEGORIES.map((cat) => {
                              const count = PRODUCTS.filter(
                                (p) => p.categorySlug === cat.slug
                              ).length;
                              return (
                                <Link
                                  key={cat.slug}
                                  to={`/products/${cat.slug}`}
                                  className="group rounded-xl px-3.5 py-2.5 hover:bg-[#F5F7F5] transition-colors"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-sm font-semibold text-[#202124] group-hover:text-[#087443] transition-colors">
                                      {cat.shortName}
                                    </span>
                                    <span className="text-[11px] font-mono text-[#6B7280] tabular-nums">
                                      {cat.slug === 'cotton' ? 'Regional' : `${count}`}
                                    </span>
                                  </div>
                                  <p className="text-xs text-[#6B7280] mt-0.5 line-clamp-1">
                                    {cat.tagline}
                                  </p>
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        {/* Right Resource Panel */}
                        <div className="col-span-4 bg-[#F5F7F5] border-l border-[#E5E7EB] p-6 flex flex-col justify-between gap-5">
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs font-semibold text-[#087443]">
                                KrynoveX Hybrids
                              </p>
                              <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
                                Next-Gen Seed Technology across Hybrid Paddy, Hybrid Maize, Sweet
                                Corn, and F1 Vegetables.
                              </p>
                              <Link
                                to="/krynovex-seed-technology"
                                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A] hover:text-[#087443]"
                              >
                                Explore KrynoveX
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>

                            <div className="pt-4 border-t border-[#E5E7EB]">
                              <p className="text-xs font-semibold text-[#202124]">
                                Official Brochure
                              </p>
                              <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
                                Complete vegetable & field crop specifications PDF.
                              </p>
                              <a
                                href={resolveAssetUrl(MEDIA_ASSETS.brochurePdf)}
                                download="Riventa_Seeds_Product_Brochure.pdf"
                                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#087443] hover:text-[#16A34A]"
                              >
                                <Download className="w-3.5 h-3.5" />
                                Download PDF
                              </a>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-[#E5E7EB] space-y-1.5 text-xs">
                            <Link
                              to="/crop-management"
                              className="block text-[#087443] hover:text-[#16A34A] font-semibold"
                            >
                              Crop Management (Land → Harvest)
                            </Link>
                            <Link
                              to="/crop-calendar"
                              className="block text-[#4B5563] hover:text-[#16A34A] font-medium"
                            >
                              Kharif & Rabi Crop Calendar
                            </Link>
                            <Link
                              to="/seed-guide"
                              className="block text-[#4B5563] hover:text-[#16A34A] font-medium"
                            >
                              Regional State Seed Guide
                            </Link>
                            <Link
                              to="/blogs"
                              className="block text-[#4B5563] hover:text-[#16A34A] font-medium"
                            >
                              Agronomy Blogs (100 Guides)
                            </Link>
                            <Link
                              to="/gallery"
                              className="block text-[#4B5563] hover:text-[#16A34A] font-medium"
                            >
                              Field & Pack Gallery
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {MAIN_NAV.slice(1).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#087443] font-semibold bg-[#EAF7EE]/80'
                        : 'text-[#374151] hover:text-[#202124] hover:bg-[#F5F7F5]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Zone 3: Primary Action CTA & Mobile Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/dealership"
                className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-lg shadow-[0_1px_2px_rgba(22,163,74,0.24)] transition-colors whitespace-nowrap"
              >
                <span>Become a Dealer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E7EB] text-[#202124] hover:bg-[#F5F7F5] transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E5E7EB] max-h-[82vh] overflow-y-auto shadow-xl">
            <div className="px-4 sm:px-6 py-5 space-y-5">
              <div className="flex flex-col space-y-1">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About Riventa', to: '/about' },
                  { label: 'Founder & Leadership', to: '/leadership' },
                  { label: 'All Seed Products (48)', to: '/products' },
                  { label: 'Crop Management (Land to Harvest)', to: '/crop-management' },
                  { label: 'Research & Development', to: '/research-and-development' },
                  { label: 'KrynoveX Technology', to: '/krynovex-seed-technology' },
                  { label: 'Kharif & Rabi Crop Calendar', to: '/crop-calendar' },
                  { label: 'Regional State Seed Guide', to: '/seed-guide' },
                  { label: 'Farmer Support', to: '/farmer-support' },
                  { label: 'Field & Pack Gallery', to: '/gallery' },
                  { label: 'Blogs (100 Verified Guides)', to: '/blogs' },
                  { label: 'Careers', to: '/careers' },
                  { label: 'Contact Us', to: '/contact' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                        isActive
                          ? 'text-[#087443] font-semibold bg-[#EAF7EE]'
                          : 'text-[#202124] hover:bg-[#F5F7F5]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] space-y-3">
                <p className="px-3 text-xs font-semibold text-[#6B7280]">Crop Categories</p>
                <div className="grid grid-cols-2 gap-2 px-1">
                  {CROP_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/products/${cat.slug}`}
                      className="px-3 py-2 text-xs font-medium text-[#202124] bg-[#F5F7F5] hover:bg-[#EAF7EE] hover:text-[#087443] rounded-lg transition-colors"
                    >
                      {cat.shortName}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] flex flex-col gap-2.5">
                <Link
                  to="/dealership"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-lg"
                >
                  Become a Dealer
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#202124] bg-[#F5F7F5] border border-[#E5E7EB] rounded-lg tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#16A34A]" />
                  Call {COMPANY_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">{children ?? <Outlet />}</main>

      {/* PREMIUM DARK CHARCOAL FOOTER (#202124) */}
      <footer className="bg-[#202124] text-[#D1D5DB] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" aria-label="Riventa Seeds Home" className="inline-flex items-center gap-3">
                <div className="bg-white rounded-xl px-3.5 py-2 inline-flex items-center justify-center shadow-xs">
                  <img
                    src={resolveAssetUrl(MEDIA_ASSETS.logo)}
                    alt="Riventa Seeds"
                    className="h-10 w-auto object-contain"
                  />
                </div>
              </Link>

              <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-sm">
                <span className="text-white font-semibold">{COMPANY_INFO.tagline}</span>{' '}
                Research-backed Improved Paddy, KrynoveX F1 Hybrids, Maize, Vegetables, Jowar, and
                Multi-Cut Fodder engineered for Indian farming conditions.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs">
                <a
                  href={resolveAssetUrl(MEDIA_ASSETS.brochurePdf)}
                  download="Riventa_Seeds_Product_Brochure.pdf"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#4ADE80] hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Product Brochure PDF
                </a>
                <Link
                  to="/dealership"
                  className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#4ADE80] transition-colors"
                >
                  Dealer Network
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Products Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-semibold text-white">Seed Portfolio</h3>
              <ul className="space-y-2.5 text-sm">
                {CROP_CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={`/products/${cat.slug}`}
                      className="text-[#9CA3AF] hover:text-white transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-semibold text-white">Company</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="text-[#9CA3AF] hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/leadership"
                    className="text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    Founder & Leadership
                  </Link>
                </li>
                <li>
                  <Link
                    to="/krynovex-seed-technology"
                    className="text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    KrynoveX Technology
                  </Link>
                </li>
                <li>
                  <Link
                    to="/crop-management"
                    className="text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    Crop Management Guides
                  </Link>
                </li>
                <li>
                  <Link
                    to="/crop-calendar"
                    className="text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    Kharif & Rabi Calendar
                  </Link>
                </li>
                <li>
                  <Link
                    to="/seed-guide"
                    className="text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    State Seed Guide
                  </Link>
                </li>
                <li>
                  <Link
                    to="/farmer-support"
                    className="text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    Farmer Support
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blogs"
                    className="text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    Blogs (100 Guides)
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="text-[#9CA3AF] hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Registered Office Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-semibold text-white">Headquarters</h3>
              <div className="space-y-3.5 text-sm text-[#9CA3AF]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  <p className="leading-relaxed text-xs">
                    {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.line2},{' '}
                    {COMPANY_INFO.address.district}, {COMPANY_INFO.address.city},{' '}
                    {COMPANY_INFO.address.state} — {COMPANY_INFO.address.pin}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="text-white hover:text-[#4ADE80] font-mono text-xs tabular-nums transition-colors"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs">
                    <a
                      href={`mailto:${COMPANY_INFO.emails.support}`}
                      className="block hover:text-white transition-colors"
                    >
                      {COMPANY_INFO.emails.support}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.emails.hr}`}
                      className="block hover:text-white transition-colors"
                    >
                      {COMPANY_INFO.emails.hr}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
            <p>
              © {new Date().getFullYear()} {COMPANY_INFO.brandName}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact Desk
              </Link>
              <a
                href={resolveAssetUrl('/sitemap.xml')}
                className="hover:text-white transition-colors"
              >
                XML Sitemap
              </a>
              <Link to="/about#founder" className="hover:text-white transition-colors">
                Corporate Governance
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
