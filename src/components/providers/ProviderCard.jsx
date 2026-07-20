import { Star, MoreVertical, Trash2, Copy, Pencil, Plug, RefreshCw } from 'lucide-react';
import { StatusDot } from '@components/common/StatusDot';
import { formatRelativeTime, formatLatency } from '@utils/format';
import { getProviderType } from '@constants/providerTypes';

export function ProviderCard({ provider, onOpen, onMenu }) {
  const type = getProviderType(provider.providerType);
  return (
    <div className="card" style={{ marginBottom: 12, cursor: 'pointer' }} onClick={() => onOpen(provider)}>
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
  );
}
