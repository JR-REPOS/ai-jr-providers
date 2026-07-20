import { BaseAdapter } from './BaseAdapter';

const OPENAI_MODELS_PATH = '/models';

export class OpenAICompatibleAdapter extends BaseAdapter {
  async fetchModels() {
    const { res, latency } = await this.fetchWithTimeout(OPENAI_MODELS_PATH);
    if (!res.ok) {
      throw new Error(`Failed to fetch models (${res.status})`);
    }
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.data || [];
    return list
      .map((m) => {
        const id = typeof m === 'string' ? m : m.id;
        if (!id) return null;
        return {
          id,
          name: m.name || id,
          ownedBy: m.owned_by || m.ownedBy || null,
          contextWindow: m.context_window || m.contextWindow || null,
          supportsVision: !!(m.supports_vision || m.supportsVision),
          supportsStreaming: true,
          metadata: m,
        };
      })
      .filter(Boolean);
  }

  async testConnection() {
    const { res, latency } = await this.fetchWithTimeout(OPENAI_MODELS_PATH);
    return {
      ok: res.ok,
      status: res.status,
      latency,
      error: res.ok ? null : `HTTP ${res.status}`,
    };
  }

  async chat(messages, opts = {}) {
    const body = {
      model: opts.model,
      messages,
      stream: !!opts.stream,
      temperature: opts.temperature,
      max_tokens: opts.maxTokens,
    };
    const { res } = await this.fetchWithTimeout('/chat/completions', {
      method: 'POST',
      body: JSON.stringify(body),
      signal: opts.signal,
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Chat failed (${res.status}): ${text}`);
    }
    return res;
  }
}
