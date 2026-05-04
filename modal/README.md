# Modal (Compound Component)

Dialogo modal con patron compound component y sistema de middleware para extension.

## Dependencias

Solo **React 17+**. Sin styled-components, sin Redux, sin localStorage.
Estilos en CSS Modules — compatibles con cualquier bundler.

## Instalacion

```tsx
import { Modal, useModal, useIdleTimer } from 'componentes/modal';
```

---

## Componentes

### `<Modal />` (Root)

| Prop | Tipo | Default | Descripcion |
|------|------|---------|-------------|
| `open` | `boolean` | **requerido** | Controla visibilidad |
| `onClose` | `(false) => void` | - | Callback al cerrar |
| `position` | `'top' \| 'center' \| 'bottom'` | `'center'` | Posicion vertical |
| `onlyPushButton` | `boolean` | `false` | Oculta close y overlay clickeable |
| `middleware` | `ModalMiddleware[]` | `[]` | Pipeline de transformaciones |
| `className` | `string` | - | Clase CSS del overlay |
| `dialogClassName` | `string` | - | Clase CSS del dialogo |

**Comportamiento automatico:** cierre con Escape, bloqueo de scroll, `role="dialog"`, animacion de entrada.

### `<Modal.Close />`

| Prop | Descripcion |
|------|-------------|
| `text` | Texto en lugar del icono X |
| `icon` | URL de icono personalizado |
| `children` | Contenido totalmente custom |

### `<Modal.Image />`

| Prop | Default | Descripcion |
|------|---------|-------------|
| `src` | - | URL de la imagen |
| `align` | `'center'` | `'left' \| 'center' \| 'right'` |
| `outside` | `false` | Posicionar fuera de limites |

### `<Modal.Header />`, `<Modal.Body />`, `<Modal.Footer />`

| Prop | Descripcion |
|------|-------------|
| `children` | Contenido JSX |

### `<Modal.Actions />`

Contenedor flex para botones.

### `<Modal.ActionButton />`

| Prop | Default | Descripcion |
|------|---------|-------------|
| `label` | - | Texto del boton |
| `children` | - | Contenido custom |
| `variant` | `'primary'` | `'primary' \| 'secondary' \| 'link'` |
| `disabled` | `false` | Deshabilitar |
| `autoClick` | - | Auto-click en N ms |
| `meta` | - | Datos arbitrarios para middleware |
| `onBeforeAction` | - | Callback individual. Retornar `false` cancela cierre |
| `onClick` | - | Callback post-middleware |
| `preventClose` | `false` | No cerrar al click |

---

## Sistema de extension: middleware + onBeforeAction

El Modal original tenia logica de negocio hardcodeada (reemplazo de texto dinamico, update de redux-form, tracking GTM, cookies en localStorage). Todo eso ahora se inyecta desde afuera via dos mecanismos:

### Opcion A: `onBeforeAction` (por boton)

Callback individual en cada boton. Se ejecuta ANTES de cerrar. Retornar `false` cancela el cierre.

```tsx
<Modal.ActionButton
  onBeforeAction={async (e) => {
    const valid = await validateForm();
    if (!valid) return false; // no cerrar
    await saveData();
  }}
>
  Guardar
</Modal.ActionButton>
```

### Opcion B: `middleware` (global en el root)

Pipeline que aplica a TODOS los `ActionButton` del modal. Dos hooks:

```ts
interface ModalMiddleware {
  /** Transforma el label/meta del boton ANTES de renderizar */
  transformButton?: (state: ActionButtonState) => ActionButtonState;
  /** Se ejecuta al click, ANTES de cerrar. Retornar false cancela */
  onAction?: (state: ActionButtonState, event: MouseEvent) => void | boolean | Promise<void | boolean>;
}
```

#### Ejemplo: Reemplazo de variables en botones

Equivalente al `findCoincident` + `actionsReplace` del ModalWrapper original:

```tsx
const textReplacer: ModalMiddleware = {
  transformButton: (state) => ({
    ...state,
    label: state.label
      ?.replace('{amount}', formatCurrency(offerAmount))
      ?.replace('{bank}', bankName),
  }),
};

<Modal {...modal.modalProps} middleware={[textReplacer]}>
  <Modal.Actions>
    <Modal.ActionButton label="Pedir {amount} en {bank}" />
    {/* Renderiza: "Pedir $50.000 en Banco Nacion" */}
  </Modal.Actions>
</Modal>
```

#### Ejemplo: Form update (equivalente a redux-form dispatch)

