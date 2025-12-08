import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'error-callback'?: () => void;
          'expired-callback'?: () => void;
          theme?: 'light' | 'dark' | 'auto';
          size?: 'normal' | 'compact' | 'flexible';
          appearance?: 'always' | 'execute' | 'interaction-only';
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
      getResponse: (widgetId: string) => string;
    };
  }
}

export function useTurnstile(onTokenReceived: (token: string) => void) {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const hasRenderedRef = useRef(false);
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey) {
      console.error('VITE_TURNSTILE_SITE_KEY not configured');
      setError('Captcha not configured');
      return;
    }

    if (hasRenderedRef.current) {
      return;
    }

    const checkTurnstile = setInterval(() => {
      if (window.turnstile && containerRef.current && !hasRenderedRef.current) {
        clearInterval(checkTurnstile);
        hasRenderedRef.current = true;

        try {
          widgetIdRef.current = window.turnstile.render(containerRef.current, {
            sitekey: siteKey,
            callback: (token: string) => {
              console.log('Turnstile token received');
              setError(null);
              onTokenReceived(token);
            },
            'error-callback': () => {
              console.error('Turnstile error callback triggered');
              setError('Captcha verification failed. Please try again.');
              onTokenReceived('');
            },
            'expired-callback': () => {
              console.warn('Turnstile token expired');
              setError('Captcha expired. Please verify again.');
              onTokenReceived('');
            },
            theme: 'light',
            size: 'normal',
            appearance: 'always',
          });
          console.log('Turnstile widget rendered:', widgetIdRef.current);
          setIsReady(true);
        } catch (err) {
          console.error('Turnstile render error:', err);
          setError('Failed to initialize captcha');
        }
      }
    }, 100);

    const timeout = setTimeout(() => {
      clearInterval(checkTurnstile);
      if (!hasRenderedRef.current) {
        console.error('Turnstile failed to load after 10 seconds');
        setError('Failed to load captcha. Please refresh the page.');
      }
    }, 10000);

    return () => {
      clearInterval(checkTurnstile);
      clearTimeout(timeout);
      if (widgetIdRef.current && window.turnstile && hasRenderedRef.current) {
        try {
          window.turnstile.remove(widgetIdRef.current);
          hasRenderedRef.current = false;
        } catch (err) {
          console.error('Turnstile cleanup error:', err);
        }
      }
    };
  }, [siteKey]);

  const reset = () => {
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
        setError(null);
        console.log('Turnstile widget reset');
      } catch (err) {
        console.error('Turnstile reset error:', err);
      }
    }
  };

  return { containerRef, isReady, error, reset };
}
