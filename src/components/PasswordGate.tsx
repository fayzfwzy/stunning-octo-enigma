import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Eye, EyeOff, KeyRound, Loader2, Lock, ShieldCheck } from 'lucide-react';

interface AppAuthContextValue {
  authToken: string | null;
  lockApp: () => void;
}

const AppAuthContext = createContext<AppAuthContextValue>({
  authToken: null,
  lockApp: () => {},
});

export function useAppAuth(): AppAuthContextValue {
  return useContext(AppAuthContext);
}

interface AuthStatusResponse {
  configured: boolean;
  authenticated: boolean;
}

interface AuthSubmitResponse {
  configured: boolean;
  authenticated: boolean;
  token?: string;
  error?: string;
}

export function PasswordGate({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<'loading' | 'setup' | 'locked' | 'unlocked'>('loading');
  const [authToken, setAuthToken] = useState<string | null>(null);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const checkStatus = useCallback(async () => {
    setServerError(null);
    try {
      const res = await fetch('/api/auth/status', {
        cache: 'no-store',
      });
      if (!res.ok) {
        throw new Error('تعذر التحقق من حالة الحماية.');
      }
      const data = (await res.json()) as AuthStatusResponse;
      if (!data.configured) {
        setStatus('setup');
      } else {
        setStatus('locked');
      }
    } catch {
      setServerError('تعذر الاتصال بالخادم للتحقق من كلمة المرور. يرجى المحاولة مرة أخرى.');
      setStatus('locked');
    }
  }, []);

  useEffect(() => {
    void checkStatus();
  }, [checkStatus]);

  const lockApp = useCallback(() => {
    void fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setAuthToken(null);
    setPassword('');
    setConfirmPassword('');
    setErrorMessage(null);
    setStatus('locked');
  }, []);

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmed = password.trim();
    if (trimmed.length < 4) {
      setErrorMessage('يجب أن تتكون كلمة المرور من ٤ أحرف على الأقل.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('كلمتا المرور غير متطابقتين.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, confirmPassword }),
      });
      const data = (await res.json()) as AuthSubmitResponse;
      if (!res.ok || !data.token) {
        if (res.status === 409) {
          setStatus('locked');
        }
        setErrorMessage(data.error || 'تعذر حفظ كلمة المرور.');
        return;
      }
      setAuthToken(data.token);
      setPassword('');
      setConfirmPassword('');
      setStatus('unlocked');
    } catch {
      setErrorMessage('حدث خطأ في الاتصال بالخادم، حاول مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setServerError(null);

    if (!password.trim()) {
      setErrorMessage('يرجى إدخال كلمة المرور.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as AuthSubmitResponse & { code?: string };
      if (!res.ok || !data.token) {
        if (data.code === 'NOT_CONFIGURED') {
          setStatus('setup');
          setErrorMessage(null);
          return;
        }
        setErrorMessage(data.error || 'كلمة المرور غير صحيحة.');
        return;
      }
      setAuthToken(data.token);
      setPassword('');
      setStatus('unlocked');
    } catch {
      setErrorMessage('تعذر الاتصال بالخادم، حاول مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === 'unlocked' && authToken) {
    return (
      <AppAuthContext.Provider value={{ authToken, lockApp }}>
        {children}
      </AppAuthContext.Provider>
    );
  }

  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-10 text-slate-900"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1E3A8A]/10 text-[#1E3A8A]">
          {status === 'loading' ? (
            <Loader2 className="h-7 w-7 animate-spin" />
          ) : status === 'setup' ? (
            <ShieldCheck className="h-7 w-7" />
          ) : (
            <Lock className="h-7 w-7" />
          )}
        </div>

        <h1 className="mt-5 text-center font-display text-xl font-bold text-slate-900">
          محوّل الاختبارات الذكي
        </h1>

        {status === 'loading' ? (
          <p className="mt-3 text-center text-sm text-slate-500">
            جارٍ التحقق من حماية التطبيق...
          </p>
        ) : status === 'setup' ? (
          <>
            <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">
              عيّن كلمة مرور خاصة بك لحماية التطبيق، وبعدها لن يفتح الموقع لأي شخص إلا بعد إدخالها.
            </p>

            <form onSubmit={handleSetupSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="setup-password"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  كلمة المرور الجديدة
                </label>
                <div className="relative">
                  <input
                    id="setup-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="اكتب ٤ أحرف أو أكثر"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pl-10 text-sm text-slate-900 outline-none transition-colors focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="setup-confirm-password"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  تأكيد كلمة المرور
                </label>
                <input
                  id="setup-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="أعد كتابة كلمة المرور"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
                  required
                />
              </div>

              {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172554] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>جارٍ الحفظ...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    <span>حفظ كلمة المرور ودخول التطبيق</span>
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-relaxed text-slate-500">
                عند نشر التطبيق على الاستضافة الخارجية، يمكنك أيضًا ضبط كلمة المرور الدائمة من إعدادات البيئة باسم
                {' '}
                <span className="font-mono font-semibold text-slate-700">APP_PASSWORD</span>
                .
              </p>
            </form>
          </>
        ) : (
          <>
            <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">
              هذا التطبيق محمي بكلمة مرور. أدخل كلمة المرور للمتابعة.
            </p>

            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  كلمة المرور
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="أدخل كلمة المرور"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pl-10 text-sm text-slate-900 outline-none transition-colors focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
                    autoFocus
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {(errorMessage || serverError) && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {errorMessage || serverError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172554] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>جارٍ التحقق...</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="h-4 w-4" />
                    <span>دخول</span>
                  </>
                )}
              </button>

              {serverError && (
                <button
                  type="button"
                  onClick={() => void checkStatus()}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  إعادة الاتصال بالخادم
                </button>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
