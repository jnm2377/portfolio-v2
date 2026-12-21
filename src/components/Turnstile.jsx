import { useEffect, useRef } from 'react';

let scriptPromise;

const loadTurnstile = () => {
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      if (window.turnstile) {
        window.turnstile.ready(() => {
          resolve(window.turnstile);
        });
        return;
      }

      const script = document.createElement('script');

      script.src =
        'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

      script.async = false;
      script.defer = false;

      script.onload = () => {
        window.turnstile.ready(() => {
          resolve(window.turnstile);
        });
      };

      script.onerror = () => {
        script.remove();
        reject(new Error('Failed to load Turnstile'));
      };

      document.head.appendChild(script);
    }).catch((error) => {
      scriptPromise = undefined;
      throw error;
    });
  }

  return scriptPromise;
};

const Turnstile = ({ siteKey, locale = 'en', onTokenChange }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let widgetId;
    let turnstile;

    onTokenChange('');

    loadTurnstile()
      .then((api) => {
        if (cancelled || !containerRef.current) {
          return;
        }

        turnstile = api;

        widgetId = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          action: 'newsletter_request',
          language: locale,
          theme: 'auto',
          'response-field': false,
          'refresh-expired': 'auto',

          callback: (token) => {
            if (!cancelled) {
              onTokenChange(token);
            }
          },

          'expired-callback': () => {
            if (!cancelled) {
              onTokenChange('');
            }
          },

          'error-callback': (errorCode) => {
            console.error('Turnstile error:', errorCode);

            if (!cancelled) {
              onTokenChange('');
            }
          },
        });
      })
      .catch((error) => {
        if (!cancelled) {
          console.error('Turnstile initialization failed:', error);
          onTokenChange('');
        }
      });

    return () => {
      cancelled = true;

      if (turnstile && widgetId != null) {
        turnstile.remove(widgetId);
      }
    };
  }, [siteKey, locale, onTokenChange]);

  return <div ref={containerRef} />;
};

export default Turnstile;
