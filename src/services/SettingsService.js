import { StorageService, STORAGE_KEYS } from '@storage/StorageService';
import { DEFAULT_SETTINGS } from '@constants/settings';

export const SettingsService = {
  async get() {
    const stored = await StorageService.get(STORAGE_KEYS.settings, {});
    return { ...DEFAULT_SETTINGS, ...stored };
  },
  async update(patch) {
    const current = await this.get();
    const next = { ...current, ...patch };
    await StorageService.set(STORAGE_KEYS.settings, next);
    return next;
  },
};
