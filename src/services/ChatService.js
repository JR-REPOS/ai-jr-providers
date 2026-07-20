import { StorageService, STORAGE_KEYS } from '@storage/StorageService';
import { uid } from '@utils/id';
import { ProviderFactory } from '@providers';
import { ProviderService } from '@services/ProviderService';

function nowIso() {
  return new Date().toISOString();
}

export const ChatService = {
  async list() {
    return (await StorageService.get(STORAGE_KEYS.chats, [])) || [];
  },

  async get(id) {
    const all = await this.list();
    return all.find((c) => c.id === id) || null;
  },

  async create({ providerId, modelId, title = 'New Chat' }) {
    const all = await this.list();
    const chat = {
      id: uid('chat'),
      providerId,
      modelId,
      title,
      systemPrompt: '',
      messages: [],
      pinned: false,
      archived: false,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
    all.push(chat);
    await StorageService.set(STORAGE_KEYS.chats, all);
    return chat;
  },

  async importChat(chat) {
    const all = await this.list();
    if (all.some((c) => c.id === chat.id)) return null;
    all.push(chat);
    await StorageService.set(STORAGE_KEYS.chats, all);
    return chat;
  },

  async update(id, patch) {
    const all = await this.list();
    const idx = all.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    all[idx] = { ...all[idx], ...patch, updatedAt: nowIso() };
    await StorageService.set(STORAGE_KEYS.chats, all);
    return all[idx];
  },

  async remove(id) {
    const all = await this.list();
    await StorageService.set(STORAGE_KEYS.chats, all.filter((c) => c.id !== id));
    return true;
  },

  /**
   * Send a user message and stream the assistant reply.
   * onToken(chunk) is called for each streamed delta; onDone(finalText) at end.
   */
  async sendMessage(chat, content, { onToken, onDone, signal } = {}) {
    const provider = ProviderService;
    const p = await provider.get(chat.providerId);
    if (!p) throw new Error('Provider not found');
    if (!chat.modelId) throw new Error('No model selected');

    const userMsg = { id: uid('msg'), role: 'user', content, timestamp: nowIso() };
    const messages = [...chat.messages, userMsg];
    const assistantMsg = { id: uid('msg'), role: 'assistant', content: '', timestamp: nowIso() };

    const adapter = ProviderFactory.create(p);
    const history = messages.map((m) => ({ role: m.role, content: m.content }));

    if (p.providerType === 'anthropic') {
      const res = await adapter.chat(history, { model: chat.modelId, stream: true, temperature: chat.temperature, maxTokens: chat.maxTokens, signal });
      const text = await streamSSE(res, onToken);
      assistantMsg.content = text;
    } else if (p.providerType === 'gemini') {
      const res = await adapter.chat(history, { model: chat.modelId, temperature: chat.temperature, maxTokens: chat.maxTokens, signal });
      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.map((x) => x.text).join('') || '';
      onToken && onToken(text);
      assistantMsg.content = text;
    } else {
      // OpenAI-compatible
      const res = await adapter.chat(history, { model: chat.modelId, stream: true, temperature: chat.temperature, maxTokens: chat.maxTokens, signal });
      const text = await streamSSE(res, onToken);
      assistantMsg.content = text;
    }

    const finalMessages = [...messages, assistantMsg];
    await this.update(chat.id, { messages: finalMessages });
    onDone && onDone(assistantMsg);
    return assistantMsg;
  },
};

async function streamSSE(res, onToken) {
  if (!res.body || !res.body.getReader) {
    const text = await res.text();
    try {
      const json = JSON.parse(text);
      const c = json.choices?.[0]?.message?.content || json.choices?.[0]?.text || '';
      onToken && onToken(c);
      return c;
    } catch {
      onToken && onToken(text);
      return text;
    }
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let full = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop();
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const data = trimmed.slice(5).trim();
      if (data === '[DONE]') continue;
      try {
        const json = JSON.parse(data);
        const delta = json.choices?.[0]?.delta?.content || json.choices?.[0]?.text || '';
        if (delta) {
          full += delta;
          onToken && onToken(delta);
        }
      } catch { /* ignore keep-alive / partial */ }
    }
  }
  return full;
}
