import { STORAGE_KEYS } from '@constants/settings';
import { config } from '@constants/config';

const PREFIX = 'aiem:';

function lsGet(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function lsSet(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return Promise.resolve(value);
  } catch (err) {
    return Promise.reject(err);
  }
}

let puterReady = false;
let puterChecked = false;

async function detectPuter() {
  if (puterChecked) return puterReady;
  puterChecked = true;
  if (config.usePuter && typeof window !== 'undefined' && window.puter && window.puter.fs) {
    try {
      await window.puter.fs.read('.').catch(() => {});
      puterReady = true;
    } catch {
      puterReady = false;
    }
  }
  return puterReady;
}

function puterKey(key) {
  return `${key}.json`;
}

async function puterGet(key) {
  const res = await window.puter.fs.read(puterKey(key));
  if (!res) return null;
  const text = typeof res === 'string' ? res : await res.text();
  return JSON.parse(text);
}

async function puterSet(key, value) {
  const blob = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' });
  await window.puter.fs.write(puterKey(key), blob, { overwrite: true });
  return value;
}

/**
 * StorageService abstracts persistence. Uses Puter.js when available,
 * otherwise falls back to localStorage so the app runs without auth.
 */
export const StorageService = {
  async get(key, fallback = null) {
    if (await detectPuter()) {
      try {
        const v = await puterGet(key);
        return v ?? fallback;
      } catch {
        return lsGet(key) ?? fallback;
      }
    }
    return lsGet(key) ?? fallback;
  },

  async set(key, value) {
    if (await detectPuter()) {
      try {
        return await puterSet(key, value);
      } catch {
        return lsSet(key, value);
      }
    }
    return lsSet(key, value);
  },

  async remove(key) {
    if (await detectPuter()) {
      try {
        await window.puter.fs.delete(puterKey(key)).catch(() => {});
      } catch { /* ignore */ }
    }
    try {
      localStorage.removeItem(PREFIX + key);
    } catch { /* ignore */ }
    return true;
  },
};

export { STORAGE_KEYS };
