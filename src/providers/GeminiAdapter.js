import { BaseAdapter } from './BaseAdapter';

export class GeminiAdapter extends BaseAdapter {
  async fetchModels() {
    const { res } = await this.fetchWithTimeout('/models');
    if (!res.ok) throw new Error(`Failed to fetch models (${res.status})`);
    const data = await res.json();
    const list = data.models || [];
    return list
      .filter((m) => m.name)
      .map((m) => ({
        id: m.name.replace('models/', ''),
        name: m.displayName || m.name.replace('models/', ''),
        ownedBy: 'google',
        contextWindow: m.inputTokenLimit || null,
        supportsVision: !!(m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')),
        metadata: m,
      }));
  }

  async testConnection() {
    const { res, latency } = await this.fetchWithTimeout('/models');
    return { ok: res.ok, status: res.status, latency, error: res.ok ? null : `HTTP ${res.status}` };
  }

  async chat(messages, opts = {}) {
    const contents = messages
      .filter((m) => m.role !== 'system')
      .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
    const body = {
      contents,
      generationConfig: { temperature: opts.temperature, maxOutputTokens: opts.maxTokens },
    };
    const { res } = await this.fetchWithTimeout(`/models/${opts.model}:generateContent`, {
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
