import { useState, useCallback, useMemo } from 'react';
import type { UseModalOptions, UseModalReturn } from './types';

/**
 * Hook para manejar el estado open/close de un modal.
 *
 * Retorna `modalProps` para spread directo en `<Modal>`.
 *
 * @example
 * ```tsx
 * const modal = useModal();
 *
 * <button onClick={modal.open}>Abrir</button>
 *
 * <Modal {...modal.modalProps}>
 *   <Modal.Close />
 *   <Modal.Body>Contenido</Modal.Body>
 * </Modal>
 * ```
 *
 * @example Con callbacks
 * ```tsx
 * const modal = useModal({
 *   onOpen: () => analytics.track('modal_opened'),
 *   onClose: () => analytics.track('modal_closed'),
 * });
 * ```
 */
export function useModal(options: UseModalOptions = {}): UseModalReturn {
  const { initialOpen = false, onOpen, onClose: onCloseCallback } = options;
  const [isOpen, setIsOpen] = useState(initialOpen);

  const open = useCallback(() => {
    setIsOpen(true);
    onOpen?.();
  }, [onOpen]);

  const close = useCallback(() => {
    setIsOpen(false);
    onCloseCallback?.();
  }, [onCloseCallback]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) onOpen?.();
      else onCloseCallback?.();
      return next;
    });
  }, [onOpen, onCloseCallback]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    onCloseCallback?.();
  }, [onCloseCallback]);

  return useMemo(
    () => ({
      isOpen,
      open,
      close,
      toggle,
      modalProps: {
        open: isOpen,
        onClose: handleClose as (value: false) => void,
      },
    }),
    [isOpen, open, close, toggle, handleClose],
  );
}
