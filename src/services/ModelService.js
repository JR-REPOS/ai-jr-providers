import { ProviderService } from '@services/ProviderService';
import { uid } from '@utils/id';
import { validateModelId } from '@utils/validation';

function nowIso() {
  return new Date().toISOString();
}

export const ModelService = {
  /** List all models (fetched + manual) for a provider. */
  list(providerId) {
    return ProviderService.get(providerId).then((p) => (p && p.availableModels) || []);
  },

  /** Add a manual model to a provider. */
  async add(providerId, modelInput) {
    const provider = await ProviderService.get(providerId);
    if (!provider) throw new Error('Provider not found');
    const id = modelInput.id || modelInput.name;
    const err = validateModelId(id);
    if (err) throw new Error(err);
    const model = {
      id,
      name: modelInput.name || id,
      ownedBy: modelInput.ownedBy || null,
      contextWindow: modelInput.contextWindow || null,
      manual: true,
      createdAt: nowIso(),
    };
    const exists = provider.availableModels.some((m) => m.id === model.id);
    if (exists) throw new Error('Model ID already exists');
    const next = [...provider.availableModels, model];
    await ProviderService.update(providerId, { availableModels: next });
    return model;
  },

  /** Edit an existing model (manual or fetched). */
  async update(providerId, modelId, patch) {
    const provider = await ProviderService.get(providerId);
    if (!provider) throw new Error('Provider not found');
    const next = provider.availableModels.map((m) =>
      m.id === modelId ? { ...m, ...patch, id: patch.id || m.id } : m
    );
    await ProviderService.update(providerId, { availableModels: next });
    return next;
  },

  /** Remove a model from a provider. */
  async remove(providerId, modelId) {
    const provider = await ProviderService.get(providerId);
    if (!provider) throw new Error('Provider not found');
    const next = provider.availableModels.filter((m) => m.id !== modelId);
    await ProviderService.update(providerId, { availableModels: next });
    return true;
  },

  /** Replace the full model list (e.g. after a fetch). */
  async replaceAll(providerId, models) {
    return ProviderService.update(providerId, { availableModels: models });
  },
};
