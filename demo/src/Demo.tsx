import React, { useState, useCallback } from 'react';
import { Stepper, Steps, useStepper } from 'componentes/stepper';
import { Modal, useModal, useIdleTimer } from 'componentes/modal';
import type { ModalMiddleware } from 'componentes/modal';
import UploadFile, { useFileUpload } from '@jasura/upload-file';
import type { FileInfo } from '@jasura/upload-file';
import '@jasura/upload-file/styles';
import css from './demo.module.css';

// ═══════════════════════════════════════════════════════════════════════════════
// STEPPER DEMOS
// ═══════════════════════════════════════════════════════════════════════════════

function StepperDotDemo() {
  const stepper = useStepper(5);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Variante: dot</div>
      <Stepper
        totalSteps={stepper.totalSteps}
        currentStep={stepper.currentStep}
        variant="dot"
      />
      <div className={css.controls}>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.prev} disabled={stepper.isFirst}>
          Atras
        </button>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.next} disabled={stepper.isLast}>
          Siguiente
        </button>
        <span className={css.badge}>
          Paso {stepper.currentStep} de {stepper.totalSteps} — {Math.round(stepper.progress)}%
        </span>
      </div>
    </div>
  );
}

function StepperDotCustomDemo() {
  const stepper = useStepper(4);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Variante: dot — colores custom</div>
      <Stepper
        totalSteps={stepper.totalSteps}
        currentStep={stepper.currentStep}
        variant="dot"
        colors={{ active: '#e94560', inactive: '#ffd1d9' }}
      />
      <div className={css.controls}>
        <button className={`${css.btn} ${css.btnDanger}`} onClick={stepper.prev} disabled={stepper.isFirst}>
          Atras
        </button>
        <button className={`${css.btn} ${css.btnDanger}`} onClick={stepper.next} disabled={stepper.isLast}>
          Siguiente
        </button>
      </div>
    </div>
  );
}

function StepperInlineDemo() {
  const stepper = useStepper(4);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Variante: inline</div>
      <Stepper
        totalSteps={stepper.totalSteps}
        currentStep={stepper.currentStep}
        variant="inline"
        colors={{ active: '#10b981', inactive: '#d1fae5' }}
      />
      <div className={css.controls}>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.prev} disabled={stepper.isFirst}>
          Atras
        </button>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.next} disabled={stepper.isLast}>
          Siguiente
        </button>
      </div>
    </div>
  );
}

function StepperInlineIndicatorDemo() {
  const stepper = useStepper(5);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Variante: inline — con indicador y label</div>
      <Stepper
        totalSteps={stepper.totalSteps}
        currentStep={stepper.currentStep}
        variant="inline"
        showIndicator
        label="PASO"
        colors={{ active: '#8b5cf6', inactive: '#ede9fe' }}
      />
      <div className={css.controls}>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.prev} disabled={stepper.isFirst}>
          Atras
        </button>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.next} disabled={stepper.isLast}>
          Siguiente
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEPS (TRANSICIONES ANIMADAS) DEMO
// ═══════════════════════════════════════════════════════════════════════════════

function StepsAnimationDemo() {
  const stepper = useStepper(4);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Steps + Stepper — Flujo completo con slideUp</div>
      <Stepper
        totalSteps={stepper.totalSteps}
        currentStep={stepper.currentStep}
        variant="dot"
        colors={{ active: '#0082ff', inactive: '#c7d2fe' }}
      />
      <Steps
        currentStep={stepper.currentStep - 1}
        direction={stepper.direction}
        animation="slideUp"
      >
        <Steps.Item>
          <div className={css.stepContent}>
            <div className={css.stepContentIcon}>&#128100;</div>
            <div className={css.stepContentTitle}>Datos personales</div>
            <div className={css.stepContentText}>Nombre, email, telefono</div>
          </div>
        </Steps.Item>
        <Steps.Item>
          <div className={css.stepContent}>
            <div className={css.stepContentIcon}>&#128179;</div>
            <div className={css.stepContentTitle}>Datos bancarios</div>
            <div className={css.stepContentText}>CBU, entidad bancaria</div>
          </div>
        </Steps.Item>
        <Steps.Item>
          <div className={css.stepContent}>
            <div className={css.stepContentIcon}>&#128196;</div>
            <div className={css.stepContentTitle}>Verificacion</div>
            <div className={css.stepContentText}>Subi foto de tu DNI</div>
          </div>
        </Steps.Item>
        <Steps.Item>
          <div className={css.stepContent}>
            <div className={css.stepContentIcon}>&#9989;</div>
            <div className={css.stepContentTitle}>Confirmacion</div>
            <div className={css.stepContentText}>Revisa y confirma tus datos</div>
          </div>
        </Steps.Item>
      </Steps>
      <div className={css.controls}>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.prev} disabled={stepper.isFirst}>
          Atras
        </button>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.next} disabled={stepper.isLast}>
          Siguiente
        </button>
        <span className={css.badge}>direction: {stepper.direction}</span>
      </div>
    </div>
  );
}

