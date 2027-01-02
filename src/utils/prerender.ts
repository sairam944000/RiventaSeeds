import fs from 'node:fs';
import path from 'node:path';
import { INITIAL_ARTICLES, type KnowledgeArticle } from '../data/articles.ts';
import { COMPANY_INFO, LEADERSHIP_INFO, MEDIA_ASSETS } from '../data/company.ts';
import { CROP_MANAGEMENT_GUIDES, type CropManagementGuide } from '../data/cropManagement.ts';
import { CROP_CATEGORIES, PRODUCTS, type CropCategory, type Product } from '../data/products.ts';
import {
  buildRobotsTxt,
  buildSitemapIndexXml,
  buildSitemapXml,
  normalizeSiteUrl,
} from './sitemap.ts';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function renderMarkdownBold(text: string): string {
  const escaped = escapeHtml(text);
  return escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function toAbsoluteUrl(siteUrl: string, pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteUrl}${clean}`;
}

interface PageMetaConfig {
  routePath: string;
  title: string;
  description: string;
  keywords?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  publishedTime?: string;
  author?: string;
  articleSection?: string;
  structuredData?: unknown;
  bodyHtml: string;
  isDirectory?: boolean;
}

function renderSiteNavHtml(basePath: string): string {
  const prefix = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  return `<header style="max-width:1120px;margin:0 auto;padding:20px 24px;border-bottom:1px solid #E5E7EB;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;font-family:system-ui,-apple-system,sans-serif">
  <a href="${prefix}/" style="font-weight:800;font-size:20px;color:#064E3B;text-decoration:none">${escapeHtml(COMPANY_INFO.brandName)}</a>
  <nav aria-label="Primary Navigation" style="display:flex;flex-wrap:wrap;gap:16px;font-size:14px">
    <a href="${prefix}/products" style="color:#202124;text-decoration:none">Seed Portfolio</a>
    <a href="${prefix}/crop-management" style="color:#202124;text-decoration:none">Crop Management</a>
    <a href="${prefix}/blogs" style="color:#202124;text-decoration:none">Agronomy Blogs</a>
    <a href="${prefix}/krynovex-seed-technology" style="color:#202124;text-decoration:none">KrynoveX</a>
    <a href="${prefix}/crop-calendar" style="color:#202124;text-decoration:none">Crop Calendar</a>
    <a href="${prefix}/dealership" style="color:#202124;text-decoration:none">Dealership</a>
    <a href="${prefix}/about" style="color:#202124;text-decoration:none">About</a>
    <a href="${prefix}/contact" style="color:#202124;text-decoration:none">Contact</a>
  </nav>
</header>`;
}

function renderSiteFooterHtml(basePath: string): string {
  const prefix = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  return `<footer style="max-width:1120px;margin:48px auto 0;padding:24px;border-top:1px solid #E5E7EB;font-size:13px;color:#4B5563;font-family:system-ui,-apple-system,sans-serif">
  <p><strong>${escapeHtml(COMPANY_INFO.brandName)}</strong> — ${escapeHtml(COMPANY_INFO.tagline)} · ${escapeHtml(COMPANY_INFO.address.full)}</p>
  <p>Phone: <a href="${escapeHtml(COMPANY_INFO.phoneHref)}">${escapeHtml(COMPANY_INFO.phone)}</a> · Email: <a href="mailto:${escapeHtml(COMPANY_INFO.emails.support)}">${escapeHtml(COMPANY_INFO.emails.support)}</a> · <a href="${prefix}/blogs">All 100 Agronomy Blogs</a> · <a href="${prefix}/crop-management">Crop Management Guides</a> · <a href="${prefix}/products">All Seed Varieties</a></p>
</footer>`;
}

function applySeoToTemplate(
  templateHtml: string,
  siteUrl: string,
  basePath: string,
  config: PageMetaConfig
): string {
  const fullTitle = config.title.includes('Riventa Seeds')
    ? config.title
    : `${config.title} | Riventa Seeds`;
  const canonicalUrl =
    config.routePath === '/' ? `${siteUrl}/` : `${siteUrl}${config.routePath}`;
  const ogImageUrl = toAbsoluteUrl(siteUrl, config.ogImage || MEDIA_ASSETS.heroPaddyDawn);
  const ogType = config.ogType || 'website';

  const extraMetaLines: string[] = [];
  if (ogType === 'article' && config.publishedTime) {
    extraMetaLines.push(
      `    <meta property="article:published_time" content="${escapeHtml(config.publishedTime)}" />`
    );
  }
  if (ogType === 'article' && config.articleSection) {
    extraMetaLines.push(
      `    <meta property="article:section" content="${escapeHtml(config.articleSection)}" />`
    );
  }
  if (config.author) {
    extraMetaLines.push(
      `    <meta name="author" content="${escapeHtml(config.author)}" />`
    );
  }

  let html = templateHtml;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(fullTitle)}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(config.description)}" />`
  );

  // Replace meta keywords if provided
  if (config.keywords) {
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtml(config.keywords)}" />`
    );
  }

  // Replace canonical link
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

  // Replace sitemap link
  html = html.replace(
    /<link\s+rel="sitemap"[^>]*\/?>/i,
    `<link rel="sitemap" type="application/xml" title="Sitemap" href="${escapeHtml(`${siteUrl}/sitemap.xml`)}" />`
  );

  // Replace OpenGraph tags
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(config.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(config.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`
  );

  // Inject extra article/author tags + per-route JSON-LD before </head>
  const headAdditions: string[] = [...extraMetaLines];
  if (config.structuredData) {
    headAdditions.push(
      `    <script id="riventa-prerender-jsonld" type="application/ld+json">${escapeJsonLd(config.structuredData)}</script>`
    );
  }
  if (headAdditions.length > 0) {
    html = html.replace('</head>', `${headAdditions.join('\n')}\n  </head>`);
  }

  // Update Organization JSON-LD base URLs when deploying on custom domain
  if (siteUrl !== 'https://www.riventaseeds.com') {
    html = html.replaceAll('https://www.riventaseeds.com', siteUrl);
  }

  // Inject full semantic HTML inside <div id="root">...</div> so crawlers read complete content
  // before JavaScript executes; React replaces this seamlessly on hydration/mount.
  const wrappedBody = `${renderSiteNavHtml(basePath)}
<main style="max-width:960px;margin:0 auto;padding:32px 24px;font-family:system-ui,-apple-system,sans-serif;line-height:1.7;color:#202124">
${config.bodyHtml}
</main>
${renderSiteFooterHtml(basePath)}`;

  html = html.replace('<div id="root"></div>', `<div id="root">${wrappedBody}</div>`);
  return html;
}

function buildBlogDetailPageConfig(
  article: KnowledgeArticle,
  allArticles: KnowledgeArticle[],
  siteUrl: string,
  basePath: string
): PageMetaConfig {
  const prefix = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  const articleUrl = `${siteUrl}/blogs/${article.slug}`;
  const coverUrl = toAbsoluteUrl(siteUrl, article.coverImage);
  const wordCount = [
    article.title,
    article.excerpt,
    ...article.sections.map((s) => `${s.heading} ${s.body}`),
    ...article.keyTakeaways,
  ]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

  const relatedProducts = (article.relatedProductSlugs || [])
    .map((ps) => PRODUCTS.find((p) => p.slug === ps))
    .filter((p): p is Product => Boolean(p));

  const relatedArticles = allArticles
    .filter((a) => a.slug !== article.slug && (a.cropTag === article.cropTag || a.category === article.category))
    .slice(0, 6);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      image: coverUrl,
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
        url: `${siteUrl}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: COMPANY_INFO.brandName,
        url: `${siteUrl}/`,
        logo: {
          '@type': 'ImageObject',
          url: toAbsoluteUrl(siteUrl, MEDIA_ASSETS.logo),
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
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${siteUrl}/blogs` },
        { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
      ],
    },
  ];

  const sectionsHtml = article.sections
    .map(
      (s) => `  <section style="margin-top:28px">
    <h2 style="font-size:24px;font-weight:700;margin-bottom:10px">${escapeHtml(s.heading)}</h2>
    <p>${renderMarkdownBold(s.body)}</p>
  </section>`
    )
    .join('\n');

  const takeawaysHtml =
    article.keyTakeaways.length > 0
      ? `<aside style="margin-top:32px;padding:20px;background:#EAF7EE;border-radius:12px">
  <h2 style="font-size:20px;font-weight:700;margin-bottom:12px">Practical Field Takeaways</h2>
  <ul>${article.keyTakeaways.map((t) => `<li>${renderMarkdownBold(t)}</li>`).join('')}</ul>
</aside>`
      : '';

  const productsHtml =
    relatedProducts.length > 0
      ? `<aside style="margin-top:28px">
  <h2 style="font-size:20px;font-weight:700;margin-bottom:10px">Recommended Riventa Seed Varieties</h2>
  <ul>${relatedProducts
    .map(
      (p) =>
        `<li><a href="${prefix}/products/${escapeHtml(p.categorySlug)}/${escapeHtml(p.slug)}">${escapeHtml(p.name)}${p.code ? ` (${escapeHtml(p.code)})` : ''} — ${escapeHtml(p.cropSubType)}</a></li>`
    )
    .join('')}</ul>
</aside>`
      : '';

  const refsHtml =
    article.references && article.references.length > 0
      ? `<aside style="margin-top:28px">
  <h2 style="font-size:20px;font-weight:700;margin-bottom:10px">Verified Sources &amp; Agricultural References</h2>
  <ul>${article.references
    .map(
      (r) =>
        `<li><a href="${escapeHtml(r.url)}" rel="noopener noreferrer">${escapeHtml(r.title)}</a> — ${escapeHtml(r.organization)}</li>`
    )
    .join('')}</ul>
</aside>`
      : '';

  const relatedHtml =
    relatedArticles.length > 0
      ? `<section style="margin-top:36px;padding-top:24px;border-top:1px solid #E5E7EB">
  <h2 style="font-size:20px;font-weight:700;margin-bottom:10px">Related Riventa Agronomy Guides</h2>
  <ul>${relatedArticles
    .map(
      (r) =>
        `<li><a href="${prefix}/blogs/${escapeHtml(r.slug)}">${escapeHtml(r.title)}</a> (${escapeHtml(r.cropTag)})</li>`
    )
    .join('')}</ul>
</section>`
      : '';

  const bodyHtml = `<nav aria-label="Breadcrumb" style="font-size:13px;color:#6B7280;margin-bottom:16px">
  <a href="${prefix}/">Home</a> / <a href="${prefix}/blogs">Blogs</a> / <span>${escapeHtml(article.title)}</span>
</nav>
<article>
  <p style="font-size:13px;color:#087443;font-weight:600">${escapeHtml(article.category)} · ${escapeHtml(article.cropTag)} · ${escapeHtml(article.publishedAt)} · ${escapeHtml(article.readTime)} · By ${escapeHtml(article.author)}</p>
  <h1 style="font-size:36px;font-weight:800;line-height:1.15;margin:12px 0 16px">${escapeHtml(article.title)}</h1>
  <p style="font-size:18px;color:#4B5563">${escapeHtml(article.excerpt)}</p>
  <img src="${escapeHtml(`${prefix}${article.coverImage.startsWith('/') ? article.coverImage : `/${article.coverImage}`}`)}" alt="${escapeHtml(article.title)}" style="width:100%;max-height:460px;object-fit:cover;border-radius:12px;margin:20px 0" />
${sectionsHtml}
${takeawaysHtml}
${productsHtml}
${refsHtml}
${relatedHtml}
</article>`;

  return {
    routePath: `/blogs/${article.slug}`,
    title: `${article.title} | Riventa Seeds Blog`,
    description: article.excerpt,
    keywords: article.keywords?.join(', '),
    ogType: 'article',
    ogImage: article.coverImage,
    publishedTime: article.publishedAt,
    author: article.author,
    articleSection: article.category,
    structuredData,
    bodyHtml,
  };
}

function buildBlogsIndexPageConfig(
  articles: KnowledgeArticle[],
  siteUrl: string,
  basePath: string,
  routePath: '/blogs' | '/knowledge-centre'
): PageMetaConfig {
  const prefix = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Riventa Seeds Agricultural Blog & Agronomy Guides',
      description: `Explore ${articles.length} human-written, ICAR- and university-referenced Indian farming blogs covering Paddy, Hybrid Maize, Sweet Corn, Vegetables, Multi-Cut Fodder, Jowar, and Seed Quality.`,
      url: `${siteUrl}/blogs`,
      publisher: {
        '@type': 'Organization',
        name: COMPANY_INFO.brandName,
        url: `${siteUrl}/`,
      },
      blogPost: articles.map((a) => ({
        '@type': 'BlogPosting',
        headline: a.title,
        description: a.excerpt,
        datePublished: a.publishedAt,
        url: `${siteUrl}/blogs/${a.slug}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'All Riventa Seeds Agronomy Blogs',
      numberOfItems: articles.length,
      itemListElement: articles.map((a, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: a.title,
        url: `${siteUrl}/blogs/${a.slug}`,
      })),
    },
  ];

  const listItemsHtml = articles
    .map(
      (a) => `<li style="margin-bottom:18px;padding-bottom:16px;border-bottom:1px solid #E5E7EB">
  <div style="font-size:12px;color:#087443;font-weight:600">${escapeHtml(a.category)} · ${escapeHtml(a.cropTag)} · ${escapeHtml(a.publishedAt)} · ${escapeHtml(a.readTime)}</div>
  <h2 style="font-size:20px;font-weight:700;margin:4px 0"><a href="${prefix}/blogs/${escapeHtml(a.slug)}" style="color:#202124;text-decoration:none">${escapeHtml(a.title)}</a></h2>
  <p style="margin:4px 0 0;color:#4B5563;font-size:14px">${escapeHtml(a.excerpt)}</p>
</li>`
    )
    .join('\n');

  return {
    routePath,
    title: `Riventa Seeds Blog — ${articles.length} Verified Indian Farming & Seed Guides`,
    description: `Explore ${articles.length} human-written, ICAR- and DA&FW-referenced Indian agriculture blogs covering Paddy, KrynoveX Hybrids, Maize, Sweet Corn, Vegetables, Fodder, Jowar, and Seed Quality.`,
    keywords:
      'Riventa Seeds blog, Indian farming guides, paddy cultivation blog India, hybrid maize agronomy, vegetable farming tips India, multi-cut fodder HCN safety, seed dealership India',
    ogImage: MEDIA_ASSETS.heroPaddyDawn,
    structuredData,
    isDirectory: true,
    bodyHtml: `<h1>Riventa Seeds Agricultural Blog &amp; Verified Agronomy Guides (${articles.length} Guides)</h1>
<p>Practical Indian farming guides across Paddy, Hybrid Maize, Sweet Corn, F1 Vegetables, Multi-Cut Fodder, Jowar, and Seed Quality—grounded in verified ICAR, PJTSAU, DA&amp;FW, IMD, and FAO references.</p>
<ul style="list-style:none;padding:0;margin-top:24px">${listItemsHtml}</ul>`,
  };
}

