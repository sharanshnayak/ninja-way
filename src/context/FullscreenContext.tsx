import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  enterElementFullscreen,
  exitDocumentFullscreen,
  getActiveFullscreenElement,
  isFullscreenApiSupported,
} from '../utils/fullscreen';

interface GlobalFullscreenContextValue {
  isFullscreen: boolean;
  isSupported: boolean;
  isStandalonePWA: boolean;
  fullscreenError: string | null;
  clearFullscreenError: () => void;
  enterFullscreen: () => Promise<boolean>;
  exitFullscreen: () => Promise<boolean>;
  toggleFullscreen: () => Promise<void>;
}

const GlobalFullscreenContext = createContext<GlobalFullscreenContextValue | null>(null);

function detectStandalonePWA(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

export const FullscreenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() =>
    typeof document !== 'undefined' ? Boolean(getActiveFullscreenElement(document)) : false
  );
  const [isSupported, setIsSupported] = useState<boolean>(() =>
    typeof document !== 'undefined' ? isFullscreenApiSupported(document) : false
  );
  const [isStandalonePWA, setIsStandalonePWA] = useState<boolean>(detectStandalonePWA);
  const [fullscreenError, setFullscreenError] = useState<string | null>(null);

  const clearFullscreenError = useCallback(() => {
    setFullscreenError(null);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;

    setIsSupported(isFullscreenApiSupported(document));
    setIsStandalonePWA(detectStandalonePWA());

    const syncFromDom = () => {
      const activeEl = getActiveFullscreenElement(document);
      setIsFullscreen(Boolean(activeEl));
      if (activeEl) {
        setFullscreenError(null);
      }
    };

    const handleFullscreenError = () => {
      setIsFullscreen(Boolean(getActiveFullscreenElement(document)));
      setFullscreenError(
        'Your browser restricted fullscreen mode here. On iOS/Safari, install the app to your Home Screen for standalone display.'
      );
    };

    const standaloneMq = window.matchMedia('(display-mode: standalone)');
    const handleDisplayMode = () => setIsStandalonePWA(detectStandalonePWA());

    const changeEvents = [
      'fullscreenchange',
      'webkitfullscreenchange',
      'mozfullscreenchange',
      'MSFullscreenChange',
    ];
    const errorEvents = ['fullscreenerror', 'webkitfullscreenerror'];

    changeEvents.forEach((evt) => document.addEventListener(evt, syncFromDom));
    errorEvents.forEach((evt) => document.addEventListener(evt, handleFullscreenError));
    standaloneMq.addEventListener('change', handleDisplayMode);

    syncFromDom();

    return () => {
      changeEvents.forEach((evt) => document.removeEventListener(evt, syncFromDom));
      errorEvents.forEach((evt) => document.removeEventListener(evt, handleFullscreenError));
      standaloneMq.removeEventListener('change', handleDisplayMode);
    };
  }, []);

  useEffect(() => {
    if (!fullscreenError) return;
    const timer = window.setTimeout(() => setFullscreenError(null), 5000);
    return () => window.clearTimeout(timer);
  }, [fullscreenError]);

  const enterFullscreen = useCallback(async (): Promise<boolean> => {
    if (typeof document === 'undefined') return false;
    setFullscreenError(null);

    if (getActiveFullscreenElement(document)) {
      setIsFullscreen(true);
      return true;
    }

    const res = await enterElementFullscreen(document.documentElement);
    if (!res.ok) {
      setFullscreenError(
        res.error ||
          'Fullscreen mode could not be activated on this device browser.'
      );
      return false;
    }

    setIsFullscreen(Boolean(getActiveFullscreenElement(document)));
    return true;
  }, []);

  const exitFullscreen = useCallback(async (): Promise<boolean> => {
    if (typeof document === 'undefined') return false;
    setFullscreenError(null);

    const res = await exitDocumentFullscreen(document);
    if (!res.ok) {
      setFullscreenError(res.error || 'Could not exit fullscreen cleanly.');
      return false;
    }

    setIsFullscreen(Boolean(getActiveFullscreenElement(document)));
    return true;
  }, []);

  const toggleFullscreen = useCallback(async (): Promise<void> => {
    if (typeof document === 'undefined') return;
    if (getActiveFullscreenElement(document)) {
      await exitFullscreen();
    } else {
      await enterFullscreen();
    }
  }, [enterFullscreen, exitFullscreen]);

  return (
    <GlobalFullscreenContext.Provider
      value={{
        isFullscreen,
        isSupported,
        isStandalonePWA,
        fullscreenError,
        clearFullscreenError,
        enterFullscreen,
        exitFullscreen,
        toggleFullscreen,
      }}
    >
      {children}
    </GlobalFullscreenContext.Provider>
  );
};

export function useGlobalFullscreen(): GlobalFullscreenContextValue {
  const ctx = useContext(GlobalFullscreenContext);
  if (!ctx) {
    throw new Error('useGlobalFullscreen must be used inside a FullscreenProvider.');
  }
  return ctx;
}
