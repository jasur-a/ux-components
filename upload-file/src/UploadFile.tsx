import * as React from 'react';
import type { UploadFileProps } from './types';
import { useFileUpload } from './useFileUpload';
import './UploadFile.css';

export function UploadFile({
  name,
  label = 'Upload File',
  placeholder,
  disabled = false,
  supportedFiletypes,
  maxSize,
  compressFrom,
  compressQuality,
  icon,
  btn,
  iconMsgError,
  onChange,
  className,
}: UploadFileProps) {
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
    name,
    supportedFiletypes,
    maxSize,
    compressFrom,
    compressQuality,
    onChange,
  });

  const zoneClasses = [
    'upload-file-zone',
    dragActive ? 'upload-file-drag-active' : '',
    disabled ? 'upload-file-disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={`upload-file-root ${className || ''}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className={zoneClasses}>
        <input
          id={name}
          type="file"
          className="upload-file-hidden-input"
          onChange={handleChange}
          disabled={disabled || loading}
          accept={supportedFiletypes?.map((ext) => `.${ext}`).join(',')}
          data-testid="upload-input"
        />

        <label
          htmlFor={name}
          className="upload-file-label"
          data-testid="upload-label"
        >
          {icon && (
            <img
              src={icon}
              alt=""
              className="upload-file-icon"
            />
          )}

          <div className="upload-file-text-container">
            <p className="upload-file-main-label">
              {label}
            </p>

            {fileName ? (
              <p className="upload-file-sub-label">
                {fileName}
              </p>
            ) : placeholder ? (
              <p className="upload-file-sub-label">
                {placeholder}
              </p>
            ) : null}
          </div>

          <span
            className="upload-file-btn"
            data-testid="upload-btn"
          >
            {loading ? (
              <span
                className="upload-file-spinner"
                data-testid="upload-spinner"
              />
            ) : btn?.src ? (
              <img
                src={btn.src}
                alt=""
                className="upload-file-btn-icon"
              />
            ) : (
              btn?.text || 'Subir'
            )}
          </span>
        </label>
      </div>

      {error && (
        <p
          className="upload-file-error-msg"
          data-testid="upload-error"
        >
          {iconMsgError && (
            <img
              src={iconMsgError}
              alt=""
              className="upload-file-error-icon"
            />
          )}
          {error}
        </p>
      )}
    </div>
  );
}

export default UploadFile;