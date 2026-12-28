import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="Page Not Found | Riventa Seeds"
        description="The page you requested could not be found on the official Riventa Seeds website."
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center space-y-6">
        <p className="font-mono text-sm font-semibold text-[#16A34A] tabular-nums">404</p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#202124]">
          Page not found
        </h1>
        <p className="text-base text-[#4B5563] max-w-lg mx-auto leading-relaxed">
          The address you visited is unavailable or has moved. Explore our verified seed catalogue
          or return to the Riventa Seeds homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#202124] border border-[#E5E7EB] hover:bg-[#F5F7F5] rounded-xl transition-colors"
          >
            Explore Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
