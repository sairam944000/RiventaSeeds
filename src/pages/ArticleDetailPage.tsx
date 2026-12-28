import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { INITIAL_ARTICLES, type KnowledgeArticle } from '../data/articles';
import { COMPANY_INFO } from '../data/company';

export function ArticleDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [articles, setArticles] = useState<KnowledgeArticle[]>(INITIAL_ARTICLES);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/articles')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.articles)) {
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
          title="Article Not Found | Riventa Seeds"
          description="The requested Knowledge Centre article could not be found."
        />
        <h1 className="font-display text-3xl font-bold text-[#202124]">Article not found</h1>
        <Link
          to="/knowledge-centre"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#087443] rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Knowledge Centre
        </Link>
      </section>
    );
  }

  if (!article) return null;

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.brandName,
    },
  };

  return (
    <>
      <SEOHead
        title={`${article.title} | Riventa Seeds Knowledge Centre`}
        description={article.excerpt}
        canonicalPath={`/knowledge-centre/${article.slug}`}
        structuredData={structuredData}
      />

      <article className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Knowledge Centre', to: '/knowledge-centre' },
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

          <div className="space-y-8 text-base text-[#202124] leading-relaxed">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#202124]">
                  {section.heading}
                </h2>
                <p className="leading-[1.8] text-[#374151]">{section.body}</p>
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
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <div className="mt-12 pt-8 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/knowledge-centre"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#087443] hover:text-[#16A34A]"
            >
              <ArrowLeft className="w-4 h-4" />
              All Knowledge Centre articles
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#202124] hover:text-[#16A34A]"
            >
              Explore Riventa Seed Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-14 bg-[#F5F7F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#202124] mb-8">
              More Agronomic Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/knowledge-centre/${item.slug}`}
                  className="bg-white border border-[#E5E7EB] rounded-2xl p-6 space-y-2.5 hover:border-[#16A34A]/60 hover:shadow-sm transition-all"
                >
                  <div className="text-xs text-[#6B7280]">
                    <span className="font-semibold text-[#087443]">{item.category}</span> ·{' '}
                    {item.readTime}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#202124]">{item.title}</h3>
                  <p className="text-xs text-[#4B5563] line-clamp-2">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
