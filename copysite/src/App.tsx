import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadingSteps from './components/LoadingSteps';

// Lazy load all pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const DataRemoval = lazy(() => import('./pages/DataRemoval'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const Sitemap = lazy(() => import('./pages/Sitemap'));
const TelegramMap = lazy(() => import('./pages/TelegramMap'));

// Loading component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={
            <Suspense fallback={<LoadingSteps isLoading={true} />}>
              <Home />
            </Suspense>
          } />
          <Route path="/telegram-map" element={<TelegramMap />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/data-removal" element={<DataRemoval />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/sitemap" element={<Sitemap />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
