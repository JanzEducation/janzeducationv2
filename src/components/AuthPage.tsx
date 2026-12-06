import React, { useState } from 'react';
import {
  browserPopupRedirectResolver,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { useSEO } from '../hooks/useSEO';
import { Language } from '../types';

interface AuthPageProps {
  lang: Language;
  redirectTo?: string;
  onNavigate: (path: string) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  lang,
  redirectTo,
  onNavigate,
  onNotify,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const safeRedirect =
    redirectTo && redirectTo.startsWith('/') && !redirectTo.startsWith('//')
      ? redirectTo
      : '/dashboard.html';

  useSEO({
    title: 'Student Login | Janz Education',
    description: 'Sign in to Janz Education to sync your mock test results and track your Rajasthan exam rank.',
    path: '/login.html',
    robots: 'noindex, nofollow',
  });

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setErrorMsg(null);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    try {
      const result = await signInWithPopup(auth, provider, browserPopupRedirectResolver);
      const user = result.user;
      const userRef = doc(db, 'users', user.uid);
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        await setDoc(userRef, {
          name: user.displayName || email.split('@')[0],
          email: user.email,
          photo: user.photoURL,
          role: 'student',
          createdAt: serverTimestamp(),
        });
      }
      onNotify(
        lang === 'hi' ? 'सफलतापूर्वक लॉगिन हो गया!' : 'Signed in successfully!',
        'success'
      );
      onNavigate(safeRedirect);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code !== 'auth/popup-closed-by-user') {
        setErrorMsg(
          lang === 'hi'
            ? 'Google लॉगिन में समस्या आई। कृपया पुनः प्रयास करें।'
            : 'Google Sign-In failed. Please try again.'
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setBusy(true);
    setErrorMsg(null);
    try {
      if (mode === 'signin') {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        onNotify(lang === 'hi' ? 'स्वागत है!' : 'Welcome back!', 'success');
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        const displayName = name.trim() || email.split('@')[0];
        await updateProfile(cred.user, { displayName });
        await setDoc(doc(db, 'users', cred.user.uid), {
          name: displayName,
          email: cred.user.email,
          photo: null,
          role: 'student',
          createdAt: serverTimestamp(),
        });
        onNotify(
          lang === 'hi' ? 'खाता सफलतापूर्वक बन गया!' : 'Account created successfully!',
          'success'
        );
      }
      onNavigate(safeRedirect);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Authentication failed';
      setErrorMsg(message);
    } finally {
      setBusy(false);
    }
  };

  const handleResetPassword = async () => {
    if (!email.trim()) {
      setErrorMsg(
        lang === 'hi'
          ? 'पासवर्ड रीसेट के लिए पहले ऊपर अपना ईमेल दर्ज करें।'
          : 'Enter your email address first to receive a password reset link.'
      );
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email.trim());
      onNotify(
        lang === 'hi'
          ? 'पासवर्ड रीसेट लिंक आपके ईमेल पर भेज दिया गया है।'
          : 'Password reset link sent to your email.',
        'success'
      );
    } catch {
      setErrorMsg(
        lang === 'hi' ? 'ईमेल भेजने में समस्या आई।' : 'Could not send password reset email.'
      );
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 sm:p-8 space-y-6">
        <div className="space-y-1.5 text-center">
          <h1 className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">
            {mode === 'signin'
              ? lang === 'hi'
                ? 'छात्र पोर्टल में लॉगिन करें'
                : 'Sign In to Janz Education'
              : lang === 'hi'
                ? 'नया छात्र अकाउंट बनाएँ'
                : 'Create Student Account'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi'
              ? 'अपनी टेस्ट हिस्ट्री सेव करें और लीडरबोर्ड रैंक देखें।'
              : 'Sync your mock test history and track your leaderboard rank.'}
          </p>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={handleGoogleSignIn}
          className="w-full flex items-center justify-center gap-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 py-3 px-4 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.82-.07-1.64-.22-2.43H12v4.6h6.46a5.52 5.52 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.55-5.17 3.55-8.81z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.96-1.07 7.95-2.92l-3.88-3.01c-1.08.72-2.46 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.27 14.26A7.2 7.2 0 0 1 4.9 12c0-.78.13-1.54.37-2.26v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.36l4-3.1z"
            />
            <path
              fill="#EA4335"
              d="M12 4.78c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.64l4 3.1C6.22 6.89 8.87 4.78 12 4.78z"
            />
          </svg>
          <span>{lang === 'hi' ? 'Google से जारी रखें' : 'Continue with Google'}</span>
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
          <span>{lang === 'hi' ? 'या ईमेल से' : 'or with email'}</span>
          <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="text-xs font-medium text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg p-3"
          >
            {errorMsg}
          </p>
        )}

        <form onSubmit={handleEmailSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {lang === 'hi' ? 'आपका नाम' : 'Full Name'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'hi' ? 'अपना पूरा नाम लिखें' : 'Enter your full name'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-700"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              {lang === 'hi' ? 'ईमेल पता' : 'Email Address'}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-700"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'hi' ? 'पासवर्ड' : 'Password'}
              </label>
              {mode === 'signin' && (
                <button
                  type="button"
                  onClick={handleResetPassword}
                  className="text-xs font-medium text-blue-900 dark:text-blue-400 hover:underline"
                >
                  {lang === 'hi' ? 'पासवर्ड भूल गए?' : 'Forgot password?'}
                </button>
              )}
            </div>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-700"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-lg bg-blue-900 dark:bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors disabled:opacity-50"
          >
            {busy
              ? lang === 'hi'
                ? 'प्रतीक्षा करें...'
                : 'Please wait...'
              : mode === 'signin'
                ? lang === 'hi'
                  ? 'लॉगिन करें'
                  : 'Sign In'
                : lang === 'hi'
                  ? 'अकाउंट बनाएँ'
                  : 'Create Account'}
          </button>
        </form>

        <div className="text-center text-xs text-slate-600 dark:text-slate-400">
          {mode === 'signin' ? (
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg(null);
              }}
              className="hover:underline"
            >
              {lang === 'hi'
                ? 'नए छात्र हैं? नया अकाउंट बनाएँ'
                : 'New student? Create a free account'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setErrorMsg(null);
              }}
              className="hover:underline"
            >
              {lang === 'hi'
                ? 'पहले से अकाउंट है? लॉगिन करें'
                : 'Already have an account? Sign in'}
            </button>
          )}
        </div>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
          By continuing, you agree to our{' '}
          <button
            type="button"
            onClick={() => onNavigate('/terms.html')}
            className="text-blue-900 dark:text-blue-400 font-semibold hover:underline"
          >
            Terms of Service
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('/privacy.html')}
            className="text-blue-900 dark:text-blue-400 font-semibold hover:underline"
          >
            Privacy Policy
          </button>
          .
        </p>
      </div>
    </div>
  );
};
