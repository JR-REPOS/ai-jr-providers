import { useState } from 'react';
import { Plus, Trash2, Pencil, RefreshCw, Download } from 'lucide-react';
import { ModelService } from '@services/ModelService';
import { Field, Input } from '@components/common/Field';
import { Button } from '@components/common/Button';
import { Modal } from '@components/common/Modal';
import { NotificationService } from '@services/NotificationService';

function ModelRow({ model, onEdit, onRemove }) {
  return (
    <div className="card" style={{ marginBottom: 8, padding: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{model.name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
          {model.id}
          {model.manual && <span className="badge" style={{ marginLeft: 6 }}>manual</span>}
          {model.contextWindow ? ` · ${model.contextWindow} ctx` : ''}
        </div>
      </div>
      <button className="btn btn-icon btn-ghost" onClick={() => onEdit(model)} aria-label="Edit"><Pencil size={16} /></button>
      <button className="btn btn-icon btn-ghost" onClick={() => onRemove(model)} aria-label="Remove"><Trash2 size={16} /></button>
    </div>
  );
}

export function ModelManager({ provider, onChange }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ id: '', name: '', ownedBy: '', contextWindow: '' });
  const [error, setError] = useState('');

  function openAdd() {
    setEditing(null);
    setForm({ id: '', name: '', ownedBy: '', contextWindow: '' });
    setError('');
    setShowForm(true);
  }

  function openEdit(model) {
    setEditing(model);
    setForm({ id: model.id, name: model.name || model.id, ownedBy: model.ownedBy || '', contextWindow: model.contextWindow || '' });
    setError('');
    setShowForm(true);
  }

  async function submit(e) {
    e.preventDefault();
    try {
      if (editing) {
        await ModelService.update(provider.id, editing.id, {
          id: form.id, name: form.name, ownedBy: form.ownedBy,
          contextWindow: form.contextWindow ? Number(form.contextWindow) : null,
        });
        NotificationService.success('Model updated');
      } else {
        await ModelService.add(provider.id, {
          id: form.id, name: form.name, ownedBy: form.ownedBy,
          contextWindow: form.contextWindow ? Number(form.contextWindow) : null,
        });
        NotificationService.success('Model added');
      }
      setShowForm(false);
      await onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(model) {
    if (!window.confirm(`Remove model ${model.name}?`)) return;
    await ModelService.remove(provider.id, model.id);
    NotificationService.success('Model removed');
    await onChange();
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <h3 style={{ margin: 0 }}>Models ({provider.availableModels?.length || 0})</h3>
        <Button variant="ghost" className="btn-icon" onClick={openAdd} aria-label="Add model"><Plus size={18} /></Button>
      </div>

      {(provider.availableModels || []).length === 0 ? (
        <div className="empty-state">No models yet. Fetch from the provider or add manually.</div>
      ) : (
        provider.availableModels.map((m) => (
          <ModelRow key={m.id} model={m} onEdit={openEdit} onRemove={remove} />
        ))
      )}

      {showForm && (
        <Modal title={editing ? 'Edit Model' : 'Add Manual Model'} onClose={() => setShowForm(false)}>
          <form onSubmit={submit}>
            <Field label="Model ID" error={error}>
              <Input value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} placeholder="gpt-4o" disabled={!!editing} />
            </Field>
            <Field label="Display Name">
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="GPT-4o" />
            </Field>
            <Field label="Owned By (optional)">
              <Input value={form.ownedBy} onChange={(e) => setForm({ ...form, ownedBy: e.target.value })} />
            </Field>
            <Field label="Context Window (optional)">
              <Input type="number" value={form.contextWindow} onChange={(e) => setForm({ ...form, contextWindow: e.target.value })} />
            </Field>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <Button variant="ghost" type="button" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button variant="primary" type="submit">{editing ? 'Save' : 'Add Model'}</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
