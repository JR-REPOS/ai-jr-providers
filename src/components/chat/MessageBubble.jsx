import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Copy } from 'lucide-react';
import { useState } from 'react';

export function MessageBubble({ message, onCopy }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  function copy() {
    navigator.clipboard?.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
    onCopy && onCopy();
  }

  return (
    <div style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', marginBottom: 12 }}>
      <div style={{
        maxWidth: '85%',
        background: isUser ? 'var(--accent)' : 'var(--bg-elev-2)',
        color: isUser ? '#fff' : 'var(--text)',
        borderRadius: 14,
        padding: '10px 12px',
        position: 'relative',
      }}>
        {isUser ? (
          <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{message.content}</div>
        ) : (
          <div className="markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content || '…'}</ReactMarkdown>
          </div>
        )}
        {!isUser && message.content && (
          <button className="btn btn-icon btn-ghost" onClick={copy} style={{ position: 'absolute', top: 2, right: 2, padding: 4 }} aria-label="Copy">
            <Copy size={14} />
          </button>
        )}
        {copied && <span style={{ position: 'absolute', bottom: 4, right: 6, fontSize: 10, color: 'var(--text-dim)' }}>copied</span>}
      </div>
    </div>
  );
}
