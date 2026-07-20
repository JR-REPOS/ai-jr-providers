import { useNavigate } from 'react-router-dom';
import { Plus, MessageSquare, Server, Activity } from 'lucide-react';
import { useApp } from '@context/AppContext';
import { Button } from '@components/common/Button';
import { Skeleton } from '@components/common/Spinner';

export function HomePage() {
  const { providers, loading } = useApp();
  const navigate = useNavigate();
  const totalModels = providers.reduce((s, p) => s + (p.availableModels?.length || 0), 0);
  const failed = providers.filter((p) => p.status === 'offline').length;
  const fav = providers.find((p) => p.favourite);

  const stats = [
    { label: 'Providers', value: providers.length, icon: Server },
    { label: 'Models', value: totalModels, icon: Activity },
    { label: 'Failed', value: failed, icon: MessageSquare },
  ];

  return (
    <div>
      <header className="header">
        <h1>AI Endpoint Manager</h1>
        <div className="header-actions">
          <Button variant="ghost" className="btn-icon" onClick={() => navigate('/chat')} aria-label="Chat"><MessageSquare size={20} /></Button>
          <Button variant="primary" className="btn-icon" onClick={() => navigate('/providers?new=1')} aria-label="Add"><Plus size={20} /></Button>
        </div>
      </header>
      <div className="page">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 16 }}>
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="card" style={{ textAlign: 'center', padding: 14 }}>
                  <Skeleton width={18} height={18} radius={9} />
                  <div style={{ height: 8 }} />
                  <Skeleton width="50%" height={18} />
                  <div style={{ height: 6 }} />
                  <Skeleton width="40%" height={10} />
                </div>
              ))
            : stats.map((s) => (
                <div key={s.label} className="card" style={{ textAlign: 'center', padding: 14 }}>
                  <s.icon size={18} color="var(--accent)" />
                  <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{s.label}</div>
                </div>
              ))}
        </div>

        <div className="card" style={{ marginBottom: 16 }}>
          <h3 style={{ marginTop: 0 }}>Quick Actions</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Button variant="primary" onClick={() => navigate('/providers?new=1')}><Plus size={16} /> Add Provider</Button>
            <Button onClick={() => navigate('/chat')}><MessageSquare size={16} /> Open Chat</Button>
            <Button variant="ghost" onClick={() => navigate('/providers')}><Server size={16} /> All Providers</Button>
          </div>
        </div>

        {fav && (
          <div className="card">
            <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>Favourite Provider</div>
            <div style={{ fontWeight: 600 }}>{fav.name}</div>
          </div>
        )}
      </div>
    </div>
  );
}
