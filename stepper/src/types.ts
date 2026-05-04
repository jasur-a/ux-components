import type { ReactNode, CSSProperties } from 'react';

// ─── Stepper ───────────────────────────────────────────────────────────────────

export type StepperVariant = 'dot' | 'inline';

export type StepStatus = 'completed' | 'active' | 'inactive';

export interface StepperColors {
  /** Color de fondo superior del contenedor . Default: 'transparent' */
  bgTop?: string;
  /** Color de fondo inferior / separadores. Default: 'transparent' */
  bgBottom?: string;
  /** Color del step activo o completado. Default: '#3a66ab' */
  active?: string;
  /** Color del step inactivo. Default: '#d1d5db' */
  inactive?: string;
}

export interface StepperProps {
  /** Numero total de pasos */
  totalSteps: number;
  /** Paso actual (1-based). Default: 1 */
  currentStep?: number;
  /** Variante visual. Default: 'dot' */
  variant?: StepperVariant;
  /** Muestra indicador numerico (solo curved/inline). Default: false */
  showIndicator?: boolean;
  /** Texto de etiqueta junto al indicador, ej: "PASO" */
  label?: string;
  /** Paleta de colores personalizada */
  colors?: StepperColors;
  /** Clase CSS adicional para el contenedor raiz */
  className?: string;
}

// ─── Steps (transiciones animadas) ─────────────────────────────────────────────

export type StepAnimation = 'slideUp' | 'fade' | 'none';
export type StepDirection = 'next' | 'back' | 'initial';

export interface StepsProps {
  /** Indice del paso activo (0-based) */
  currentStep: number;
  /** Direccion de la transicion: 'next' | 'back' | 'initial'. Default: 'initial' */
  direction?: StepDirection;
  /** Tipo de animacion. Default: 'slideUp' */
  animation?: StepAnimation;
  /** Delay de carga inicial en ms. Default: 0 (sin loader) */
  delayTime?: number;
  /** URL o ReactNode del loader durante el delay */
  loader?: string | ReactNode;
  /** Clase CSS adicional */
  className?: string;
  children: ReactNode;
}

export interface StepItemProps {
  /** Clase CSS adicional */
  className?: string;
  children: ReactNode;
}

// ─── useStepper ────────────────────────────────────────────────────────────────

export interface UseStepperOptions {
  /** Paso inicial. Default: 1 */
  initialStep?: number;
  /** Callback al cambiar de paso */
  onChange?: (step: number) => void;
}

export interface UseStepperReturn {
  currentStep: number;
  totalSteps: number;
  /** Direccion del ultimo movimiento (para <Steps direction={...}>) */
  direction: StepDirection;
  next: () => void;
  prev: () => void;
  goTo: (step: number) => void;
  isFirst: boolean;
  isLast: boolean;
  /** Progreso de 0 a 100 */
  progress: number;
}
