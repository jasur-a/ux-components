# Stepper

Componente de progreso por pasos con animaciones de transicion de contenido.

## Dependencias

Solo **React 17+**. Sin styled-components, sin Redux, sin lodash, sin rebass.  
Los estilos viven en CSS Modules — compatibles con Webpack, Vite, Next.js, y cualquier bundler moderno.

## Instalacion

```tsx
import { Stepper, Steps, useStepper } from 'componentes/stepper';
```

---

## Componentes

### `<Stepper />`

Barra visual de progreso. Tres variantes: `dot`, `inline`.

| Prop | Tipo | Default | Descripcion |
|------|------|---------|-------------|
| `totalSteps` | `number` | **requerido** | Numero total de pasos |
| `currentStep` | `number` | `1` | Paso actual (1-based) |
| `variant` | `'dot' \| 'inline'` | `'dot'` | Variante visual |
| `showIndicator` | `boolean` | `false` | Circulo numerico (inline) |
| `label` | `string` | - | Texto junto al indicador, ej: `"PASO"` |
| `colors` | `StepperColors` | ver abajo | Paleta personalizada |
| `className` | `string` | - | Clase CSS del contenedor raiz |

#### `StepperColors`

Los colores se inyectan como CSS custom properties, asi las reglas visuales permanecen 100% en el CSS Module.

```ts
interface StepperColors {
  bgTop?: string;     // Default: 'transparent'
  bgBottom?: string;   // Default: 'transparent'
  active?: string;     // Default: '#3a66ab'
  inactive?: string;   // Default: '#d1d5db'
}
```

---

### `<Steps />` + `<Steps.Item />`

Contenedor que anima la transicion entre el contenido de cada paso.

Portado del componente `Steps/Step` original, con las 4 animaciones de slide (next-active, next-inactive, back-active, back-inactive) + variante `fade`.

| Prop | Tipo | Default | Descripcion |
|------|------|---------|-------------|
| `currentStep` | `number` | **requerido** | Indice del paso activo (0-based) |
| `direction` | `'next' \| 'back' \| 'initial'` | `'initial'` | Direccion de la transicion |
| `animation` | `'slideUp' \| 'fade' \| 'none'` | `'slideUp'` | Tipo de animacion |
| `delayTime` | `number` | `0` | Delay de carga inicial en ms |
| `loader` | `string \| ReactNode` | - | URL de imagen o componente loader |
| `className` | `string` | - | Clase CSS adicional |

---

### `useStepper(totalSteps, options?)`

Hook que maneja estado + direccion de movimiento.

```ts
const stepper = useStepper(5, {
  initialStep: 1,
  onChange: (step) => console.log(step),
});
```

| Retorno | Tipo | Descripcion |
|---------|------|-------------|
| `currentStep` | `number` | Paso actual (1-based) |
| `totalSteps` | `number` | Total de pasos |
| `direction` | `StepDirection` | `'next' \| 'back' \| 'initial'` — para `<Steps>` |
| `next()` | `() => void` | Avanzar |
| `prev()` | `() => void` | Retroceder |
| `goTo(n)` | `(n) => void` | Ir a paso especifico |
| `isFirst` | `boolean` | Es el primer paso? |
| `isLast` | `boolean` | Es el ultimo paso? |
| `progress` | `number` | 0 a 100 |

---

## Ejemplos

### Flujo completo con Stepper + Steps

```tsx
import { Stepper, Steps, useStepper } from 'componentes/stepper';

function Onboarding() {
  const stepper = useStepper(3);

  return (
    <div>
      <Stepper
        totalSteps={stepper.totalSteps}
        currentStep={stepper.currentStep}
        variant="dot"
      />

      <Steps
        currentStep={stepper.currentStep - 1}
        direction={stepper.direction}
        animation="slideUp"
      >
        <Steps.Item>
          <h2>Datos personales</h2>
          <FormPersonal />
        </Steps.Item>
        <Steps.Item>
          <h2>Verificacion</h2>
          <FormVerification />
        </Steps.Item>
        <Steps.Item>
          <h2>Confirmacion</h2>
          <Summary />
        </Steps.Item>
      </Steps>

      <button onClick={stepper.prev} disabled={stepper.isFirst}>Atras</button>
      <button onClick={stepper.next} disabled={stepper.isLast}>Siguiente</button>
    </div>
  );
}
```

### Curved con loader inicial

```tsx
<Steps
  currentStep={step}
  direction={direction}
  animation="slideUp"
  delayTime={500}
  loader="/assets/spinner.gif"
>
  <Steps.Item>Paso 1</Steps.Item>
  <Steps.Item>Paso 2</Steps.Item>
</Steps>
```

### Con fade y sin animacion

```tsx
<Steps currentStep={step} direction={direction} animation="fade">
  ...
</Steps>

<Steps currentStep={step} direction={direction} animation="none">
  ...
</Steps>
```

### Integracion con store externo

```tsx
// Redux
const stepData = useSelector((s) => s.session.data.stepper);
<Stepper totalSteps={stepData.total_steps} currentStep={stepData.current_step} variant="inline" />

// Zustand
const { current, total } = useOnboardingStore();
<Stepper totalSteps={total} currentStep={current} />
```

---

## Estilos

Todos los estilos estan en CSS Modules:

- `Stepper.module.css` — Estilos del indicador de progreso (dot, inline)
- `Steps.module.css` — Animaciones de transicion de contenido (slideUp, fade)

Los colores dinamicos se inyectan via CSS custom properties (`--stepper-active`, `--stepper-inactive`, etc.), manteniendo las reglas visuales 100% en CSS.

Para personalizar, podes:
1. Pasar `colors` prop para colores
2. Pasar `className` y hacer override con CSS mas especifico

---

## Estructura

```
componentes/stepper/
  index.ts
  README.md
  src/
    index.ts
    types.ts
    Stepper.tsx
    Stepper.module.css
    Steps.tsx
    Steps.module.css
    useStepper.ts
```
