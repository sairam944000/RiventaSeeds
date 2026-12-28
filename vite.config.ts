import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import { buildSitemapXml, CANONICAL_SITE_URL } from './src/utils/sitemap.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

function resolveBasePath(): string {
  const raw = process.env.VITE_BASE_PATH;
  if (raw === undefined) {
    return '/';
  }
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withLeading =
    trimmed.startsWith('/') || trimmed.startsWith('./') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export default defineConfig(() => {
  const base = resolveBasePath();

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds,
      // and writes GitHub Pages static fallback (.nojekyll, 404.html) & XML sitemap files.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
          if (fs.existsSync(distDir)) {
            // Ensure GitHub Pages does not ignore dotfiles or run Jekyll
            fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
            // Generate valid static XML sitemap so static hosts never return HTML
            const sitemapXml = buildSitemapXml(process.env.SITE_URL || CANONICAL_SITE_URL);
            fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
            const publicDir = path.resolve(rootDir, 'public');
            if (fs.existsSync(publicDir)) {
              fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
            }
            const indexPath = path.join(distDir, 'index.html');
            if (fs.existsSync(indexPath)) {
              fs.copyFileSync(indexPath, path.join(distDir, '404.html'));
            }
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
