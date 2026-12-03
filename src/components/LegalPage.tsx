import React, { useEffect, useState } from 'react';
import {
  PageId,
  PermissionChoice,
  PermissionPreferences,
  TermsAcceptanceRecord,
} from '../types';
import {
  LEGAL_METADATA,
  PERMISSIONS_DOCUMENTATION,
  PRIVACY_POLICY_SECTIONS,
  TERMS_ABOUT_SECTIONS,
} from '../data/legalDocuments';
import {
  loadPermissionPreferences,
  ManagedPermissionType,
  queryBrowserPermissionState,
  updatePermissionChoice,
} from '../utils/permissions';
import { PermissionRequestModal } from './PermissionRequestModal';
import {
  FileText,
  ShieldCheck,
  Lock,
  CheckCircle2,
  ExternalLink,
  Camera,
  FolderOpen,
  Mic,
  Globe,
  Bell,
  HardDrive,
  AlertCircle,
  ArrowLeft,
  Clock,
} from 'lucide-react';

export type LegalTabId = 'terms' | 'privacy' | 'permissions';

interface LegalPageProps {
  initialTab?: LegalTabId;
  termsAcceptance: TermsAcceptanceRecord;
  onAcceptTerms: () => void;
  onNavigate: (page: PageId) => void;
}

const PERMISSION_ICONS: Record<
  'camera' | 'files' | 'microphone' | 'internet' | 'notifications' | 'storage',
  React.ElementType
> = {
  camera: Camera,
  files: FolderOpen,
  microphone: Mic,
  internet: Globe,
  notifications: Bell,
  storage: HardDrive,
};

function formatPermissionStatus(choice: PermissionChoice): {
  label: string;
  classes: string;
} {
  switch (choice) {
    case 'granted':
      return {
        label: 'Allowed',
        classes: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40',
      };
    case 'denied':
      return {
        label: 'Blocked in Browser',
        classes: 'bg-rose-950/60 text-rose-300 border-rose-500/40',
      };
    case 'declined':
      return {
        label: 'Declined by You',
        classes: 'bg-amber-950/60 text-amber-300 border-amber-500/40',
      };
    default:
      return {
        label: 'Ask When Needed',
        classes: 'bg-slate-800/80 text-slate-300 border-slate-700',
      };
  }
}

