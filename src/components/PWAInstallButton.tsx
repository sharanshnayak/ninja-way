import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Smartphone, X } from 'lucide-react';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Automatically suppress install UI when running in standalone app mode
  if (isInstalled) {
    return null;
  }

  // Native Android Chrome / Desktop Chromium install prompt
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`flex items-center justify-center gap-1.5 rounded-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30 hover:opacity-95 transition-all whitespace-nowrap ${
          compact ? 'px-3 py-1.5 text-[11px] min-h-[34px]' : 'px-3.5 py-2 text-xs min-h-[40px]'
        }`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>Install App</span>
      </button>
    );
  }

  // Guided installation modal for iOS Safari or Android browsers when native prompt hasn't fired yet
  if (isIOS || isAndroid) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowGuide(true)}
          className={`flex items-center justify-center gap-1.5 rounded-xl font-semibold bg-[#161826] border border-orange-500/40 text-orange-300 hover:border-orange-500 transition-all whitespace-nowrap ${
            compact ? 'px-3 py-1.5 text-[11px] min-h-[34px]' : 'px-3.5 py-2 text-xs min-h-[40px]'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 shrink-0" />
          <span>Install App</span>
        </button>

        {showGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-sm rounded-2xl bg-[#12141F] border border-slate-700 p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold font-ninja text-white">
                  {isIOS ? 'Install NINJA WAY on iPhone / iPad' : 'Install NINJA WAY on Android'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white"
                  aria-label="Close install guide"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {isIOS ? (
                <ol className="text-xs text-slate-300 space-y-2 list-decimal pl-4 leading-relaxed">
                  <li>
                    Tap the <strong className="text-white">Share</strong> button in the Safari toolbar.
                  </li>
                  <li>
                    Scroll down and tap <strong className="text-white">Add to Home Screen</strong>.
                  </li>
                  <li>
                    Launch <strong className="text-orange-400">NINJA WAY</strong> from your home screen icon for full standalone mode.
                  </li>
                </ol>
              ) : (
                <ol className="text-xs text-slate-300 space-y-2 list-decimal pl-4 leading-relaxed">
                  <li>
                    Open this deployed site in <strong className="text-white">Chrome</strong> (not an in-app viewer).
                  </li>
                  <li>
                    Tap Chrome&apos;s <strong className="text-white">⋮</strong> menu and select{' '}
                    <strong className="text-white">Install app</strong> (avoid &ldquo;Create shortcut&rdquo;).
                  </li>
                  <li>
                    Open <strong className="text-orange-400">NINJA WAY</strong> from the home screen icon to launch cleanly without Chrome&apos;s address bar.
                  </li>
                </ol>
              )}
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
