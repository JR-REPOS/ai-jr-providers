import { Plus } from 'lucide-react';

export function Fab({ onClick, label = 'Add', ariaLabel = 'Add' }) {
  return (
    <button
      className="fab"
      onClick={onClick}
      aria-label={ariaLabel}
      title={label}
      style={{ display: 'grid', placeItems: 'center' }}
    >
      <Plus size={26} />
    </button>
  );
}
