import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Plug, Star } from 'lucide-react';
import { useApp } from '@context/AppContext';
import { ProviderService } from '@services/ProviderService';
import { StatusDot } from '@components/common/StatusDot';
import { Button } from '@components/common/Button';
import { NotificationService } from '@services/NotificationService';
import { formatLatency, formatRelativeTime } from '@utils/format';
import { getProviderType } from '@constants/providerTypes';

export function ProviderDetailsPage() {
  const { id } = useParams();
  const { refreshProviders } = useApp();
  const navigate = useNavigate();
  const [provider, setProvider] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    ProviderService.get(id).then(setProvider);
  }, [id]);

  async function test() {
    setBusy(true);
    try {
      await ProviderService.testConnection(id);
      NotificationService.success('Connection OK');
    } catch (e) {
      NotificationService.error(`Test failed: ${e.message}`);
    } finally {
      setBusy(false);
      setProvider(await ProviderService.get(id));
      await refreshProviders();
    }
  }

  async function fetchModels() {
    setBusy(true);
    try {
      const models = await ProviderService.fetchModels(id);
      NotificationService.success(`Fetched ${models.length} models`);
    } catch (e) {
      NotificationService.error(`Fetch failed: ${e.message}`);
    } finally {
      setBusy(false);
      setProvider(await ProviderService.get(id));
      await refreshProviders();
    }
  }

  if (!provider) return <div className="page">Loading...</div>;
  const type = getProviderType(provider.providerType);

  return (
    <div>
      <header className="header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button className="btn btn-icon btn-ghost" onClick={() => navigate('/providers')} aria-label="Back"><ArrowLeft size={20} /></button>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><StatusDot status={provider.status} /> {provider.name}</h1>
        </div>
        <Button variant="ghost" className="btn-icon" onClick={async () => { await ProviderService.setFavourite(id, !provider.favourite); setProvider(await ProviderService.get(id)); await refreshProviders(); }} aria-label="Favourite"><Star size={18} fill={provider.favourite ? 'var(--accent)' : 'none'} /></Button>
      </header>
      <div className="page">
        <div className="card" style={{ marginBottom: 12 }}>
          <div style={{ color: 'var(--text-dim)', fontSize: 13 }}>Type</div>
          <div style={{ marginBottom: 10 }}>{type.label}</div>
          <div style={{ color: 'var(--text-dim)', fontSize: 13 }}>Endpoint</div>
          <div style={{ marginBottom: 10, wordBreak: 'break-all' }}>{provider.endpoint}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button onClick={test} disabled={busy}><Plug size={16} /> Test</Button>
            <Button variant="ghost" onClick={fetchModels} disabled={busy}><RefreshCw size={16} /> Fetch Models</Button>
          </div>
          <div style={{ marginTop: 10, color: 'var(--text-dim)', fontSize: 12 }}>
            Latency {formatLatency(provider.latency)} · last tested {formatRelativeTime(provider.lastTested)}
            {provider.lastError && <div style={{ color: 'var(--danger)' }}>{provider.lastError}</div>}
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginTop: 0 }}>Models ({provider.availableModels?.length || 0})</h3>
          {(provider.availableModels || []).map((m) => (
            <div key={m.id} className="badge" style={{ margin: '0 6px 6px 0' }}>{m.name}</div>
          ))}
          {(!provider.availableModels || provider.availableModels.length === 0) && (
            <div className="empty-state">No models fetched yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
