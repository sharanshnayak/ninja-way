import { PermissionChoice, PermissionPreferences } from '../types';

const PERMISSIONS_STORAGE_KEY = 'ninja_way_permissions_v1';

export type ManagedPermissionType = 'camera' | 'microphone' | 'notifications';

export interface PermissionExplanation {
  type: ManagedPermissionType;
  title: string;
  featureName: string;
  reason: string;
  dataNote: string;
  fallbackText: string;
}

export const PERMISSION_EXPLANATIONS: Record<ManagedPermissionType, PermissionExplanation> = {
  camera: {
    type: 'camera',
    title: 'Camera Access for Profile Picture',
    featureName: 'Take Profile Photo',
    reason:
      'Ninja Way only accesses your camera when you choose to take a new profile photo.',
    dataNote:
      'The captured snapshot stays locally on your device as your avatar and is never uploaded in the background.',
    fallbackText:
      'If you decline, you can still upload an image from your files or select a built-in Shinobi avatar.',
  },
  microphone: {
    type: 'microphone',
    title: 'Microphone Access for Live Voice Sensei',
    featureName: 'Kakashi Live Voice Call',
    reason:
      'Ninja Way only uses your microphone during an active Voice Sensei call so you can ask JEE Physics, Chemistry, and Maths questions aloud.',
    dataNote:
      'Audio is streamed only while the voice call is active and stops immediately when you mute or end the call.',
    fallbackText:
      'If you prefer not to use your microphone, you can still use "Type to Spoken Sensei" or text chat.',
  },
  notifications: {
    type: 'notifications',
    title: 'Notifications for Study Reminders',
    featureName: 'Optional Study Reminders',
    reason:
      'Enable notifications only if you want reminders for pending tasks, daily DPP availability, or rank upgrades.',
    dataNote:
      'You can disable or customize notification categories at any time in Profile & Settings.',
    fallbackText:
      'Without notification permission, all in-app badges, streaks, and progress tracking still work normally.',
  },
};

export function loadPermissionPreferences(): PermissionPreferences {
  const fallback: PermissionPreferences = {
    camera: 'prompt',
    microphone: 'prompt',
    notifications: 'prompt',
    updatedAt: new Date().toISOString(),
  };

  try {
    const raw = localStorage.getItem(PERMISSIONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PermissionPreferences>;
      const validChoice = (v: unknown): PermissionChoice =>
        v === 'granted' || v === 'denied' || v === 'declined' || v === 'prompt' ? v : 'prompt';
      return {
        camera: validChoice(parsed.camera),
        microphone: validChoice(parsed.microphone),
        notifications: validChoice(parsed.notifications),
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : fallback.updatedAt,
      };
    }
  } catch (e) {
    console.error('Failed to load permission preferences:', e);
  }
  return fallback;
}

export function savePermissionPreferences(prefs: PermissionPreferences): void {
  try {
    localStorage.setItem(PERMISSIONS_STORAGE_KEY, JSON.stringify(prefs));
  } catch (e) {
    console.error('Failed to save permission preferences:', e);
  }
}

export function updatePermissionChoice(
  type: ManagedPermissionType,
  choice: PermissionChoice
): PermissionPreferences {
  const current = loadPermissionPreferences();
  const updated: PermissionPreferences = {
    ...current,
    [type]: choice,
    updatedAt: new Date().toISOString(),
  };
  savePermissionPreferences(updated);
  return updated;
}

/**
 * Passive browser status check (NEVER triggers a prompt).
 */
export async function queryBrowserPermissionState(
  type: ManagedPermissionType
): Promise<PermissionChoice> {
  const saved = loadPermissionPreferences()[type];
  if (typeof window === 'undefined') return saved;

  try {
    if (type === 'notifications' && 'Notification' in window) {
      const status = Notification.permission;
      if (status === 'granted') return 'granted';
      if (status === 'denied') return 'denied';
      return saved === 'declined' ? 'declined' : 'prompt';
    }

    if (
      (type === 'camera' || type === 'microphone') &&
      navigator.permissions &&
      typeof navigator.permissions.query === 'function'
    ) {
      const result = await navigator.permissions.query({
        name: type as PermissionName,
      });
      if (result.state === 'granted') return 'granted';
      if (result.state === 'denied') return 'denied';
      return saved === 'declined' ? 'declined' : 'prompt';
    }
  } catch (_) {
    // Fallback cleanly to locally tracked user preference on browsers without Permissions API support
  }
  return saved;
}
