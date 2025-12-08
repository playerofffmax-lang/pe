import { useState } from 'react';
import { MapPin, ExternalLink, RotateCw, ChevronDown, ChevronUp, FileJson, Send } from 'lucide-react';
import { useDraggablePanel } from '../hooks/useDraggablePanel';
import { Link } from 'react-router-dom';

interface ResultsPanelProps {
  data: any;
  aadhaarData?: any;
  locationName: string;
  onViewGoogleMaps: () => void;
  onTrackAnother: () => void;
  isFallback?: boolean;
  fallbackMapUrl?: string;
}

export default function ResultsPanel({ data, aadhaarData, locationName, onViewGoogleMaps, onTrackAnother, isFallback = false, fallbackMapUrl }: ResultsPanelProps) {
  const [showFullResponse, setShowFullResponse] = useState(false);
  const [showMobileResponse, setShowMobileResponse] = useState(false);
  const [showAadhaarResponse, setShowAadhaarResponse] = useState(false);
  const [showFallbackResponse, setShowFallbackResponse] = useState(false);
  const { position, setPosition, isDragging, translateY, handlers } = useDraggablePanel();


  const getFallbackDisplayFields = () => {
    if (!isFallback || !data.sources) return [];

    const calltracer = data.sources.calltracer;
    const eyecon = data.sources.eyecon;

    const fields = [];

    if (eyecon?.eyecon?.name_info) {
      fields.push({ label: 'Name', value: eyecon.eyecon.name_info });
    }

    if (calltracer?.owner_name) {
      fields.push({ label: 'Owner Name', value: calltracer.owner_name });
    }

    if (calltracer?.number) {
      fields.push({ label: 'Phone Number', value: calltracer.number });
    }

    if (calltracer?.sim_card) {
      fields.push({ label: 'Carrier', value: calltracer.sim_card });
    }

    if (eyecon?.verify?.carrier) {
      fields.push({ label: 'Carrier Info', value: eyecon.verify.carrier });
    }

    if (calltracer?.connection) {
      fields.push({ label: 'Connection Type', value: calltracer.connection });
    }

    if (calltracer?.owner_address) {
      fields.push({ label: 'Address', value: calltracer.owner_address });
    }

    if (calltracer?.hometown) {
      fields.push({ label: 'Hometown', value: calltracer.hometown });
    }

    if (calltracer?.mobile_locations) {
      fields.push({ label: 'Mobile Locations', value: calltracer.mobile_locations });
    }

    if (calltracer?.tower_locations) {
      fields.push({ label: 'Tower Locations', value: calltracer.tower_locations });
    }

    if (calltracer?.language) {
      fields.push({ label: 'Language', value: calltracer.language });
    }

    if (calltracer?.country) {
      fields.push({ label: 'Country', value: calltracer.country });
    }

    if (eyecon?.verify?.location) {
      fields.push({ label: 'Location', value: eyecon.verify.location });
    }

    if (calltracer?.complaints) {
      fields.push({ label: 'Complaints', value: calltracer.complaints });
    }

    if (calltracer?.tracking_history && Array.isArray(calltracer.tracking_history)) {
      fields.push({ label: 'Tracking History', value: calltracer.tracking_history.join(' • ') });
    }

    if (eyecon?.verify?.international_format) {
      fields.push({ label: 'International Format', value: eyecon.verify.international_format });
    }

    if (eyecon?.verify?.timezones && Array.isArray(eyecon.verify.timezones)) {
      fields.push({ label: 'Timezone', value: eyecon.verify.timezones.join(', ') });
    }

    return fields;
  };

  const displayFields = isFallback ? getFallbackDisplayFields() : [
    { label: 'Location', value: locationName, icon: MapPin },
    ...(data.name ? [{ label: 'Name', value: data.name }] : []),
    ...(data.mobile ? [{ label: 'Mobile Number', value: data.mobile }] : []),
    ...(data.fname ? [{ label: 'Father\'s Name', value: data.fname }] : []),
    ...(data.alt ? [{ label: 'Alternate Number', value: data.alt }] : []),
    ...(data.circle ? [{ label: 'Circle', value: data.circle }] : []),
    ...(data.email ? [{ label: 'Email', value: data.email }] : []),
    ...(data.id ? [{ label: 'ID', value: data.id }] : []),
  ];

  const handleDragHandleClick = () => {
    if (position === 'minimized') {
      setPosition('half');
    } else if (position === 'half') {
      setPosition('full');
    } else {
      setPosition('minimized');
    }
  };

  // Calculate height based on position - panel grows from bottom
  const getPanelHeight = () => {
    if (position === 'minimized') return '20vh';
    if (position === 'half') return '55vh';
    return '95vh';
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[1000] bg-white rounded-t-3xl shadow-2xl flex flex-col"
      style={{
        height: isDragging ? `calc(100vh - ${translateY}px)` : getPanelHeight(),
        transition: isDragging ? 'none' : 'height 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        maxHeight: '95vh'
      }}
    >
      <div
        className="w-full py-4 px-6 cursor-grab active:cursor-grabbing flex flex-col items-center touch-none flex-shrink-0"
        {...handlers}
      >
        <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
        <button
          onClick={handleDragHandleClick}
          className="mt-2 text-xs text-gray-400 hover:text-gray-600 transition-colors"
        >
          {position === 'minimized' ? 'Swipe up for details' : position === 'half' ? 'Swipe up for more' : 'Swipe down to minimize'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-32 overscroll-contain min-h-0"
        style={{
          WebkitOverflowScrolling: 'touch'
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="w-8 h-8 text-red-500" />
          <h2 className={`text-2xl font-bold ${isFallback ? 'text-red-500' : 'text-blue-500'}`}>
            {isFallback ? 'Not Found - (But look at this fallback API data)' : 'Live Location Found'}
          </h2>
        </div>

        <div className="space-y-3 mb-6">
          {displayFields.map((field, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-4">
              <p className="text-sm text-gray-500 mb-1">{field.label}</p>
              <p className="text-base font-medium text-gray-900 break-words">{field.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3 mb-6">
          <button
            onClick={() => {
              if (isFallback && fallbackMapUrl) {
                window.open(fallbackMapUrl, '_blank');
              } else {
                onViewGoogleMaps();
              }
            }}
            className="w-full bg-blue-500 text-white py-4 rounded-2xl font-semibold hover:bg-blue-600 transition-all flex items-center justify-center gap-3 text-base shadow-lg"
          >
            <ExternalLink className="w-5 h-5" />
            View in Google Maps
          </button>

          <button
            onClick={onTrackAnother}
            className="w-full bg-red-500 text-white py-4 rounded-2xl font-semibold hover:bg-red-600 transition-all flex items-center justify-center gap-3 text-base shadow-lg"
          >
            <RotateCw className="w-5 h-5" />
            Track Another
          </button>

          <a
            href="https://t.me/proxyearthorg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full px-4 py-3 bg-[#0088cc] hover:bg-[#0077b5] text-white rounded-lg transition-colors font-medium shadow-lg shadow-blue-500/20"
          >
            <Send className="w-5 h-5 mr-2" />
            Join Our Telegram Channel
          </a>
        </div>

        <button
          onClick={() => setShowFullResponse(!showFullResponse)}
          className="w-full bg-gray-100 text-gray-700 py-4 rounded-2xl font-semibold hover:bg-gray-200 transition-all flex items-center justify-center gap-3 text-base mb-4"
        >
          <FileJson className="w-5 h-5" />
          <span>View Full API Responses</span>
          {showFullResponse ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </button>

        {showFullResponse && (
          <div className="space-y-4 mb-4">
            {!isFallback ? (
              <>
                <div>
                  <button
                    onClick={() => setShowMobileResponse(!showMobileResponse)}
                    className="w-full bg-blue-50 text-blue-700 py-3 px-4 rounded-xl font-semibold hover:bg-blue-100 transition-all flex items-center justify-between text-sm"
                  >
                    <span>Mobile Details API Response</span>
                    {showMobileResponse ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                  {showMobileResponse && (
                    <div className="mt-2">
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-xs overflow-x-auto">
                        {JSON.stringify(data, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>

                {aadhaarData && (
                  <div>
                    <button
                      onClick={() => setShowAadhaarResponse(!showAadhaarResponse)}
                      className="w-full bg-green-50 text-green-700 py-3 px-4 rounded-xl font-semibold hover:bg-green-100 transition-all flex items-center justify-between text-sm"
                    >
                      <span>Aadhaar Details API Response</span>
                      {showAadhaarResponse ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    {showAadhaarResponse && (
                      <div className="mt-2">
                        <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-xs overflow-x-auto">
                          {JSON.stringify(aadhaarData, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div>
                <button
                  onClick={() => setShowFallbackResponse(!showFallbackResponse)}
                  className="w-full bg-orange-50 text-orange-700 py-3 px-4 rounded-xl font-semibold hover:bg-orange-100 transition-all flex items-center justify-between text-sm"
                >
                  <span>Fallback API Response (Truecaller)</span>
                  {showFallbackResponse ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {showFallbackResponse && (
                  <div className="mt-2">
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-xs overflow-x-auto">
                      {JSON.stringify(data, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-sm font-bold text-gray-900 mb-4 text-center uppercase tracking-wide">Get More Free Services</h3>
          <div className="grid grid-cols-1 gap-3 mb-6">

            <a
              href="https://webcam360.org"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-gradient-to-r from-rose-50 to-rose-100 rounded-xl hover:from-rose-100 hover:to-rose-200 transition-all group border border-rose-200"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">📷</span>
                <span className="text-sm font-semibold text-rose-800">Live Camara Tracker</span>
              </div>
              <ExternalLink className="w-4 h-4 text-rose-500 group-hover:text-rose-700" />
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-gray-500">
            <Link to="/disclaimer" className="hover:text-gray-700 transition-colors">
              Disclaimer
            </Link>
            <span className="text-gray-300">•</span>
            <Link to="/privacy-policy" className="hover:text-gray-700 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-gray-300">•</span>
            <Link to="/terms-of-service" className="hover:text-gray-700 transition-colors">
              Terms of Service
            </Link>
            <span className="text-gray-300">•</span>
            <Link to="/data-removal" className="hover:text-gray-700 transition-colors">
              Data Removal
            </Link>
            <span className="text-gray-300">•</span>
            <Link to="/about" className="hover:text-gray-700 transition-colors">
              About Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
