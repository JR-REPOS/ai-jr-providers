// Centralized environment configuration.
// Vite exposes variables prefixed with VITE_ via import.meta.env.
// Guard for non-Vite contexts (e.g. Node smoke tests) where import.meta.env is undefined.
const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const config = {
  appName: env.VITE_APP_NAME || 'AI Endpoint Manager',
  // When true, the app prefers Puter.js storage when window.puter is present.
  usePuter: env.VITE_USE_PUTER !== 'false',
  defaultProviderBaseUrl: env.VITE_DEFAULT_BASE_URL || '',
};
