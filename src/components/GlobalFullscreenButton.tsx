import React from 'react';
import { Maximize2, Minimize2, X, AlertCircle } from 'lucide-react';
import { useGlobalFullscreen } from '../context/FullscreenContext';

interface GlobalFullscreenButtonProps {
  compact?: boolean;
  fullWidth?: boolean;
  showLabelAlways?: boolean;
}

export const GlobalFullscreenButton: React.FC<GlobalFullscreenButtonProps> = ({
  compact = false,
  fullWidth = false,
  showLabelAlways = false,
}) => {
  const { isFullscreen, isSupported, toggleFullscreen } = useGlobalFullscreen();

  const label = isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen';

  return (
    <button
      type="button"
      onClick={toggleFullscreen}
      aria-pressed={isFullscreen}
      aria-label={label}
      title={
        !isSupported
          ? 'Fullscreen API is limited in this browser; install PWA for standalone display'
          : label
      }
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold border transition-all whitespace-nowrap shrink-0 ${
        fullWidth ? 'w-full px-4 py-2.5 text-xs min-h-[42px]' : compact ? 'px-2.5 py-1.5 text-[11px] min-h-[34px]' : 'px-3.5 py-2 text-xs min-h-[40px]'
      } ${
        isFullscreen
          ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-300 hover:bg-emerald-900/80 shadow-md shadow-emerald-600/20'
          : 'bg-[#141622] border-slate-700/80 text-slate-200 hover:border-orange-500/70 hover:text-orange-300'
      }`}
    >
      {isFullscreen ? (
        <Minimize2 className="w-3.5 h-3.5 shrink-0" />
      ) : (
        <Maximize2 className="w-3.5 h-3.5 shrink-0" />
      )}
      <span className={showLabelAlways || fullWidth ? 'inline' : 'hidden sm:inline'}>
        {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
      </span>
    </button>
  );
};

export const FullscreenNoticeToast: React.FC = () => {
  const { fullscreenError, clearFullscreenError } = useGlobalFullscreen();

  if (!fullscreenError) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-[80] bg-[#141624]/95 border border-amber-500/60 text-amber-100 rounded-2xl p-3.5 shadow-2xl backdrop-blur-md flex items-start gap-2.5"
    >
      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
      <p className="text-xs leading-relaxed flex-1">{fullscreenError}</p>
      <button
        type="button"
        onClick={clearFullscreenError}
        className="p-1 rounded-lg text-slate-400 hover:text-white shrink-0"
        aria-label="Dismiss fullscreen message"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
