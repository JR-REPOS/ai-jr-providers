import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Modal } from '@components/common/Modal';
import { Field, Input, Textarea, Select } from '@components/common/Field';
import { Button } from '@components/common/Button';
import { PROVIDER_TYPES } from '@constants/providerTypes';
import { validateProvider } from '@utils/validation';

export function ProviderForm({ initial, onClose, onSave }) {
  const isEdit = !!(initial && initial.id);
  const [form, setForm] = useState(() => ({
    name: '', providerType: 'openai', endpoint: PROVIDER_TYPES[0].defaultEndpoint,
    apiKey: '', organizationId: '', notes: '', timeout: 30, headers: [],
    ...initial,
  }));
  const [errors, setErrors] = useState({});
  const [showApiKey, setShowApiKey] = useState(false);

  function set(field, value) {
    setForm((f) => {
      const next = { ...f, [field]: value };
      if (field === 'providerType') {
        const t = PROVIDER_TYPES.find((p) => p.id === value);
        next.endpoint = t ? t.defaultEndpoint : next.endpoint;
      }
      return next;
    });
  }

  function submit(e) {
    e.preventDefault();
    const errs = validateProvider(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave(form);
  }

  return (
    <Modal title={isEdit ? 'Edit Provider' : 'Add Provider'} onClose={onClose}>
      <form onSubmit={submit}>
        <Field label="Provider Name" error={errors.name}>
          <Input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="My OpenAI" />
        </Field>
        <Field label="Provider Type" error={errors.providerType}>
          <Select value={form.providerType} onChange={(e) => set('providerType', e.target.value)}>
            {PROVIDER_TYPES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </Select>
        </Field>
        <Field label="Base URL" error={errors.endpoint}>
          <Input value={form.endpoint} onChange={(e) => set('endpoint', e.target.value)} placeholder="https://api.openai.com/v1" />
        </Field>
        <Field label="API Key" error={errors.apiKey}>
          <div style={{ position: 'relative' }}>
            <Input
              type={showApiKey ? 'text' : 'password'}
              value={form.apiKey}
              onChange={(e) => set('apiKey', e.target.value)}
              placeholder="sk-..."
              style={{ paddingRight: 40 }}
            />
            <button
              type="button"
              className="btn btn-icon btn-ghost"
              onClick={() => setShowApiKey((v) => !v)}
              aria-label={showApiKey ? 'Hide API key' : 'Show API key'}
              style={{ position: 'absolute', right: 4, top: 4, color: 'var(--text-dim)' }}
            >
              {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </Field>
        <Field label="Organization ID (optional)">
          <Input value={form.organizationId} onChange={(e) => set('organizationId', e.target.value)} />
        </Field>
        <Field label="Timeout (seconds)">
          <Input type="number" min="1" value={form.timeout} onChange={(e) => set('timeout', Number(e.target.value))} />
        </Field>
        <Field label="Notes">
          <Textarea value={form.notes} onChange={(e) => set('notes', e.target.value)} />
        </Field>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}>
          <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit">{isEdit ? 'Save' : 'Create'}</Button>
        </div>
      </form>
    </Modal>
  );
}
