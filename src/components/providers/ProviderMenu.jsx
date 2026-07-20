import { Modal } from '@components/common/Modal';
import { Star, Pencil, Copy, Trash2 } from 'lucide-react';

export function ProviderMenu({ provider, onClose, onEdit, onDuplicate, onDelete, onToggleFavourite }) {
  if (!provider) return null;
  const items = [
    { icon: Star, label: provider.favourite ? 'Unfavourite' : 'Favourite', action: () => onToggleFavourite(provider) },
    { icon: Pencil, label: 'Edit', action: () => onEdit(provider) },
    { icon: Copy, label: 'Duplicate', action: () => onDuplicate(provider) },
    { icon: Trash2, label: 'Delete', action: () => onDelete(provider), danger: true },
  ];
  return (
    <Modal title={provider.name} onClose={onClose}>
      {items.map((it) => (
        <button
          key={it.label}
          className={`btn ${it.danger ? 'btn-danger' : ''}`}
          style={{ width: '100%', justifyContent: 'flex-start', marginBottom: 8 }}
          onClick={() => { it.action(); onClose(); }}
        >
          <it.icon size={18} /> {it.label}
        </button>
      ))}
    </Modal>
  );
}
