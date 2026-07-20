import { createPortal } from 'react-dom';
import { Plus } from 'lucide-react';

export function Fab({ onClick, label = 'Add', ariaLabel = 'Add' }) {
  return createPortal(
    <button
      className="fab"
      onClick={onClick}
      aria-label={ariaLabel}
      title={label}
      style={{ display: 'grid', placeItems: 'center' }}
    >
      <Plus size={26} />
    </button>,
    document.body
  );
}
