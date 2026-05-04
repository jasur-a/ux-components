import React, {
  createContext,
  useContext,
} from 'react';

// ─── Context ───────────────────────────────────────────────────────────────────

export interface ModalContextValue {
  onClose: () => void;
  onlyPushButton: boolean;
  middleware: ModalMiddleware[];
}

export const ModalContext = createContext<ModalContextValue | null>(null);

export function useModalContext(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error(
      'Los sub-componentes de Modal (Modal.Close, Modal.Body, etc.) deben usarse dentro de <Modal>.',
    );
  }
  return ctx;
}