import React, { useState, useRef, useEffect } from 'react';
import {
  UserProfile,
  TaskItem,
  Question,
  TestResult,
  TermsAcceptanceRecord,
  StudyProgressState,
} from '../types';
import { getLocalDateKey } from '../utils/storage';
import { calculateNinjaRank, AVATAR_OPTIONS, NINJA_RANKS } from '../utils/ranks';
import { INTERFACE_THEMES, InterfaceThemeId, getThemePreset } from '../utils/themes';
import { LEGAL_METADATA } from '../data/legalDocuments';
import { queryBrowserPermissionState, updatePermissionChoice } from '../utils/permissions';
import { AvatarBadge } from './AvatarBadge';
import { LegalTabId } from './LegalPage';
import { PermissionRequestModal } from './PermissionRequestModal';
import { GlobalFullscreenButton } from './GlobalFullscreenButton';
import { ShareAppButton, getPublicAppShareUrl, copyPublicAppShareUrl } from './ShareAppButton';
import { useGlobalFullscreen } from '../context/FullscreenContext';
import {
  User,
  Flame,
  Award,
  Save,
  CheckCircle2,
  ChevronRight,
  Palette,
  RefreshCw,
  ShieldCheck,
  FileText,
  Lock,
  Camera,
  X,
  Compass,
  MessageSquareHeart,
  Maximize2,
  Shield,
  Share2,
  Copy,
  Check,
} from 'lucide-react';