function StepsFadeDemo() {
  const stepper = useStepper(3);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Steps — Animacion fade</div>
      <Stepper
        totalSteps={stepper.totalSteps}
        currentStep={stepper.currentStep}
        variant="inline"
        colors={{ active: '#f59e0b', inactive: '#fef3c7' }}
      />
      <Steps
        currentStep={stepper.currentStep - 1}
        direction={stepper.direction}
        animation="fade"
      >
        <Steps.Item>
          <div className={css.stepContent}>
            <div className={css.stepContentTitle}>Selecciona tu plan</div>
          </div>
        </Steps.Item>
        <Steps.Item>
          <div className={css.stepContent}>
            <div className={css.stepContentTitle}>Metodo de pago</div>
          </div>
        </Steps.Item>
        <Steps.Item>
          <div className={css.stepContent}>
            <div className={css.stepContentTitle}>Listo!</div>
          </div>
        </Steps.Item>
      </Steps>
      <div className={css.controls}>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.prev} disabled={stepper.isFirst}>
          Atras
        </button>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={stepper.next} disabled={stepper.isLast}>
          Siguiente
        </button>
      </div>
    </div>
  );
}

function StepsGoToDemo() {
  const stepper = useStepper(5);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Steps — Navegacion directa con goTo()</div>
      <Stepper
        totalSteps={stepper.totalSteps}
        currentStep={stepper.currentStep}
        variant="dot"
      />
      <Steps currentStep={stepper.currentStep - 1} direction={stepper.direction} animation="slideUp">
        {[1, 2, 3, 4, 5].map((n) => (
          <Steps.Item key={n}>
            <div className={css.stepContent}>
              <div className={css.stepContentTitle}>Contenido del paso {n}</div>
            </div>
          </Steps.Item>
        ))}
      </Steps>
      <div className={css.controls}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            className={`${css.btn} ${n === stepper.currentStep ? css.btnPrimary : ''}`}
            onClick={() => stepper.goTo(n)}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MODAL DEMOS
// ═══════════════════════════════════════════════════════════════════════════════

function ModalBasicDemo() {
  const modal = useModal();

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Modal basico</div>
      <p className={css.description}>Modal simple con header, body y un boton de accion.</p>
      <button className={`${css.btn} ${css.btnPrimary}`} onClick={modal.open}>
        Abrir modal basico
      </button>
      <Modal {...modal.modalProps}>
        <Modal.Close />
        <Modal.Header>Bienvenido</Modal.Header>
        <Modal.Body>
          <p>Este es un modal basico con contenido JSX directo.</p>
          <p>Podes cerrarlo con el boton X, clickeando el overlay, o presionando Escape.</p>
        </Modal.Body>
        <Modal.Actions>
          <Modal.ActionButton>Entendido</Modal.ActionButton>
        </Modal.Actions>
      </Modal>
    </div>
  );
}

function ModalPositionsDemo() {
  const modalTop = useModal();
  const modalCenter = useModal();
  const modalBottom = useModal();

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Modal — Posiciones</div>
      <p className={css.description}>El modal puede posicionarse arriba, centro o abajo.</p>
      <div className={css.controls}>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={modalTop.open}>Top</button>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={modalCenter.open}>Center</button>
        <button className={`${css.btn} ${css.btnPrimary}`} onClick={modalBottom.open}>Bottom</button>
      </div>

      <Modal {...modalTop.modalProps} position="top">
        <Modal.Close />
        <Modal.Header>Posicion: top</Modal.Header>
        <Modal.Body><p>Anclado arriba de la pantalla.</p></Modal.Body>
        <Modal.Actions><Modal.ActionButton>OK</Modal.ActionButton></Modal.Actions>
      </Modal>

      <Modal {...modalCenter.modalProps} position="center">
        <Modal.Close />
        <Modal.Header>Posicion: center</Modal.Header>
        <Modal.Body><p>Centrado verticalmente (default).</p></Modal.Body>
        <Modal.Actions><Modal.ActionButton>OK</Modal.ActionButton></Modal.Actions>
      </Modal>

      <Modal {...modalBottom.modalProps} position="bottom">
        <Modal.Close />
        <Modal.Header>Posicion: bottom</Modal.Header>
        <Modal.Body><p>Anclado abajo de la pantalla.</p></Modal.Body>
        <Modal.Actions><Modal.ActionButton>OK</Modal.ActionButton></Modal.Actions>
      </Modal>
    </div>
  );
}

