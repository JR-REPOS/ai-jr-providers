import { getProviderType } from '@constants/providerTypes';

export function validateProvider(provider) {
  const errors = {};
  if (!provider.name || !provider.name.trim()) {
    errors.name = 'Name is required';
  }
  if (!provider.providerType) {
    errors.providerType = 'Provider type is required';
  }
  if (!provider.endpoint || !provider.endpoint.trim()) {
    errors.endpoint = 'Base URL is required';
  } else {
    try {
      // eslint-disable-next-line no-new
      new URL(provider.endpoint);
    } catch {
      errors.endpoint = 'Enter a valid URL';
    }
  }
  if (!provider.apiKey || !provider.apiKey.trim()) {
    errors.apiKey = 'API key is required';
  }
  return errors;
}

export function validateModelId(modelId) {
  if (!modelId || !modelId.trim()) return 'Model ID is required';
  return null;
}
