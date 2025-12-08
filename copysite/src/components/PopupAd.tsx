import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const VISIT_COUNT_KEY = 'proxyearth_visit_count';
const POPUP_AD_ENABLED = false;

export default function PopupAd() {
  const [isVisible, setIsVisible] = useState(false);

  if (!POPUP_AD_ENABLED) {
    return null;
  }

  useEffect(() => {
    const visitCount = parseInt(localStorage.getItem(VISIT_COUNT_KEY) || '0', 10);
    console.log('Current visit count:', visitCount);

    const newVisitCount = visitCount + 1;
    localStorage.setItem(VISIT_COUNT_KEY, newVisitCount.toString());
    console.log('New visit count:', newVisitCount);

    if (newVisitCount > 1) {
      console.log('Popup ad will show in 2 seconds...');
      const timer = setTimeout(() => {
        console.log('Showing popup ad');
        setIsVisible(true);
      }, 2000);

      return () => clearTimeout(timer);
    } else {
      console.log('First visit - no ad will be shown');
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleImageClick = () => {
    window.open('https://webcam360.org', '_blank');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] transition-opacity duration-300"
        onClick={handleClose}
      />

      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[10000] w-[90%] max-w-md animate-fadeIn">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="relative">
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 z-10 bg-white/90 hover:bg-white rounded-full p-2 transition-all duration-200 shadow-lg hover:shadow-xl group"
              aria-label="Close advertisement"
            >
              <X className="w-5 h-5 text-gray-700 group-hover:text-gray-900 transition-colors" />
            </button>

            <div className="p-6 pb-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                New Collaboration Update
              </h2>
              <p className="text-gray-600 text-base mb-4">
                Proxy Earth presents the new webcam360.org
              </p>
            </div>

            <div className="px-6 pb-6">
              <button
                onClick={handleImageClick}
                className="w-full rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-blue-500/50"
              >
                <img
                  src="/popup-ads.png"
                  alt="webcam360.org - New collaboration"
                  className="w-full h-auto"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