function ModalButtonsDemo() {
  const modal = useModal();

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Modal — Variantes de botones</div>
      <button className={`${css.btn} ${css.btnPrimary}`} onClick={modal.open}>
        Abrir
      </button>
      <Modal {...modal.modalProps}>
        <Modal.Close />
        <Modal.Header>Elige una opcion</Modal.Header>
        <Modal.Body><p>Tres variantes de boton disponibles.</p></Modal.Body>
        <Modal.Actions>
          <Modal.ActionButton variant="primary">Primary</Modal.ActionButton>
          <Modal.ActionButton variant="secondary">Secondary</Modal.ActionButton>
          <Modal.ActionButton variant="link">Link</Modal.ActionButton>
        </Modal.Actions>
      </Modal>
    </div>
  );
}

function ModalOnlyPushDemo() {
  const modal = useModal();

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Modal — onlyPushButton (sin X, sin overlay clickeable)</div>
      <p className={css.description}>Solo se cierra con el boton de accion. Sin escape, sin X, sin click afuera.</p>
      <button className={`${css.btn} ${css.btnDanger}`} onClick={modal.open}>
        Abrir modal obligatorio
      </button>
      <Modal {...modal.modalProps} onlyPushButton>
        <Modal.Header>Acepta los terminos</Modal.Header>
        <Modal.Body>
          <p>Debes aceptar para continuar. No hay forma de cerrar sin el boton.</p>
        </Modal.Body>
        <Modal.Actions>
          <Modal.ActionButton>Acepto los terminos</Modal.ActionButton>
        </Modal.Actions>
      </Modal>
    </div>
  );
}

function ModalOnBeforeActionDemo() {
  const modal = useModal();
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) => setLog((prev) => [`> ${msg}`, ...prev].slice(0, 8));

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Modal — onBeforeAction (cancelable)</div>
      <p className={css.description}>
        El boton "Guardar" valida antes de cerrar. Si falla, retorna <code>false</code> y el modal no se cierra.
      </p>
      <button className={`${css.btn} ${css.btnPrimary}`} onClick={modal.open}>
        Abrir
      </button>
      <Modal {...modal.modalProps}>
        <Modal.Close />
        <Modal.Header>Guardar cambios?</Modal.Header>
        <Modal.Body><p>El boton "Guardar" tiene 50% de chance de fallar la validacion.</p></Modal.Body>
        <Modal.Actions>
          <Modal.ActionButton
            onBeforeAction={() => {
              const ok = Math.random() > 0.5;
              addLog(ok ? 'Validacion exitosa, cerrando...' : 'Validacion fallida, modal NO se cierra');
              return ok; // false cancela el cierre
            }}
          >
            Guardar
          </Modal.ActionButton>
          <Modal.ActionButton
            variant="secondary"
            onClick={() => addLog('Cancelado por el usuario')}
          >
            Cancelar
          </Modal.ActionButton>
        </Modal.Actions>
      </Modal>
      {log.length > 0 && <div className={css.log}>{log.join('\n')}</div>}
    </div>
  );
}

