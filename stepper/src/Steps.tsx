import React, { useState, useEffect, Children, isValidElement, ReactNode } from 'react';
import type { StepsProps, StepItemProps, StepDirection, StepAnimation } from './types';
import css from './Steps.module.css';

// ─── Mapa de clases de animacion ───────────────────────────────────────────────

const animationClasses: Record<
  Exclude<StepAnimation, 'none'>,
  Record<'next' | 'back', { active: string; inactive: string }>
> = {
  slideUp: {
    next: { active: css.slideUpNextActive, inactive: css.slideUpNextInactive },
    back: { active: css.slideUpBackActive, inactive: css.slideUpBackInactive },
  },
  fade: {
    next: { active: css.fadeNextActive, inactive: css.fadeNextInactive },
    back: { active: css.fadeBackActive, inactive: css.fadeBackInactive },
  },
};

// ─── Step.Item ─────────────────────────────────────────────────────────────────

/**
 * Wrapper para cada paso individual.
 * Debe usarse como hijo directo de `<Steps>`.
 */
function StepItem({ children, className }: StepItemProps) {
  return <>{children}</>;
}

// ─── Steps ─────────────────────────────────────────────────────────────────────

/**
 * Steps — Contenedor que anima la transicion entre el contenido de cada paso.
 *
 * Usa `currentStep` (0-based) para indicar cual hijo mostrar.
 * Anima la entrada/salida segun `direction` ('next' | 'back').
 *
 * @example
 * ```tsx
 * const stepper = useStepper(3);
 *
 * <Steps currentStep={stepper.currentStep - 1} direction={stepper.direction} animation="slideUp">
 *   <Steps.Item>Paso 1 contenido</Steps.Item>
 *   <Steps.Item>Paso 2 contenido</Steps.Item>
 *   <Steps.Item>Paso 3 contenido</Steps.Item>
 * </Steps>
 * ```
 */
function Steps({
  currentStep,
  direction = 'initial',
  animation = 'slideUp',
  delayTime = 0,
  loader,
  className,
  children,
}: StepsProps) {
  const [loading, setLoading] = useState(delayTime > 0);
  const [hasMoved, setHasMoved] = useState(false);

  // Delay de carga inicial
  useEffect(() => {
    if (delayTime <= 0) return;
    const timer = setTimeout(() => setLoading(false), delayTime);
    return () => clearTimeout(timer);
  }, [delayTime]);

  // Detectar primer movimiento
  useEffect(() => {
    if (direction !== 'initial' && !hasMoved) {
      setHasMoved(true);
    }
  }, [direction, hasMoved]);

  const childArray = Children.toArray(children).filter(isValidElement);

  if (childArray.length === 0) return null;

  return (
    <div className={`${css.root} ${className || ''}`} data-testid="steps">
      {/* Loader */}
      {loading && loader && (
        <div className={css.loading}>
          {typeof loader === 'string' ? (
            <img className={css.loaderImage} src={loader} alt="Cargando..." />
          ) : (
            loader
          )}
        </div>
      )}

      {/* Step items */}
      {childArray.map((child, index) => {
        const isActive = index === currentStep;
        const stepClasses = getStepClasses(isActive, direction, animation, hasMoved);

        return (
          <div key={index} className={stepClasses} data-step={index}>
            {child}
          </div>
        );
      })}
    </div>
  );
}

function getStepClasses(
  isActive: boolean,
  direction: StepDirection,
  animation: StepAnimation,
  hasMoved: boolean,
): string {
  const classes = [css.stepItem];

  if (isActive) {
    classes.push(css.stepItemActive);
  }

  // Estado inicial: ocultar los no activos sin animacion
  if (direction === 'initial' || !hasMoved) {
    if (!isActive) {
      classes.push(css.stepItemHiddenInitial);
    }
    return classes.join(' ');
  }

  // Con animacion
  if (animation !== 'none') {
    const dir = direction === 'back' ? 'back' : 'next';
    const anim = animationClasses[animation]?.[dir];
    if (anim) {
      classes.push(isActive ? anim.active : anim.inactive);
    }
  } else {
    if (!isActive) {
      classes.push(css.stepItemHiddenInitial);
    }
  }

  return classes.join(' ');
}

// ─── Compound ──────────────────────────────────────────────────────────────────

Steps.Item = StepItem;

export { Steps };
export default Steps;
