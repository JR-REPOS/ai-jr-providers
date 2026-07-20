import { StorageService, STORAGE_KEYS } from '@storage/StorageService';
import { uid } from '@utils/id';
import { ProviderService } from '@services/ProviderService';
import { ChatService } from '@services/ChatService';
import { SettingsService } from '@services/SettingsService';

const EXPORT_VERSION = '1.0.0';

function download(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const ImportExportService = {
  /** Build a full export object for providers (and optionally settings/chats). */
  async buildExport({ includeSettings = true, includeChats = false } = {}) {
    const providers = await ProviderService.list();
    const payload = {
      version: EXPORT_VERSION,
      exportedAt: new Date().toISOString(),
      type: 'ai-endpoint-manager',
      providers,
    };
    if (includeSettings) payload.settings = await SettingsService.get();
    if (includeChats) payload.chats = await ChatService.list();
    return payload;
  },

  async exportAll(opts = {}) {
    const data = await this.buildExport(opts);
    download(`ai-endpoint-manager-${Date.now()}.json`, data);
    return data;
  },

  async exportProvider(providerId) {
    const provider = await ProviderService.get(providerId);
    if (!provider) throw new Error('Provider not found');
    const data = { version: EXPORT_VERSION, exportedAt: new Date().toISOString(), type: 'provider', providers: [provider] };
    download(`provider-${provider.name || providerId}.json`, data);
    return data;
  },

  /** Validate an import file structure. */
  validate(json) {
    if (!json || typeof json !== 'object') return 'File is not valid JSON';
    if (json.type && json.type === 'provider' && !Array.isArray(json.providers)) return 'Missing providers array';
    if (!json.providers && !json.type) return 'Unrecognized export format';
    if (json.providers && !Array.isArray(json.providers)) return 'providers must be an array';
    return null;
  },

  /** Import providers with merge or replace strategy. Detaults merge + skip duplicates. */
  async importProviders(json, { strategy = 'merge' } = {}) {
    const err = this.validate(json);
    if (err) throw new Error(err);
    const incoming = json.providers || [];
    const existing = await ProviderService.list();

    if (strategy === 'replace') {
      for (const p of existing) await ProviderService.remove(p.id);
    }

    const existingIds = strategy === 'replace' ? new Set() : new Set(existing.map((p) => p.id));
    let added = 0;
    let skipped = 0;
    for (const raw of incoming) {
      const id = raw.id || uid('prov');
      if (existingIds.has(id)) { skipped += 1; continue; }
      const { id: _id, createdAt, updatedAt, ...rest } = raw;
      await ProviderService.create({ ...rest, id, createdAt: createdAt || new Date().toISOString(), updatedAt: updatedAt || new Date().toISOString() });
      added += 1;
    }
    if (json.settings && strategy !== 'replace') {
      await SettingsService.update(json.settings);
    }
    if (json.chats && Array.isArray(json.chats)) {
      const all = await ChatService.list();
      const keys = new Set(all.map((c) => c.id));
      for (const c of json.chats) {
        if (!keys.has(c.id)) await ChatService.create(c);
      }
    }
    return { added, skipped };
  },

  /** Full backup (export) of all data. */
  async backup() {
    return this.exportAll({ includeSettings: true, includeChats: true });
  },

  /** Restore from a previously exported backup file. */
  async restore(json) {
    return this.importProviders(json, { strategy: 'merge' });
  },
};
