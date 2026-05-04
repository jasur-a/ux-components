import type {
  ModalHeaderProps,
} from '../types';
import css from '../Modal.module.css';


// ─── Modal.Header ──────────────────────────────────────────────────────────────

export function ModalHeader({ children, className }: ModalHeaderProps) {
  if (children) {
    return (
      <div className={`${css.header} ${className || ''}`} data-testid="modal-header">
        {children}
      </div>
    );
  }
  return null;
}