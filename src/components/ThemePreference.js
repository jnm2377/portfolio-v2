import { GlobalTheme } from '@carbon/react';
import { createContext, useContext, useEffect } from 'react';
import useStoredPreference from '../hooks/useStoredPreference';

function getDefaultTheme() {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'g100'
    : 'g10';
}

const ThemePreferenceContext = createContext();

function useThemePreference() {
  return useContext(ThemePreferenceContext);
}

function ThemePreference({ children }) {
  const [theme, setTheme] = useStoredPreference(
    'portfolio.theme',
    'g10',
    'g100',
    getDefaultTheme
  );
  const value = {
    theme,
    setTheme,
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-carbon-theme', theme);
  }, [theme]);

  return (
    <ThemePreferenceContext.Provider value={value}>
      <GlobalTheme theme={theme}>{children}</GlobalTheme>
    </ThemePreferenceContext.Provider>
  );
}

export { ThemePreference, useThemePreference };
