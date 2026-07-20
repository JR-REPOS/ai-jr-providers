import { useState } from 'react';
import { useApp } from '@context/AppContext';
import { SettingsService } from '@services/SettingsService';
import { THEMES, ACCENT_COLORS } from '@constants/settings';
import { Select } from '@components/common/Field';
import { Button } from '@components/common/Button';
import { NotificationService } from '@services/NotificationService';

export function SettingsPage() {
  const { settings, setSettings } = useApp();
  const [local, setLocal] = useState(settings || {});

  if (!settings) return <div className="page">Loading...</div>;

  function update(patch) {
    setLocal((l) => ({ ...l, ...patch }));
  }

  async function save() {
    const next = await SettingsService.update(local);
    setSettings(next);
    NotificationService.success('Settings saved');
  }

  return (
    <div>
      <header className="header"><h1>Settings</h1></header>
      <div className="page">
        <div className="card" style={{ marginBottom: 12 }}>
          <h3 style={{ marginTop: 0 }}>General</h3>
          <label className="field"><span style={{ fontSize: 13, color: 'var(--text-dim)' }}>Theme</span>
            <Select value={local.theme} onChange={(e) => update({ theme: e.target.value })}>
              {THEMES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </Select>
          </label>
          <label className="field"><span style={{ fontSize: 13, color: 'var(--text-dim)' }}>Accent colour</span>
            <Select value={local.accentColor} onChange={(e) => update({ accentColor: e.target.value })}>
              {ACCENT_COLORS.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
            </Select>
          </label>
        </div>
        <div className="card" style={{ marginBottom: 12 }}>
          <h3 style={{ marginTop: 0 }}>Chat</h3>
          <label className="field"><span style={{ fontSize: 13, color: 'var(--text-dim)' }}>Temperature: {local.chatTemperature}</span>
            <input type="range" min="0" max="2" step="0.1" value={local.chatTemperature}
              onChange={(e) => update({ chatTemperature: Number(e.target.value) })} style={{ width: '100%' }} />
          </label>
          <label className="field"><span style={{ fontSize: 13, color: 'var(--text-dim)' }}>Max tokens</span>
            <input type="number" className="input" value={local.chatMaxTokens}
              onChange={(e) => update({ chatMaxTokens: Number(e.target.value) })} />
          </label>
        </div>
        <Button variant="primary" onClick={save}>Save Settings</Button>
      </div>
    </div>
  );
}
