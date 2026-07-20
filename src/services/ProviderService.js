import { StorageService, STORAGE_KEYS } from '@storage/StorageService';
import { uid } from '@utils/id';
import { getProviderType } from '@constants/providerTypes';
import { ProviderFactory } from '@providers';

function nowIso() {
  return new Date().toISOString();
}

function makeProvider(partial = {}) {
  const type = getProviderType(partial.providerType || 'custom');
  return {
    id: uid('prov'),
    name: '',
    providerType: 'custom',
    endpoint: type.defaultEndpoint,
    apiKey: '',
    organizationId: '',
    apiVersion: '',
    deploymentName: '',
    headers: [],
    selectedModel: '',
    availableModels: [],
    notes: '',
    favourite: false,
    enabled: true,
    status: 'unknown',
    latency: null,
    lastTested: null,
    lastError: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    ...partial,
  };
}

export const ProviderService = {
  async list() {
    return (await StorageService.get(STORAGE_KEYS.providers, [])) || [];
  },

  async get(id) {
    const all = await this.list();
    return all.find((p) => p.id === id) || null;
  },

  async create(partial) {
    const all = await this.list();
    const provider = makeProvider(partial);
    all.push(provider);
    await StorageService.set(STORAGE_KEYS.providers, all);
    return provider;
  },

  async update(id, patch) {
    const all = await this.list();
    const idx = all.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error('Provider not found');
    all[idx] = { ...all[idx], ...patch, updatedAt: nowIso() };
    await StorageService.set(STORAGE_KEYS.providers, all);
    return all[idx];
  },

  async remove(id) {
    const all = await this.list();
    const next = all.filter((p) => p.id !== id);
    await StorageService.set(STORAGE_KEYS.providers, next);
    return true;
  },

  async duplicate(id) {
    const src = await this.get(id);
    if (!src) throw new Error('Provider not found');
    const { id: _id, createdAt, updatedAt, ...rest } = src;
    return this.create({ ...rest, name: `${src.name} (copy)`, favourite: false, status: 'unknown' });
  },

  async setFavourite(id, favourite) {
    return this.update(id, { favourite });
  },

  async searchAndSort(providers, { query = '', sort = 'name', favouriteFirst = true } = {}) {
    let list = [...providers];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.providerType.toLowerCase().includes(q) ||
          (p.selectedModel || '').toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      if (favouriteFirst && a.favourite !== b.favourite) return a.favourite ? -1 : 1;
      if (sort === 'recent') return new Date(b.updatedAt) - new Date(a.updatedAt);
      if (sort === 'type') return a.providerType.localeCompare(b.providerType);
      return a.name.localeCompare(b.name);
    });
    return list;
  },

  async testConnection(id) {
    const provider = await this.get(id);
    if (!provider) throw new Error('Provider not found');
    const adapter = ProviderFactory.create(provider);
    try {
      const result = await adapter.testConnection();
      await this.update(id, {
        status: result.ok ? 'online' : 'offline',
        latency: Math.round(result.latency),
        lastTested: nowIso(),
        lastError: result.error,
      });
      return result;
    } catch (err) {
      await this.update(id, { status: 'offline', lastTested: nowIso(), lastError: err.message });
      throw err;
    }
  },

  async fetchModels(id) {
    const provider = await this.get(id);
    if (!provider) throw new Error('Provider not found');
    const adapter = ProviderFactory.create(provider);
    const models = await adapter.fetchModels();
    await this.update(id, { availableModels: models });
    return models;
  },
};
