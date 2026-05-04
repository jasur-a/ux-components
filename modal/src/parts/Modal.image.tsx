import type {
  ModalImageProps,
} from '../types';
import css from '../Modal.module.css';

// ─── Modal.Image ───────────────────────────────────────────────────────────────

export function ModalImage({ src, align = 'center', outside, children, className }: ModalImageProps) {
  const alignClass =
    align === 'left' ? css.imageLeft : align === 'right' ? css.imageRight : css.imageCenter;

  const outsideClasses = outside
    ? `${css.imageOutside} ${align === 'left' ? css.imageOutsideLeft : ''} ${
        align === 'right' ? css.imageOutsideRight : ''
      }`
    : '';

  return (
    <div
      className={`${css.image} ${alignClass} ${outsideClasses} ${className || ''}`}
      data-testid="modal-image"
    >
      {children || <img alt="" src={src} />}
    </div>
  );
}