function ModalMiddlewareDemo() {
  const modal = useModal();
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) => setLog((prev) => [`> ${msg}`, ...prev].slice(0, 10));

  // Middleware 1: Reemplazar variables en labels
  const textReplacer: ModalMiddleware = {
    transformButton: (state) => ({
      ...state,
      label: state.label
        ?.replace('{amount}', '$50.000')
        ?.replace('{bank}', 'Banco Nacion'),
    }),
  };

  // Middleware 2: Tracking
  const tracker: ModalMiddleware = {
    onAction: (state) => {
      addLog(`[tracking] boton: "${state.label}" | meta: ${JSON.stringify(state.meta || {})}`);
    },
  };

  // Middleware 3: Form update simulado
  const formUpdater: ModalMiddleware = {
    onAction: (state) => {
      if (state.meta?.field) {
        addLog(`[form] dispatch(change("Operation", "${state.meta.field}", "${state.meta.value}"))`);
      }
    },
  };

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Modal — Pipeline de middleware</div>
      <p className={css.description}>
        3 middlewares encadenados: <strong>textReplacer</strong> (transforma labels),{' '}
        <strong>tracker</strong> (loguea acciones), <strong>formUpdater</strong> (simula dispatch a redux-form).
      </p>
      <button className={`${css.btn} ${css.btnPrimary}`} onClick={modal.open}>
        Abrir
      </button>
      <Modal {...modal.modalProps} middleware={[textReplacer, tracker, formUpdater]}>
        <Modal.Close />
        <Modal.Header>Selecciona una opcion</Modal.Header>
        <Modal.Body>
          <p>Los labels tienen variables <code>{'{amount}'}</code> y <code>{'{bank}'}</code> que el middleware reemplaza.</p>
        </Modal.Body>
        <Modal.Actions>
          <Modal.ActionButton
            label="Pedir {amount} en {bank}"
            meta={{ field: 'loan_amount', value: '50000' }}
          />
          <Modal.ActionButton
            variant="secondary"
            label="Ver mas opciones en {bank}"
            meta={{ action: 'view_more' }}
          />
          <Modal.ActionButton variant="link">
            Cancelar
          </Modal.ActionButton>
        </Modal.Actions>
      </Modal>
      {log.length > 0 && <div className={css.log}>{log.join('\n')}</div>}
    </div>
  );
}

function ModalAutoClickDemo() {
  const modal = useModal();
  const [log, setLog] = useState<string[]>([]);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Modal — autoClick (redireccion automatica)</div>
      <p className={css.description}>El boton se ejecuta automaticamente despues de 3 segundos.</p>
      <button className={`${css.btn} ${css.btnPrimary}`} onClick={modal.open}>
        Abrir
      </button>
      <Modal {...modal.modalProps}>
        <Modal.Close />
        <Modal.Header>Redirigiendo...</Modal.Header>
        <Modal.Body><p>Seras redirigido automaticamente en 3 segundos.</p></Modal.Body>
        <Modal.Actions>
          <Modal.ActionButton
            autoClick={3000}
            onClick={() => setLog((prev) => ['> Auto-click ejecutado!', ...prev].slice(0, 5))}
          >
            Continuar (auto 3s)
          </Modal.ActionButton>
        </Modal.Actions>
      </Modal>
      {log.length > 0 && <div className={css.log}>{log.join('\n')}</div>}
    </div>
  );
}

function ModalIdleTimerDemo() {
  const modal = useModal();
  const [enabled, setEnabled] = useState(false);

  useIdleTimer({
    timeout: 5000,
    onIdle: () => modal.open(),
    enabled,
    once: true,
  });

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>useIdleTimer — Modal por inactividad</div>
      <p className={css.description}>
        Activa el timer y deja de mover el mouse por 5 segundos. Se dispara una sola vez (<code>once: true</code>).
      </p>
      <div className={css.controls}>
        <button
          className={`${css.btn} ${enabled ? css.btnDanger : css.btnPrimary}`}
          onClick={() => setEnabled(!enabled)}
        >
          {enabled ? 'Desactivar timer' : 'Activar idle timer (5s)'}
        </button>
        {enabled && <span className={css.badge}>Timer activo — no toques nada por 5s</span>}
      </div>
      <Modal {...modal.modalProps}>
        <Modal.Close />
        <Modal.Header>Sigues ahi?</Modal.Header>
        <Modal.Body><p>Detectamos que no hubo actividad en los ultimos 5 segundos.</p></Modal.Body>
        <Modal.Actions>
          <Modal.ActionButton onClick={() => setEnabled(false)}>Si, estoy aqui</Modal.ActionButton>
        </Modal.Actions>
      </Modal>
    </div>
  );
}

