export const THEMES = [
  { id: 'dark', label: 'Dark' },
  { id: 'light', label: 'Light' },
];

export const ACCENT_COLORS = [
  { id: 'blue', label: 'Blue', value: '#3b82f6' },
  { id: 'violet', label: 'Violet', value: '#8b5cf6' },
  { id: 'emerald', label: 'Emerald', value: '#10b981' },
  { id: 'rose', label: 'Rose', value: '#f43f5e' },
  { id: 'amber', label: 'Amber', value: '#f59e0b' },
];

export const DEFAULT_SETTINGS = {
  theme: 'dark',
  accentColor: 'blue',
  language: 'en',
  defaultProviderId: null,
  defaultModelId: null,
  autoFetchModels: false,
  autoTestProviders: false,
  chatTemperature: 0.7,
  chatMaxTokens: 2048,
  chatStreaming: true,
};

export const STORAGE_KEYS = {
  providers: 'providers',
  settings: 'settings',
  chats: 'chats',
  meta: 'meta',
};
