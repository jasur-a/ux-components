import type {
  ModalCloseProps,
} from '../types';
import {
  useModalContext
} from '../Modal.context'
import css from '../Modal.module.css';


// ─── Icono Close por defecto ───────────────────────────────────────────────────

export const DefaultCloseIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" height="26" width="26" viewBox="0 0 24 24">
    <path d="M0 0h24v24H0z" fill="none" />
    <path d="M14.606 12l3.91-3.909c.479-.48.479-1.257 0-1.737l-.87-.87c-.48-.479-1.257-.479-1.737 0L12 9.395l-3.909-3.91c-.48-.479-1.257-.479-1.737 0l-.87.87c-.479.48-.479 1.257 0 1.737L9.395 12l-3.91 3.909c-.479.48-.479 1.257 0 1.737l.87.87c.48.479 1.257.479 1.737 0L12 14.605l3.909 3.91c.48.479 1.258.479 1.737 0l.87-.87c.479-.48.479-1.257 0-1.737L14.605 12z" />
  </svg>
);


// ─── Modal.Close ───────────────────────────────────────────────────────────────

export function ModalClose({ text, icon, children, className }: ModalCloseProps) {
  const { onClose, onlyPushButton } = useModalContext();
  if (onlyPushButton) return null;

  return (
    <button
      type="button"
      onClick={onClose}
      className={`${css.close} ${className || ''}`}
      aria-label="Cerrar modal"
      data-testid="modal-close"
    >
      {text ? (
        <span>{text}</span>
      ) : icon ? (
        <img alt="Cerrar" src={icon} />
      ) : children ? (
        children
      ) : (
        DefaultCloseIcon
      )}
    </button>
  );
}