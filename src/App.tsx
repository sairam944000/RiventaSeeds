import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ResearchPage } from './pages/ResearchPage';
import { FarmerSupportPage } from './pages/FarmerSupportPage';
import { DealershipPage } from './pages/DealershipPage';
import { GalleryPage } from './pages/GalleryPage';
import { CareersPage } from './pages/CareersPage';
import { KnowledgeCentrePage } from './pages/KnowledgeCentrePage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { CropCalendarPage } from './pages/CropCalendarPage';
import { KrynovexPage } from './pages/KrynovexPage';
import { RegionalGuidePage } from './pages/RegionalGuidePage';
import { CropManagementPage } from './pages/CropManagementPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { getRouterBasename, shouldUseHashRouter } from './utils/assetUrl';

export default function App() {
  const useHash = shouldUseHashRouter();
  const basename = getRouterBasename();

  const content = (
    <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/leadership" element={<LeadershipPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:categorySlug" element={<ProductsPage />} />
          <Route path="/products/:categorySlug/:productSlug" element={<ProductDetailPage />} />
          <Route path="/research-and-development" element={<ResearchPage />} />
          <Route path="/krynovex-seed-technology" element={<KrynovexPage />} />
          <Route path="/crop-calendar" element={<CropCalendarPage />} />
          <Route path="/crop-management" element={<CropManagementPage />} />
          <Route path="/crop-management/:cropSlug" element={<CropManagementPage />} />
          <Route path="/seed-guide" element={<RegionalGuidePage />} />
          <Route path="/farmer-support" element={<FarmerSupportPage />} />
          <Route path="/dealership" element={<DealershipPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/blogs" element={<KnowledgeCentrePage />} />
          <Route path="/blogs/:slug" element={<ArticleDetailPage />} />
          <Route path="/knowledge-centre" element={<KnowledgeCentrePage />} />
          <Route path="/knowledge-centre/:slug" element={<ArticleDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );

  if (useHash) {
    return <HashRouter>{content}</HashRouter>;
  }

  return <BrowserRouter basename={basename || undefined}>{content}</BrowserRouter>;
}
