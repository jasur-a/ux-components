import type {
  ModalBodyProps,
} from '../types';
import css from '../Modal.module.css';


// ─── Modal.Body ────────────────────────────────────────────────────────────────

export function ModalBody({ children, className }: ModalBodyProps) {
  if (children) {
    return (
      <div className={`${css.body} ${className || ''}`} data-testid="modal-body">
        {children}
      </div>
    );
  }
  return null;
}
