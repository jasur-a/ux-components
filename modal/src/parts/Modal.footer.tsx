import type {
  ModalFooterProps
} from '../types';
import css from '../Modal.module.css';


// ─── Modal.Footer ──────────────────────────────────────────────────────────────

export function ModalFooter({ children, className }: ModalFooterProps) {
  if (children) {
    return (
      <div className={`${css.footer} ${className || ''}`} data-testid="modal-footer">
        {children}
      </div>
    );
  }
  return null;
}