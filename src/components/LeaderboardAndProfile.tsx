import React, { useEffect, useMemo, useState } from 'react';
import { signOut } from 'firebase/auth';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';
import { Award, History, LogOut, Trophy } from 'lucide-react';
import { auth, db } from '../lib/firebase';
import { useSEO } from '../hooks/useSEO';
import { Language, LocalAttempt, MockTest, TestResult, UserProfile } from '../types';
import { AdUnit } from './AdUnit';

interface LeaderboardProps {
  tests: MockTest[];
  lang: Language;
  onNavigate: (path: string) => void;
}

export const LeaderboardPage: React.FC<LeaderboardProps> = ({
  tests,
  lang,
  onNavigate,
}) => {
  const [selectedTestId, setSelectedTestId] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);
  const [entries, setEntries] = useState<
    Array<{
      userId: string;
      name: string;
      attempts: number;
      totalScore: number;
      avgAccuracy: number;
      bestScore: number;
      testId?: string;
    }>
  >([]);

  useSEO({
    title: 'Student Leaderboard – Top Rajasthan Exam Scorers | Janz Education',
    description:
      'Compare mock test scores and accuracy rankings across Rajasthan Lab Assistant, RBSE, REET, and RUHS test series on Janz Education.',
    path: '/leaderboard.html',
  });

  useEffect(() => {
    let active = true;
    async function fetchLeaderboard() {
      setLoading(true);
      try {
        const [uSnap, rSnap] = await Promise.all([
          getDocs(collection(db, 'users')),
          getDocs(query(collection(db, 'results'), orderBy('timestamp', 'desc'))),
        ]);
        if (!active) return;

        const usersMap: Record<string, string> = {};
        uSnap.forEach((d) => {
          const u = d.data();
          usersMap[d.id] = u.name || (u.email ? String(u.email).split('@')[0] : 'Student');
        });

        const grouped = new Map<
          string,
          { name: string; attempts: number; totalScore: number; accSum: number; bestScore: number }
        >();

        rSnap.forEach((d) => {
          const r = d.data() as TestResult;
          if (selectedTestId !== 'ALL' && r.testId !== selectedTestId) return;
          const uid = r.userId || 'guest';
          const prev = grouped.get(uid) || {
            name: r.userName || usersMap[uid] || 'Student',
            attempts: 0,
            totalScore: 0,
            accSum: 0,
            bestScore: 0,
          };
          prev.attempts += 1;
          prev.totalScore += Number(r.score) || 0;
          prev.accSum += Number(r.accuracy) || 0;
          prev.bestScore = Math.max(prev.bestScore, Number(r.score) || 0);
          grouped.set(uid, prev);
        });

        const list = Array.from(grouped.entries())
          .map(([userId, v]) => ({
            userId,
            name: v.name,
            attempts: v.attempts,
            totalScore: Number(v.totalScore.toFixed(2)),
            avgAccuracy: Math.round(v.accSum / v.attempts),
            bestScore: v.bestScore,
          }))
          .sort((a, b) => b.totalScore - a.totalScore || b.avgAccuracy - a.avgAccuracy);

        setEntries(list);
      } catch {
        setEntries([]);
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchLeaderboard();
    return () => {
      active = false;
    };
  }, [selectedTestId]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            {lang === 'hi' ? 'छात्र लीडरबोर्ड' : 'Student Leaderboard'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            {lang === 'hi'
              ? 'लॉगिन किए हुए छात्रों के कुल स्कोर और औसत एक्यूरेसी के आधार पर लाइव रैंकिंग।'
              : 'Live rankings based on cumulative mock test score and average accuracy.'}
          </p>
        </div>

        <select
          aria-label="Filter leaderboard by mock test"
          value={selectedTestId}
          onChange={(e) => setSelectedTestId(e.target.value)}
          className="px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none focus:border-blue-700 max-w-xs"
        >
          <option value="ALL">
            {lang === 'hi' ? 'सभी मॉक टेस्ट (Overall)' : 'All Mock Tests (Overall)'}
          </option>
          {tests.map((t) => (
            <option key={t.id} value={t.id}>
              {t.exam} — {t.title}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-sm text-slate-500">
            {lang === 'hi' ? 'रैंकिंग लोड हो रही है...' : 'Loading rankings...'}
          </div>
        ) : entries.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Trophy className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {lang === 'hi'
                ? 'इस टेस्ट के लिए अभी कोई रैंकिंग दर्ज नहीं है।'
                : 'No rankings recorded for this selection yet.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/dashboard.html')}
              className="rounded-lg bg-blue-900 text-white px-4 py-2 text-xs font-semibold"
            >
              {lang === 'hi' ? 'पहला टेस्ट दें' : 'Attempt a Test'}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-3.5 px-5 font-semibold">Rank</th>
                  <th className="py-3.5 px-4 font-semibold">Student</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Tests</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Total Score</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Avg. Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {entries.slice(0, 50).map((row, idx) => (
                  <tr key={row.userId} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-5 font-mono-num font-bold text-slate-900 dark:text-white">
                      #{idx + 1}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-slate-100">
                      {row.name}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-num text-slate-600 dark:text-slate-400">
                      {row.attempts}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-num font-bold text-blue-900 dark:text-blue-400">
                      {row.totalScore}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono-num font-semibold text-emerald-700 dark:text-emerald-400">
                      {row.avgAccuracy}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdUnit format="auto" />
    </div>
  );
};

interface ProfileProps {
  user: UserProfile | null;
  tests: MockTest[];
  lang: Language;
  onNavigate: (path: string) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const ProfilePage: React.FC<ProfileProps> = ({
  user,
  tests,
  lang,
  onNavigate,
  onNotify,
}) => {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useSEO({
    title: 'Student Profile & Test History | Janz Education',
    description: 'View your completed mock tests, average accuracy, and progress history.',
    path: '/profile.html',
    robots: 'noindex, nofollow',
  });

  const testsMap = useMemo(() => {
    const m: Record<string, MockTest> = {};
    tests.forEach((t) => {
      m[t.id] = t;
    });
    return m;
  }, [tests]);

  useEffect(() => {
    let active = true;
    async function fetchMyHistory() {
      setLoading(true);
      try {
        if (user) {
          const snap = await getDocs(
            query(collection(db, 'results'), where('userId', '==', user.uid))
          );
          if (!active) return;
          const list: TestResult[] = [];
          snap.forEach((d) => list.push({ id: d.id, ...(d.data() as TestResult) }));
          list.sort((a, b) => {
            const ta =
              typeof a.timestamp === 'number' ? a.timestamp : a.timestamp?.seconds || 0;
            const tb =
              typeof b.timestamp === 'number' ? b.timestamp : b.timestamp?.seconds || 0;
            return tb - ta;
          });
          setResults(list);
        } else {
          const raw = localStorage.getItem('janz_local_history');
          const parsed: Record<string, LocalAttempt> = raw ? JSON.parse(raw) : {};
          const list: TestResult[] = Object.entries(parsed).map(([testId, att]) => ({
            id: testId,
            testId,
            userId: 'guest',
            score: att.score,
            accuracy: att.accuracy,
            answers: att.answers,
            timestamp: att.timestamp,
          }));
          setResults(list);
        }
      } catch {
        setResults([]);
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchMyHistory();
    return () => {
      active = false;
    };
  }, [user]);

  const avgAccuracy = useMemo(() => {
    if (results.length === 0) return 0;
    const sum = results.reduce((acc, r) => acc + (Number(r.accuracy) || 0), 0);
    return Math.round(sum / results.length);
  }, [results]);

  const handleLogout = async () => {
    await signOut(auth);
    onNotify(lang === 'hi' ? 'आप लॉगआउट हो गए हैं।' : 'Signed out successfully.', 'info');
    onNavigate('/');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
            {user ? user.email : lang === 'hi' ? 'गेस्ट मोड (लोकल हिस्ट्री)' : 'Guest Mode (Local History)'}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white mt-1">
            {user ? user.name : lang === 'hi' ? 'अतिथि छात्र (Guest Student)' : 'Guest Student'}
          </h1>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 dark:border-red-900/60 px-4 py-2.5 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'लॉगआउट' : 'Sign Out'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('/login.html')}
              className="rounded-lg bg-blue-900 dark:bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white"
            >
              {lang === 'hi' ? 'क्लाउड सिंक के लिए लॉगिन करें' : 'Sign In to Sync Progress'}
            </button>
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'कुल पूर्ण प्रयास' : 'Total Attempts'}
          </p>
          <p className="mt-1 font-mono-num text-2xl font-bold text-slate-950 dark:text-white">
            {results.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'औसत एक्यूरेसी' : 'Average Accuracy'}
          </p>
          <p className="mt-1 font-mono-num text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {avgAccuracy}%
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'hi' ? 'अद्वितीय टेस्ट हल किए' : 'Unique Tests Completed'}
          </p>
          <p className="mt-1 font-mono-num text-2xl font-bold text-blue-900 dark:text-blue-400">
            {new Set(results.map((r) => r.testId)).size}
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white mb-4">
          {lang === 'hi' ? 'टेस्ट हिस्ट्री व एनालिसिस' : 'Recent Test History'}
        </h2>

        {loading ? (
          <p className="text-sm text-slate-500 py-6 text-center">Loading history...</p>
        ) : results.length === 0 ? (
          <div className="py-10 text-center space-y-3">
            <Award className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {lang === 'hi'
                ? 'आपने अभी तक कोई मॉक टेस्ट नहीं दिया है।'
                : 'You have not attempted any mock tests yet.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/dashboard.html')}
              className="rounded-lg bg-blue-900 text-white px-4 py-2 text-xs font-semibold"
            >
              {lang === 'hi' ? 'मॉक टेस्ट शुरू करें' : 'Browse Mock Tests'}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {results.map((r, i) => {
              const test = testsMap[r.testId];
              const ms =
                typeof r.timestamp === 'number'
                  ? r.timestamp
                  : (r.timestamp?.seconds || 0) * 1000;
              const dateStr = ms ? new Date(ms).toLocaleDateString('hi-IN') : 'Recent';
              return (
                <div
                  key={r.id || i}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {test ? `${test.exam} · ${test.subject}` : 'Mock Test'} · {dateStr}
                    </p>
                    <p className="text-sm font-semibold text-slate-950 dark:text-white mt-0.5">
                      {test?.title || 'Deleted Test'}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right font-mono-num">
                      <p className="text-sm font-bold text-blue-900 dark:text-blue-400">
                        {r.score} {test ? `/ ${test.questions.length}` : ''}
                      </p>
                      <p className="text-xs text-emerald-700 dark:text-emerald-400">
                        {r.accuracy}% Acc.
                      </p>
                    </div>
                    {test && (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(`/test-player.html?id=${test.id}&view=history`)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <History className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'एनालिसिस' : 'Review'}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
