import { BaseAdapter } from './BaseAdapter';

export class AnthropicAdapter extends BaseAdapter {
  async fetchModels() {
    const { res } = await this.fetchWithTimeout('/models', { method: 'GET' });
    if (!res.ok) throw new Error(`Failed to fetch models (${res.status})`);
    const data = await res.json();
    const list = data.data || [];
    return list.map((m) => ({
      id: m.id,
      name: m.name || m.id,
      ownedBy: m.organization || null,
      contextWindow: m.context_window || null,
      supportsVision: !!(m.capabilities && m.capabilities.includes('vision')),
      metadata: m,
    }));
  }

  async testConnection() {
    const { res, latency } = await this.fetchWithTimeout('/models');
    return { ok: res.ok, status: res.status, latency, error: res.ok ? null : `HTTP ${res.status}` };
  }

  async chat(messages, opts = {}) {
    const system = messages.find((m) => m.role === 'system')?.content || '';
    const chatMessages = messages.filter((m) => m.role !== 'system');
    const body = {
      model: opts.model,
      system,
      messages: chatMessages,
      max_tokens: opts.maxTokens || 1024,
      stream: !!opts.stream,
      temperature: opts.temperature,
    };
    const { res } = await this.fetchWithTimeout('/messages', {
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
