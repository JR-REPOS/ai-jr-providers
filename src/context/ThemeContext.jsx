import { createContext, useContext, useEffect } from 'react';
import { useApp } from './AppContext';
import { ACCENT_COLORS } from '@constants/settings';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const { settings } = useApp();

  useEffect(() => {
    if (!settings) return;
    const root = document.documentElement;
    root.setAttribute('data-theme', settings.theme || 'dark');
    const accent = ACCENT_COLORS.find((a) => a.id === settings.accentColor);
    root.style.setProperty('--accent', accent ? accent.value : '#3b82f6');
  }, [settings]);

  return <ThemeContext.Provider value={settings}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
