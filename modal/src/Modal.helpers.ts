// ─── Helpers ───────────────────────────────────────────────────────────────────

export function applyTransformMiddleware(
  middleware: ModalMiddleware[],
  state: ActionButtonState,
): ActionButtonState {
  return middleware.reduce((acc, mw) => {
    if (mw.transformButton) return mw.transformButton(acc);
    return acc;
  }, state);
}
export async function runActionMiddleware(
  middleware: ModalMiddleware[],
  state: ActionButtonState,
  event: React.MouseEvent,
): Promise<boolean> {
  for (const mw of middleware) {
    if (mw.onAction) {
      const result = await mw.onAction(state, event);
      if (result === false) return false; // cancelar cierre
    }
  }
  return true;
}

