export interface FullscreenResult {
  ok: boolean;
  error?: string;
}

type VendorDocument = Document & {
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitFullscreenEnabled?: boolean;
  mozFullScreenEnabled?: boolean;
  msFullscreenEnabled?: boolean;
  webkitExitFullscreen?: () => Promise<void> | void;
  mozCancelFullScreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
};

type VendorElement = HTMLElement & {
  webkitRequestFullscreen?: (options?: FullscreenOptions) => Promise<void> | void;
  mozRequestFullScreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
};

export function getActiveFullscreenElement(doc: Document = document): Element | null {
  const vDoc = doc as VendorDocument;
  return (
    vDoc.fullscreenElement ||
    vDoc.webkitFullscreenElement ||
    vDoc.mozFullScreenElement ||
    vDoc.msFullscreenElement ||
    null
  );
}

export function isFullscreenApiSupported(
  doc: Document = document,
  el: HTMLElement | null = typeof document !== 'undefined' ? document.documentElement : null
): boolean {
  if (!doc || !el) return false;
  const vDoc = doc as VendorDocument;
  const vEl = el as VendorElement;
  const hasMethod = Boolean(
    vEl.requestFullscreen ||
      vEl.webkitRequestFullscreen ||
      vEl.mozRequestFullScreen ||
      vEl.msRequestFullscreen
  );
  if (!hasMethod) return false;

  if (typeof vDoc.fullscreenEnabled === 'boolean') return vDoc.fullscreenEnabled;
  if (typeof vDoc.webkitFullscreenEnabled === 'boolean') return vDoc.webkitFullscreenEnabled;
  if (typeof vDoc.mozFullScreenEnabled === 'boolean') return vDoc.mozFullScreenEnabled;
  if (typeof vDoc.msFullscreenEnabled === 'boolean') return vDoc.msFullscreenEnabled;

  return true;
}

export async function enterElementFullscreen(
  target: HTMLElement | null = typeof document !== 'undefined' ? document.documentElement : null
): Promise<FullscreenResult> {
  if (!target) {
    return { ok: false, error: 'Fullscreen target element is unavailable.' };
  }

  const vEl = target as VendorElement;

  try {
    if (vEl.requestFullscreen) {
      try {
        await vEl.requestFullscreen({ navigationUI: 'hide' } as FullscreenOptions);
      } catch (optErr: unknown) {
        // Fallback for browsers that support requestFullscreen() without options
        if (optErr instanceof TypeError) {
          await vEl.requestFullscreen();
        } else {
          throw optErr;
        }
      }
      return { ok: true };
    }

    if (vEl.webkitRequestFullscreen) {
      await vEl.webkitRequestFullscreen();
      return { ok: true };
    }
    if (vEl.mozRequestFullScreen) {
      await vEl.mozRequestFullScreen();
      return { ok: true };
    }
    if (vEl.msRequestFullscreen) {
      await vEl.msRequestFullscreen();
      return { ok: true };
    }

    return {
      ok: false,
      error:
        'Fullscreen API is not supported in this mobile browser. Install NINJA WAY as a PWA for standalone app mode.',
    };
  } catch (err: unknown) {
    const message =
      err instanceof Error && err.message
        ? err.message
        : 'Fullscreen request was blocked by browser permissions or restrictions.';
    return { ok: false, error: message };
  }
}

export async function exitDocumentFullscreen(doc: Document = document): Promise<FullscreenResult> {
  if (!getActiveFullscreenElement(doc)) {
    return { ok: true };
  }

  const vDoc = doc as VendorDocument;

  try {
    if (vDoc.exitFullscreen) {
      await vDoc.exitFullscreen();
      return { ok: true };
    }
    if (vDoc.webkitExitFullscreen) {
      await vDoc.webkitExitFullscreen();
      return { ok: true };
    }
    if (vDoc.mozCancelFullScreen) {
      await vDoc.mozCancelFullScreen();
      return { ok: true };
    }
    if (vDoc.msExitFullscreen) {
      await vDoc.msExitFullscreen();
      return { ok: true };
    }
    return { ok: false, error: 'Unable to exit fullscreen in this browser.' };
  } catch (err: unknown) {
    const message =
      err instanceof Error && err.message ? err.message : 'Failed to exit fullscreen mode.';
    return { ok: false, error: message };
  }
}
