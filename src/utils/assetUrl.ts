/**
 * Resolves root-relative public & src asset paths and router basename
 * using Vite's configured BASE_URL so pages, images, and PDFs work reliably
 * on root domains (www.riventaseeds.com, Cloud Run, localhost) AND subpath
 * static deployments (GitHub Pages project URLs like /RiventaSeeds/).
 */
function getConfiguredBaseUrl(): string {
  const base = import.meta.env?.BASE_URL || '/';
  if (base === './' || base === '.') {
    return './';
  }
  const withLeading = base.startsWith('/') ? base : `/${base}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function isStaticSubpathHost(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hostname.endsWith('github.io') ||
    window.location.protocol === 'file:'
  );
}

export function shouldUseHashRouter(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.protocol === 'file:') return true;
  const base = getConfiguredBaseUrl();
  // Only fall back to HashRouter on github.io when built without a subpath BASE_URL
  // (for example, a manual upload of a root/relative build onto a subpath).
  if (window.location.hostname.endsWith('github.io') && base === './') {
    return true;
  }
  return false;
}

export function getRouterBasename(): string {
  const base = getConfiguredBaseUrl();
  if (base === './' || base === '/') {
    if (
      typeof window !== 'undefined' &&
      window.location.hostname.endsWith('github.io')
    ) {
      const firstSegment = window.location.pathname.split('/').filter(Boolean)[0];
      if (firstSegment && !firstSegment.includes('.')) {
        return `/${firstSegment}`;
      }
    }
    return '';
  }
  return base.replace(/\/+$/, '');
}

export function getAppBasePath(): string {
  const base = getConfiguredBaseUrl();
  if (base !== './') {
    return base;
  }
  if (typeof window === 'undefined') return '/';
  const pathname = window.location.pathname;
  if (pathname.endsWith('/')) {
    return pathname;
  }
  const strippedFile = pathname.replace(/\/[^/]*\.[^/]*$/, '/');
  return strippedFile.endsWith('/') ? strippedFile : `${strippedFile}/`;
}

export function resolveAssetUrl(url: string | null | undefined): string {
  if (!url) return '';
  if (/^(https?:|data:|blob:|mailto:|tel:|#)/i.test(url)) {
    return url;
  }
  const clean = url.replace(/^\/+/, '');
  const base = getAppBasePath();
  return `${base}${clean}`;
}