```tsx
const formUpdater: ModalMiddleware = {
  onAction: (state) => {
    if (state.meta?.field) {
      dispatch(change('Operation', state.meta.field, state.meta.value));
    }
  },
};

<Modal {...modal.modalProps} middleware={[formUpdater]}>
  <Modal.Actions>
    <Modal.ActionButton
      meta={{ field: 'bank_id', value: 'banco_nacion' }}
    >
      Seleccionar banco
    </Modal.ActionButton>
  </Modal.Actions>
</Modal>
```

#### Ejemplo: Tracking (equivalente a sendGtmModalBank)

```tsx
const tracker: ModalMiddleware = {
  onAction: (state) => {
    analytics.track('modal_action', {
      button: state.label,
      meta: state.meta,
    });
  },
};

<Modal middleware={[textReplacer, formUpdater, tracker]}>
```

#### Ejemplo: Cancelar cierre desde middleware

```tsx
const confirmMiddleware: ModalMiddleware = {
  onAction: async (state) => {
    if (state.meta?.requiresConfirm) {
      const ok = await showConfirmDialog();
      if (!ok) return false; // cancela el cierre
    }
  },
};
```

### Orden de ejecucion

Cuando un `ActionButton` es clickeado:

1. **`onBeforeAction`** del boton individual (puede cancelar con `return false`)
2. **`middleware[].onAction`** en orden de array (cualquiera puede cancelar)
3. **`onClick`** del boton
4. **`onClose`** del modal (si no se cancelo ni tiene `preventClose`)

---

## Hooks

### `useModal(options?)`

```tsx
const modal = useModal({
  initialOpen: false,
  onOpen: () => analytics.track('modal_open'),
  onClose: () => analytics.track('modal_close'),
});

<button onClick={modal.open}>Abrir</button>
<Modal {...modal.modalProps}>...</Modal>
```

### `useIdleTimer(options)`

Reemplazo independiente de ModalTime. Detecta inactividad del usuario y ejecuta un callback.

| Opcion | Default | Descripcion |
|--------|---------|-------------|
| `timeout` | `60000` | Ms de inactividad |
| `onIdle` | **requerido** | Callback al expirar |
| `enabled` | `true` | Habilitar/deshabilitar |
| `once` | `false` | Disparar una sola vez |
| `events` | `['click','mousemove',...]` | Eventos a monitorear |

Eventos monitoreados por defecto: `click`, `mousemove`, `mousedown`, `touchstart`, `touchmove`, `scroll`, `keydown`, `keyup` (los mismos 8 del ModalTime original + `mousedown`).

```tsx
const modal = useModal();

useIdleTimer({
  timeout: 100000,
  onIdle: () => modal.open(),
  once: true,
});

<Modal {...modal.modalProps}>
  <Modal.Body>Sigues ahi?</Modal.Body>
  <Modal.Actions>
    <Modal.ActionButton>Si, estoy aqui</Modal.ActionButton>
  </Modal.Actions>
</Modal>
```

---

## Migracion desde el Modal legacy

| Legacy | Nuevo |
|--------|-------|
| `onOpen={true}` | `open={true}` |
| `onClose={fn}` | `onClose={fn}` |
| `header={{ title: '<h5>Hi</h5>' }}` |  |
| `body={{ children: '<p>text</p>' }}` |  |
| `body={{ children: <Comp /> }}` | `<Modal.Body><Comp /></Modal.Body>` |
| `image={{ src, position }}` | `<Modal.Image src={src} align={position} />` |
| `actionButtons={[{cta, replace}]}` | `middleware={[textReplacer]}` + `<Modal.ActionButton label={cta}>` |
| `formUpdate(field, value)` | `middleware={[formUpdater]}` + `meta={{ field, value }}` |
| `sendGtmModalBank(...)` | `middleware={[tracker]}` |
| `type="cookies"` + localStorage | `onBeforeAction` que ejecuta la logica deseada |
| `<ModalTime time={N} />` | `useIdleTimer({ timeout: N, onIdle: ... })` |

---

## Estilos

Todos en `Modal.module.css`. Incluye:
- Overlay con posicionamiento (top/center/bottom)
- Dialogo con animacion de entrada (`modalSlideIn`)
- Boton close con hover
- Imagen responsive con media queries
- Header, body, footer con tipografia
- Botones con 3 variantes (primary, secondary, link) y estados (hover, focus, disabled)

Para personalizar: `className`, `dialogClassName`, y clases en cada sub-componente.

---

## Estructura

```
componentes/modal/
  index.ts
  README.md
  src/
    index.ts
    types.ts
    Modal.tsx
    Modal.module.css
    useModal.ts
    useIdleTimer.ts
```
