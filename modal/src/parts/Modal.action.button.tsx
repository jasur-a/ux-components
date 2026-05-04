import React, {
  useCallback,
  useEffect,
  useRef,
  useMemo,
} from 'react';
import type {
  ModalActionButtonProps,
  ActionButtonState,
} from '../types';
import { 
  applyTransformMiddleware,
  runActionMiddleware
} from '../Modal.helpers'
import {
  useModalContext
} from '../Modal.context'
import css from '../Modal.module.css';


// ─── Modal.ActionButton ────────────────────────────────────────────────────────

export function ModalActionButton({
  children,
  label,
  variant = 'primary',
  disabled = false,
  autoClick,
  meta,
  onBeforeAction,
  onClick,
  preventClose = false,
  className,
}: ModalActionButtonProps) {
  const { onClose, middleware } = useModalContext();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Aplicar transformaciones del middleware al label visible
  const buttonState: ActionButtonState = useMemo(() => {
    const raw: ActionButtonState = {
      label: label || (typeof children === 'string' ? children : undefined),
      meta,
    };
    return applyTransformMiddleware(middleware, raw);
  }, [label, children, meta, middleware]);

  const displayLabel = buttonState.label;

  const handleClick = useCallback(
    async (e: React.MouseEvent) => {
      // 1. onBeforeAction individual del boton
      if (onBeforeAction) {
        const result = await onBeforeAction(e);
        if (result === false) return; // cancelar
      }

      // 2. Middleware onAction
      const shouldContinue = await runActionMiddleware(middleware, buttonState, e);
      if (!shouldContinue) return; // middleware cancelo

      // 3. onClick del consumidor
      if (onClick) onClick(e);

      // 4. Cerrar modal (si no se previene)
      if (!preventClose) onClose();
    },
    [onBeforeAction, middleware, buttonState, onClick, preventClose, onClose],
  );

  // Auto-click
  useEffect(() => {
    if (autoClick && autoClick > 0) {
      timerRef.current = setTimeout(() => {
        handleClick({} as React.MouseEvent);
      }, autoClick);
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
  }, [autoClick, handleClick]);

  const variantClass =
    variant === 'secondary'
      ? css.buttonSecondary
      : variant === 'link'
      ? css.buttonLink
      : css.buttonPrimary;

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`${css.button} ${variantClass} ${className || ''}`}
      data-testid="modal-action-button"
    >
      {/* Si el middleware transformo el label, usar eso; sino children */}
      {displayLabel && displayLabel !== label ? displayLabel : children || displayLabel}
    </button>
  );
}