interface ProfilePageProps {
  profile: UserProfile;
  tasks: TaskItem[];
  questions: Question[];
  testResults: TestResult[];
  studyProgress?: StudyProgressState;
  termsAcceptance?: TermsAcceptanceRecord;
  onUpdateProfile: (updated: Partial<UserProfile> | UserProfile) => void;
  onToggleRestDay?: () => void;
  onOpenLegal?: (tab: LegalTabId) => void;
  onAcceptTerms?: () => void;
  onReopenTutorial?: () => void;
  onOpenFeedback?: () => void;
  onResetData: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  tasks,
  questions,
  testResults,
  studyProgress,
  termsAcceptance,
  onUpdateProfile,
  onToggleRestDay,
  onOpenLegal,
  onAcceptTerms,
  onReopenTutorial,
  onOpenFeedback,
  onResetData,
}) => {
  const [name, setName] = useState(profile.name);
  const [selectedAvatarId, setSelectedAvatarId] = useState(profile.avatarId);
  const [customAvatarUrl, setCustomAvatarUrl] = useState(profile.customAvatarUrl || '');
  const [isSaved, setIsSaved] = useState(false);
  const [showRanksModal, setShowRanksModal] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showCameraRationale, setShowCameraRationale] = useState(false);
  const [cameraModalOpen, setCameraModalOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isRefreshingApp, setIsRefreshingApp] = useState(false);
  const [copiedPublicLink, setCopiedPublicLink] = useState(false);
  const cameraVideoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);

  const stopCameraStream = () => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((t) => t.stop());
      cameraStreamRef.current = null;
    }
  };

  useEffect(() => {
    setName(profile.name);
    setSelectedAvatarId(profile.avatarId);
    setCustomAvatarUrl(profile.customAvatarUrl || '');
  }, [profile.name, profile.avatarId, profile.customAvatarUrl]);

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  const rankInfo = calculateNinjaRank(profile.totalXP);
  const activeTheme = getThemePreset(profile.themeId);
  const { isFullscreen, isSupported, isStandalonePWA } = useGlobalFullscreen();

  const handleSelectTheme = (themeId: InterfaceThemeId) => {
    onUpdateProfile({ themeId });
  };

  const handleCycleTheme = () => {
    const idx = INTERFACE_THEMES.findIndex((t) => t.id === activeTheme.id);
    const next = INTERFACE_THEMES[(idx + 1) % INTERFACE_THEMES.length];
    handleSelectTheme(next.id);
  };

  const handleRefreshAppCache = async () => {
    if (isRefreshingApp) return;
    setIsRefreshingApp(true);
    try {
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      }
      if ('caches' in window) {
        const cacheKeys = await caches.keys();
        await Promise.all(cacheKeys.map((key) => caches.delete(key)));
      }
    } catch {
      // Proceed to reload even if browser restricts cache APIs
    }
    window.location.reload();
  };

  const publicShareUrl = getPublicAppShareUrl();

  const handleCopyPublicLink = async () => {
    const ok = await copyPublicAppShareUrl();
    if (ok) {
      setCopiedPublicLink(true);
      setTimeout(() => setCopiedPublicLink(false), 2200);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onUpdateProfile({
      name: name.trim(),
      avatarId: selectedAvatarId,
      customAvatarUrl: customAvatarUrl.trim() || undefined,
    });

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleCustomImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setCustomAvatarUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const launchCameraPreview = async () => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError('Camera access is not supported in this browser context. Please upload an image file instead.');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      cameraStreamRef.current = stream;
      updatePermissionChoice('camera', 'granted');
      setCameraModalOpen(true);
      requestAnimationFrame(() => {
        if (cameraVideoRef.current) {
          cameraVideoRef.current.srcObject = stream;
        }
      });
    } catch (_) {
      updatePermissionChoice('camera', 'denied');
      setCameraError('Camera permission was declined or unavailable. You can still upload a photo from your files.');
    }
  };

  const handleRequestCameraPhoto = async () => {
    setCameraError(null);
    const status = await queryBrowserPermissionState('camera');
    if (status === 'granted') {
      launchCameraPreview();
      return;
    }
    setShowCameraRationale(true);
  };

  const handleAllowCameraPermission = () => {
    setShowCameraRationale(false);
    launchCameraPreview();
  };

  const handleDeclineCameraPermission = () => {
    setShowCameraRationale(false);
    updatePermissionChoice('camera', 'declined');
    setCameraError('Camera declined. Choose any Shinobi avatar or upload an existing photo instead.');
  };

  const handleCapturePhoto = () => {
    const video = cameraVideoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 320;
    canvas.height = video.videoHeight || 320;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      setCustomAvatarUrl(dataUrl);
    }
    stopCameraStream();
    setCameraModalOpen(false);
  };

  const isTermsAccepted =
    Boolean(termsAcceptance?.accepted) &&
    termsAcceptance?.termsVersion === LEGAL_METADATA.termsVersion;

  return (
    <div className="space-y-6 pb-20 md:pb-8 max-w-4xl mx-auto px-4 pt-4 md:pt-6 font-sans">
      {/* 1. Header Banner */}
      <div
        data-tour="profile-header"
        className="p-6 md:p-8 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl"
      >
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left z-10">
          <AvatarBadge
            avatarId={profile.avatarId}
            customUrl={profile.customAvatarUrl}
            size="xl"
            glow
          />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl md:text-3xl font-black font-ninja text-white">
                {profile.name}
              </h1>
              <span className="text-[10px] font-mono-num px-2 py-0.5 rounded-full bg-orange-950 text-orange-400 border border-orange-800/40">
                Shinobi ID
              </span>
            </div>
            <div className="text-sm font-semibold text-orange-400">
              {rankInfo.currentRank.name} · {rankInfo.currentRank.title}
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              {rankInfo.currentRank.description}
            </p>
          </div>
        </div>

        {/* Ninja Streak & XP stats */}
        <div className="flex items-center gap-4 z-10 shrink-0">
          <div className="p-3 bg-[#161826] border border-orange-500/20 rounded-xl text-center min-w-[90px]">
            <Flame className="w-5 h-5 text-orange-500 mx-auto fill-orange-500/20" />
            <div className="text-lg font-bold font-mono-num text-orange-400 mt-1">
              {profile.streak} d
            </div>
            <div className="text-[10px] text-slate-400">Current Streak</div>
          </div>

          <div className="p-3 bg-[#161826] border border-purple-500/20 rounded-xl text-center min-w-[90px]">
            <Award className="w-5 h-5 text-purple-400 mx-auto" />
            <div className="text-lg font-bold font-mono-num text-purple-300 mt-1">
              {profile.bestStreak || profile.streak} d
            </div>
            <div className="text-[10px] text-slate-400">Best Streak</div>
          </div>
        </div>

        {/* Kanji Watermark */}
        <div className="absolute right-6 -bottom-8 text-9xl font-ninja font-black text-slate-800/20 select-none pointer-events-none">
          {rankInfo.currentRank.kanji}
        </div>
      </div>

      {/* 2. Rank Progression Bar & All Ranks Modal Trigger */}
      <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-200">Ninja Rank Progression</span>
            <span className="font-mono-num text-orange-400">
              ({profile.totalXP.toLocaleString()} XP)
            </span>
          </div>
          <button
            onClick={() => setShowRanksModal(true)}
            className="text-xs text-orange-400 hover:text-orange-300 font-semibold flex items-center gap-1"
          >
            <span>View All 9 Ranks</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="w-full h-3 bg-[#0B0C12] rounded-full overflow-hidden p-0.5 border border-slate-800">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.max(5, rankInfo.progressPercent)}%`,
              backgroundColor: rankInfo.currentRank.color,
            }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono-num">
          <span>{rankInfo.currentRank.name} ({rankInfo.currentRank.minXP.toLocaleString()} XP)</span>
          <span>
            {rankInfo.nextRank
              ? `${rankInfo.nextRank.name} (${rankInfo.nextRank.minXP.toLocaleString()} XP)`
              : 'Legendary Kage (Max)'}
          </span>
        </div>

        {/* Permanent Progress & Rest Day Protection Summary */}
        <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#141624] border border-slate-800">
            <div className="text-[10px] text-slate-400">Today&apos;s Daily XP</div>
            <div className="text-sm font-bold font-mono-num text-emerald-400 mt-0.5">
              +{(studyProgress?.dailyXPByDate?.[getLocalDateKey()] || 0).toLocaleString()} XP
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#141624] border border-slate-800">
            <div className="text-[10px] text-slate-400">Archived Tasks</div>
            <div className="text-sm font-bold font-mono-num text-cyan-300 mt-0.5">
              {Math.max(tasks.filter((t) => t.completed).length, studyProgress?.completedTaskHistory.length || 0)} Done
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#141624] border border-slate-800">
            <div className="text-[10px] text-slate-400">Active Study Days</div>
            <div className="text-sm font-bold font-mono-num text-orange-300 mt-0.5">
              {studyProgress?.activeStudyDates.length || 0} Days
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#141624] border border-slate-800 flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] text-slate-400">Rest Days</div>
              <div className="text-sm font-bold font-mono-num text-teal-300 mt-0.5">
                {studyProgress?.restDayDates.length || 0} Protected
              </div>
            </div>
            {onToggleRestDay && (
              <button
                type="button"
                onClick={onToggleRestDay}
                title="Toggle Rest Day Protection for today"
                className="p-1.5 rounded-lg bg-teal-950/60 border border-teal-500/40 text-teal-300 hover:bg-teal-900/60"
              >
                <Shield className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2B. Interface Colour Customizer */}
      <div className="p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <Palette className="w-5 h-5 text-orange-500" />
            <div>
              <h2 className="text-base font-bold font-ninja text-white">
                Interface Colour
              </h2>
              <p className="text-[11px] text-slate-400">
                Active: <span className="text-orange-400 font-semibold">{activeTheme.name}</span> · {activeTheme.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCycleTheme}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-orange-600 hover:bg-orange-500 text-white shadow-md shadow-orange-600/30 transition-all min-h-[40px]"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Change Interface Colour</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          {INTERFACE_THEMES.map((preset) => {
            const isSelected = activeTheme.id === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectTheme(preset.id)}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-2 ${
                  isSelected
                    ? 'border-orange-500 bg-orange-950/30 ring-1 ring-orange-500'
                    : 'border-slate-800 bg-[#0B0C12] hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="w-6 h-6 rounded-lg border border-white/15 shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${preset.swatchHex}, ${preset.secondaryHex})`,
                    }}
                  />
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-orange-400" />
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-100 leading-tight">
                    {preset.name}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                    {preset.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2C. Display & Global Immersive Fullscreen Mode */}
      <div className="p-5 sm:p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600/15 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0">
              <Maximize2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-ninja text-white">
                Global Immersive Fullscreen Mode
              </h2>
              <p className="text-[11px] text-slate-400">
                Status:{' '}
                <span className={isFullscreen ? 'text-emerald-400 font-semibold' : 'text-orange-400 font-semibold'}>
                  {isFullscreen
                    ? 'Fullscreen Active Across All Pages'
                    : isStandalonePWA
                    ? 'Standalone App Mode'
                    : 'Standard Browser View'}
                </span>
                {!isSupported && ' · Browser API limited; use PWA home-screen install for standalone mode'}
              </p>
            </div>
          </div>

          <GlobalFullscreenButton showLabelAlways />
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed">
          Activates browser fullscreen across Home, Tasks, PYQ Vault, DPP, Test Arena, Virtual Lab, and Profile without exiting when you scroll or switch pages (subject to your browser&apos;s Fullscreen API and system bar policies).
        </p>
      </div>

      {/* 3. Profile Customization Form (Section 17) */}
      <div className="p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <User className="w-5 h-5 text-orange-500" />
          <h2 className="text-base font-bold font-ninja text-white">
            Shinobi Identity & Customization
          </h2>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Ninja Call-sign / Display Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-orange-500"
            />
          </div>

          {/* Avatar Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Choose Shinobi Avatar
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
              {AVATAR_OPTIONS.map((av) => (
                <button
                  type="button"
                  key={av.id}
                  onClick={() => {
                    setSelectedAvatarId(av.id);
                    setCustomAvatarUrl('');
                  }}
                  className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                    selectedAvatarId === av.id && !customAvatarUrl
                      ? 'border-orange-500 bg-orange-950/30 ring-2 ring-orange-500/50'
                      : 'border-slate-800 bg-[#0E1017] hover:border-slate-700'
                  }`}
                >
                  <AvatarBadge avatarId={av.id} size="sm" />
                  <span className="text-[10px] text-slate-300 text-center truncate max-w-full">
                    {av.name.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Picture Upload or Camera Capture */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300">
              Or Upload / Take Custom Profile Picture
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="file"
                accept="image/*"
                onChange={handleCustomImageUpload}
                className="text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700"
              />
              <button
                type="button"
                onClick={handleRequestCameraPhoto}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#161826] border border-slate-700 hover:border-orange-500/70 text-slate-200 hover:text-orange-300 transition-colors"
              >
                <Camera className="w-3.5 h-3.5 text-orange-400" />
                <span>Take Photo with Camera</span>
              </button>
            </div>
            {cameraError && (
              <p className="text-[11px] text-amber-300">{cameraError}</p>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            {isSaved ? (
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                Profile changes saved successfully!
              </span>
            ) : <span />}

            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-orange-600 hover:bg-orange-500 text-white shadow-md shadow-orange-600/30 transition-all min-h-[44px]"
            >
              <Save className="w-4 h-4" />
              <span>Save Profile Settings</span>
            </button>
          </div>
        </form>
      </div>

      {/* 3B. Legal, Privacy Policy & Permissions */}
      {onOpenLegal && (
        <div className="p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-orange-500" />
              <div>
                <h2 className="text-base font-bold font-ninja text-white">
                  Terms, Privacy &amp; App Permissions
                </h2>
                <p className="text-[11px] text-slate-400">
                  Terms v{LEGAL_METADATA.termsVersion} · Updated {LEGAL_METADATA.lastUpdated}
                </p>
              </div>
            </div>

            {isTermsAccepted ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-950/60 text-emerald-300 border border-emerald-500/40">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  Accepted{' '}
                  {termsAcceptance?.acceptedAt
                    ? `(${new Date(termsAcceptance.acceptedAt).toLocaleDateString()})`
                    : ''}
                </span>
              </span>
            ) : (
              <button
                type="button"
                onClick={onAcceptTerms}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white transition-colors"
              >
                Accept Terms v{LEGAL_METADATA.termsVersion}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="p-3 rounded-xl bg-[#141624] border border-slate-800 hover:border-orange-500/60 text-left transition-colors flex items-center gap-2.5"
            >
              <FileText className="w-4 h-4 text-orange-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-100">View Terms &amp; Conditions</div>
                <div className="text-[10px] text-slate-400">About app, rules &amp; disclaimers</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="p-3 rounded-xl bg-[#141624] border border-slate-800 hover:border-cyan-500/60 text-left transition-colors flex items-center gap-2.5"
            >
              <Lock className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-100">View Privacy Policy</div>
                <div className="text-[10px] text-slate-400">Storage, third-party &amp; deletion</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenLegal('permissions')}
              className="p-3 rounded-xl bg-[#141624] border border-slate-800 hover:border-emerald-500/60 text-left transition-colors flex items-center gap-2.5"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-100">Permissions Required</div>
                <div className="text-[10px] text-slate-400">Camera, Mic, Files &amp; Alerts</div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* 3C. Reopen Application Tutorial */}
      {onReopenTutorial && (
        <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600/15 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold font-ninja text-white">
                Guided Application Tutorial
              </h3>
              <p className="text-[11px] text-slate-400">
                Replay the interactive walkthrough of Home, Tasks, PYQs, DPP, Test Arena, Virtual Lab, and Profile.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onReopenTutorial}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#161826] border border-orange-500/50 hover:bg-orange-600 hover:text-white text-orange-300 transition-colors min-h-[42px]"
          >
            <Compass className="w-4 h-4" />
            <span>Reopen Application Tutorial</span>
          </button>
        </div>
      )}

      {/* 3D. Feedback & Support */}
      {onOpenFeedback && (
        <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-600/15 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold font-ninja text-white">
                Send Feedback &amp; Report Bugs
              </h3>
              <p className="text-[11px] text-slate-400">
                Share ideas, flag question errors, or report issues directly to the Ninja Way inbox.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenFeedback}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#161826] border border-cyan-500/50 hover:bg-cyan-600 hover:text-white text-cyan-300 transition-colors min-h-[42px]"
          >
            <MessageSquareHeart className="w-4 h-4" />
            <span>Open Feedback Form</span>
          </button>
        </div>
      )}

      {/* 3D-2. Share Public App Link */}
      <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600/15 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold font-ninja text-white">
                Share Public App Link
              </h3>
              <p className="text-[11px] text-slate-400">
                Share or copy your NINJA WAY public link for friends and mobile installation.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyPublicLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl font-bold text-xs bg-[#161826] border border-slate-700 hover:border-orange-500/60 text-slate-200 transition-colors min-h-[42px]"
            >
              {copiedPublicLink ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-orange-400" />
              )}
              <span>{copiedPublicLink ? 'Copied' : 'Copy Link'}</span>
            </button>
            <ShareAppButton showLabelAlways />
          </div>
        </div>

        <div className="px-3 py-2 rounded-xl bg-[#0B0D14] border border-slate-800 text-[11px] text-slate-300 truncate select-all">
          {publicShareUrl}
        </div>
      </div>

      {/* 3E. App Cache Refresh (Preserves Study Data) */}
      <div className="p-5 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shrink-0">
            <RefreshCw className={`w-5 h-5 ${isRefreshingApp ? 'animate-spin' : ''}`} />
          </div>
          <div>
            <h3 className="text-sm font-bold font-ninja text-white">
              Refresh Installed App
            </h3>
            <p className="text-[11px] text-slate-400">
              Load the latest app features and clear cached UI files without deleting your XP, streaks, or saved study data.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRefreshAppCache}
          disabled={isRefreshingApp}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#161826] border border-indigo-500/50 hover:bg-indigo-600 hover:text-white text-indigo-300 transition-colors min-h-[42px] disabled:opacity-60"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshingApp ? 'animate-spin' : ''}`} />
          <span>{isRefreshingApp ? 'Refreshing...' : 'Refresh App'}</span>
        </button>
      </div>

      {/* 4. Reset Progress Option */}
      <div className="p-4 sm:p-5 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-400">Need to restart your prep journey?</span>
        {confirmReset ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setConfirmReset(false);
                onResetData();
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-500 text-white transition-colors"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="text-xs text-red-400 hover:text-red-300 font-semibold"
          >
            Reset Progress to Default
          </button>
        )}
      </div>

      {/* 5. All 9 Ninja Ranks Modal (Section 5) */}
      {showRanksModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#12141F] border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-orange-500" />
                <h3 className="font-ninja text-lg font-bold text-white">
                  Ninja Way 9-Tier Progression Ranks
                </h3>
              </div>
              <button
                onClick={() => setShowRanksModal(false)}
                className="text-xs font-semibold text-slate-400 hover:text-white"
              >
                Close ✕
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3">
              {NINJA_RANKS.map((r, idx) => {
                const isCurrent = rankInfo.currentRank.name === r.name;
                return (
                  <div
                    key={r.name}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 ${
                      isCurrent
                        ? 'border-orange-500 bg-orange-950/20 ring-1 ring-orange-500'
                        : 'border-slate-800 bg-[#0E1017]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center font-ninja font-bold text-white text-sm shrink-0"
                        style={{ backgroundColor: r.color }}
                      >
                        {r.kanji}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          <span>{r.name}</span>
                          {isCurrent && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-orange-500 text-white font-bold">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400">{r.badge} · {r.title}</div>
                      </div>
                    </div>

                    <div className="text-right font-mono-num font-bold text-xs text-orange-400">
                      {r.minXP.toLocaleString()} XP
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <PermissionRequestModal
        permissionType={showCameraRationale ? 'camera' : null}
        onAllow={handleAllowCameraPermission}
        onDecline={handleDeclineCameraPermission}
      />

      {cameraModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="bg-[#12141F] border border-slate-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-bold text-white font-ninja">Take Profile Photo</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopCameraStream();
                  setCameraModalOpen(false);
                }}
                className="p-1 text-slate-400 hover:text-white"
                aria-label="Close camera"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div className="aspect-square max-h-72 mx-auto rounded-xl overflow-hidden bg-black border border-slate-800">
                <video
                  ref={cameraVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    stopCameraStream();
                    setCameraModalOpen(false);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCapturePhoto}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white"
                >
                  Capture Photo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
