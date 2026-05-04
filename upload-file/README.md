# UploadFile

Componente de carga de archivo independiente. Sin Redux, sin styled-components, sin dependencias de estado global.

**NOTA:** 
Por el momento solo es para archivos individuales y se visualiza es el nombre del mismo

## Dependencias

Solo **React ^19+**. Estilos en CSS Modules.
`heic2any` es una **peer dependency** — se importa dinámicamente solo si el usuario sube un archivo HEIC/HEIF.

## Instalacion

```tsx
import { UploadFile, useFileUpload } from 'componentes/upload-file';
```

---

## `<UploadFile />`

| Prop | Tipo | Default | Descripcion |
|------|------|---------|-------------|
| `name` | `string` | **requerido** | ID del input y prefijo del nombre de archivo generado |
| `label` | `string` | `'Subir archivo'` | Etiqueta principal del área |
| `placeholder` | `string` | - | Texto de ayuda cuando no hay archivo |
| `disabled` | `boolean` | `false` | Deshabilita el componente |
| `supportedFiletypes` | `string[]` | `['jpg','jpeg','png','pdf','heic','heif']` | Extensiones aceptadas |
| `maxSize` | `number` | `5242880` (5 MB) | Tamaño máximo en bytes |
| `compressFrom` | `number` | `1048576` (1 MB) | Umbral a partir del cual se comprime |
| `compressQuality` | `number` | `0.7` | Calidad de compresión 0–1 |
| `icon` | `string` | - | URL del icono en el área de carga |
| `btn` | `{ text?, src? }` | - | Configuracion del botón |
| `iconMsgError` | `string` | - | URL del icono de error |
| `onChange` | `(fileInfo: FileInfo) => void` | - | Callback con el resultado |
| `className` | `string` | - | Clase CSS adicional |

### `FileInfo`

```ts
interface FileInfo {
  name: string;    // nombre generado: "{name}_{YYYY-MM-DD}.{ext}"
  type: string;    // MIME type resultante
  baseURL: string; // data URL base64 completa
}
```

---

## Ejemplo basico

```tsx
<UploadFile
  name="comprobante"
  label="Sube tu comprobante de pago"
  placeholder="PNG, JPG o PDF hasta 5 MB"
  onChange={(info) => {
    console.log(info.name);    // "comprobante.jpg"
    console.log(info.type);    // "image/jpeg"
    console.log(info.baseURL); // "data:image/jpeg;base64,..."
  }}
/>
```

## Con formatos y tamaño custom

```tsx
<UploadFile
  name="dni"
  label="Foto del DNI"
  placeholder="JPG o PNG, máximo 10 MB"
  supportedFiletypes={['jpg', 'jpeg', 'png', 'heic']}
  maxSize={10 * 1024 * 1024}
  compressQuality={0.8}
  onChange={handleDNI}
/>
```

## Con icono y botón personalizado

```tsx
<UploadFile
  name="profile"
  label="Foto de Perfil"
  icon="/icons/profile.svg"
  btn={{ text: 'Elegir archivo' }}
  iconMsgError="/icons/warning.svg"
  onChange={handleProfile}
/>
```

## Solo modo lectura (deshabilitado)

```tsx
<UploadFile
  name="archivo"
  label="Documento adjunto"
  disabled={true}
/>
```

---

## `useFileUpload` (hook)

Si necesitas control total sobre la UI, usa el hook directamente:

```tsx
const {
  loading,
  error,
  fileName,
  dragActive,
  handleChange,
  handleDragEnter,
  handleDragLeave,
  handleDragOver,
  handleDrop,
} = useFileUpload({
  name: 'mi-campo',
  supportedFiletypes: ['jpg', 'png'],
  maxSize: 5 * 1024 * 1024,
  onChange: (info) => console.log(info),
});
```

---

## Pipeline de procesamiento

Cuando el usuario selecciona o arrastra un archivo, el pipeline es:

1. **Validación de tamaño** — rechaza si supera `maxSize`
2. **Validación de formato** — rechaza si la extensión no está en `supportedFiletypes`
3. **Conversión HEIC/HEIF → JPEG** — usando `heic2any` (import dinámico, opcional)
4. **Compresión** — si el archivo supera `compressFrom` y es imagen, se comprime con Canvas API y `quality = compressQuality`
5. **Base64** — `FileReader.readAsDataURL()`
6. **`onChange(fileInfo)`** — entrega el resultado al consumidor

---

## Tematización

El componente acepta CSS custom properties para colores:

```css
.miContenedor {
  --upload-bg: #e8f4ff;
  --upload-accent: #0055cc;
  --upload-text: #111111;
  --upload-subtext: #555555;
  --upload-error: #cc0000;
}
```

| Variable | Default | Uso |
|----------|---------|-----|
| `--upload-bg` | `#e8f0fe` | Fondo del área de carga |
| `--upload-accent` | `#0082ff` | Color del botón y borde drag-active |
| `--upload-text` | `#333333` | Color del label principal |
| `--upload-subtext` | `#666666` | Color del placeholder / nombre de archivo |
| `--upload-error` | `#d32f2f` | Color del mensaje de error |

---

## Migracion desde el UploadFile legacy

| Legacy | Nuevo |
|--------|-------|
| `input={{ name }}` (redux-form) | `name="..."` (prop directa) |
| `dispatch(change('Operation', name, fileInfo))` | `onChange(fileInfo)` |
| `bs.config.uploader.compress_quality` | `compressQuality={0.7}` |
| `bs.config.uploader.compress_from` | `compressFrom={1048576}` |
| `bs.config.uploader.supported_filetype` | `supportedFiletypes={['jpg','png']}` |
| `bs.config.uploader.max_size` | `maxSize={5242880}` |
| Nombre con userNIF del store | Nombre: `{name}_{YYYY-MM-DD}.{ext}` |

---

## Estructura

```
componentes/upload-file/
  index.ts
  README.md
  src/
    index.ts
    types.ts
    useFileUpload.ts
    UploadFile.tsx
    UploadFile.module.css
```
