import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Star, Plus } from 'lucide-react';
import { useApp } from '@context/AppContext';
import { ProviderService } from '@services/ProviderService';
import { ProviderCard } from '@components/providers/ProviderCard';
import { ProviderMenu } from '@components/providers/ProviderMenu';
import { ProviderForm } from '@components/providers/ProviderForm';
import { Input, Select } from '@components/common/Field';
import { NotificationService } from '@services/NotificationService';
import { Skeleton } from '@components/common/Spinner';
import { Fab } from '@components/common/Fab';

export function ProvidersPage() {
  const { providers, refreshProviders, loading } = useApp();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [menuProvider, setMenuProvider] = useState(null);
  const [formInitial, setFormInitial] = useState(null);
  const [showForm, setShowForm] = useState(params.get('new') === '1');

  const visible = ProviderService.searchAndSort(providers, { query, sort });

  async function handleSave(form) {
    if (form.id) {
      await ProviderService.update(form.id, form);
      NotificationService.success('Provider updated');
    } else {
      await ProviderService.create(form);
      NotificationService.success('Provider created');
    }
    setShowForm(false);
    setFormInitial(null);
    setParams({});
    await refreshProviders();
  }

  async function handleDelete(p) {
    if (!window.confirm(`Delete ${p.name}?`)) return;
    await ProviderService.remove(p.id);
    NotificationService.success('Provider deleted');
    await refreshProviders();
  }

  async function handleDuplicate(p) {
    await ProviderService.duplicate(p.id);
    NotificationService.success('Provider duplicated');
    await refreshProviders();
  }

  async function handleToggleFav(p) {
    await ProviderService.setFavourite(p.id, !p.favourite);
    await refreshProviders();
  }

  return (
    <div>
      <header className="header">
        <h1>Providers</h1>
        <div className="header-actions">
          <button className="btn btn-primary btn-icon" onClick={() => setShowForm(true)} aria-label="Add Provider"><Plus size={20} /></button>
        </div>
      </header>
      <div className="page">
        {(!loading && visible.length === 0) ? null : (
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 10, top: 12, color: 'var(--text-dim)' }} />
              <Input style={{ paddingLeft: 34 }} placeholder="Search providers..." value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <Select value={sort} onChange={(e) => setSort(e.target.value)} style={{ width: 120 }}>
              <option value="name">Name</option>
              <option value="recent">Recent</option>
              <option value="type">Type</option>
            </Select>
          </div>
        )}

        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card" style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Skeleton width={36} height={36} radius={18} />
                <div style={{ flex: 1 }}>
                  <Skeleton width="60%" height={14} />
                  <div style={{ height: 6 }} />
                  <Skeleton width="40%" height={10} />
                </div>
              </div>
            </div>
          ))
        ) : visible.length === 0 ? (
          <div className="empty-state">No providers yet. Tap ＋ to add one.</div>
        ) : (
          visible.map((p) => (
            <ProviderCard
              key={p.id}
              provider={p}
              onOpen={(prov) => navigate(`/providers/${prov.id}`)}
              onMenu={setMenuProvider}
              onToggleFavourite={handleToggleFav}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      {showForm && (
        <ProviderForm initial={formInitial} onClose={() => { setShowForm(false); setFormInitial(null); setParams({}); }} onSave={handleSave} />
      )}
      {!showForm && (
        <Fab onClick={() => setShowForm(true)} ariaLabel="Add provider" />
      )}
      {menuProvider && (
        <ProviderMenu
          provider={menuProvider}
          onClose={() => setMenuProvider(null)}
          onEdit={(p) => { setFormInitial(p); setShowForm(true); }}
          onDuplicate={handleDuplicate}
          onDelete={handleDelete}
          onToggleFavourite={handleToggleFav}
        />
      )}
    </div>
  );
}
