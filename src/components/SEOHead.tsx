import { useEffect } from 'react';
import { CANONICAL_SITE_URL, MEDIA_ASSETS } from '../data/company';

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

export function getActiveCanonicalOrigin(): string {
  if (typeof window === 'undefined') return CANONICAL_SITE_URL;
  const host = window.location.hostname;
  if (host === 'www.riventaseeds.com' || host === 'riventaseeds.com') {
    return CANONICAL_SITE_URL;
  }
  if (host.endsWith('.riventaseeds.com')) {
    return window.location.origin;
  }
  if (host.endsWith('github.io')) {
    const firstSeg = window.location.pathname.split('/').filter(Boolean)[0];
    return firstSeg ? `${window.location.origin}/${firstSeg}` : window.location.origin;
  }
  return window.location.origin;
}

function toAbsoluteUrl(pathOrUrl: string, origin: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin.replace(/\/+$/, '')}${clean}`;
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
    const canonicalOrigin = getActiveCanonicalOrigin();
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

    const absoluteImage = toAbsoluteUrl(ogImage, canonicalOrigin);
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
    const normalizedPath = pathPart === '/' ? '/' : pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
    const canonicalUrl = `${canonicalOrigin.replace(/\/+$/, '')}${normalizedPath}`;

    setMetaTag('property', 'og:url', canonicalUrl);

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    const sitemapLink = document.querySelector('link[rel="sitemap"]');
    if (sitemapLink) {
      sitemapLink.setAttribute('href', `${canonicalOrigin.replace(/\/+$/, '')}/sitemap.xml`);
    }

    const prerenderScript = document.getElementById('riventa-prerender-jsonld');
    if (prerenderScript) {
      prerenderScript.remove();
    }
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
