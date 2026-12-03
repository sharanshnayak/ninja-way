import React, { useState } from 'react';
import { Share2, Copy, Check, ExternalLink, X } from 'lucide-react';

const FALLBACK_SHARED_APP_URL =
  'https://ais-pre-4cfrwegghth7rxny43krkt-762574905994.asia-northeast1.run.app';

export function getPublicAppShareUrl(): string {
  if (typeof window === 'undefined') {
    return FALLBACK_SHARED_APP_URL;
  }
  const { protocol, hostname, origin } = window.location;
  if (hostname.startsWith('ais-dev-')) {
    return `${protocol}//${hostname.replace(/^ais-dev-/, 'ais-pre-')}`;
  }
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return FALLBACK_SHARED_APP_URL;
  }
  return origin;
}

interface ShareAppButtonProps {
  compact?: boolean;
  fullWidth?: boolean;
  showLabelAlways?: boolean;
}

export async function copyPublicAppShareUrl(): Promise<boolean> {
  const publicUrl = getPublicAppShareUrl();
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(publicUrl);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = publicUrl;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const ShareAppButton: React.FC<ShareAppButtonProps> = ({
  compact = false,
  fullWidth = false,
  showLabelAlways = false,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const publicUrl = getPublicAppShareUrl();

  const handleCopy = async () => {
    const ok = await copyPublicAppShareUrl();
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleShareClick = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'NINJA WAY — JEE Prep Arena',
          text: 'Practice JEE Main PYQs, DPPs, Formula Sheets, Virtual Labs, and AI Sensei on NINJA WAY:',
          url: publicUrl,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // Fall through to modal if share sheet is blocked (e.g. iframe/desktop)
      }
    }
    setShowModal(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleShareClick}
        title="Share Public App Link"
        aria-label="Share Public App Link"
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold border transition-all whitespace-nowrap shrink-0 bg-[#141622] border-slate-700/80 text-slate-200 hover:border-orange-500/70 hover:text-orange-300 ${
          fullWidth
            ? 'w-full px-4 py-2.5 text-xs min-h-[42px]'
            : compact
            ? 'px-2.5 py-1.5 text-[11px] min-h-[34px]'
            : 'px-3.5 py-2 text-xs min-h-[40px]'
        }`}
      >
        <Share2 className="w-3.5 h-3.5 shrink-0" />
        <span className={showLabelAlways || fullWidth ? 'inline' : 'hidden xl:inline'}>
          Share App
        </span>
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Share NINJA WAY Public Link"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#12141F] border border-slate-700 p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-orange-400" />
                <h3 className="text-base font-bold font-ninja text-white">
                  Share Public App Link
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
                aria-label="Close share dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Copy or open the public NINJA WAY link below. Whenever you make edits in AI Studio, re-publish using AI Studio&apos;s top-right Share/Deploy button so this public link serves the newest build.
            </p>

            <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-slate-800 flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={publicUrl}
                onFocus={(e) => e.currentTarget.select()}
                className="flex-1 min-w-0 bg-transparent text-xs text-slate-200 focus:outline-none select-all"
                aria-label="Public App URL"
              />
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors shrink-0 ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-orange-600 hover:bg-orange-500 text-white'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <a
                href={publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#181B29] border border-slate-700 text-slate-200 hover:border-orange-500/60 hover:text-orange-300 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Public Link</span>
              </a>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