function buildCropManagementDetailConfig(
  guide: CropManagementGuide,
  siteUrl: string,
  basePath: string
): PageMetaConfig {
  const prefix = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  const guideUrl = `${siteUrl}/crop-management/${guide.slug}`;
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.seoTitle,
      description: guide.seoDescription,
      image: toAbsoluteUrl(siteUrl, guide.heroImage),
      inLanguage: 'en-IN',
      author: { '@type': 'Organization', name: 'Riventa Agronomy Desk' },
      publisher: { '@type': 'Organization', name: COMPANY_INFO.brandName, url: `${siteUrl}/` },
      citation: guide.references.map((r) => r.url),
      mainEntityOfPage: { '@type': 'WebPage', '@id': guideUrl },
    },
    ...(guide.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: guide.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ]
      : []),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Crop Management', item: `${siteUrl}/crop-management` },
        { '@type': 'ListItem', position: 3, name: guide.cropName, item: guideUrl },
      ],
    },
  ];

  const stagesHtml = guide.stages
    .map(
      (st) => `<section style="margin-top:24px">
  <h2>Stage ${st.stageNumber}: ${escapeHtml(st.title)} (${escapeHtml(st.timing)})</h2>
  <p>${escapeHtml(st.summary)}</p>
  <ul>${st.practices.map((pr) => `<li>${escapeHtml(pr)}</li>`).join('')}</ul>
  <p><strong>Critical Check:</strong> ${escapeHtml(st.criticalCheck)}</p>
</section>`
    )
    .join('\n');

  const faqsHtml =
    guide.faqs.length > 0
      ? `<section style="margin-top:28px">
  <h2>Frequently Asked Questions</h2>
  ${guide.faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}
</section>`
      : '';

  const refsHtml =
    guide.references.length > 0
      ? `<aside style="margin-top:28px">
  <h2>University &amp; Research References</h2>
  <ul>${guide.references
    .map(
      (r) =>
        `<li><a href="${escapeHtml(r.url)}" rel="noopener noreferrer">${escapeHtml(r.title)}</a> — ${escapeHtml(r.organization)}</li>`
    )
    .join('')}</ul>
</aside>`
      : '';

  return {
    routePath: `/crop-management/${guide.slug}`,
    title: guide.seoTitle,
    description: guide.seoDescription,
    keywords: guide.seoKeywords.join(', '),
    ogType: 'article',
    ogImage: guide.heroImage,
    structuredData,
    bodyHtml: `<nav aria-label="Breadcrumb"><a href="${prefix}/">Home</a> / <a href="${prefix}/crop-management">Crop Management</a> / ${escapeHtml(guide.cropName)}</nav>
<article>
  <h1>${escapeHtml(guide.cropName)} (${escapeHtml(guide.scientificName)}) — Complete Crop Management Guide</h1>
  <p>${escapeHtml(guide.tagline)} · Seasons: ${escapeHtml(guide.seasons)} · Duration: ${escapeHtml(guide.durationRange)}</p>
  ${stagesHtml}
  ${faqsHtml}
  ${refsHtml}
</article>`,
  };
}