function ModalPreventCloseDemo() {
  const modal = useModal();
  const [count, setCount] = useState(0);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>Modal — preventClose + interaccion interna</div>
      <p className={css.description}>Un boton incrementa un contador sin cerrar el modal.</p>
      <button className={`${css.btn} ${css.btnPrimary}`} onClick={() => { setCount(0); modal.open(); }}>
        Abrir
      </button>
      <Modal {...modal.modalProps}>
        <Modal.Close />
        <Modal.Header>Contador interactivo</Modal.Header>
        <Modal.Body>
          <p>Clicks: <strong>{count}</strong></p>
        </Modal.Body>
        <Modal.Actions>
          <Modal.ActionButton
            variant="secondary"
            preventClose
            onClick={() => setCount((c) => c + 1)}
          >
            +1 (no cierra)
          </Modal.ActionButton>
          <Modal.ActionButton>Cerrar con {count} clicks</Modal.ActionButton>
        </Modal.Actions>
      </Modal>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// UPLOAD FILE DEMOS
// ═══════════════════════════════════════════════════════════════════════════════

function UploadFileBasicDemo() {
  const [result, setResult] = useState<FileInfo | null>(null);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>UploadFile — basico</div>
      <p className={css.description}>
        Formatos: JPG, PNG, PDF. Tamaño maximo: 5 MB. Arrastra un archivo o haz click en "Subir".
      </p>
      <UploadFile
        name="archivo_basico"
        label="Sube tu documento"
        placeholder="JPG, PNG o PDF hasta 5 MB"
        onChange={setResult}
      />
      {result && (
        <div className={css.log}>
          {'> '}name: {result.name}{'\n'}
          {'> '}type: {result.type}{'\n'}
          {'> '}baseURL: {result.baseURL.slice(0, 60)}...
        </div>
      )}
    </div>
  );
}

function UploadFileDragDropDemo() {
  const [result, setResult] = useState<FileInfo | null>(null);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>UploadFile — drag & drop</div>
      <p className={css.description}>
        Arrastra un archivo directamente sobre el area. El borde punteado indica que el area esta activa.
      </p>
      <UploadFile
        name="archivo_drag"
        label="Arrastra tu archivo aqui"
        placeholder="O haz click para buscar"
        btn={{ text: 'Elegir' }}
        onChange={setResult}
      />
      {result && (
        <div className={css.log}>{'> '}Archivo procesado: {result.name}</div>
      )}
    </div>
  );
}

function UploadFileFormatsDemo() {
  const [result, setResult] = useState<FileInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>UploadFile — formatos y tamaño custom</div>
      <p className={css.description}>
        Solo acepta <strong>PNG</strong> de hasta <strong>2 MB</strong>. Prueba subir otro formato para ver el error.
      </p>
      <UploadFile
        name="archivo_png"
        label="Solo PNG permitido"
        placeholder="Maximo 2 MB"
        supportedFiletypes={['png']}
        maxSize={2 * 1024 * 1024}
        onChange={(info) => { setResult(info); setError(null); }}
      />
      {result && (
        <div className={css.log}>{'> '}OK: {result.name} ({result.type})</div>
      )}
    </div>
  );
}

function UploadFileDisabledDemo() {
  return (
    <div className={css.card}>
      <div className={css.cardLabel}>UploadFile — deshabilitado</div>
      <p className={css.description}>El componente en estado <code>disabled</code>.</p>
      <UploadFile
        name="archivo_disabled"
        label="Campo deshabilitado"
        placeholder="No se puede interactuar"
        disabled={true}
      />
    </div>
  );
}

function UploadFileThemedDemo() {
  const [result, setResult] = useState<FileInfo | null>(null);

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>UploadFile — tema custom (CSS variables)</div>
      <p className={css.description}>
        Colores controlados con <code>--upload-bg</code>, <code>--upload-accent</code>, etc.
      </p>
      <div style={{
        '--upload-bg': '#fff0f6',
        '--upload-accent': '#c2185b',
        '--upload-text': '#880e4f',
        '--upload-subtext': '#ad1457',
      } as React.CSSProperties}>
        <UploadFile
          name="archivo_themed"
          label="Sube tu comprobante"
          placeholder="JPG, PNG o PDF"
          btn={{ text: 'Adjuntar' }}
          onChange={setResult}
        />
      </div>
      {result && (
        <div className={css.log}>{'> '}Archivo: {result.name}</div>
      )}
    </div>
  );
}

