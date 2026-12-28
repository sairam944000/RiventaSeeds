/**
 * Resolves root-relative public & src asset paths so images and PDFs work
 * reliably both on root domains (Cloud Run, custom domains, localhost) and
 * subpath static deployments (such as GitHub Pages project URLs).
 */
export function isStaticSubpathHost(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hostname.endsWith('github.io') ||
    window.location.protocol === 'file:'
  );
}

export function getAppBasePath(): string {
  if (typeof window === 'undefined') return '/';
  if (!isStaticSubpathHost()) return '/';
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
  if (isStaticSubpathHost()) {
    return `${getAppBasePath()}${clean}`;
  }
  return url.startsWith('/') ? url : `/${clean}`;
}
