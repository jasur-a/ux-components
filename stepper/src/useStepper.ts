import { useState, useCallback, useMemo, useRef } from 'react';
import type { UseStepperOptions, UseStepperReturn, StepDirection } from './types';

/**
 * Hook para manejar el estado del stepper.
 *
 * Incluye `direction` ('next' | 'back' | 'initial') para
 * sincronizar con las animaciones del componente `<Steps>`.
 *
 * @example
 * ```tsx
 * const stepper = useStepper(5, {
 *   initialStep: 1,
 *   onChange: (step) => analytics.track('step_change', { step }),
 * });
 *
 * <Stepper totalSteps={stepper.totalSteps} currentStep={stepper.currentStep} />
 * <Steps currentStep={stepper.currentStep - 1} direction={stepper.direction}>
 *   <Steps.Item>Paso 1</Steps.Item>
 *   <Steps.Item>Paso 2</Steps.Item>
 * </Steps>
 * <button onClick={stepper.prev} disabled={stepper.isFirst}>Atras</button>
 * <button onClick={stepper.next} disabled={stepper.isLast}>Siguiente</button>
 * ```
 */
export function useStepper(
  totalSteps: number,
  options: UseStepperOptions = {},
): UseStepperReturn {
  const { initialStep = 1, onChange } = options;
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [direction, setDirection] = useState<StepDirection>('initial');

  const next = useCallback(() => {
    setCurrentStep((prev) => {
      const nextStep = Math.min(prev + 1, totalSteps);
      if (nextStep !== prev) {
        setDirection('next');
        onChange?.(nextStep);
      }
      return nextStep;
    });
  }, [totalSteps, onChange]);

  const prev = useCallback(() => {
    setCurrentStep((prev) => {
      const prevStep = Math.max(prev - 1, 1);
      if (prevStep !== prev) {
        setDirection('back');
        onChange?.(prevStep);
      }
      return prevStep;
    });
  }, [onChange]);

  const goTo = useCallback(
    (step: number) => {
      if (step >= 1 && step <= totalSteps) {
        setCurrentStep((prev) => {
          setDirection(step > prev ? 'next' : step < prev ? 'back' : 'initial');
          return step;
        });
        onChange?.(step);
      }
    },
    [totalSteps, onChange],
  );

  return useMemo(
    () => ({
      currentStep,
      totalSteps,
      direction,
      next,
      prev,
      goTo,
      isFirst: currentStep === 1,
      isLast: currentStep === totalSteps,
      progress: totalSteps > 1 ? ((currentStep - 1) / (totalSteps - 1)) * 100 : 100,
    }),
    [currentStep, totalSteps, direction, next, prev, goTo],
  );
}
