import React, { useState, useRef, useEffect } from 'react';
import { TermsAcceptanceRecord, UserProfile } from '../types';
import { AVATAR_OPTIONS } from '../utils/ranks';
import { INTERFACE_THEMES, InterfaceThemeId, getThemePreset } from '../utils/themes';
import {
  LEGAL_METADATA,
  PERMISSIONS_DOCUMENTATION,
  PRIVACY_POLICY_SECTIONS,
  TERMS_ABOUT_SECTIONS,
} from '../data/legalDocuments';
import { queryBrowserPermissionState, updatePermissionChoice } from '../utils/permissions';
import { AvatarBadge } from './AvatarBadge';
import { PermissionRequestModal } from './PermissionRequestModal';
import { PWAInstallButton } from './PWAInstallButton';
import { GlobalFullscreenButton } from './GlobalFullscreenButton';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  User,
  Palette,
  Camera,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Lock,
  Flame,
  BookOpen,
  FlaskConical,
  X,
} from 'lucide-react';

interface OnboardingFlowProps {
  profile: UserProfile;
  termsAcceptance: TermsAcceptanceRecord;
  onUpdateProfile: (updated: UserProfile) => void;
  onAcceptTerms: () => void;
  onFinishSetupStartTour: () => void;
}

type OnboardingStep = 1 | 2 | 3;

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  profile,
  termsAcceptance,
  onUpdateProfile,
  onAcceptTerms,
  onFinishSetupStartTour,
}) => {
  const [step, setStep] = useState<OnboardingStep>(1);

  // Step 2: Profile Setup state
  const [name, setName] = useState(profile.name === 'Uzumaki Scholar' ? '' : profile.name);
  const [nameError, setNameError] = useState<string | null>(null);
  const [themeId, setThemeId] = useState<InterfaceThemeId>(profile.themeId || 'ember');
  const [avatarId, setAvatarId] = useState<string>(profile.avatarId || 'naruto');
  const [customAvatarUrl, setCustomAvatarUrl] = useState<string>(profile.customAvatarUrl || '');

  // Optional camera photo capture
  const [showCameraRationale, setShowCameraRationale] = useState(false);
  const [cameraModalOpen, setCameraModalOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const cameraVideoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);

  // Step 3: Terms & Privacy state
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(
    Boolean(termsAcceptance.accepted) &&
      termsAcceptance.termsVersion === LEGAL_METADATA.termsVersion
  );
  const [termsError, setTermsError] = useState<string | null>(null);
  const [legalPreviewModal, setLegalPreviewModal] = useState<'terms' | 'privacy' | null>(null);

  const activeTheme = getThemePreset(themeId);

  const stopCameraStream = () => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((t) => t.stop());
      cameraStreamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  const handleSelectTheme = (nextThemeId: InterfaceThemeId) => {
    setThemeId(nextThemeId);
    onUpdateProfile({
      ...profile,
      themeId: nextThemeId,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setCustomAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const launchCameraPreview = async () => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError(
          'Camera capture is unavailable in this browser. Please upload a photo or pick a Shinobi avatar.'
        );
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
      setCameraError(
        'Camera permission was declined. You can upload an image or pick a Shinobi avatar instead.'
      );
    }
  };

  const handleRequestCamera = async () => {
    setCameraError(null);
    const status = await queryBrowserPermissionState('camera');
    if (status === 'granted') {
      launchCameraPreview();
      return;
    }
    setShowCameraRationale(true);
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
      setCustomAvatarUrl(canvas.toDataURL('image/jpeg', 0.9));
    }
    stopCameraStream();
    setCameraModalOpen(false);
  };

  const handleConfirmProfileStep = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) {
      setNameError('Please enter your name or Shinobi call-sign to continue.');
      return;
    }
    setNameError(null);
    onUpdateProfile({
      ...profile,
      name: cleaned,
      avatarId,
      customAvatarUrl: customAvatarUrl.trim() || undefined,
      themeId,
    });
    setStep(3);
  };

  const handleCompleteTermsStep = () => {
    if (!agreedToTerms) {
      setTermsError('Please accept the Terms & Conditions and Privacy Policy to continue.');
      return;
    }
    setTermsError(null);
    onAcceptTerms();
    onFinishSetupStartTour();
  };

  return (
    <div
      data-app-shell
      className="min-h-[100dvh] bg-[#08090D] text-slate-100 flex flex-col justify-between px-4 py-6 sm:py-10 font-sans selection:bg-orange-600/30 selection:text-orange-200"
    >
      <div className="w-full max-w-3xl mx-auto space-y-6 my-auto">
        {/* Top Brand + Step Progress Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/aistudio/ninja-way-logo-3_41df0c00.png"
              alt="NINJA WAY Logo"
              className="w-9 h-9 rounded-xl object-cover border border-orange-500/40 shadow-md shadow-orange-600/20"
            />
            <div>
              <div className="font-ninja text-sm font-black tracking-wider text-white">
                NINJA WAY
              </div>
              <div className="text-[10px] text-orange-400 font-semibold uppercase tracking-widest">
                First-Time Setup
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono-num">
            <GlobalFullscreenButton compact />
            <PWAInstallButton compact />
            {[
              { id: 1, label: 'Welcome' },
              { id: 2, label: 'Profile' },
              { id: 3, label: 'Terms' },
            ].map((item) => {
              const isActive = step === item.id;
              const isDone = step > item.id;
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-colors ${
                    isActive
                      ? 'bg-orange-600/20 border-orange-500 text-orange-300 font-bold'
                      : isDone
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : 'bg-[#10121A] border-slate-800 text-slate-500'
                  }`}
                >
                  <span>{isDone ? '✓' : item.id}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 1: WELCOME SCREEN */}
        {step === 1 && (
          <div className="p-6 sm:p-10 bg-gradient-to-br from-[#12131E] via-[#10121A] to-[#160F14] border border-orange-500/30 rounded-3xl shadow-2xl space-y-6 relative overflow-hidden">
            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-orange-600/15 border border-orange-500/30 text-orange-300 text-xs font-semibold">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span>Personal JEE Learning &amp; Productivity System</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl font-black font-ninja text-white tracking-wide leading-tight">
                  Welcome to <span className="text-orange-400">NINJA WAY</span>
                </h1>
                <p className="text-base sm:text-lg font-bold text-orange-300 tracking-wide">
                  &ldquo;Less scrolling. More training. Master yourself.&rdquo;
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  Ninja Way is your personal JEE learning and productivity system — uniting focused daily study tasks, chapter-wise PYQs, Daily Practice Problems, NTA-style mock tests, and interactive Physics &amp; Chemistry Virtual Labs in one distraction-free arena.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-[#0B0C12]/80 border border-slate-800 space-y-1.5">
                  <User className="w-4 h-4 text-orange-400" />
                  <div className="text-xs font-bold text-white">1. Profile Setup</div>
                  <p className="text-[11px] text-slate-400">
                    Choose your name, avatar, and Ninja interface theme.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#0B0C12]/80 border border-slate-800 space-y-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <div className="text-xs font-bold text-white">2. Privacy &amp; Terms</div>
                  <p className="text-[11px] text-slate-400">
                    Review local-first storage and on-demand permissions.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#0B0C12]/80 border border-slate-800 space-y-1.5">
                  <FlaskConical className="w-4 h-4 text-cyan-400" />
                  <div className="text-xs font-bold text-white">3. Guided Tour</div>
                  <p className="text-[11px] text-slate-400">
                    Quick walkthrough of Tasks, Vault, DPP, Tests &amp; Virtual Lab.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95 transition-all min-h-[48px]"
                >
                  <span>Begin Profile Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="absolute right-6 -bottom-10 text-[120px] font-ninja font-black text-orange-500/5 select-none pointer-events-none">
              忍
            </div>
          </div>
        )}

        {/* STEP 2: PROFILE SETUP */}
        {step === 2 && (
          <form
            onSubmit={handleConfirmProfileStep}
            className="p-5 sm:p-8 bg-[#10121A] border border-slate-800 rounded-3xl shadow-2xl space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
                  Step 2 · Profile Setup
                </div>
                <h2 className="text-xl sm:text-2xl font-black font-ninja text-white mt-0.5">
                  Forge Your Shinobi Identity
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Personalize your call-sign, interface colour, and avatar. You can change these anytime in Profile.
                </p>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#151724] border border-slate-800">
                <AvatarBadge
                  avatarId={avatarId}
                  customUrl={customAvatarUrl || undefined}
                  size="md"
                  glow
                />
                <div className="text-left pr-2">
                  <div className="text-xs font-bold text-white truncate max-w-[140px]">
                    {name.trim() || 'Your Name'}
                  </div>
                  <div className="text-[10px] text-orange-400 font-medium">
                    {activeTheme.name} Theme
                  </div>
                </div>
              </div>
            </div>

            {/* 1. Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="onboarding-name-input"
                className="block text-xs font-semibold text-slate-200"
              >
                1. Enter Your Name / Study Call-sign *
              </label>
              <input
                id="onboarding-name-input"
                type="text"
                placeholder="e.g., Aarav · JEE 2027 Aspirant"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError(null);
                }}
                className="w-full px-4 py-3 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-orange-500"
              />
              {nameError && <p className="text-xs text-rose-400">{nameError}</p>}
            </div>

            {/* 2. Preferred Interface Theme */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <Palette className="w-4 h-4 text-orange-400" />
                <span>2. Select Preferred Interface Theme</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {INTERFACE_THEMES.map((preset) => {
                  const isSelected = themeId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectTheme(preset.id)}
                      className={`p-2.5 rounded-xl border text-left transition-all flex flex-col gap-1.5 ${
                        isSelected
                          ? 'border-orange-500 bg-orange-950/30 ring-1 ring-orange-500'
                          : 'border-slate-800 bg-[#0B0C12] hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="w-5 h-5 rounded-md border border-white/15"
                          style={{
                            background: `linear-gradient(135deg, ${preset.swatchHex}, ${preset.secondaryHex})`,
                          }}
                        />
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-orange-400" />}
                      </div>
                      <div className="text-[11px] font-bold text-slate-100 leading-tight">
                        {preset.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Avatar or Upload / Camera */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-200">
                3. Select or Upload Profile Picture
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                {AVATAR_OPTIONS.map((av) => {
                  const isSelected = avatarId === av.id && !customAvatarUrl;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        setAvatarId(av.id);
                        setCustomAvatarUrl('');
                      }}
                      className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                        isSelected
                          ? 'border-orange-500 bg-orange-950/30 ring-2 ring-orange-500/50'
                          : 'border-slate-800 bg-[#0B0C12] hover:border-slate-700'
                      }`}
                    >
                      <AvatarBadge avatarId={av.id} size="sm" />
                      <span className="text-[10px] text-slate-300 truncate max-w-full">
                        {av.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="text-xs text-slate-400 file:mr-3 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700"
                />
                <button
                  type="button"
                  onClick={handleRequestCamera}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#161826] border border-slate-700 hover:border-orange-500/70 text-slate-200 hover:text-orange-300 transition-colors"
                >
                  <Camera className="w-3.5 h-3.5 text-orange-400" />
                  <span>Take Photo with Camera</span>
                </button>
                {customAvatarUrl && (
                  <button
                    type="button"
                    onClick={() => setCustomAvatarUrl('')}
                    className="text-xs text-slate-400 hover:text-white underline"
                  >
                    Use Preset Avatar
                  </button>
                )}
              </div>
              {cameraError && <p className="text-[11px] text-amber-300">{cameraError}</p>}
            </div>

            {/* 4. Confirmation Footer */}
            <div className="p-3.5 rounded-xl bg-[#0B0C12] border border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-300">
                <strong className="text-white">Confirm Details:</strong>{' '}
                <span>{name.trim() || 'Name required'}</span> ·{' '}
                <span className="text-orange-400">{activeTheme.name}</span> ·{' '}
                <span>{customAvatarUrl ? 'Custom Photo' : 'Shinobi Avatar'}</span>
              </div>
              <span className="text-[11px] text-slate-400">
                Editable anytime later
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#161826] border border-slate-700 text-slate-300 hover:text-white min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95 transition-all min-h-[44px]"
              >
                <span>Confirm Profile &amp; Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: TERMS, PRIVACY & PERMISSIONS */}
        {step === 3 && (
          <div className="p-5 sm:p-8 bg-[#10121A] border border-slate-800 rounded-3xl shadow-2xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
                  Step 3 · Terms, Privacy &amp; Permissions
                </div>
                <h2 className="text-xl sm:text-2xl font-black font-ninja text-white mt-0.5">
                  Review Policies &amp; Safe Permissions
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Terms v{LEGAL_METADATA.termsVersion} · Updated {LEGAL_METADATA.lastUpdated}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLegalPreviewModal('terms')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#161826] border border-slate-700 hover:border-orange-500/60 text-slate-200"
                >
                  <FileText className="w-3.5 h-3.5 text-orange-400" />
                  <span>Full Terms</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLegalPreviewModal('privacy')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#161826] border border-slate-700 hover:border-cyan-500/60 text-slate-200"
                >
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Privacy Policy</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
              <div className="p-4 rounded-2xl bg-[#0B0C12] border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white">
                  <BookOpen className="w-4 h-4 text-orange-400" />
                  <span>Educational Purpose &amp; Local Storage</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Ninja Way stores your profile, tasks, XP, and attempts locally on your device. Online AI features (AI Sensei &amp; AI Question-to-Lab) only process prompts or files you explicitly submit.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0B0C12] border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 font-bold text-white">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>On-Demand Permissions Only</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  We never request Camera, Microphone, or Notifications at startup. Each permission is explained first and requested only when you use its specific feature.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#141624] border border-slate-800 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Summary of App Permissions
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
                {PERMISSIONS_DOCUMENTATION.slice(0, 4).map((p) => (
                  <div key={p.id} className="flex items-start gap-2">
                    <span className="text-orange-400 font-bold">•</span>
                    <span>
                      <strong className="text-white">{p.name}:</strong> {p.whenRequested}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#0B0C12] border border-slate-700/80 cursor-pointer hover:border-orange-500/60 transition-colors">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => {
                  setAgreedToTerms(e.target.checked);
                  if (e.target.checked) setTermsError(null);
                }}
                className="mt-0.5 w-4 h-4 accent-orange-600 rounded"
              />
              <span className="text-xs text-slate-200 leading-relaxed">
                I have reviewed and accept the{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setLegalPreviewModal('terms');
                  }}
                  className="text-orange-400 hover:underline font-semibold"
                >
                  Terms &amp; Conditions
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setLegalPreviewModal('privacy');
                  }}
                  className="text-cyan-400 hover:underline font-semibold"
                >
                  Privacy Policy
                </button>{' '}
                (v{LEGAL_METADATA.termsVersion}).
              </span>
            </label>

            {termsError && (
              <p className="text-xs text-rose-400 font-semibold">{termsError}</p>
            )}

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#161826] border border-slate-700 text-slate-300 hover:text-white min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Profile</span>
              </button>

              <button
                type="button"
                onClick={handleCompleteTermsStep}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95 transition-all min-h-[44px]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Accept &amp; Start App Tour</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <PermissionRequestModal
        permissionType={showCameraRationale ? 'camera' : null}
        onAllow={() => {
          setShowCameraRationale(false);
          launchCameraPreview();
        }}
        onDecline={() => {
          setShowCameraRationale(false);
          updatePermissionChoice('camera', 'declined');
          setCameraError(
            'Camera declined. Choose any Shinobi avatar or upload an existing photo instead.'
          );
        }}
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
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300"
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

      {legalPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="bg-[#12141F] border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[82vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                {legalPreviewModal === 'terms' ? (
                  <FileText className="w-5 h-5 text-orange-400" />
                ) : (
                  <Lock className="w-5 h-5 text-cyan-400" />
                )}
                <h3 className="font-ninja text-base sm:text-lg font-bold text-white">
                  {legalPreviewModal === 'terms' ? 'Terms & Conditions' : 'Privacy Policy'} (v
                  {LEGAL_METADATA.termsVersion})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalPreviewModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-xs">
              {(legalPreviewModal === 'terms'
                ? TERMS_ABOUT_SECTIONS
                : PRIVACY_POLICY_SECTIONS
              ).map((sec) => (
                <div key={sec.id} className="space-y-2">
                  <h4 className="text-sm font-bold text-white">{sec.title}</h4>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-slate-300 leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <div className="space-y-1.5 pl-2">
                      {sec.bullets.map((b) => (
                        <div key={b.label} className="text-slate-300">
                          <strong className="text-orange-400">{b.label}:</strong> {b.detail}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-slate-800 flex justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setLegalPreviewModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
