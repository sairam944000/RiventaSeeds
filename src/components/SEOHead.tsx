import { useEffect } from 'react';
import { MEDIA_ASSETS } from '../data/company';
import { CANONICAL_SITE_URL } from '../utils/sitemap';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  publishedTime?: string;
  author?: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(attrName: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${CANONICAL_SITE_URL}${clean}`;
}

export function SEOHead({
  title,
  description,
  canonicalPath,
  keywords,
  ogType = 'website',
  ogImage = MEDIA_ASSETS.heroPaddyDawn,
  publishedTime,
  author,
  structuredData,
}: SEOHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes('Riventa Seeds') ? title : `${title} | Riventa Seeds`;
    document.title = fullTitle;

    setMetaTag('name', 'description', description);
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }
    setMetaTag('name', 'robots', 'index, follow, max-image-preview:large');

    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:site_name', 'Riventa Seeds');
    setMetaTag('property', 'og:locale', 'en_IN');

    const absoluteImage = toAbsoluteUrl(ogImage);
    setMetaTag('property', 'og:image', absoluteImage);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', absoluteImage);

    if (ogType === 'article' && publishedTime) {
      setMetaTag('property', 'article:published_time', publishedTime);
    }
    if (author) {
      setMetaTag('name', 'author', author);
    }

    const pathPart = canonicalPath ?? window.location.pathname;
    const isCustomOrProductionDomain =
      window.location.hostname === 'www.riventaseeds.com' ||
      window.location.hostname === 'riventaseeds.com';
    const canonicalOrigin = isCustomOrProductionDomain
      ? CANONICAL_SITE_URL
      : window.location.hostname.endsWith('github.io')
      ? CANONICAL_SITE_URL
      : window.location.origin;
    const canonicalUrl = `${canonicalOrigin}${pathPart.startsWith('/') ? pathPart : `/${pathPart}`}`;

    setMetaTag('property', 'og:url', canonicalUrl);

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    const existingScript = document.getElementById('riventa-dynamic-jsonld');
    if (existingScript) {
      existingScript.remove();
    }
    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'riventa-dynamic-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.getElementById('riventa-dynamic-jsonld');
      if (s) s.remove();
    };
  }, [title, description, canonicalPath, keywords, ogType, ogImage, publishedTime, author, structuredData]);

  return null;
}
