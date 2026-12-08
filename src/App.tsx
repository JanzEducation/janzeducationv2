import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { auth, db } from './lib/firebase';
import { getFreePreviewTestIds, verifyAdminAccess } from './lib/testAccess';
import { BLOG_POSTS } from './data/posts';
import { CURATED_TESTS } from './data/curatedTests';
import { EXAM_LANDING_BY_PATH } from './data/examLandingPages';
import { Language, LocalAttempt, MockTest, UserProfile } from './types';
import { Layout } from './components/Layout';
import { HomeAndTests } from './components/HomeAndTests';
import { ExamLandingPage } from './components/ExamLandingPage';
import { TestPlayer } from './components/TestPlayer';
import { BlogUpdates } from './components/BlogUpdates';
import { AdminPanel } from './components/AdminPanel';
import { LeaderboardPage, ProfilePage } from './components/LeaderboardAndProfile';
import { AuthPage } from './components/AuthPage';
import { AboutPage, PrivacyPage, TermsPage } from './components/StaticPages';

interface ToastState {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

function matchBlogSlug(cleanPath: string): string | undefined {
  const lower = decodeURIComponent(cleanPath).toLowerCase();
  const exact = BLOG_POSTS.find(
    (p) =>
      p.urlPath.toLowerCase() === lower ||
      `/updates/${p.slug}`.toLowerCase() === lower ||
      lower.endsWith(`/${p.slug}.html`) ||
      lower.endsWith(`/${p.slug}`)
  );
  return exact?.slug;
}

export default function App() {
  const [routeUrl, setRouteUrl] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname + window.location.search;
  });

  const [user, setUser] = useState<UserProfile | null>(null);
  const [tests, setTests] = useState<MockTest[]>([]);
  const [loadingTests, setLoadingTests] = useState(true);
  const [testsError, setTestsError] = useState<string | null>(null);
  const [attemptedIds, setAttemptedIds] = useState<Set<string>>(new Set());

  const [lang, setLang] = useState<Language>(() => {
    try {
      return (localStorage.getItem('janz_lang') as Language) || 'hi';
    } catch {
      return 'hi';
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('janz_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [toast, setToast] = useState<ToastState | null>(null);

  const notify = useCallback(
    (message: string, type: 'success' | 'error' | 'info' = 'info') => {
      const id = Date.now();
      setToast({ id, message, type });
      window.setTimeout(() => {
        setToast((curr) => (curr && curr.id === id ? null : curr));
      }, 3600);
    },
    []
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('janz_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    try {
      localStorage.setItem('janz_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const onPop = () => {
      setRouteUrl(window.location.pathname + window.location.search);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((path: string) => {
    if (window.location.pathname + window.location.search !== path) {
      window.history.pushState(null, '', path);
    }
    setRouteUrl(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const loadTests = useCallback(async () => {
    setLoadingTests(true);
    setTestsError(null);
    try {
      const snap = await getDocs(collection(db, 'tests'));
      const list: MockTest[] = [];
      snap.forEach((d) => {
        const data = d.data() as Omit<MockTest, 'id'>;
        if (Array.isArray(data.questions)) {
          list.push({ id: d.id, source: 'firestore', ...data });
        }
      });
      list.sort((a, b) => {
        const ta =
          typeof a.createdAt === 'number' ? a.createdAt : a.createdAt?.seconds || 0;
        const tb =
          typeof b.createdAt === 'number' ? b.createdAt : b.createdAt?.seconds || 0;
        return tb - ta;
      });
      setTests(list);
    } catch {
      // Even if Firestore is temporarily unreachable, curated verified tests remain available
      setTests([]);
    } finally {
      setLoadingTests(false);
    }
  }, []);

  useEffect(() => {
    loadTests();
  }, [loadTests]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      const nextAttempted = new Set<string>();
      try {
        const raw = localStorage.getItem('janz_local_history');
        if (raw) {
          const parsed: Record<string, LocalAttempt> = JSON.parse(raw);
          Object.keys(parsed).forEach((id) => nextAttempted.add(id));
        }
      } catch {
        // ignore invalid localStorage
      }

      if (fbUser) {
        const isAdmin = await verifyAdminAccess(fbUser.uid, fbUser.email);
        setUser({
          uid: fbUser.uid,
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Student',
          email: fbUser.email || '',
          photo: fbUser.photoURL,
          role: isAdmin ? 'admin' : 'student',
        });
        try {
          const resSnap = await getDocs(
            query(collection(db, 'results'), where('userId', '==', fbUser.uid))
          );
          resSnap.forEach((d) => {
            const tid = d.data().testId;
            if (tid) nextAttempted.add(tid);
          });
        } catch {
          // ignore offline firestore errors
        }
      } else {
        setUser(null);
      }
      setAttemptedIds(nextAttempted);
    });
    return () => unsub();
  }, []);

  const allTests = useMemo(() => {
    const seen = new Set<string>();
    const merged: MockTest[] = [];
    for (const t of [...tests, ...CURATED_TESTS]) {
      if (!seen.has(t.id)) {
        seen.add(t.id);
        merged.push(t);
      }
    }
    return merged;
  }, [tests]);

  const freeTestIds = useMemo(() => getFreePreviewTestIds(allTests), [allTests]);

  const handleTestCompleted = useCallback((tid: string) => {
    setAttemptedIds((prev) => new Set(prev).add(tid));
  }, []);

  // Parse current route while preserving exact Google-indexed .html URLs
  const [pathname, searchPart = ''] = routeUrl.split('?');
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const searchParams = new URLSearchParams(searchPart);

  const isLegacyTestPlayer = cleanPath === '/test-player.html';
  const isCleanTestPlayer = cleanPath.startsWith('/test/');
  const activeTestId = isLegacyTestPlayer
    ? searchParams.get('id') || ''
    : isCleanTestPlayer
      ? cleanPath.replace('/test/', '')
      : '';
  const isTestPlayerRoute = Boolean(activeTestId) && (isLegacyTestPlayer || isCleanTestPlayer);

  const matchedArticleSlug = matchBlogSlug(cleanPath);
  const matchedExamLanding = EXAM_LANDING_BY_PATH.get(cleanPath.toLowerCase());

  const renderPage = () => {
    if (isTestPlayerRoute) {
      return (
        <TestPlayer
          testId={activeTestId}
          initialHistoryMode={searchParams.get('view') === 'history'}
          isFreePreview={freeTestIds.has(activeTestId)}
          testsLoaded={!loadingTests}
          user={user}
          lang={lang}
          onNavigate={navigate}
          onTestCompleted={handleTestCompleted}
          onNotify={notify}
        />
      );
    }

    if (matchedExamLanding) {
      return (
        <ExamLandingPage
          config={matchedExamLanding}
          tests={allTests}
          attemptedIds={attemptedIds}
          freeTestIds={freeTestIds}
          user={user}
          lang={lang}
          onNavigate={navigate}
        />
      );
    }

    if (cleanPath === '/' || cleanPath === '/index.html') {
      return (
        <HomeAndTests
          mode="home"
          tests={allTests}
          loadingTests={loadingTests}
          testsError={testsError}
          attemptedIds={attemptedIds}
          user={user}
          freeTestIds={freeTestIds}
          onRetryLoad={loadTests}
          onNavigate={navigate}
          lang={lang}
          initialSearch={searchParams.get('q') || ''}
        />
      );
    }

    if (cleanPath === '/dashboard.html' || cleanPath === '/tests') {
      return (
        <HomeAndTests
          mode="tests"
          tests={allTests}
          loadingTests={loadingTests}
          testsError={testsError}
          attemptedIds={attemptedIds}
          user={user}
          freeTestIds={freeTestIds}
          onRetryLoad={loadTests}
          onNavigate={navigate}
          lang={lang}
          initialSearch={searchParams.get('q') || ''}
        />
      );
    }

    if (cleanPath === '/blog.html' || cleanPath === '/updates' || matchedArticleSlug) {
      return (
        <BlogUpdates
          slug={matchedArticleSlug}
          lang={lang}
          onNavigate={navigate}
          onNotify={notify}
        />
      );
    }

    if (cleanPath === '/leaderboard.html' || cleanPath === '/leaderboard') {
      return <LeaderboardPage tests={allTests} lang={lang} onNavigate={navigate} />;
    }

    if (cleanPath === '/profile.html' || cleanPath === '/profile') {
      return (
        <ProfilePage
          user={user}
          tests={allTests}
          lang={lang}
          onNavigate={navigate}
          onNotify={notify}
        />
      );
    }

    if (cleanPath === '/admin.html' || cleanPath === '/admin') {
      return (
        <AdminPanel
          user={user}
          tests={tests}
          lang={lang}
          onRefreshTests={loadTests}
          onNavigate={navigate}
          onNotify={notify}
        />
      );
    }

    if (cleanPath === '/login.html' || cleanPath === '/login') {
      return (
        <AuthPage
          lang={lang}
          redirectTo={searchParams.get('next') || undefined}
          onNavigate={navigate}
          onNotify={notify}
        />
      );
    }

    if (cleanPath === '/about.html' || cleanPath === '/about') {
      return <AboutPage lang={lang} onNavigate={navigate} />;
    }

    if (cleanPath === '/privacy.html' || cleanPath === '/privacy') {
      return <PrivacyPage lang={lang} onNavigate={navigate} />;
    }

    if (cleanPath === '/terms.html' || cleanPath === '/terms') {
      return <TermsPage lang={lang} onNavigate={navigate} />;
    }

    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-4">
        <p className="font-mono-num text-sm font-bold text-blue-900 dark:text-blue-400">404</p>
        <h1 className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">
          {lang === 'hi' ? 'यह पेज उपलब्ध नहीं है' : 'Page Not Found'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {lang === 'hi'
            ? 'आप होमपेज या मॉक टेस्ट डैशबोर्ड पर वापस जा सकते हैं।'
            : 'Return to the homepage or mock test dashboard.'}
        </p>
        <button
          type="button"
          onClick={() => navigate('/dashboard.html')}
          className="rounded-lg bg-blue-900 dark:bg-blue-600 text-white px-5 py-2.5 text-xs font-semibold"
        >
          {lang === 'hi' ? 'डैशबोर्ड पर जाएँ' : 'Back to Dashboard'}
        </button>
      </div>
    );
  };

  return (
    <Layout
      currentPath={cleanPath}
      onNavigate={navigate}
      user={user}
      lang={lang}
      onToggleLang={() => setLang((l) => (l === 'hi' ? 'en' : 'hi'))}
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode((d) => !d)}
      hideChrome={isTestPlayerRoute}
    >
      {renderPage()}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-xs font-semibold text-slate-900 dark:text-white shadow-lg"
        >
          {toast.type === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          )}
          {toast.type === 'error' && (
            <XCircle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
          )}
          {toast.type === 'info' && (
            <Info className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </Layout>
  );
}
