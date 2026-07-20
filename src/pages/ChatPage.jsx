import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Trash2, ChevronDown } from 'lucide-react';
import { useApp } from '@context/AppContext';
import { ProviderService } from '@services/ProviderService';
import { ChatService } from '@services/ChatService';
import { SettingsService } from '@services/SettingsService';
import { MessageBubble } from '@components/chat/MessageBubble';
import { ChatInput } from '@components/chat/ChatInput';
import { Select } from '@components/common/Field';
import { Button } from '@components/common/Button';
import { NotificationService } from '@services/NotificationService';

export function ChatPage() {
  const { providers, settings } = useApp();
  const navigate = useNavigate();
  const [chat, setChat] = useState(null);
  const [providerId, setProviderId] = useState('');
  const [modelId, setModelId] = useState('');
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef(null);

  const activeProvider = providers.find((p) => p.id === providerId);
  const models = activeProvider?.availableModels || [];

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [chat?.messages]);

  function ensureChat() {
    if (chat) return chat;
    if (!providerId || !modelId) {
      NotificationService.error('Select a provider and model first');
      return null;
    }
    const c = { id: 'tmp', providerId, modelId, messages: [], temperature: settings?.chatTemperature, maxTokens: settings?.chatMaxTokens };
    setChat(c);
    return c;
  }

  async function startNewChat() {
    if (!providerId || !modelId) { NotificationService.error('Select a provider and model first'); return; }
    const c = await ChatService.create({ providerId, modelId, title: `${activeProvider.name} · ${modelId}` });
    // attach transient settings used by sendMessage
    c.temperature = settings?.chatTemperature;
    c.maxTokens = settings?.chatMaxTokens;
    setChat(c);
  }

  async function send(text) {
    let c = chat;
    if (!c || c.id === 'tmp') {
      c = await ChatService.create({ providerId, modelId, title: `${activeProvider.name} · ${modelId}` });
      c.temperature = settings?.chatTemperature;
      c.maxTokens = settings?.chatMaxTokens;
      setChat(c);
    }
    const chatId = c.id;
    setBusy(true);
    // optimistic user message + empty assistant placeholder
    const userId = 'u' + Date.now();
    const asstId = 'a' + Date.now();
    setChat((prev) => ({
      ...prev,
      messages: [
        ...prev.messages,
        { id: userId, role: 'user', content: text, timestamp: new Date().toISOString() },
        { id: asstId, role: 'assistant', content: '', timestamp: new Date().toISOString() },
      ],
    }));
    let streamed = '';
    try {
      await ChatService.sendMessage(c, text, {
        onToken: (delta) => {
          streamed += delta;
          setChat((prev) => ({
            ...prev,
            messages: prev.messages.map((m) => (m.id === asstId ? { ...m, content: streamed } : m)),
          }));
        },
      });
    } catch (e) {
      NotificationService.error(`Chat failed: ${e.message}`);
      setChat((prev) => ({
        ...prev,
        messages: prev.messages.map((m) => (m.id === asstId ? { ...m, content: m.content || '(error)' } : m)),
      }));
    } finally {
      setBusy(false);
      setChat(await ChatService.get(chatId));
    }
  }

  function clearChat() {
    if (!chat) return;
    if (chat.id === 'tmp') { setChat(null); return; }
    ChatService.update(chat.id, { messages: [] }).then(() => setChat({ ...chat, messages: [] }));
  }

  async function deleteChat() {
    if (!chat || chat.id === 'tmp') { setChat(null); return; }
    await ChatService.remove(chat.id);
    NotificationService.success('Chat deleted');
    setChat(null);
  }

  if (providers.length === 0) {
    return (
      <div>
        <header className="header"><h1>Chat</h1></header>
        <div className="page"><div className="empty-state">
          <MessageSquare size={32} style={{ opacity: 0.4 }} />
          <p>No providers configured.</p>
          <Button variant="primary" onClick={() => navigate('/providers')}>Add a provider</Button>
        </div></div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100dvh - var(--nav-height) - var(--safe-bottom))' }}>
      <header className="header" style={{ flexWrap: 'wrap', gap: 8 }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><MessageSquare size={18} /> Chat</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Select value={providerId} onChange={(e) => { setProviderId(e.target.value); setModelId(''); setChat(null); }} style={{ width: 130 }}>
            <option value="">Provider…</option>
            {providers.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </Select>
          <Select value={modelId} onChange={(e) => { setModelId(e.target.value); setChat(null); }} style={{ width: 150 }} disabled={!providerId}>
            <option value="">Model…</option>
            {models.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </Select>
          {chat && <button className="btn btn-icon btn-ghost" onClick={clearChat} aria-label="Clear"><Trash2 size={16} /></button>}
        </div>
      </header>

      <div ref={scrollRef} className="page" style={{ flex: 1, overflowY: 'auto' }}>
        {!chat || chat.messages.length === 0 ? (
          <div className="empty-state">
            <p>Pick a provider + model and start chatting.</p>
            {providerId && modelId && <Button variant="primary" onClick={startNewChat}>New Chat</Button>}
          </div>
        ) : (
          chat.messages.map((m) => <MessageBubble key={m.id} message={m} />)
        )}
      </div>

      {providerId && modelId && (
        <ChatInput onSend={send} disabled={busy} />
      )}
    </div>
  );
}
