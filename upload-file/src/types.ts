export interface FileInfo {
  /** Nombre del archivo generado (sin ruta) */
  name: string;
  /** MIME type resultante (puede diferir del original si se convirtio HEIC→JPEG) */
  type: string;
  /** Contenido del archivo en base64 (data URL completa) */
  baseURL: string;
}

export interface UploadFileProps {
  /** Nombre del campo — se usa como id del <input> y en el nombre del archivo generado */
  name: string;
  /** Etiqueta principal del área de carga */
  label?: string;
  /** Texto de ayuda cuando no hay archivo seleccionado */
  placeholder?: string;
  /** Deshabilitar el componente */
  disabled?: boolean;
  /** Extensiones permitidas, p.ej. ['jpg','png','pdf'] */
  supportedFiletypes?: string[] | undefined ;
  /** Tamaño máximo en bytes (default 5 MB) */
  maxSize?: number;
  /** A partir de qué tamaño se comprime la imagen (bytes, default 1 MB) */
  compressFrom?: number;
  /** Calidad de compresión 0–1 (default 0.7) */
  compressQuality?: number;
  /** URL del icono que se muestra en el área de carga */
  icon?: string;
  /** Configuración del botón de carga */
  btn?: {
    /** Texto del botón */
    text?: string;
    /** URL de icono para el botón */
    src?: string;
  };
  /** URL del icono de error */
  iconMsgError?: string;
  /** Callback con la información del archivo procesado */
  onChange?: (fileInfo: FileInfo) => void;
  /** Clase CSS adicional para el contenedor raíz */
  className?: string;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export interface UseFileUploadOptions {
  name: string;
  supportedFiletypes?: string[] | undefined;
  maxSize?: number | undefined;
  compressFrom?: number | undefined;
  compressQuality?: number | undefined;
  onChange?: ((fileInfo: FileInfo) => void) | undefined;
}

export interface UseFileUploadReturn {
  loading: boolean;
  error: string | null;
  fileName: string | null;
  dragActive: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleDragEnter: (e: React.DragEvent) => void;
  handleDragLeave: (e: React.DragEvent) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent) => void;
}
