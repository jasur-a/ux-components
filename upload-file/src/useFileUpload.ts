import { useState, useCallback } from 'react';
import type { UseFileUploadOptions, UseFileUploadReturn, FileInfo } from './types';

// ─── Extensiones ───────────────────────────────────────────────────────────────

const HEIC_EXTENSIONS = ['heic', 'heif'];
const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png',  'bmp', 'webp', 'gif'];

// ─── Utilidades ────────────────────────────────────────────────────────────────

function getExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() ?? '';
}

function buildFileName(originalName: string, outputExt: string): string {
  const baseName = originalName.replace(/\.[^/.]+$/, '');
  return `${baseName}.${outputExt}`;
}

async function convertHEICtoJPG(file: File): Promise<File> {
  try {
    // Importacion dinamica — heic2any es peer dep opcional
    const heic2any = (await import('heic2any')).default;

    const result = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.9 });
    const blobResult = Array.isArray(result) ? result[0] : result;

    if (!blobResult) {
      return file;
    }

    const newName = file.name.replace(/\.(heic|heif)$/i, '.jpg');

    return new File([blobResult], newName, { type: 'image/jpeg' });

  } catch {
    // Si heic2any no está instalado o falla, devolver el file original
    return file;
  }
}

async function compressImage(file: File, quality: number): Promise<File> {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }
          resolve(new File([blob], file.name, { type: blob.type }));
        },
        file.type || 'image/jpeg',
        quality,
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file); // sin compresion si falla
    };

    img.src = url;
  });
}

function getBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

const DEFAULT_SUPPORTED = ['pdf',  ...IMAGE_EXTENSIONS, ...HEIC_EXTENSIONS ];
const DEFAULT_MAX_SIZE = 5 * 1024 * 1024; // 5 MB
const DEFAULT_COMPRESS_FROM = 1 * 1024 * 1024; // 1 MB
const DEFAULT_COMPRESS_QUALITY = 0.7;

export function useFileUpload({
  name,
  supportedFiletypes = DEFAULT_SUPPORTED,
  maxSize = DEFAULT_MAX_SIZE,
  compressFrom = DEFAULT_COMPRESS_FROM,
  compressQuality = DEFAULT_COMPRESS_QUALITY,
  onChange,
}: UseFileUploadOptions): UseFileUploadReturn {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const processFile = useCallback(
    async (file: File) => {
      setLoading(true);
      setError(null);

      try {
        const ext = getExtension(file.name);
        const size = file.size;

        // Validacion de tamaño
        if (size > maxSize) {
          setError(`El peso máximo es de ${Math.round(maxSize / 1024 / 1024)} MB.`);
          return;
        }

        // Validacion de formato
        if (!supportedFiletypes.map((e) => e.toLowerCase()).includes(ext)) {
          setError(`Formato no permitido, solo se acepta: ${supportedFiletypes.join(', ')}.`);
          return;
        }

        let processedFile: File = file;

        // Conversion HEIC/HEIF → JPEG
        if (HEIC_EXTENSIONS.includes(ext)) {
          processedFile = await convertHEICtoJPG(processedFile);
        }

        // Compresion de imagen si supera el umbral
        const outputExt = HEIC_EXTENSIONS.includes(ext) ? 'jpg' : ext;
        if (
          processedFile.size > compressFrom &&
          IMAGE_EXTENSIONS.includes(outputExt)
        ) {
          processedFile = await compressImage(processedFile, compressQuality);
        }

        // Codificacion base64
        const base64 = await getBase64(processedFile);

        // Nombre de archivo
        const generatedName = buildFileName(name, outputExt);
        setFileName(file.name); // nombre original para mostrar en UI

        const fileInfo: FileInfo = {
          name: generatedName,
          type: processedFile.type,
          baseURL: base64,
        };

        onChange?.(fileInfo);
      } catch {
        setError('Error al procesar el archivo. Intenta nuevamente.');
      } finally {
        setLoading(false);
      }
    },
    [name, maxSize, supportedFiletypes, compressFrom, compressQuality, onChange],
  );

  // ─── Handlers ───────────────────────────────────────────────────────────────

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
      // Reset el input para permitir subir el mismo archivo dos veces
      e.target.value = '';
    },
    [processFile],
  );

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      const file = e.dataTransfer.files?.[0];
      if (file) processFile(file);
    },
    [processFile],
  );

  return {
    loading,
    error,
    fileName,
    dragActive,
    handleChange,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
  };
}
