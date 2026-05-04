import React, { useMemo, useCallback } from 'react';
import type { StepperProps, StepperColors, StepStatus, StepperVariant } from './types';
import styles from './Stepper.module.css';

// ─── Defaults ──────────────────────────────────────────────────────────────────

const DEFAULT_COLORS: Required<StepperColors> = {
  bgTop: 'transparent',
  bgBottom: 'transparent',
  active: '#3a66ab',
  inactive: '#d1d5db',
};

function mergeColors(colors?: StepperColors): Required<StepperColors> {
  return { ...DEFAULT_COLORS, ...colors };
}

function getStatus(index: number, currentStep: number): StepStatus {
  if (index < currentStep - 1) return 'completed';
  if (index === currentStep - 1) return 'active';
  return 'inactive';
}

function calcPosition(total: number, current: number, variant: StepperVariant): number {
  if (total === current) {
    return variant === 'curved' ? ((current - 1) * 100) / total : 100;
  }
  return (current * 100) / total;
}

/** Inyecta CSS custom properties para theming */
function colorVars(colors: Required<StepperColors>): Record<string, string> {
  return {
    '--stepper-active': colors.active,
    '--stepper-inactive': colors.inactive,
    '--stepper-bg-top': colors.bgTop,
    '--stepper-bg-bottom': colors.bgBottom,
  };
}

// ─── Dot Variant ───────────────────────────────────────────────────────────────

function DotVariant({ totalSteps, currentStep, colors }: {
  totalSteps: number;
  currentStep: number;
  colors: Required<StepperColors>;
}) {
  const steps = useMemo(() => Array.from({ length: totalSteps }, (_, i) => i), [totalSteps]);

  return (
    <div className={styles.dotContainer} style={colorVars(colors) as React.CSSProperties}>
      {steps.map((index) => {
        const status = getStatus(index, currentStep);
        const isCurrentlyCompleting = index === currentStep - 2;
        const isLast = index === totalSteps - 1;

        const iconClass = [
          styles.dotIcon,
          status === 'active' ? styles.dotIconActive : '',
          status === 'completed' ? styles.dotIconCompleted : '',
          status === 'inactive' ? styles.dotIconInactive : '',
        ].filter(Boolean).join(' ');

        const fillClass = [
          styles.dotLineFill,
          isCurrentlyCompleting ? styles.dotLineFillAnimated : '',
        ].filter(Boolean).join(' ');

        return (
          <div
            key={index}
            className={`${styles.dotStep} ${isLast ? styles.dotStepLast : ''}`}
          >
            <div className={iconClass} />
            {!isLast && (
              <div className={styles.dotLine}>
                {status !== 'inactive' && index < currentStep - 1 && (
                  <div className={fillClass} />
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Inline Variant ────────────────────────────────────────────────────────────

function InlineVariant({
  totalSteps, currentStep, colors, showIndicator, label,
}: {
  totalSteps: number;
  currentStep: number;
  colors: Required<StepperColors>;
  showIndicator: boolean;
  label?: string;
}) {
  const steps = useMemo(() => Array.from({ length: totalSteps }, (_, i) => i + 1), [totalSteps]);
  const position = useMemo(
    () => calcPosition(totalSteps, currentStep, 'inline'),
    [totalSteps, currentStep],
  );

  const containerClass = [
    styles.inlineContainer,
    showIndicator ? styles.inlineContainerWithIndicator : styles.inlineContainerNoIndicator,
  ].join(' ');

  return (
    <div className={containerClass} style={colorVars(colors) as React.CSSProperties}>
      <div className={styles.inlineRow}>
        {steps.map((i) => {
          const isActive = i <= currentStep;
          return (
            <div
              key={i}
              className={`${styles.inlineStep} ${isActive ? styles.inlineStepActive : ''}`}
            />
          );
        })}
      </div>
      {showIndicator && (
        <div
          className={styles.indicator}
          style={{ left: `calc(${position}% - 20px)` } as React.CSSProperties}
        >
          {currentStep}
        </div>
      )}
      {label && (
        <div
          className={styles.label}
          style={{ left: `calc(${position}% - 19%)` } as React.CSSProperties}
        >
          {label} {currentStep}
        </div>
      )}
    </div>
  );
}

// ─── Componente Principal ──────────────────────────────────────────────────────

/**
 * Stepper — Componente visual de progreso por pasos.
 *
 * Two variantes: `dot`, `inline`.
 * Los colores se inyectan via CSS custom properties para que
 * las reglas visuales vivan 100% en el CSS Module.
 */
export function Stepper({
  totalSteps,
  currentStep = 1,
  variant = 'dot',
  showIndicator = false,
  label,
  colors: colorsProp,
  className,
}: StepperProps) {
  const colors = mergeColors(colorsProp);

  const content = (() => {
    switch (variant) {
      case 'inline':
        return (
          <InlineVariant
            totalSteps={totalSteps}
            currentStep={currentStep}
            colors={colors}
            showIndicator={showIndicator}
            label={label}
          />
        );
      default:
        return (
          <DotVariant totalSteps={totalSteps} currentStep={currentStep} colors={colors} />
        );
    }
  })();

  return (
    <div className={className} data-testid="stepper">
      {content}
    </div>
  );
}

export default Stepper;
