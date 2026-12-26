import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const WORKSPACE_SCOPES = [
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.scripts',
  'https://www.googleapis.com/auth/forms.body',
] as const;

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of WORKSPACE_SCOPES) {
  provider.addScope(scope);
}
provider.setCustomParameters({
  prompt: 'select_account',
});

// Memory-only OAuth access token cache (never persisted to localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export const initWorkspaceAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthSignedOut?: () => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      onAuthSignedOut?.();
    }
  });
};

export interface WorkspaceAuthErrorInfo {
  code: string;
  userMessage: string;
  isPopupBlockedOrIframe: boolean;
}

export function formatWorkspaceAuthError(err: unknown): WorkspaceAuthErrorInfo {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';
  const rawMessage = err instanceof Error ? err.message : String(err || '');

  switch (code) {
    case 'auth/popup-blocked':
      return {
        code,
        isPopupBlockedOrIframe: true,
        userMessage:
          'حظر المتصفح النافذة المنبثقة لتسجيل الدخول. اسمح بالنوافذ المنبثقة لهذا الموقع أو افتح التطبيق في تبويب مستقل ثم أعد المحاولة.',
      };
    case 'auth/popup-closed-by-user':
      return {
        code,
        isPopupBlockedOrIframe: true,
        userMessage:
          'تم إغلاق نافذة تسجيل الدخول قبل إتمام الموافقة. يرجى الضغط على تسجيل الدخول وإتمام الموافقة في النافذة المنبثقة، أو فتح التطبيق في تبويب مستقل إذا لم تظهر النافذة.',
      };
    case 'auth/cancelled-popup-request':
      return {
        code,
        isPopupBlockedOrIframe: false,
        userMessage:
          'تم إلغاء طلب تسجيل الدخول السابق لبدء طلب جديد. يرجى المحاولة مرة أخرى.',
      };
    case 'auth/unauthorized-domain': {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      return {
        code,
        isPopupBlockedOrIframe: false,
        userMessage: `النطاق الحالي (${host}) غير مصرح به في إعدادات مصادقة Firebase (auth/unauthorized-domain).`,
      };
    }
    case 'auth/operation-not-allowed':
      return {
        code,
        isPopupBlockedOrIframe: false,
        userMessage:
          'مزود تسجيل الدخول بحساب Google غير مفعّل في مشروع Firebase (auth/operation-not-allowed).',
      };
    case 'auth/network-request-failed':
      return {
        code,
        isPopupBlockedOrIframe: false,
        userMessage:
          'تعذر الاتصال بخدمة المصادقة من Google بسبب انقطاع الشبكة أو مانع الإعلانات. تحقق من الاتصال وأعد المحاولة.',
      };
    default:
      return {
        code: code || 'unknown',
        isPopupBlockedOrIframe: true,
        userMessage: `تعذر إتمام تسجيل الدخول بحساب Google${code ? ` (${code})` : ''}${rawMessage ? `: ${rawMessage}` : '.'}`,
      };
  }
}

export const signInWithGoogleWorkspace = async (): Promise<{
  user: User;
  accessToken: string;
} | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('تعذر الحصول على رمز الوصول من Google.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getWorkspaceAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const clearWorkspaceAccessToken = (): void => {
  cachedAccessToken = null;
};

export const signOutGoogleWorkspace = async (): Promise<void> => {
  cachedAccessToken = null;
  await auth.signOut();
};
