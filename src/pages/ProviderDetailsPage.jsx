import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Plug, Star } from 'lucide-react';
import { useApp } from '@context/AppContext';
import { ProviderService } from '@services/ProviderService';
import { StatusDot } from '@components/common/StatusDot';
import { Button } from '@components/common/Button';
import { NotificationService } from '@services/NotificationService';
import { formatLatency, formatRelativeTime } from '@utils/format';
import { friendlyError } from '@utils/errors';
import { getProviderType } from '@constants/providerTypes';
import { ModelManager } from '@components/providers/ModelManager';
import { Spinner } from '@components/common/Spinner';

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
      NotificationService.error(friendlyError(e));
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
      NotificationService.error(friendlyError(e));
    } finally {
      setBusy(false);
      setProvider(await ProviderService.get(id));
      await refreshProviders();
    }
  }

  if (!provider) return <div className="loading-screen"><Spinner size={28} label="Loading provider…" /></div>;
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
          </div>
          {provider.lastError && (
            <div className="error-banner">{friendlyError(provider.lastError)}</div>
          )}
        </div>

        <div className="card">
          <ModelManager provider={provider} onChange={async () => { setProvider(await ProviderService.get(id)); await refreshProviders(); }} />
        </div>
      </div>
    </div>
  );
}
