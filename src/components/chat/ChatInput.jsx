import { useState } from 'react';
import { Send } from 'lucide-react';

export function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('');

  function submit(e) {
    e.preventDefault();
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue('');
  }

  return (
    <form onSubmit={submit} style={{
      display: 'flex', gap: 8, padding: '10px 12px', borderTop: '1px solid var(--border)',
      background: 'var(--bg-elev)', paddingBottom: 'calc(10px + var(--safe-bottom))',
    }}>
      <textarea
        className="textarea"
        style={{ minHeight: 44, maxHeight: 120, flex: 1 }}
        placeholder="Type a message…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(e); } }}
      />
      <button className="btn btn-primary btn-icon" type="submit" disabled={disabled || !value.trim()} aria-label="Send"><Send size={18} /></button>
    </form>
  );
}
