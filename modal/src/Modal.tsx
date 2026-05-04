import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useMemo,
} from 'react';
import type {
  ModalProps,
} from './types';
import {
  ModalClose,
  ModalImage,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalActions,
  ModalActionButton
} from './parts'
import { 
  applyTransformMiddleware,
  runActionMiddleware} from './Modal.helpers'
import {
  ModalContextValue,
  ModalContext,
  useModalContext
} from './Modal.context'
import css from './Modal.module.css';




// ─── Root ──────────────────────────────────────────────────────────────────────

/**
 * Modal — Compound component para dialogos modales.
 *
 * Soporta dos mecanismos de extension:
 * 1. **`onBeforeAction`** en cada `ActionButton` — callback individual.
 * 2. **`middleware`** en el root — pipeline de transformaciones y acciones
 *    que aplica a TODOS los botones.
 */
function ModalRoot({
  open,
  onClose,
  position = 'center',
  onlyPushButton = false,
  middleware = [],
  className,
  dialogClassName,
  children,
}: ModalProps) {
  const handleClose = useCallback(() => {
    if (onClose) onClose(false);
  }, [onClose]);

  // Escape para cerrar
  useEffect(() => {
    if (!open || onlyPushButton) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onlyPushButton, handleClose]);

  // Bloquear scroll del body
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const contextValue = useMemo<ModalContextValue>(
    () => ({ onClose: handleClose, onlyPushButton, middleware }),
    [handleClose, onlyPushButton, middleware],
  );

  if (!open) return null;

  const positionClass =
    position === 'top'
      ? css.overlayTop
      : position === 'bottom'
      ? css.overlayBottom
      : css.overlayCenter;

  return (
    <ModalContext.Provider value={contextValue}>
      <div
        className={`${css.overlay} ${positionClass} ${className || ''}`}
        data-testid="modal"
        role="dialog"
        aria-modal="true"
      >
        {!onlyPushButton && (
          <div
            className={css.overlayClickable}
            onClick={handleClose}
            data-testid="modal-overlay"
          />
        )}
        <div className={`${css.dialog} ${dialogClassName || ''}`}>
          {children}
        </div>
      </div>
    </ModalContext.Provider>
  );
}

// ─── Compose Compound ──────────────────────────────────────────────────────────

ModalRoot.Close = ModalClose;
ModalRoot.Image = ModalImage;
ModalRoot.Header = ModalHeader;
ModalRoot.Body = ModalBody;
ModalRoot.Footer = ModalFooter;
ModalRoot.Actions = ModalActions;
ModalRoot.ActionButton = ModalActionButton;

export { ModalRoot as Modal };
export default ModalRoot;
