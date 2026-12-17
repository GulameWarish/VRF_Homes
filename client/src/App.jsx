import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation, Outlet, Link } from 'react-router-dom';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CookieConsentBanner from './components/common/CookieConsentBanner';
import HomePage from './pages/HomePage';

// Lazy-loaded routes for optimal mobile Core Web Vitals
const QuoteModal = lazy(() => import('./components/modals/QuoteModal'));
const LiveSearchModal = lazy(() => import('./components/modals/LiveSearchModal'));
const CommercialCatalogPage = lazy(() => import('./pages/CommercialCatalogPage'));
const CommercialDetailPage = lazy(() => import('./pages/CommercialDetailPage'));
const ResidentialCatalogPage = lazy(() => import('./pages/ResidentialCatalogPage'));
const ResidentialDetailPage = lazy(() => import('./pages/ResidentialDetailPage'));
const ProductsCatalogPage = lazy(() => import('./pages/ProductsCatalogPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));
const InsightDetailPage = lazy(() => import('./pages/InsightDetailPage'));
const QuotePage = lazy(() => import('./pages/QuotePage'));
const SearchResultsPage = lazy(() => import('./pages/SearchResultsPage'));
const LocationsHubPage = lazy(() => import('./pages/LocationsHubPage'));
const CityLocationPage = lazy(() => import('./pages/CityLocationPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const AboutPage = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.TermsPage })));
const SitemapPage = lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.SitemapPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-white text-sm text-[#5B6475]">
      Loading...
    </div>
  );
}

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101B32] overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <CookieConsentBanner />
    </div>
  );
}

function NotFoundPage({ onOpenQuote }) {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center text-center px-4 py-20 bg-white">
      <span className="font-serif text-6xl text-[#0865E8] mb-3">404</span>
      <h1 className="font-serif text-3xl sm:text-4xl text-[#101B32] mb-3">Page Not Found</h1>
      <p className="text-sm sm:text-base text-[#5B6475] max-w-md mb-8">
        The HVAC specification or page you are looking for has moved or is unavailable.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          to="/"
          className="px-6 py-3 bg-[#0865E8] hover:bg-[#0652BF] text-white text-sm font-medium rounded-md transition-colors"
        >
          Return to Homepage
        </Link>
        <button
          type="button"
          onClick={() => onOpenQuote()}
          className="px-6 py-3 border border-[#101B32] text-[#101B32] hover:bg-[#101B32] hover:text-white text-sm font-medium rounded-md transition-colors"
        >
          Request a Quote
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteInitialData, setQuoteInitialData] = useState({});
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleOpenQuote = (initialData = {}) => {
    setQuoteInitialData(initialData);
    setIsQuoteOpen(true);
  };

  const handleCloseQuote = () => {
    setIsQuoteOpen(false);
    setQuoteInitialData({});
  };

  const handleCloseSearch = () => setIsSearchOpen(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<ProductsCatalogPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/products" element={<ProductsCatalogPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/products/:slug" element={<ProductDetailPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/features" element={<FeaturesPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/blogs" element={<InsightsPage />} />
          <Route path="/blogs/:slug" element={<InsightDetailPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightDetailPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/request-a-quote" element={<QuotePage />} />
          <Route path="/search" element={<SearchResultsPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/commercial" element={<CommercialCatalogPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/commercial/:slug" element={<CommercialDetailPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/residential" element={<ResidentialCatalogPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/residential/:slug" element={<ResidentialDetailPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/services" element={<ServicesPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/services/:slug" element={<ServiceDetailPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/about" element={<AboutPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/contact" element={<ContactPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/locations" element={<LocationsHubPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/locations/:citySlug" element={<CityLocationPage onOpenQuote={handleOpenQuote} />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="*" element={<NotFoundPage onOpenQuote={handleOpenQuote} />} />
        </Route>
      </Routes>

      <Suspense fallback={null}>
        {isQuoteOpen && (
          <QuoteModal
            isOpen={isQuoteOpen}
            onClose={handleCloseQuote}
            initialData={quoteInitialData}
          />
        )}
        {isSearchOpen && (
          <LiveSearchModal
            isOpen={isSearchOpen}
            onClose={handleCloseSearch}
          />
        )}
      </Suspense>
    </>
  );
}
