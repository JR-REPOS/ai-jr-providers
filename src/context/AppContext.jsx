import { createContext, useContext, useEffect, useState } from 'react';
import { ProviderService } from '@services/ProviderService';
import { SettingsService } from '@services/SettingsService';
import { NotificationService } from '@services/NotificationService';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [providers, setProviders] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refreshProviders() {
    setProviders(await ProviderService.list());
  }

  useEffect(() => {
    (async () => {
      const [p, s] = await Promise.all([ProviderService.list(), SettingsService.get()]);
      setProviders(p);
      setSettings(s);
      setLoading(false);
    })();
  }, []);

  const value = {
    providers, setProviders, refreshProviders, settings, setSettings, loading,
    notify: NotificationService, providerService: ProviderService,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