function buildProductDetailConfig(
  product: Product,
  siteUrl: string,
  basePath: string
): PageMetaConfig {
  const prefix = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  const productUrl = `${siteUrl}/products/${product.categorySlug}/${product.slug}`;
  const productImage = toAbsoluteUrl(siteUrl, product.packImage || product.cropFallbackImage);
  const title = `${product.name}${product.code ? ` (${product.code})` : ''} — ${product.cropSubType} | Riventa Seeds`;
  const description = product.shortDescription || product.overview.slice(0, 155);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${product.name}${product.code ? ` (${product.code})` : ''}`,
      description,
      image: productImage,
      category: product.categoryName,
      brand: { '@type': 'Brand', name: COMPANY_INFO.brandName },
      url: productUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteUrl}/products` },
        {
          '@type': 'ListItem',
          position: 3,
          name: product.categoryName,
          item: `${siteUrl}/products/${product.categorySlug}`,
        },
        { '@type': 'ListItem', position: 4, name: product.name, item: productUrl },
      ],
    },
  ];

  return {
    routePath: `/products/${product.categorySlug}/${product.slug}`,
    title,
    description,
    keywords: `${product.name}, ${product.cropSubType}, ${product.categoryName}, Riventa Seeds, Indian hybrid seeds`,
    ogImage: product.packImage || product.cropFallbackImage,
    structuredData,
    bodyHtml: `<nav aria-label="Breadcrumb"><a href="${prefix}/">Home</a> / <a href="${prefix}/products">Products</a> / <a href="${prefix}/products/${escapeHtml(product.categorySlug)}">${escapeHtml(product.categoryName)}</a> / ${escapeHtml(product.name)}</nav>
<article>
  <h1>${escapeHtml(product.name)}${product.code ? ` (${escapeHtml(product.code)})` : ''} — ${escapeHtml(product.cropSubType)}</h1>
  <p>${escapeHtml(product.overview)}</p>
  <h2>Key Features</h2>
  <ul>${product.keyFeatures.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
  <h2>Agronomic Traits</h2>
  <ul>${product.agronomicTraits.map((t) => `<li><strong>${escapeHtml(t.label)}:</strong> ${escapeHtml(t.value)}</li>`).join('')}</ul>
</article>`,
  };
}

