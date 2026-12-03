import React from 'react';
import {
  ManagedPermissionType,
  PERMISSION_EXPLANATIONS,
} from '../utils/permissions';
import { Camera, Mic, Bell, ShieldCheck, X } from 'lucide-react';

interface PermissionRequestModalProps {
  permissionType: ManagedPermissionType | null;
  onAllow: () => void;
  onDecline: () => void;
}

export const PermissionRequestModal: React.FC<PermissionRequestModalProps> = ({
  permissionType,
  onAllow,
  onDecline,
}) => {
  if (!permissionType) return null;
  const info = PERMISSION_EXPLANATIONS[permissionType];

  const Icon =
    permissionType === 'camera'
      ? Camera
      : permissionType === 'microphone'
      ? Mic
      : Bell;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="permission-modal-title"
    >
      <div className="bg-[#12141F] border border-slate-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-orange-600/20 border border-orange-500/40 text-orange-400 flex items-center justify-center">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-orange-400">
                Permission Rationale
              </div>
              <h3 id="permission-modal-title" className="text-sm font-bold font-ninja text-white">
                {info.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onDecline}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Close permission dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3 text-xs leading-relaxed">
          <div className="p-3 rounded-xl bg-[#0B0C12] border border-slate-800 text-slate-200">
            <div className="font-semibold text-white mb-1">
              Why {info.featureName} needs this:
            </div>
            <p className="text-slate-300">{info.reason}</p>
          </div>

          <div className="flex items-start gap-2 text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{info.dataNote}</span>
          </div>

          <p className="text-[11px] text-slate-400">{info.fallbackText}</p>
        </div>

        <div className="px-5 py-4 bg-[#0D0F18] border-t border-slate-800 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onDecline}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors min-h-[40px]"
          >
            Not Now
          </button>
          <button
            type="button"
            onClick={onAllow}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30 hover:opacity-95 transition-all min-h-[40px]"
          >
            Continue &amp; Allow
          </button>
        </div>
      </div>
    </div>
  );
};
