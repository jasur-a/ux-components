import type {
  ModalActionsProps
} from '../types';
import css from '../Modal.module.css';


// ─── Modal.Actions ─────────────────────────────────────────────────────────────

export function ModalActions({ children, className }: ModalActionsProps) {
  console.log((children))
  return (
    <div className={`${css.actions} ${className || ''}`} data-testid="modal-actions">
      {children}
    </div>
  );
}
