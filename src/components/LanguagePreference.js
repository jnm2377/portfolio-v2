import { createContext, useContext, useEffect } from 'react';
import useStoredPreference from '../hooks/useStoredPreference';

function getDefaultLanguage() {
  return /^es(-|$)/i.test(navigator.language) ? 'es' : 'en';
}

const LanguagePreferenceContext = createContext();

function useLanguagePreference() {
  return useContext(LanguagePreferenceContext);
}

function LanguagePreference({ children }) {
  const [language, setLanguage] = useStoredPreference(
    'portfolio.language',
    'en',
    'es',
    getDefaultLanguage
  );

  useEffect(() => {
    document.documentElement.lang = language === 'es' ? 'es-MX' : 'en';
  }, [language]);

  const value = {
    spanish: language === 'es',
    setSpanish: (enabled) => setLanguage(enabled ? 'es' : 'en'),
  };

  return (
    <LanguagePreferenceContext.Provider value={value}>
      {children}
    </LanguagePreferenceContext.Provider>
  );
}

export { LanguagePreference, useLanguagePreference };