function buildCategoryConfig(
  category: CropCategory,
  siteUrl: string,
  basePath: string
): PageMetaConfig {
  const prefix = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  const catProducts = PRODUCTS.filter((p) => p.categorySlug === category.slug);
  return {
    routePath: `/products/${category.slug}`,
    title: `${category.name} Seeds — Verified Varieties | Riventa Seeds`,
    description: category.description,
    ogImage: category.heroImage,
    isDirectory: true,
    bodyHtml: `<nav aria-label="Breadcrumb"><a href="${prefix}/">Home</a> / <a href="${prefix}/products">Products</a> / ${escapeHtml(category.name)}</nav>
<h1>${escapeHtml(category.name)} — ${escapeHtml(category.tagline)}</h1>
<p>${escapeHtml(category.description)}</p>
<ul>${catProducts
  .map(
    (p) =>
      `<li><a href="${prefix}/products/${escapeHtml(p.categorySlug)}/${escapeHtml(p.slug)}">${escapeHtml(p.name)}${p.code ? ` (${escapeHtml(p.code)})` : ''}</a> — ${escapeHtml(p.shortDescription)}</li>`
  )
  .join('')}</ul>`,
  };
}

function writeRouteHtml(distDir: string, routePath: string, html: string, isDirectory?: boolean): void {
  if (routePath === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
    return;
  }
  const cleanRel = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const outPath = isDirectory
    ? path.join(distDir, cleanRel, 'index.html')
    : path.join(distDir, `${cleanRel}.html`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf-8');
}

export function generateStaticSeoArtifacts(options: {
  distDir: string;
  publicDir?: string;
  siteUrl?: string;
  basePath?: string;
  articles?: KnowledgeArticle[];
}): { prerenderedCount: number; sitemapUrlCount: number } {
  const { distDir, publicDir } = options;
  const siteUrl = normalizeSiteUrl(options.siteUrl);
  const basePath = options.basePath || '/';
  const articles = options.articles || INITIAL_ARTICLES;

  // 1. Write valid XML sitemap, sitemap index, and robots.txt
  const sitemapXml = buildSitemapXml(siteUrl, articles);
  const sitemapIndexXml = buildSitemapIndexXml(siteUrl);
  const robotsTxt = buildRobotsTxt(siteUrl);

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap_index.xml'), sitemapIndexXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // Keep public/sitemap.xml fresh with canonical production URL for repository & dev server consistency
  if (publicDir && fs.existsSync(publicDir)) {
    const canonicalSitemap = buildSitemapXml(undefined, articles);
    const canonicalIndex = buildSitemapIndexXml();
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), canonicalSitemap, 'utf-8');
    fs.writeFileSync(path.join(publicDir, 'sitemap_index.xml'), canonicalIndex, 'utf-8');
  }

  // 2. Read raw built Vite index.html template BEFORE modifying it
  const indexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    return { prerenderedCount: 0, sitemapUrlCount: (sitemapXml.match(/<url>/g) || []).length };
  }
  const rawTemplate = fs.readFileSync(indexPath, 'utf-8');

  // Save clean SPA fallback 404.html (without misleading homepage canonical)
  const clean404 = rawTemplate.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, '');
  fs.writeFileSync(path.join(distDir, '404.html'), clean404, 'utf-8');

  const prefix = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  const pages: PageMetaConfig[] = [];

  // Homepage
  pages.push({
    routePath: '/',
    title: 'Riventa Seeds | Better Seeds. Better Tomorrow.',
    description:
      'Official website of Riventa Seeds, Hyderabad. Research-backed Improved Paddy, KrynoveX Hybrid Paddy, Hybrid Maize, F1 Vegetables, Sweet Corn, Jowar, Cotton, and Multi-Cut Fodder seeds for Indian agriculture.',
    ogImage: MEDIA_ASSETS.heroPaddyDawn,
    bodyHtml: `<h1>${escapeHtml(COMPANY_INFO.brandName)} — ${escapeHtml(COMPANY_INFO.tagline)}</h1>
<p>${escapeHtml(COMPANY_INFO.vision)}</p>
<p>${escapeHtml(COMPANY_INFO.mission)}</p>
<h2>Explore Our Seed Portfolio</h2>
<ul>${CROP_CATEGORIES.map((c) => `<li><a href="${prefix}/products/${escapeHtml(c.slug)}">${escapeHtml(c.name)}</a> — ${escapeHtml(c.tagline)}</li>`).join('')}</ul>
<h2>Land-to-Harvest Crop Management Practices</h2>
<ul>${CROP_MANAGEMENT_GUIDES.map((g) => `<li><a href="${prefix}/crop-management/${escapeHtml(g.slug)}">${escapeHtml(g.cropName)} Cultivation Guide</a></li>`).join('')}</ul>
<h2>Latest Agronomy Blogs</h2>
<ul>${articles.slice(0, 20).map((a) => `<li><a href="${prefix}/blogs/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a></li>`).join('')}</ul>
<p><a href="${prefix}/blogs">Browse all ${articles.length} verified farming blogs →</a></p>`,
  });

  // Core static pages
  pages.push(
    {
      routePath: '/products',
      title: 'Seed Portfolio — 48 Verified Paddy, Maize, Vegetable & Fodder Varieties | Riventa Seeds',
      description:
        'Explore Riventa Seeds complete portfolio of Improved Paddy, KrynoveX Hybrid Paddy, Hybrid Maize, Sweet Corn, F1 Vegetables, Multi-Cut Fodder, Jowar, and Cotton varieties.',
      ogImage: MEDIA_ASSETS.cropMaize,
      isDirectory: true,
      bodyHtml: `<h1>Riventa Seeds Product Portfolio (${PRODUCTS.length} Varieties)</h1>
<ul>${CROP_CATEGORIES.map((c) => `<li><a href="${prefix}/products/${escapeHtml(c.slug)}">${escapeHtml(c.name)}</a> — ${escapeHtml(c.description)}</li>`).join('')}</ul>`,
    },
    {
      routePath: '/crop-management',
      title: 'Crop Management Practices — Land Preparation to Harvest | Riventa Seeds',
      description:
        'Scientific, university-referenced Land Preparation to Harvest crop management guides across 19 Indian field and vegetable crops.',
      ogImage: MEDIA_ASSETS.researchTrials,
      isDirectory: true,
      bodyHtml: `<h1>Complete Crop Management Practices (Land Preparation to Harvest)</h1>
<ul>${CROP_MANAGEMENT_GUIDES.map((g) => `<li><a href="${prefix}/crop-management/${escapeHtml(g.slug)}">${escapeHtml(g.cropName)} (${escapeHtml(g.scientificName)})</a> — ${escapeHtml(g.tagline)}</li>`).join('')}</ul>`,
    },
    {
      routePath: '/about',
      title: 'Company & Founder | Riventa Seeds',
      description: `Learn about Riventa Seeds in Hyderabad, Telangana—founded by ${LEADERSHIP_INFO.founder.honorificName} to deliver research-backed seeds for Indian agriculture.`,
      ogImage: MEDIA_ASSETS.heroPaddyDawn,
      bodyHtml: `<h1>About ${escapeHtml(COMPANY_INFO.brandName)}</h1>
<p>${escapeHtml(COMPANY_INFO.vision)}</p>
<p>${escapeHtml(COMPANY_INFO.mission)}</p>
<h2>Leadership</h2>
<p><strong>${escapeHtml(LEADERSHIP_INFO.founder.honorificName)}</strong> — ${escapeHtml(LEADERSHIP_INFO.founder.role)}</p>
${LEADERSHIP_INFO.founder.bioParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`,
    },
    {
      routePath: '/leadership',
      title: `Founder & Leadership — ${LEADERSHIP_INFO.founder.name} | Riventa Seeds`,
      description: `Meet ${LEADERSHIP_INFO.founder.honorificName}, Founder & CEO of Riventa Seeds, and explore our corporate governance and leadership principles.`,
      ogImage: MEDIA_ASSETS.founderPortrait,
      bodyHtml: `<h1>Founder &amp; Leadership — ${escapeHtml(LEADERSHIP_INFO.founder.honorificName)}</h1>
<p>${escapeHtml(LEADERSHIP_INFO.founder.role)} · ${escapeHtml(LEADERSHIP_INFO.founder.organization)}</p>
<blockquote>${escapeHtml(LEADERSHIP_INFO.founder.quote)}</blockquote>
${LEADERSHIP_INFO.founder.bioParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`,
    },
    {
      routePath: '/research-and-development',
      title: 'Research & Development | Riventa Seeds',
      description:
        'Multi-season breeding, regional agro-climatic trials, biotic and abiotic stress screening, and collaborative agronomy at Riventa Seeds.',
      ogImage: MEDIA_ASSETS.researchTrials,
      bodyHtml: `<h1>Research &amp; Development at Riventa Seeds</h1>
<ul>${COMPANY_INFO.researchFocus.map((r) => `<li><strong>${escapeHtml(r.title)}:</strong> ${escapeHtml(r.detail)}</li>`).join('')}</ul>`,
    },
    {
      routePath: '/krynovex-seed-technology',
      title: 'KrynoveX Next-Gen Hybrid Seed Technology | Riventa Seeds',
      description: COMPANY_INFO.krynovex.summary,
      ogImage: MEDIA_ASSETS.seedLab,
      bodyHtml: `<h1>${escapeHtml(COMPANY_INFO.krynovex.name)} — ${escapeHtml(COMPANY_INFO.krynovex.descriptor)}</h1>
<p>${escapeHtml(COMPANY_INFO.krynovex.summary)}</p>`,
    },
    {
      routePath: '/crop-calendar',
      title: 'Indian Kharif & Rabi Crop Sowing Calendar | Riventa Seeds',
      description:
        'Season-by-season Indian sowing calendar for Paddy, Maize, Sweet Corn, Vegetables, Fodder, Jowar, and Cotton varieties.',
      ogImage: MEDIA_ASSETS.heroPaddyDawn,
      bodyHtml: `<h1>Indian Kharif &amp; Rabi Crop Sowing Calendar</h1>
<p>Match crop maturity windows, sowing dates, and Riventa hybrid seed varieties across Kharif, Rabi, and Summer cropping zones.</p>`,
    },
    {
      routePath: '/seed-guide',
      title: 'Regional Seed Selection Guide for Indian Farmers | Riventa Seeds',
      description:
        'Find the right Riventa Paddy, Maize, Vegetable, Fodder, or Jowar seed variety matched to your crop duration, season, and field conditions.',
      ogImage: MEDIA_ASSETS.farmerPortrait,
      bodyHtml: `<h1>Regional Seed Selection Guide</h1>
<p>Interactive variety selection guide for Indian farmers across Kharif and Rabi agro-climatic regions.</p>`,
    },
    {
      routePath: '/dealership',
      title: 'Become an Authorized Riventa Seeds Dealer & Distributor',
      description:
        'Partner with Riventa Seeds as an authorized agri-input dealer or regional seed distributor across India.',
      ogImage: MEDIA_ASSETS.cropMaize,
      bodyHtml: `<h1>Authorized Dealership &amp; Distribution Partnership</h1>
<p>Partner with Riventa Seeds from Hyderabad, Telangana to supply high-germination Improved Paddy, KrynoveX Hybrid Paddy, Maize, Vegetables, Fodder, and Jowar seeds.</p>`,
    },
    {
      routePath: '/farmer-support',
      title: 'Farmer Support & Agronomy Advisory Desk | Riventa Seeds',
      description:
        'Direct agronomy guidance, seed selection assistance, and seasonal field support from the Riventa Seeds Hyderabad desk.',
      ogImage: MEDIA_ASSETS.farmerPortrait,
      bodyHtml: `<h1>Farmer Support &amp; Agronomy Desk</h1>
<p>Reach Riventa Seeds at ${escapeHtml(COMPANY_INFO.phone)} or ${escapeHtml(COMPANY_INFO.emails.support)} for crop-specific variety guidance and field advisory.</p>`,
    },
    {
      routePath: '/gallery',
      title: 'Field Trials, Crop Harvests & Seed Portfolio Gallery | Riventa Seeds',
      description:
        'Visual archive of Riventa Seeds product packs, Indian paddy and maize fields, vegetable harvests, and research trials.',
      ogImage: MEDIA_ASSETS.cropVegetables,
      bodyHtml: `<h1>Riventa Seeds Gallery</h1>
<p>Explore our seed packs, field crop trials, and harvest photography.</p>`,
    },
    {
      routePath: '/careers',
      title: 'Careers at Riventa Seeds | Agricultural & Seed Science Jobs in India',
      description:
        'Explore careers in agronomy, seed research, field sales, quality assurance, and operations at Riventa Seeds, Hyderabad.',
      ogImage: MEDIA_ASSETS.researchTrials,
      bodyHtml: `<h1>Careers at Riventa Seeds</h1>
<p>Join our Hyderabad headquarters and regional field teams serving Indian agriculture.</p>`,
    },
    {
      routePath: '/contact',
      title: 'Contact Riventa Seeds | Hyderabad Corporate Office & Farmer Desk',
      description: `Contact Riventa Seeds at ${COMPANY_INFO.address.full}, phone ${COMPANY_INFO.phone}, or ${COMPANY_INFO.emails.support}.`,
      ogImage: MEDIA_ASSETS.heroPaddyDawn,
      bodyHtml: `<h1>Contact Riventa Seeds</h1>
<p>${escapeHtml(COMPANY_INFO.address.full)}</p>
<p>Phone: ${escapeHtml(COMPANY_INFO.phone)} · Support: ${escapeHtml(COMPANY_INFO.emails.support)} · HR: ${escapeHtml(COMPANY_INFO.emails.hr)}</p>`,
    }
  );

  // Blogs index & Knowledge Centre index
  pages.push(buildBlogsIndexPageConfig(articles, siteUrl, basePath, '/blogs'));
  pages.push(buildBlogsIndexPageConfig(articles, siteUrl, basePath, '/knowledge-centre'));

  // All category pages
  for (const cat of CROP_CATEGORIES) {
    pages.push(buildCategoryConfig(cat, siteUrl, basePath));
  }

  // All product detail pages
  for (const product of PRODUCTS) {
    pages.push(buildProductDetailConfig(product, siteUrl, basePath));
  }

  // All crop management detail pages
  for (const guide of CROP_MANAGEMENT_GUIDES) {
    pages.push(buildCropManagementDetailConfig(guide, siteUrl, basePath));
  }

  // All blog detail pages
  for (const article of articles) {
    pages.push(buildBlogDetailPageConfig(article, articles, siteUrl, basePath));
  }

  for (const page of pages) {
    const html = applySeoToTemplate(rawTemplate, siteUrl, basePath, page);
    writeRouteHtml(distDir, page.routePath, html, page.isDirectory);
  }

  return {
    prerenderedCount: pages.length,
    sitemapUrlCount: (sitemapXml.match(/<url>/g) || []).length,
  };
}
