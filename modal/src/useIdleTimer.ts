import { useEffect, useRef, useCallback } from 'react';
import type { UseIdleTimerOptions } from './types';

const DEFAULT_EVENTS = [
  'click',
  'mousemove',
  'mousedown',
  'touchstart',
  'touchmove',
  'scroll',
  'keydown',
  'keyup',
];

/**
 * Hook que detecta inactividad del usuario y ejecuta un callback.
 *
 * Reemplazo independiente de ModalTime: no depende de Redux ni de
 * ningun store. El consumidor decide que hacer cuando se dispara
 * (abrir un modal, enviar un log, etc.).
 *
 * @example
 * ```tsx
 * const modal = useModal();
 *
 * useIdleTimer({
 *   timeout: 60000, // 1 minuto
 *   onIdle: () => modal.open(),
 *   once: true,
 * });
 *
 * <Modal {...modal.modalProps}>
 *   <Modal.Body>Sigues ahi?</Modal.Body>
 * </Modal>
 * ```
 *
 * @example Con logging
 * ```tsx
 * useIdleTimer({
 *   timeout: 120000,
 *   onIdle: () => {
 *     analytics.track('user_idle');
 *     setShowWarning(true);
 *   },
 *   events: ['click', 'keydown', 'scroll'],
 * });
 * ```
 */
export function useIdleTimer({
  timeout = 60000,
  onIdle,
  enabled = true,
  once = false,
  events = DEFAULT_EVENTS,
}: UseIdleTimerOptions): void {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasFiredRef = useRef(false);
  const onIdleRef = useRef(onIdle);

  // Mantener referencia estable del callback
  useEffect(() => {
    onIdleRef.current = onIdle;
  }, [onIdle]);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    if (once && hasFiredRef.current) return;

    timerRef.current = setTimeout(() => {
      hasFiredRef.current = true;
      onIdleRef.current();
    }, timeout);
  }, [timeout, once, clearTimer]);

  const handleActivity = useCallback(() => {
    if (once && hasFiredRef.current) return;
    startTimer();
  }, [once, startTimer]);

  useEffect(() => {
    if (!enabled) {
      clearTimer();
      return;
    }

    // Iniciar timer inmediatamente
    startTimer();

    // Registrar event listeners
    events.forEach((event) => {
      document.addEventListener(event, handleActivity, { passive: true });
    });

    return () => {
      clearTimer();
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity);
      });
    };
  }, [enabled, events, startTimer, handleActivity, clearTimer]);
}
