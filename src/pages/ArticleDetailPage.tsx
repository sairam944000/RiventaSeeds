import { useEffect, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Phone, ShieldCheck } from 'lucide-react';
import { SEOHead, getActiveCanonicalOrigin } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { INITIAL_ARTICLES, type KnowledgeArticle } from '../data/articles';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS, type Product } from '../data/products';

function renderInlineEmphasis(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#202124]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function ArticleDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [articles, setArticles] = useState<KnowledgeArticle[]>(INITIAL_ARTICLES);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/articles')
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        return res.ok && ct.includes('application/json') ? res.json() : null;
      })
      .then((data) => {
        if (active && Array.isArray(data?.articles) && data.articles.length > 0) {
          setArticles(data.articles);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const article = articles.find((a) => a.slug === slug);

  if (!article && loaded) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <SEOHead
          title="Blog Article Not Found | Riventa Seeds"
          description="The requested Riventa Seeds blog article could not be found."
        />
        <h1 className="font-display text-3xl font-bold text-[#202124]">Article not found</h1>
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Riventa Blogs
        </Link>
      </section>
    );
  }

  if (!article) return null;

  const sameCrop = articles.filter(
    (a) => a.slug !== article.slug && a.cropTag === article.cropTag
  );
  const sameCategory = articles.filter(
    (a) =>
      a.slug !== article.slug &&
      a.cropTag !== article.cropTag &&
      a.category === article.category
  );
  const related = [...sameCrop, ...sameCategory, ...articles.filter((a) => a.slug !== article.slug)]
    .filter((item, idx, arr) => arr.findIndex((x) => x.slug === item.slug) === idx)
    .slice(0, 3);

  const relatedProducts = (article.relatedProductSlugs || [])
    .map((ps) => PRODUCTS.find((p) => p.slug === ps))
    .filter((p): p is Product => Boolean(p));

  const origin = getActiveCanonicalOrigin().replace(/\/+$/, '');
  const articleUrl = `${origin}/blogs/${article.slug}`;
  const wordCount = [
    article.title,
    article.excerpt,
    ...article.sections.map((s) => `${s.heading} ${s.body}`),
    ...article.keyTakeaways,
  ]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      image: `${origin}${article.coverImage.startsWith('/') ? article.coverImage : `/${article.coverImage}`}`,
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      wordCount,
      keywords: article.keywords?.join(', '),
      articleSection: article.category,
      inLanguage: 'en-IN',
      isAccessibleForFree: true,
      author: {
        '@type': 'Organization',
        name: article.author,
        url: `${origin}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: COMPANY_INFO.brandName,
        url: `${origin}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${origin}/assets/aistudio/Riventa_Logo_copy-pica__1__74ac49bf.png`,
        },
      },
      citation: (article.references || []).map((ref) => ref.url),
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blogs',
          item: `${origin}/blogs`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: articleUrl,
        },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title={`${article.title} | Riventa Seeds Blog`}
        description={article.excerpt}
        canonicalPath={`/blogs/${article.slug}`}
        keywords={article.keywords?.join(', ')}
        ogType="article"
        ogImage={article.coverImage}
        publishedTime={article.publishedAt}
        author={article.author}
        structuredData={structuredData}
      />

      <article className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Blogs', to: '/blogs' },
              { label: article.title },
            ]}
          />

          <header className="space-y-4 mb-10">
            <div className="text-xs text-[#6B7280] flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#087443]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.cropTag}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>By {article.author}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#202124] leading-[1.1]">
              {article.title}
            </h1>

            <p className="text-lg text-[#4B5563] leading-relaxed">{article.excerpt}</p>
          </header>

          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E5E7EB] mb-12">
            <SafeImage
              src={article.coverImage}
              alt={article.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-9 text-base text-[#202124] leading-relaxed">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#202124]">
                  {section.heading}
                </h2>
                <p className="leading-[1.85] text-[#374151]">
                  {renderInlineEmphasis(section.body)}
                </p>
              </section>
            ))}
          </div>

          {article.keyTakeaways.length > 0 && (
            <aside className="mt-12 bg-[#EAF7EE] border border-[#D1E7D8] rounded-2xl p-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#202124]">
                Practical Field Takeaways
              </h2>
              <ul className="space-y-3">
                {article.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#202124]">
                    <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{renderInlineEmphasis(point)}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {relatedProducts.length > 0 && (
            <aside className="mt-10 bg-[#F5F7F5] border border-[#E5E7EB] rounded-2xl p-7 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-[#202124]">
                  Recommended Riventa Seed Varieties
                </h2>
                <Link
                  to="/products"
                  className="text-xs font-semibold text-[#087443] hover:text-[#16A34A]"
                >
                  All 48 varieties
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {relatedProducts.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/products/${p.categorySlug}/${p.slug}`}
                    className="group bg-white border border-[#E5E7EB] hover:border-[#16A34A] rounded-xl p-4 flex items-start justify-between gap-3 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[#087443]">
                        {p.cropSubType}
                      </div>
                      <div className="font-display text-base font-bold text-[#202124] group-hover:text-[#087443] truncate">
                        {p.name}
                        {p.code ? ` (${p.code})` : ''}
                      </div>
                      {p.durationSummary && (
                        <div className="text-xs font-mono text-[#6B7280] mt-0.5 tabular-nums">
                          {p.durationSummary}
                        </div>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  </Link>
                ))}
              </div>
            </aside>
          )}

          {/* Verified Institutional Web References */}
          {article.references && article.references.length > 0 && (
            <aside className="mt-10 bg-white border border-[#E5E7EB] rounded-2xl p-7 space-y-4">
              <div className="flex items-center gap-2 text-[#087443]">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <h2 className="font-display text-lg font-bold text-[#202124]">
                  Verified Sources &amp; Agricultural References
                </h2>
              </div>
              <p className="text-xs text-[#6B7280]">
                Agronomic practices and regulatory standards cited in this guide are grounded in
                public advisories from official Indian and international agricultural institutions:
              </p>
              <ul className="divide-y divide-[#E5E7EB]">
                {article.references.map((ref, idx) => (
                  <li key={idx} className="py-3 first:pt-1 last:pb-0">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="text-sm font-semibold text-[#202124] group-hover:text-[#087443] transition-colors">
                          {ref.title}
                        </div>
                        <div className="text-xs text-[#6B7280]">
                          {ref.organization} ·{' '}
                          <span className="font-mono text-[#087443]">{ref.url}</span>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#6B7280] group-hover:text-[#16A34A] shrink-0 mt-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* Riventa Seeds Farmer & Dealer CTA */}
          <aside className="mt-10 bg-[#064E3B] text-white rounded-2xl p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold text-[#86EFAC]">
                Riventa Seeds · Better Seeds. Better Tomorrow.
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Need variety advice for your district or looking to stock Riventa Seeds?
              </h2>
              <p className="text-sm text-[#D1FAE5] leading-relaxed">
                Speak directly with our Hyderabad agronomy &amp; dealer support desk for genuine
                seed availability across Paddy, Maize, Sweet Corn, Vegetables, Fodder, and Jowar.
              </p>
            </div>
            <div className="flex flex-wrap sm:flex-col gap-3 shrink-0">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#16A34A] hover:bg-[#15803D] text-white rounded-xl transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                {COMPANY_INFO.phone}
              </a>
              <Link
                to="/dealership"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl transition-colors whitespace-nowrap"
              >
                Become a Dealer
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>

          <div className="mt-12 pt-8 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
            >
              <ArrowLeft className="w-4 h-4" />
              All 100 Riventa Blogs
            </Link>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/crop-calendar"
                className="text-sm font-semibold text-[#4B5563] hover:text-[#16A34A]"
              >
                Kharif &amp; Rabi Calendar
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#202124] hover:text-[#16A34A]"
              >
                Explore Seed Portfolio
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-14 bg-[#F5F7F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-8">
              <h2 className="font-display text-2xl font-bold text-[#202124]">
                More {article.cropTag === 'All Crops' ? 'Agronomy' : article.cropTag} Guides
              </h2>
              <Link
                to="/blogs"
                className="text-sm font-semibold text-[#087443] hover:text-[#16A34A] inline-flex items-center gap-1"
              >
                Browse all blogs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/blogs/${item.slug}`}
                  className="bg-white border border-[#E5E7EB] rounded-2xl p-6 space-y-2.5 hover:border-[#16A34A]/60 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="text-xs text-[#6B7280]">
                      <span className="font-semibold text-[#087443]">{item.category}</span> ·{' '}
                      {item.cropTag} · {item.readTime}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#202124] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4B5563] line-clamp-2 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 text-xs font-semibold text-[#16A34A] inline-flex items-center gap-1">
                    Read guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
