import { useState } from 'react';
import { Navigation, Send } from 'lucide-react';
import DownloadButton from './DownloadButton';
import { useTurnstile } from '../hooks/useTurnstile';

interface SearchBoxProps {
  onSearch: (mobileNumber: string, captchaToken: string) => void;
  loading: boolean;
  hasResults: boolean;
}

export default function SearchBox({ onSearch, loading, hasResults }: SearchBoxProps) {
  const [mobileNumber, setMobileNumber] = useState('');
  const [error, setError] = useState('');
  const [isExpanded, setIsExpanded] = useState(true);
  const [captchaToken, setCaptchaToken] = useState('');
  const { containerRef, isReady, error: captchaError, reset } = useTurnstile((token) => {
    setCaptchaToken(token);
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleaned = mobileNumber.replace(/\D/g, '');

    if (!cleaned) {
      setError('Please enter a mobile number');
      return;
    }

    if (cleaned.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    if (!/^[6-9]/.test(cleaned)) {
      setError('Mobile number must start with 6, 7, 8, or 9');
      return;
    }

    if (!captchaToken) {
      setError('Please complete the captcha verification');
      return;
    }



    onSearch(cleaned, captchaToken);
    setIsExpanded(false);
    reset();
    setCaptchaToken('');
  };

  if (hasResults && !isExpanded) {
    return null;
  }

  return (
    <div className="absolute bottom-0 left-0 right-0 z-[1000] bg-white rounded-t-3xl shadow-2xl px-6 py-8">
      <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="tel"
            value={mobileNumber}
            onChange={(e) => {
              setMobileNumber(e.target.value);
              setError('');
            }}
            placeholder="Enter 10-digit mobile number"
            className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors text-lg bg-gray-50"
            maxLength={10}
            disabled={loading}
          />
          {error && (
            <p className="text-red-500 text-sm mt-2 px-2">{error}</p>
          )}
        </div>

        <div className="flex flex-col items-center">
          <div ref={containerRef} className="min-h-[65px]" />
          {captchaError && (
            <p className="text-red-500 text-sm mt-2 px-2">{captchaError}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-4 rounded-2xl font-semibold hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg text-base"
        >
          <Navigation className="w-5 h-5" />
          {loading ? 'Tracking...' : 'Track Location'}
        </button>

        <div className="mt-4 text-center">
          <a
            href="https://t.me/proxyearth1bot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            <Send className="w-4 h-4" />
            Try @proxyearth1bot Telegram Bot
          </a>
        </div>

        <DownloadButton />

        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <p className="text-xs text-blue-800">
            <strong>Note:</strong> This service only supports Indian mobile numbers (starting with 6, 7, 8, or 9).
          </p>
        </div>
      </form>
    </div>
  );
}