export const LegalPage: React.FC<LegalPageProps> = ({
  initialTab = 'terms',
  termsAcceptance,
  onAcceptTerms,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<LegalTabId>(initialTab);
  const [permPrefs, setPermPrefs] = useState<PermissionPreferences>(loadPermissionPreferences);
  const [liveBrowserStatus, setLiveBrowserStatus] = useState<
    Record<ManagedPermissionType, PermissionChoice>
  >({
    camera: permPrefs.camera,
    microphone: permPrefs.microphone,
    notifications: permPrefs.notifications,
  });
  const [pendingPermissionModal, setPendingPermissionModal] =
    useState<ManagedPermissionType | null>(null);
  const [permissionNotice, setPermissionNotice] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Passively read current browser permission state only when inspecting the Permissions tab (never prompts)
  useEffect(() => {
    if (activeTab !== 'permissions') return;
    let cancelled = false;

    const refreshPassiveStates = async () => {
      const [camera, microphone, notifications] = await Promise.all([
        queryBrowserPermissionState('camera'),
        queryBrowserPermissionState('microphone'),
        queryBrowserPermissionState('notifications'),
      ]);
      if (!cancelled) {
        setLiveBrowserStatus({ camera, microphone, notifications });
      }
    };

    refreshPassiveStates();
    return () => {
      cancelled = true;
    };
  }, [activeTab]);

  const handleAllowPermissionFromModal = async () => {
    const type = pendingPermissionModal;
    setPendingPermissionModal(null);
    if (!type) return;

    try {
      if (type === 'notifications') {
        if (typeof window === 'undefined' || !('Notification' in window)) {
          const updated = updatePermissionChoice('notifications', 'declined');
          setPermPrefs(updated);
          setPermissionNotice('Browser notifications are not supported in this browser environment.');
          return;
        }
        const res = await Notification.requestPermission();
        const mapped: PermissionChoice =
          res === 'granted' ? 'granted' : res === 'denied' ? 'denied' : 'prompt';
        const updated = updatePermissionChoice('notifications', mapped);
        setPermPrefs(updated);
        setLiveBrowserStatus((prev) => ({ ...prev, notifications: mapped }));
        setPermissionNotice(
          mapped === 'granted'
            ? 'Notification preference enabled.'
            : 'Notification request was not granted. Ninja Way will stay silent.'
        );
        return;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setPermissionNotice(
          `Your browser does not support ${type} capture in this context. Alternative options remain available.`
        );
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia(
        type === 'camera' ? { video: true } : { audio: true }
      );
      stream.getTracks().forEach((track) => track.stop());

      const updated = updatePermissionChoice(type, 'granted');
      setPermPrefs(updated);
      setLiveBrowserStatus((prev) => ({ ...prev, [type]: 'granted' }));
      setPermissionNotice(`${type === 'camera' ? 'Camera' : 'Microphone'} permission granted.`);
    } catch (_) {
      const updated = updatePermissionChoice(type, 'denied');
      setPermPrefs(updated);
      setLiveBrowserStatus((prev) => ({ ...prev, [type]: 'denied' }));
      setPermissionNotice(
        `${type === 'camera' ? 'Camera' : 'Microphone'} access was declined or blocked in browser settings. You can still use Ninja Way without it.`
      );
    }
  };

  const handleDeclinePermissionFromModal = () => {
    const type = pendingPermissionModal;
    setPendingPermissionModal(null);
    if (!type) return;
    const updated = updatePermissionChoice(type, 'declined');
    setPermPrefs(updated);
    setLiveBrowserStatus((prev) => ({ ...prev, [type]: 'declined' }));
    setPermissionNotice(
      `Your choice is saved. ${type.charAt(0).toUpperCase() + type.slice(1)} will not be requested automatically.`
    );
  };

  const isCurrentVersionAccepted =
    termsAcceptance.accepted &&
    termsAcceptance.termsVersion === LEGAL_METADATA.termsVersion &&
    termsAcceptance.privacyVersion === LEGAL_METADATA.privacyVersion;

  return (
    <div className="space-y-6 pb-24 md:pb-10 max-w-4xl mx-auto px-4 pt-4 md:pt-6 font-sans">
      {/* Top Header */}
      <div className="p-5 sm:p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:text-orange-300 mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Profile &amp; Settings</span>
            </button>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-orange-500 shrink-0" />
              <h1 className="text-xl md:text-2xl font-black font-ninja text-white">
                Terms, Privacy &amp; Permissions
              </h1>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Clear documentation explaining how {LEGAL_METADATA.appName} works, how your study data is handled, and why optional permissions are requested only when needed.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs">
            <div className="px-2.5 py-1 rounded-lg bg-[#161826] border border-slate-700 font-mono-num text-slate-200">
              Terms v{LEGAL_METADATA.termsVersion} · Privacy v{LEGAL_METADATA.privacyVersion}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono-num">
              <Clock className="w-3 h-3" />
              <span>Last Updated: {LEGAL_METADATA.lastUpdated}</span>
            </div>
          </div>
        </div>

        {/* Editable / Non-Legal-Compliance Notice */}
        <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-start gap-2.5 text-xs text-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>{LEGAL_METADATA.reviewNotice}</span>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[40px] ${
              activeTab === 'terms'
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/25'
                : 'bg-[#161826] text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Terms &amp; Conditions</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[40px] ${
              activeTab === 'privacy'
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/25'
                : 'bg-[#161826] text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Privacy Policy</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('permissions')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[40px] ${
              activeTab === 'permissions'
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/25'
                : 'bg-[#161826] text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Permissions Required</span>
          </button>
        </div>
      </div>

      {/* Acceptance Record & Action Banner */}
      <div className="p-4 sm:p-5 bg-[#12141F] border border-slate-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {isCurrentVersionAccepted ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            )}
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Record of User Acceptance
            </span>
          </div>
          {isCurrentVersionAccepted ? (
            <p className="text-xs text-emerald-300">
              Accepted Terms v{termsAcceptance.termsVersion} &amp; Privacy v{termsAcceptance.privacyVersion} on{' '}
              <span className="font-mono-num">
                {termsAcceptance.acceptedAt
                  ? new Date(termsAcceptance.acceptedAt).toLocaleString()
                  : 'Recorded'}
              </span>
              .
            </p>
          ) : (
            <p className="text-xs text-slate-400">
              Pending acceptance for Terms v{LEGAL_METADATA.termsVersion}. Review the sections below and confirm when ready.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {activeTab !== 'privacy' && (
            <button
              type="button"
              onClick={() => setActiveTab('privacy')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#181B29] border border-slate-700 text-slate-200 hover:border-orange-500/60 hover:text-orange-300 transition-colors min-h-[40px]"
            >
              <span>Privacy Policy</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onAcceptTerms}
            disabled={isCurrentVersionAccepted}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all min-h-[40px] ${
              isCurrentVersionAccepted
                ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-500/40 cursor-default'
                : 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md shadow-orange-600/30 hover:opacity-95'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isCurrentVersionAccepted
                ? `Accepted (v${LEGAL_METADATA.termsVersion})`
                : 'Accept Terms & Conditions'}
            </span>
          </button>
        </div>
      </div>

      {/* TAB 1: TERMS & CONDITIONS */}
      {activeTab === 'terms' && (
        <div className="space-y-4">
          {TERMS_ABOUT_SECTIONS.map((section) => (
            <section
              key={section.id}
              className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3"
            >
              <h2 className="text-base font-bold font-ninja text-white">
                {section.title}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  {section.bullets.map((b) => (
                    <div
                      key={b.label}
                      className="p-3 rounded-xl bg-[#141624] border border-slate-800/90"
                    >
                      <div className="text-xs font-bold text-orange-400">{b.label}</div>
                      <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                        {b.detail}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Embedded Quick Summary Cards for Data & Permissions inside Terms view */}
          <section className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold font-ninja text-white">
                5. Data Privacy &amp; Permissions Summary
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('privacy')}
                  className="text-xs font-semibold text-orange-400 hover:text-orange-300"
                >
                  Read Full Privacy Policy →
                </button>
                <span className="text-slate-600">|</span>
                <button
                  type="button"
                  onClick={() => setActiveTab('permissions')}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  Inspect App Permissions →
                </button>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Your profile, tasks, XP, and attempts are stored locally in your browser. Permissions such as Camera, Microphone, Files, and Notifications are never requested automatically at startup—they are explained and requested only when you trigger the specific feature that needs them.
            </p>
          </section>
        </div>
      )}

      {/* TAB 2: PRIVACY POLICY */}
      {activeTab === 'privacy' && (
        <div className="space-y-4">
          {PRIVACY_POLICY_SECTIONS.map((section) => (
            <section
              key={section.id}
              className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3"
            >
              <h2 className="text-base font-bold font-ninja text-white">
                {section.title}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  {section.bullets.map((b) => (
                    <div
                      key={b.label}
                      className="p-3 rounded-xl bg-[#141624] border border-slate-800/90"
                    >
                      <div className="text-xs font-bold text-cyan-400">{b.label}</div>
                      <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                        {b.detail}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          <div className="p-4 bg-[#12141F] border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-300">
              Want to clear your local profile, tasks, or study progress immediately?
            </span>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white transition-colors"
            >
              Open Profile Data Controls
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: PERMISSIONS REQUIRED */}
      {activeTab === 'permissions' && (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-2">
            <h2 className="text-base font-bold font-ninja text-white">
              Just-In-Time Permission Principle
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Ninja Way never requests Camera, Microphone, or Notification permissions at app startup. Every permission is explained first and requested only when you actively use the associated feature. Your choice to decline is always respected.
            </p>
            {permissionNotice && (
              <div className="p-3 rounded-xl bg-orange-950/40 border border-orange-500/40 text-xs text-orange-200 mt-2">
                {permissionNotice}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PERMISSIONS_DOCUMENTATION.map((perm) => {
              const Icon = PERMISSION_ICONS[perm.id];
              const isManaged =
                perm.id === 'camera' ||
                perm.id === 'microphone' ||
                perm.id === 'notifications';
              const statusMeta = isManaged
                ? formatPermissionStatus(liveBrowserStatus[perm.id as ManagedPermissionType])
                : null;

              return (
                <div
                  key={perm.id}
                  className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-orange-600/15 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-white">{perm.name}</h3>
                          <div className="text-[10px] text-slate-400">{perm.requirement}</div>
                        </div>
                      </div>

                      {statusMeta && (
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold border shrink-0 ${statusMeta.classes}`}
                        >
                          {statusMeta.label}
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-slate-300 space-y-1.5 leading-relaxed">
                      <p>
                        <strong className="text-slate-100">When used:</strong> {perm.whenRequested}
                      </p>
                      <p>
                        <strong className="text-slate-100">Purpose:</strong> {perm.purpose}
                      </p>
                      <p className="text-slate-400">
                        <strong className="text-slate-300">If declined:</strong> {perm.ifDeclined}
                      </p>
                    </div>
                  </div>

                  {isManaged && (
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400">
                        Optional control
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingPermissionModal(perm.id as ManagedPermissionType)
                        }
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#161826] border border-slate-700 hover:border-orange-500/70 text-slate-200 hover:text-orange-300 transition-colors"
                      >
                        Review &amp; Configure
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <PermissionRequestModal
        permissionType={pendingPermissionModal}
        onAllow={handleAllowPermissionFromModal}
        onDecline={handleDeclinePermissionFromModal}
      />
    </div>
  );
};
