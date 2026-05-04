import { describe, it, expect, vi } from 'vitest';
import { renderHook, act, waitFor} from '@testing-library/react';
import { useFileUpload } from './useFileUpload';

function makeFile(name: string, size: number, type = 'image/jpeg') {
  const file = new File(['x'.repeat(size)], name, { type });
  Object.defineProperty(file, 'size', { value: size });
  return file;
}

describe('useFileUpload', () => {
  it('rechaza archivo que supera maxSize', async () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useFileUpload({ name: 'doc', maxSize: 1000, onChange })
    );

    await act(async () => {
      await result.current.handleChange({
        target: { files: [makeFile('foto.jpg', 2000)], value: '' },
      } as any);
    });

    expect(result.current.error).toMatch(/máximo/i);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('rechaza extensión no permitida', async () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useFileUpload({ name: 'doc', supportedFiletypes: ['jpg'], onChange })
    );

    await act(async () => {
      await result.current.handleChange({
        target: { files: [makeFile('archivo.exe', 100)], value: '' },
      } as any);
    });

    expect(result.current.error).toMatch(/formato/i);
  });

  it('llama onChange con FileInfo correcto para jpg', async () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useFileUpload({ name: 'foto', onChange })
    );

    await act(async () => {
      await result.current.handleChange({
        target: { files: [makeFile('imagen.jpg', 500, 'image/jpeg')], value: '' },
      } as any);
    });

    await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({
            type: 'image/jpeg',
            baseURL: expect.stringContaining('data:'),
        })
        );
    })
    
  });
});