function UploadFileHookDemo() {
  const [log, setLog] = useState<string[]>([]);

  const upload = useFileUpload({
    name: 'custom_ui',
    supportedFiletypes: ['jpg', 'jpeg', 'png'],
    maxSize: 5 * 1024 * 1024,
    onChange: (info) => {
      setLog((prev) => [
        `> ${info.name} (${info.type})`,
        `> base64 length: ${info.baseURL.length} chars`,
        ...prev,
      ].slice(0, 6));
    },
  });

  return (
    <div className={css.card}>
      <div className={css.cardLabel}>useFileUpload — UI completamente custom</div>
      <p className={css.description}>
        El hook expone toda la logica. Esta UI es propia, sin el componente UploadFile.
      </p>
      <div
        style={{
          border: upload.dragActive ? '2px dashed #0082ff' : '2px dashed #ccc',
          borderRadius: 12,
          padding: '24px',
          textAlign: 'center',
          background: upload.dragActive ? '#e8f0fe' : '#fafafa',
          transition: 'all 0.2s',
          position: 'relative',
        }}
        onDragEnter={upload.handleDragEnter}
        onDragLeave={upload.handleDragLeave}
        onDragOver={upload.handleDragOver}
        onDrop={upload.handleDrop}
      >
        <input
          id="custom-upload"
          type="file"
          style={{ display: 'none' }}
          onChange={upload.handleChange}
          accept=".jpg,.jpeg,.png"
        />
        <label htmlFor="custom-upload" style={{ cursor: 'pointer' }}>
          {upload.loading ? (
            <span>Procesando...</span>
          ) : upload.dragActive ? (
            <span>Suelta el archivo aqui</span>
          ) : (
            <span>
              {upload.fileName
                ? `✓ ${upload.fileName}`
                : 'Haz click o arrastra una imagen JPG/PNG'}
            </span>
          )}
        </label>
        {upload.error && (
          <p style={{ color: '#d32f2f', marginTop: 8, fontSize: '0.8rem' }}>{upload.error}</p>
        )}
      </div>
      {log.length > 0 && <div className={css.log}>{log.join('\n')}</div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN DEMO
// ═══════════════════════════════════════════════════════════════════════════════

export function Demo() {
  return (
    <div className={css.page}>
      <h1 className={css.title}>Componentes</h1>
      <p className={css.subtitle}>Stepper, Modal y UploadFile — Demo visual de todas las variantes y funcionalidades</p>

      {/* ─── STEPPER ──────────────────────────────────────── */}
      <section className={css.section}>
        <h2 className={css.sectionTitle}>Stepper</h2>

        <h3 className={css.sectionSubtitle}>Dot</h3>
        <StepperDotDemo />
        <StepperDotCustomDemo />

        <h3 className={css.sectionSubtitle}>Inline</h3>
        <StepperInlineDemo />
        <StepperInlineIndicatorDemo />

      </section>

      <div className={css.separator} />

      {/* ─── STEPS ────────────────────────────────────────── */}
      <section className={css.section}>
        <h2 className={css.sectionTitle}>Steps (transiciones animadas)</h2>

        <h3 className={css.sectionSubtitle}>slideUp</h3>
        <StepsAnimationDemo />

        <h3 className={css.sectionSubtitle}>fade</h3>
        <StepsFadeDemo />

        <h3 className={css.sectionSubtitle}>Navegacion directa con goTo()</h3>
        <StepsGoToDemo />
      </section>

      <div className={css.separator} />

      {/* ─── MODAL ────────────────────────────────────────── */}
      <section className={css.section}>
        <h2 className={css.sectionTitle}>Modal</h2>

        <h3 className={css.sectionSubtitle}>Basico</h3>
        <ModalBasicDemo />

        <h3 className={css.sectionSubtitle}>Posiciones</h3>
        <ModalPositionsDemo />

        <h3 className={css.sectionSubtitle}>Variantes de botones</h3>
        <ModalButtonsDemo />

        <h3 className={css.sectionSubtitle}>Comportamiento</h3>
        <ModalOnlyPushDemo />
        <ModalAutoClickDemo />
        <ModalPreventCloseDemo />

        <h3 className={css.sectionSubtitle}>Extension: onBeforeAction</h3>
        <ModalOnBeforeActionDemo />

        <h3 className={css.sectionSubtitle}>Extension: Middleware pipeline</h3>
        <ModalMiddlewareDemo />

        <h3 className={css.sectionSubtitle}>useIdleTimer</h3>
        <ModalIdleTimerDemo />
      </section>

      <div className={css.separator} />

      {/* ─── UPLOAD FILE ──────────────────────────────────── */}
      <section className={css.section}>
        <h2 className={css.sectionTitle}>UploadFile</h2>

        <h3 className={css.sectionSubtitle}>Basico</h3>
        <UploadFileBasicDemo />
        <UploadFileDragDropDemo />

        <h3 className={css.sectionSubtitle}>Validacion</h3>
        <UploadFileFormatsDemo />
        <UploadFileDisabledDemo />

        <h3 className={css.sectionSubtitle}>Tematizacion</h3>
        <UploadFileThemedDemo />

        <h3 className={css.sectionSubtitle}>useFileUpload — hook directo</h3>
        <UploadFileHookDemo />
      </section>
    </div>
  );
}

export default Demo;
