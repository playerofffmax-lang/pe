import { useState, useEffect, useRef, lazy, Suspense } from 'react';
// Lazy load MapView
const MapView = lazy(() => import('../components/MapView'));
import SearchBox from '../components/SearchBox';
import ResultsPanel from '../components/ResultsPanel';
import LoadingSteps from '../components/LoadingSteps';
import StatusCard from '../components/StatusCard';
import ErrorModal from '../components/ErrorModal';
import SupportButton from '../components/SupportButton';
import DeepSearchTerminal from '../components/DeepSearchTerminal';
import LiveAdBadge from '../components/LiveAdBadge';
import PopupAd from '../components/PopupAd';
import RateLimitPanel from '../components/RateLimitPanel';
import { searchMobile } from '../utils/api';
import { geocodeAddress, extractLocationFromResponse } from '../utils/geocoding';

import { useSEO } from '../hooks/useSEO';
import { seoData } from '../utils/seo';

export default function Home() {
  // Set SEO meta tags for home page
  useSEO(seoData.home);

  const [loading, setLoading] = useState(false);
  const [apiData, setApiData] = useState<any>(null);
  const [aadhaarData, setAadhaarData] = useState<any>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([20.5937, 78.9629]);
  const [mapZoom, setMapZoom] = useState(5);
  const [markerPosition, setMarkerPosition] = useState<[number, number] | undefined>();
  const [locationName, setLocationName] = useState('');
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [isFallbackData, setIsFallbackData] = useState(false);
  const [fallbackMapUrl, setFallbackMapUrl] = useState<string | undefined>();
  const [showDeepSearch, setShowDeepSearch] = useState(false);
  const [showRateLimit, setShowRateLimit] = useState(false);
  const searchStartTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      if (loading) {
        setShowDeepSearch(true);
      }
    }, 8000);

    return () => clearTimeout(timer);
  }, [loading]);

  const handleSearch = async (mobileNumber: string, captchaToken: string) => {
    // Rate limit check
    const MAX_SEARCHES = 10;
    const today = new Date().toDateString();

    // Get stored data
    const storedCount = parseInt(localStorage.getItem('searchCount') || '0', 10);
    const lastSearchDate = localStorage.getItem('lastSearchDate');

    let currentCount = storedCount;

    // Reset if it's a new day
    if (lastSearchDate !== today) {
      currentCount = 0;
      localStorage.setItem('searchCount', '0');
      localStorage.setItem('lastSearchDate', today);
    }

    if (currentCount >= MAX_SEARCHES) {
      setShowRateLimit(true);
      // Ensure other panels are hidden
      setShowResults(false);
      setApiData(null);
      return; // Stop execution
    }

    // Increment count only if we proceed
    localStorage.setItem('searchCount', (currentCount + 1).toString());
    localStorage.setItem('lastSearchDate', today);

    setLoading(true);
    setApiData(null);
    setAadhaarData(null);
    setMarkerPosition(undefined);
    setShowResults(false);
    setIsFallbackData(false);
    setFallbackMapUrl(undefined);
    setShowDeepSearch(false);
    setShowRateLimit(false); // Reset rate limit view if they somehow search again
    searchStartTimeRef.current = Date.now();

    try {
      const result = await searchMobile(mobileNumber, captchaToken);

      if (!result.mobileData && !result.fallbackData) {
        throw new Error('Number not found');
      }

      const usedFallback = result.usedFallback;
      const data = result.mobileData || result.fallbackData;

      setApiData(data);
      setIsFallbackData(usedFallback);

      if (result.aadhaarData) {
        setAadhaarData(result.aadhaarData);
      }

      if (usedFallback && result.fallbackData?.sources?.calltracer?.map_url) {
        setFallbackMapUrl(result.fallbackData.sources.calltracer.map_url);
        const mapUrlParams = new URL(result.fallbackData.sources.calltracer.map_url).searchParams;
        const query = mapUrlParams.get('query');
        if (query) {
          const [lat, lon] = query.split(',').map(Number);
          if (!isNaN(lat) && !isNaN(lon)) {
            const position: [number, number] = [lat, lon];
            setMapCenter(position);
            setMarkerPosition(position);
            setMapZoom(13);
            setLocationName(result.fallbackData.sources.calltracer.owner_address || 'India');
          }
        }
      }

      const location = usedFallback
        ? (result.fallbackData?.sources?.calltracer?.owner_address || 'India')
        : extractLocationFromResponse(data);
      setLocationName(location);

      if (usedFallback) {
        return;
      }

      const geocodeResult = await geocodeAddress(location);

      if (geocodeResult) {
        const position: [number, number] = [geocodeResult.lat, geocodeResult.lon];
        setMapCenter(position);
        setMarkerPosition(position);
        setMapZoom(13);
      } else {
        const fallbackParts = [];
        if (data.city) fallbackParts.push(data.city);
        if (data.circle) fallbackParts.push(data.circle);

        if (fallbackParts.length > 0) {
          const fallbackLocation = fallbackParts.join(', ') + ', India';
          const fallbackGeocode = await geocodeAddress(fallbackLocation);
          if (fallbackGeocode) {
            const position: [number, number] = [fallbackGeocode.lat, fallbackGeocode.lon];
            setMapCenter(position);
            setMarkerPosition(position);
            setMapZoom(11);
          }
        }
      }
    } catch (error: any) {
      console.error('Search error:', error);

      if (error.message && (error.message.includes("Rate limit") || error.message.includes("Daily limit"))) {
        setShowRateLimit(true);
        // Do not show error modal
      } else {
        setErrorTitle("Error");
        setErrorMessage(error.message || "An unexpected error occurred");
        setShowErrorModal(true);
      }
    } finally {
      setLoading(false);
      setShowDeepSearch(false);
      setTimeout(() => {
        setShowResults(true);
      }, 4000);
    }
  };

  const handleViewGoogleMaps = () => {
    if (locationName) {
      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationName)}`;
      window.open(googleMapsUrl, '_blank');
    }
  };

  const handleTrackAnother = () => {
    setApiData(null);
    setAadhaarData(null);
    setMarkerPosition(undefined);
    setMapCenter([20.5937, 78.9629]);
    setMapZoom(5);
    setLocationName('');
    setShowResults(false);
    setIsFallbackData(false);
    setFallbackMapUrl(undefined);
    setShowRateLimit(false);
  };

  const [errorTitle, setErrorTitle] = useState<string | undefined>();
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  return (
    <main className="relative w-full h-screen overflow-hidden bg-gray-100">
      <h1 className="sr-only">Proxy Earth - Free Mobile Number Location Finder and Phone Number Tracker</h1>
      <div className="absolute inset-0" role="region" aria-label="Interactive map showing mobile number location">
        <Suspense fallback={<div className="w-full h-full bg-[#e5e5e5]" />}>
          <MapView
            center={mapCenter}
            zoom={mapZoom}
            markerPosition={markerPosition}
            locationName={locationName}
          />
        </Suspense>
      </div>

      {apiData && !loading && showResults && <StatusCard isFallback={isFallbackData} />}

      {!apiData && !loading && !showRateLimit && (
        <SearchBox
          onSearch={handleSearch}
          loading={loading}
          hasResults={!!apiData}
        />
      )}

      {loading && !showDeepSearch && <LoadingSteps isLoading={true} />}

      {loading && showDeepSearch && <DeepSearchTerminal isActive={true} />}

      {apiData && !loading && showResults && !showRateLimit && (
        <ResultsPanel
          data={apiData}
          aadhaarData={aadhaarData}
          locationName={locationName}
          onViewGoogleMaps={handleViewGoogleMaps}
          onTrackAnother={handleTrackAnother}
          isFallback={isFallbackData}
          fallbackMapUrl={fallbackMapUrl}
        />
      )}

      {showRateLimit && <RateLimitPanel />}

      {!loading && !showResults && (
        <div className="absolute bottom-2 right-2 z-[1002] bg-white bg-opacity-90 px-3 py-1 rounded-lg text-xs text-gray-600">
          Map Data From OpenStreetMap
        </div>
      )}

      <LiveAdBadge />

      <SupportButton hideWhenInputFocused={isInputFocused} isLoading={loading} />

      <ErrorModal
        isOpen={showErrorModal}
        onClose={() => setShowErrorModal(false)}
        title={errorTitle}
        message={errorMessage}
      />

      <PopupAd />

      <noscript>
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>JavaScript Required</h2>
          <p>Proxy Earth mobile number location finder requires JavaScript to be enabled. Please enable JavaScript in your browser settings to use this application.</p>
        </div>
      </noscript>
    </main>
  );
}
