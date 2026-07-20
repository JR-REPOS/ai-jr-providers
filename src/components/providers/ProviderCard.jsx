import { useRef, useState } from 'react';
import { Star, MoreVertical, Trash2, Copy, Pencil, Plug, RefreshCw } from 'lucide-react';
import { StatusDot } from '@components/common/StatusDot';
import { formatRelativeTime, formatLatency } from '@utils/format';
import { getProviderType } from '@constants/providerTypes';

const ACTION_WIDTH = 96; // reveal width for favourite + delete buttons

export function ProviderCard({ provider, onOpen, onMenu, onToggleFavourite, onDelete }) {
  const type = getProviderType(provider.providerType);
  const [offset, setOffset] = useState(0);
  const drag = useRef(null);

  function onPointerDown(e) {
    drag.current = { x: e.clientX, y: e.clientY, startOffset: offset, moved: false };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e) {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) drag.current.moved = true;
    // only react to horizontal swipes
    if (Math.abs(dx) < Math.abs(dy)) return;
    const next = Math.max(-ACTION_WIDTH, Math.min(0, drag.current.startOffset + dx));
    setOffset(next);
  }

  function onPointerUp(e) {
    if (!drag.current) return;
    const moved = drag.current.moved;
    drag.current = null;
    // snap open/closed
    setOffset((o) => (o < -ACTION_WIDTH / 2 ? -ACTION_WIDTH : 0));
    if (moved) e.stopPropagation();
  }

  function handleOpen() {
    if (offset !== 0) { setOffset(0); return; }
    onOpen(provider);
  }

  return (
    <div className="card" style={{ marginBottom: 12, position: 'relative', overflow: 'hidden' }}>
      {/* Swipe-reveal action layer */}
      <div
        style={{
          position: 'absolute',
          top: 0, right: 0, bottom: 0,
          width: ACTION_WIDTH,
          display: 'flex',
          background: 'var(--bg-elev-2)',
        }}
        aria-hidden="true"
      >
        <button
          className="btn btn-icon btn-ghost"
          style={{ flex: 1, borderRadius: 0, color: 'var(--accent)' }}
          onClick={() => { onToggleFavourite?.(provider); setOffset(0); }}
          aria-label="Favourite"
        >
          <Star size={18} fill={provider.favourite ? 'var(--accent)' : 'none'} />
        </button>
        <button
          className="btn btn-icon btn-ghost"
          style={{ flex: 1, borderRadius: 0, color: 'var(--danger)' }}
          onClick={() => onDelete?.(provider)}
          aria-label="Delete"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Foreground content (swipeable) */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onClick={handleOpen}
        style={{
          transform: `translateX(${offset}px)`,
          transition: drag.current ? 'none' : 'transform 0.2s ease',
          cursor: 'pointer',
          touchAction: 'pan-y',
          background: 'var(--bg-elev)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <StatusDot status={provider.status} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{provider.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{type.label}</div>
          </div>
          <button className="btn btn-icon btn-ghost" onClick={(e) => { e.stopPropagation(); onMenu(provider); }} aria-label="Menu"><MoreVertical size={18} /></button>
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          {provider.selectedModel && <span className="badge">{provider.selectedModel}</span>}
          <span className="badge">{provider.availableModels?.length || 0} models</span>
          <span className="badge">{formatLatency(provider.latency)}</span>
          <span className="badge">tested {formatRelativeTime(provider.lastTested)}</span>
        </div>
      </div>
    </div>
  );
}
