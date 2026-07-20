import { getProviderType } from '@constants/providerTypes';

/**
 * Base adapter. Provider-specific adapters extend this.
 * Handles auth headers, timeout, and common HTTP helpers.
 */
export class BaseAdapter {
  constructor(provider) {
    this.provider = provider;
  }

  get typeConfig() {
    return getProviderType(this.provider.providerType);
  }

  buildHeaders(extra = {}) {
    const { authHeader, authPrefix, defaultHeaders = {} } = this.typeConfig;
    const headers = {
      'Content-Type': 'application/json',
      ...defaultHeaders,
      ...extra,
    };
    if (this.provider.apiKey) {
      headers[authHeader] = `${authPrefix}${this.provider.apiKey}`;
    }
    if (this.provider.organizationId) {
      headers['OpenAI-Organization'] = this.provider.organizationId;
    }
    (this.provider.headers || [])
      .filter((h) => h.enabled && h.key)
      .forEach((h) => {
        headers[h.key] = h.value;
      });
    return headers;
  }

  async fetchWithTimeout(path, options = {}) {
    const controller = new AbortController();
    const timeout = (this.provider.timeout || 30) * 1000;
    const timer = setTimeout(() => controller.abort(), timeout);
    const onAbort = () => controller.abort();
    if (options.signal) {
      if (options.signal.aborted) controller.abort();
      else options.signal.addEventListener('abort', onAbort, { once: true });
    }
    const start = performance.now();
    try {
      const res = await fetch(`${this.provider.endpoint.replace(/\/$/, '')}${path}`, {
        ...options,
        headers: this.buildHeaders(options.headers || {}),
        signal: controller.signal,
      });
      const latency = performance.now() - start;
      return { res, latency };
    } finally {
      clearTimeout(timer);
      options.signal?.removeEventListener('abort', onAbort);
    }
  }

  async fetchModels() {
    throw new Error('fetchModels not implemented');
  }

  async testConnection() {
    throw new Error('testConnection not implemented');
  }

  async chat(messages, opts = {}) {
    throw new Error('chat not implemented');
  }
}
