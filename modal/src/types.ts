import type { ReactNode, CSSProperties, MouseEvent } from 'react';

// ─── Middleware ─────────────────────────────────────────────────────────────────

export interface ActionButtonState {
  /** Texto del boton (label o children como string) */
  label?: string;
  /** Datos arbitrarios del boton */
  meta?: Record<string, unknown>;
}

/**
 * Middleware que intercepta las acciones de los botones del modal.
 *
 * - `transformButton`: modifica props de un ActionButton antes de renderizar
 *   (ej: reemplazar variables en el label).
 * - `onAction`: se ejecuta cuando un ActionButton es clickeado, ANTES de cerrar.
 *   Retornar `false` cancela el cierre.
 */
export interface ModalMiddleware {
  /** Transforma las props visibles del boton antes de renderizar */
  transformButton?: (state: ActionButtonState) => ActionButtonState;
  /** Intercepta la accion del boton. Retornar false cancela el cierre */
  onAction?: (state: ActionButtonState, event: MouseEvent) => void | boolean | Promise<void | boolean>;
}

// ─── Root ──────────────────────────────────────────────────────────────────────

export type ModalPosition = 'top' | 'center' | 'bottom';

export interface ModalProps {
  /** Controla la visibilidad del modal */
  open: boolean;
  /** Callback para cerrar el modal */
  onClose?: (value: false) => void;
  /** Posicion vertical. Default: 'center' */
  position?: ModalPosition;
  /** Si true, oculta boton cerrar y overlay clickeable */
  onlyPushButton?: boolean;
  /** Middlewares que interceptan acciones y transforman botones */
  middleware?: ModalMiddleware[];
  /** Clase CSS adicional en el overlay */
  className?: string;
  /** Clase CSS adicional en el dialogo */
  dialogClassName?: string;
  children?: ReactNode;
}

// ─── Close ─────────────────────────────────────────────────────────────────────

export interface ModalCloseProps {
  /** Texto alternativo al icono X */
  text?: string;
  /** URL de icono personalizado */
  icon?: string;
  /** Contenido totalmente custom */
  children?: ReactNode;
  className?: string;
}

// ─── Image ─────────────────────────────────────────────────────────────────────

export interface ModalImageProps {
  /** URL de la imagen */
  src?: string;
  /** Alineacion: 'left' | 'center' | 'right'. Default: 'center' */
  align?: 'left' | 'center' | 'right';
  /** Posicionar imagen fuera de limites */
  outside?: boolean;
  /** Contenido custom en lugar de <img> */
  children?: ReactNode;
  className?: string;
}

// ─── Header ────────────────────────────────────────────────────────────────────

export interface ModalHeaderProps {
  /** Titulo como HTML string (dangerouslySetInnerHTML) */
  html?: string;
  /** Titulo JSX (prioridad sobre html si se pasan children) */
  children?: ReactNode;
  className?: string;
}

// ─── Body ──────────────────────────────────────────────────────────────────────

export interface ModalBodyProps {
  /** Contenido como HTML string */
  html?: string;
  /** Contenido JSX */
  children?: ReactNode;
  className?: string;
}

// ─── Footer ────────────────────────────────────────────────────────────────────

export interface ModalFooterProps {
  /** Contenido como HTML string */
  html?: string;
  /** Contenido JSX */
  children?: ReactNode;
  className?: string;
}

// ─── Actions ───────────────────────────────────────────────────────────────────

export interface ModalActionsProps {
  children?: ReactNode;
  className?: string;
}

// ─── ActionButton ──────────────────────────────────────────────────────────────

export interface ModalActionButtonProps {
  /** Contenido del boton */
  children?: ReactNode;
  /** Texto del boton (alternativa a children) */
  label?: string;
  /** Variante visual: 'primary' | 'secondary' | 'link'. Default: 'primary' */
  variant?: 'primary' | 'secondary' | 'link';
  /** Deshabilitado */
  disabled?: boolean;
  /** Auto-click despues de N ms */
  autoClick?: number;
  /** Datos arbitrarios accesibles desde el middleware */
  meta?: Record<string, unknown>;
  /**
   * Callback individual por boton.
   * Se ejecuta ANTES del middleware y del cierre.
   * Retornar `false` cancela el cierre.
   */
  onBeforeAction?: (e: MouseEvent) => void | boolean | Promise<void | boolean>;
  /** Callback al hacer click (se ejecuta despues de onBeforeAction y middleware) */
  onClick?: (e: MouseEvent) => void;
  /** Si true, NO cierra el modal al hacer click */
  preventClose?: boolean;
  className?: string;
}

// ─── useIdleTimer ──────────────────────────────────────────────────────────────

export interface UseIdleTimerOptions {
  /** Timeout de inactividad en ms. Default: 60000 */
  timeout?: number;
  /** Callback al expirar el timeout */
  onIdle: () => void;
  /** Habilitar/deshabilitar. Default: true */
  enabled?: boolean;
  /** Disparar solo una vez. Default: false */
  once?: boolean;
  /** Eventos a monitorear. Default: click, mousemove, keydown, scroll, touchstart */
  events?: string[];
}

// ─── useModal ──────────────────────────────────────────────────────────────────

export interface UseModalOptions {
  initialOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}

export interface UseModalReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  modalProps: {
    open: boolean;
    onClose: (value: false) => void;
  };
}
