import { INITIAL_ARTICLES, type KnowledgeArticle } from '../data/articles.ts';
import { CANONICAL_SITE_URL } from '../data/company.ts';
import { CROP_CATEGORIES, PRODUCTS } from '../data/products.ts';
import { CROP_MANAGEMENT_GUIDES } from '../data/cropManagement.ts';

export { CANONICAL_SITE_URL };

interface SitemapEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  lastmod: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapXml(
  baseUrl: string = CANONICAL_SITE_URL,
  articles: KnowledgeArticle[] = INITIAL_ARTICLES
): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const today = new Date().toISOString().slice(0, 10);

  const staticEntries: SitemapEntry[] = [
    { path: '/', changefreq: 'weekly', priority: '1.0', lastmod: today },
    { path: '/products', changefreq: 'weekly', priority: '0.95', lastmod: today },
    { path: '/crop-management', changefreq: 'weekly', priority: '0.95', lastmod: today },
    { path: '/blogs', changefreq: 'daily', priority: '0.95', lastmod: today },
    { path: '/knowledge-centre', changefreq: 'weekly', priority: '0.85', lastmod: today },
    { path: '/crop-calendar', changefreq: 'monthly', priority: '0.9', lastmod: today },
    { path: '/krynovex-seed-technology', changefreq: 'monthly', priority: '0.9', lastmod: today },
    { path: '/seed-guide', changefreq: 'monthly', priority: '0.9', lastmod: today },
    { path: '/dealership', changefreq: 'monthly', priority: '0.85', lastmod: today },
    { path: '/farmer-support', changefreq: 'monthly', priority: '0.85', lastmod: today },
    { path: '/research-and-development', changefreq: 'monthly', priority: '0.85', lastmod: today },
    { path: '/about', changefreq: 'monthly', priority: '0.8', lastmod: today },
    { path: '/leadership', changefreq: 'monthly', priority: '0.8', lastmod: today },
    { path: '/gallery', changefreq: 'monthly', priority: '0.75', lastmod: today },
    { path: '/careers', changefreq: 'monthly', priority: '0.7', lastmod: today },
    { path: '/contact', changefreq: 'monthly', priority: '0.8', lastmod: today },
  ];

  const categoryEntries: SitemapEntry[] = CROP_CATEGORIES.map((c) => ({
    path: `/products/${c.slug}`,
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: today,
  }));

  const productEntries: SitemapEntry[] = PRODUCTS.map((p) => ({
    path: `/products/${p.categorySlug}/${p.slug}`,
    changefreq: 'monthly',
    priority: '0.85',
    lastmod: today,
  }));

  const cropManagementEntries: SitemapEntry[] = CROP_MANAGEMENT_GUIDES.map((g) => ({
    path: `/crop-management/${g.slug}`,
    changefreq: 'monthly',
    priority: '0.9',
    lastmod: today,
  }));

  const articleEntries: SitemapEntry[] = articles.map((a) => ({
    path: `/blogs/${a.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: /^\d{4}-\d{2}-\d{2}$/.test(a.publishedAt) ? a.publishedAt : today,
  }));

  const allEntries = [
    ...staticEntries,
    ...categoryEntries,
    ...cropManagementEntries,
    ...productEntries,
    ...articleEntries,
  ];

  const urlNodes = allEntries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(`${cleanBase}${entry.path}`)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;
}
