import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Copy,
  Eraser,
  Home,
  Lock,
  RotateCcw,
  Share2,
  XCircle,
} from 'lucide-react';
import { db } from '../lib/firebase';
import { CURATED_TESTS_BY_ID } from '../data/curatedTests';
import { EXAM_LANDING_BY_NAME } from '../data/examLandingPages';
import { useSEO } from '../hooks/useSEO';
import { Language, LocalAttempt, MockTest, TestResult, UserProfile } from '../types';

interface TestPlayerProps {
  testId: string;
  initialHistoryMode: boolean;
  isFreePreview: boolean;
  testsLoaded: boolean;
  user: UserProfile | null;
  lang: Language;
  onNavigate: (path: string) => void;
  onTestCompleted: (testId: string) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const TestPlayer: React.FC<TestPlayerProps> = ({
  testId,
  initialHistoryMode,
  isFreePreview,
  testsLoaded,
  user,
  lang,
  onNavigate,
  onTestCompleted,
  onNotify,
}) => {
  const [testData, setTestData] = useState<MockTest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [phase, setPhase] = useState<'playing' | 'result'>('playing');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [markedReview, setMarkedReview] = useState<Set<number>>(new Set());
  const [negativeMark, setNegativeMark] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(600);
  const [totalDurationSec, setTotalDurationSec] = useState<number>(600);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Result state
  const [scoreSummary, setScoreSummary] = useState<{
    score: number;
    maxScore: number;
    accuracy: number;
    correct: number;
    wrong: number;
    skipped: number;
    negativeDeduction: number;
    timeTakenSec: number;
  } | null>(null);
  const [pastAttempts, setPastAttempts] = useState<
    Array<{ date: string; score: number; accuracy: number }>
  >([]);
  const [analysisFilter, setAnalysisFilter] = useState<'all' | 'wrong' | 'correct' | 'skipped'>(
    'all'
  );

  useSEO({
    title: testData ? `${testData.title} | Janz Education` : 'Mock Test Player | Janz Education',
    description: testData
      ? `Attempt ${testData.title} (${testData.exam} - ${testData.subject}) free CBT mock test on Janz Education.`
      : 'Free Rajasthan competitive exam CBT mock test player.',
    path: `/test-player.html?id=${testId}`,
    robots: 'noindex, nofollow',
  });

  const computeAndShowResult = useCallback(
    (
      loadedTest: MockTest,
      ansMap: Record<number, number>,
      negPenalty: number,
      elapsedSec: number
    ) => {
      let correct = 0;
      let wrong = 0;
      let skipped = 0;
      loadedTest.questions.forEach((q, idx) => {
        if (ansMap[idx] === undefined) {
          skipped++;
        } else if (ansMap[idx] === q.answer) {
          correct++;
        } else {
          wrong++;
        }
      });
      const negativeDeduction = Number((wrong * negPenalty).toFixed(2));
      const score = Number(Math.max(0, correct - negativeDeduction).toFixed(2));
      const attemptedCount = correct + wrong;
      const accuracy =
        attemptedCount > 0 ? Math.round((correct / attemptedCount) * 100) : 0;

      setScoreSummary({
        score,
        maxScore: loadedTest.questions.length,
        accuracy,
        correct,
        wrong,
        skipped,
        negativeDeduction,
        timeTakenSec: elapsedSec,
      });
      setPhase('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return { score, accuracy, correct, wrong, skipped, negativeDeduction };
    },
    []
  );

  const loadHistoryList = useCallback(
    async (loadedTest: MockTest) => {
      try {
        if (user) {
          const hSnap = await getDocs(
            query(
              collection(db, 'results'),
              where('testId', '==', loadedTest.id),
              where('userId', '==', user.uid)
            )
          );
          const list: TestResult[] = [];
          hSnap.forEach((d) => list.push(d.data() as TestResult));
          list.sort((a, b) => {
            const ta =
              typeof a.timestamp === 'number' ? a.timestamp : a.timestamp?.seconds || 0;
            const tb =
              typeof b.timestamp === 'number' ? b.timestamp : b.timestamp?.seconds || 0;
            return tb - ta;
          });
          setPastAttempts(
            list.map((r) => {
              const sec =
                typeof r.timestamp === 'number'
                  ? r.timestamp
                  : (r.timestamp?.seconds || 0) * 1000;
              return {
                date: sec ? new Date(sec).toLocaleDateString('hi-IN') : 'अभी',
                score: r.score,
                accuracy: r.accuracy,
              };
            })
          );
          return list;
        } else {
          const raw = localStorage.getItem('janz_local_history');
          const parsed: Record<string, LocalAttempt> = raw ? JSON.parse(raw) : {};
          if (parsed[loadedTest.id]) {
            const entry = parsed[loadedTest.id];
            setPastAttempts([
              {
                date: new Date(entry.timestamp).toLocaleDateString('hi-IN'),
                score: entry.score,
                accuracy: entry.accuracy,
              },
            ]);
          }
          return [];
        }
      } catch {
        return [];
      }
    },
    [user]
  );

  // Load test from curated bank first, otherwise Firestore
  useEffect(() => {
    let active = true;
    async function fetchTest() {
      setLoading(true);
      setError(null);
      try {
        let data: MockTest | null = CURATED_TESTS_BY_ID.get(testId) || null;
        if (!data) {
          const snap = await getDoc(doc(db, 'tests', testId));
          if (!snap.exists()) {
            if (active) {
              setError(
                lang === 'hi'
                  ? 'यह मॉक टेस्ट नहीं मिला या हटा दिया गया है।'
                  : 'This mock test could not be found.'
              );
              setLoading(false);
            }
            return;
          }
          data = { id: snap.id, ...snap.data() } as MockTest;
        }
        if (!active) return;
        setTestData(data);
        const durSec = (data.duration || data.questions.length || 10) * 60;
        setTotalDurationSec(durSec);
        setTimeLeft(durSec);
        const defaultNeg = typeof data.negativeMarking === 'number' ? data.negativeMarking : 0;
        setNegativeMark(defaultNeg);

        if (initialHistoryMode) {
          const cloudAttempts = await loadHistoryList(data);
          if (!active) return;
          if (user && cloudAttempts.length > 0) {
            const latest = cloudAttempts[0];
            const ansMap = latest.answers || {};
            setAnswers(ansMap);
            computeAndShowResult(data, ansMap, defaultNeg, latest.timeTakenSec || 0);
          } else {
            const raw = localStorage.getItem('janz_local_history');
            const parsed: Record<string, LocalAttempt> = raw ? JSON.parse(raw) : {};
            const local = parsed[data.id];
            if (local) {
              setAnswers(local.answers || {});
              computeAndShowResult(data, local.answers || {}, defaultNeg, 0);
            }
          }
        }
        setLoading(false);
      } catch {
        if (active) {
          setError(
            lang === 'hi'
              ? 'टेस्ट लोड करने में समस्या आई। कृपया इंटरनेट जाँचें।'
              : 'Failed to load mock test. Please check your connection.'
          );
          setLoading(false);
        }
      }
    }
    fetchTest();
    return () => {
      active = false;
    };
  }, [testId, initialHistoryMode, user, lang, loadHistoryList, computeAndShowResult]);

  const handleFinishTest = useCallback(async () => {
    if (!testData || submitting || phase === 'result') return;
    setSubmitting(true);
    setShowSubmitModal(false);

    const elapsedSec = Math.max(0, totalDurationSec - timeLeft);
    const summary = computeAndShowResult(testData, answers, negativeMark, elapsedSec);
    onTestCompleted(testData.id);

    try {
      if (user) {
        await addDoc(collection(db, 'results'), {
          testId: testData.id,
          userId: user.uid,
          userName: user.name,
          score: summary.score,
          accuracy: summary.accuracy,
          correctCount: summary.correct,
          wrongCount: summary.wrong,
          skippedCount: summary.skipped,
          negativeMarks: summary.negativeDeduction,
          timeTakenSec: elapsedSec,
          answers,
          timestamp: serverTimestamp(),
        });
      }
      // Also update local history so offline / guest analysis works seamlessly
      const raw = localStorage.getItem('janz_local_history');
      const localHistory: Record<string, LocalAttempt> = raw ? JSON.parse(raw) : {};
      localHistory[testData.id] = {
        score: summary.score,
        accuracy: summary.accuracy,
        correctCount: summary.correct,
        wrongCount: summary.wrong,
        skippedCount: summary.skipped,
        answers,
        timestamp: Date.now(),
      };
      localStorage.setItem('janz_local_history', JSON.stringify(localHistory));
      await loadHistoryList(testData);
      onNotify(
        lang === 'hi' ? 'टेस्ट सफलतापूर्वक सबमिट हो गया!' : 'Test submitted successfully!',
        'success'
      );
    } catch {
      onNotify(
        lang === 'hi'
          ? 'रिज़ल्ट तैयार है (क्लाउड सेव में देरी हुई)।'
          : 'Result computed (cloud sync could not complete).',
        'info'
      );
    } finally {
      setSubmitting(false);
    }
  }, [
    testData,
    submitting,
    phase,
    totalDurationSec,
    timeLeft,
    computeAndShowResult,
    answers,
    negativeMark,
    onTestCompleted,
    user,
    loadHistoryList,
    onNotify,
    lang,
  ]);

  const isAccessLocked = !user && testsLoaded && !isFreePreview;
  const isCheckingAccess = !user && !testsLoaded;

  // Countdown Timer
  useEffect(() => {
    if (loading || isAccessLocked || isCheckingAccess || phase !== 'playing' || !testData) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          handleFinishTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [loading, isAccessLocked, isCheckingAccess, phase, testData, handleFinishTest]);

  // Keyboard shortcuts during play (1-4 select option, Left/Right navigate)
  useEffect(() => {
    if (phase !== 'playing' || !testData || showSubmitModal || isAccessLocked || isCheckingAccess) {
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' && currentQ < testData.questions.length - 1) {
        setCurrentQ((q) => q + 1);
      } else if (e.key === 'ArrowLeft' && currentQ > 0) {
        setCurrentQ((q) => q - 1);
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (testData.questions[currentQ]?.options[idx] !== undefined) {
          setAnswers((prev) => ({ ...prev, [currentQ]: idx }));
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, testData, currentQ, showSubmitModal, isAccessLocked, isCheckingAccess]);

  const answeredCount = Object.keys(answers).length;
  const totalQ = testData?.questions.length || 0;

  const filteredAnalysisItems = useMemo(() => {
    if (!testData) return [];
    return testData.questions
      .map((q, idx) => {
        const uAns = answers[idx];
        const status: 'correct' | 'wrong' | 'skipped' =
          uAns === undefined ? 'skipped' : uAns === q.answer ? 'correct' : 'wrong';
        return { q, idx, uAns, status };
      })
      .filter((item) => analysisFilter === 'all' || item.status === analysisFilter);
  }, [testData, answers, analysisFilter]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleRestart = () => {
    if (!testData) return;
    setAnswers({});
    setMarkedReview(new Set());
    setCurrentQ(0);
    setTimeLeft(totalDurationSec);
    setScoreSummary(null);
    setPhase('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading || isCheckingAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-blue-900 dark:border-blue-400 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {lang === 'hi' ? 'मॉक टेस्ट लोड हो रहा है...' : 'Loading mock test...'}
          </p>
        </div>
      </div>
    );
  }

  if (error || !testData) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <AlertTriangle className="w-10 h-10 text-amber-600 mx-auto mb-4" aria-hidden="true" />
        <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {error || 'Test not found'}
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/dashboard.html')}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-900 text-white px-5 py-2.5 text-sm font-semibold"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'hi' ? 'टेस्ट सूची पर लौटें' : 'Back to Mock Tests'}</span>
        </button>
      </div>
    );
  }

  if (isAccessLocked) {
    const loginTarget = `/login.html?next=${encodeURIComponent(`/test-player.html?id=${testId}`)}`;
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 sm:p-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
              {testData.exam} · {testData.subject}
            </p>
            <h1 className="font-display text-xl font-extrabold text-slate-950 dark:text-white">
              {testData.title}
            </h1>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {lang === 'hi'
              ? 'हर विषय श्रेणी में केवल पहला मॉक टेस्ट बिना लॉगिन के उपलब्ध है। इस मॉक टेस्ट को अनलॉक करने और अपना स्कोर सेव करने के लिए फ्री लॉगिन करें।'
              : 'Only the first mock test in each subject category is open without login. Sign in with a free student account to unlock this test and save your scorecard.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate(loginTarget)}
              className="flex-1 rounded-lg bg-blue-900 dark:bg-blue-600 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors"
            >
              {lang === 'hi' ? 'फ्री लॉगिन करके टेस्ट खोलें' : 'Sign In Free to Unlock'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/dashboard.html')}
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {lang === 'hi' ? 'कैटेगरी पर लौटें' : 'All Categories'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ===================== PLAYING PHASE ===================== */
  if (phase === 'playing') {
    const questionObj = testData.questions[currentQ];
    const isMarked = markedReview.has(currentQ);
    const selectedOpt = answers[currentQ];
    const lowTime = timeLeft <= 120;

    return (
      <div className="min-h-screen flex flex-col">
        {/* Compact CBT Exam Header */}
        <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => onNavigate('/dashboard.html')}
                aria-label={lang === 'hi' ? 'बाहर निकलें' : 'Exit test'}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="min-w-0">
                <h1 className="font-display text-sm font-bold text-slate-950 dark:text-white truncate">
                  {testData.title}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {testData.exam} · {testData.subject}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div
                aria-live="polite"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono-num text-sm font-semibold ${
                  lowTime
                    ? 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                }`}
              >
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{formatTimer(timeLeft)}</span>
              </div>

              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="rounded-lg bg-blue-900 dark:bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'hi' ? 'सबमिट करें' : 'Submit Test'}
              </button>
            </div>
          </div>
        </header>

        {/* Two-Zone CBT Sandbox Layout */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
          {/* Left Zone (Interactive Question Stage ~ 67%) */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <p className="font-mono-num text-xs font-semibold text-blue-900 dark:text-blue-400">
                  {lang === 'hi'
                    ? `प्रश्न ${currentQ + 1} / ${totalQ}`
                    : `Question ${currentQ + 1} of ${totalQ}`}
                </p>
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                  <span>+1.00</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {negativeMark > 0
                      ? `-${negativeMark} Neg.`
                      : lang === 'hi'
                        ? 'नेगेटिव मार्किंग नहीं'
                        : 'No Negative'}
                  </span>
                </div>
              </div>

              <h2 className="mt-6 text-base sm:text-lg font-semibold text-slate-950 dark:text-white leading-relaxed">
                {questionObj.question}
              </h2>

              <div className="mt-6 space-y-3" role="radiogroup" aria-label="Question Options">
                {questionObj.options.map((opt, idx) => {
                  const isSelected = selectedOpt === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentQ]: idx }))}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 min-h-[52px] ${
                        isSelected
                          ? 'border-blue-800 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-950 dark:text-white font-semibold'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono-num text-xs font-bold shrink-0 ${
                          isSelected
                            ? 'bg-blue-900 dark:bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-sm sm:text-base leading-relaxed pt-0.5">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMarkedReview((prev) => {
                      const next = new Set(prev);
                      if (next.has(currentQ)) next.delete(currentQ);
                      else next.add(currentQ);
                      return next;
                    });
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isMarked
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isMarked
                      ? lang === 'hi'
                        ? 'रिव्यू से हटाएँ'
                        : 'Unmark Review'
                      : lang === 'hi'
                        ? 'रिव्यू के लिए मार्क करें'
                        : 'Mark for Review'}
                  </span>
                </button>

                {selectedOpt !== undefined && (
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers((prev) => {
                        const copy = { ...prev };
                        delete copy[currentQ];
                        return copy;
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'उत्तर हटाएँ' : 'Clear'}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={currentQ === 0}
                  onClick={() => setCurrentQ((q) => Math.max(0, q - 1))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'पिछला' : 'Previous'}</span>
                </button>

                {currentQ < totalQ - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentQ((q) => Math.min(totalQ - 1, q + 1))}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 dark:bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{lang === 'hi' ? 'अगला प्रश्न' : 'Save & Next'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 px-5 py-2.5 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{lang === 'hi' ? 'टेस्ट पूरा करें' : 'Finish Test'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Zone (Question Palette & Negative Marking Control Deck ~ 33%) */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  {lang === 'hi' ? 'प्रश्न पैलेट (Question Palette)' : 'Question Palette'}
                </h2>
                <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  {answeredCount}/{totalQ}
                </span>
              </div>

              {/* Palette Grid */}
              <div className="mt-4 grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
                {testData.questions.map((_, idx) => {
                  const isCurrent = idx === currentQ;
                  const isAns = answers[idx] !== undefined;
                  const isRev = markedReview.has(idx);
                  let cls =
                    'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                  if (isRev) {
                    cls =
                      'bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border-amber-400 dark:border-amber-700';
                  } else if (isAns) {
                    cls =
                      'bg-emerald-600 text-white border-emerald-700 dark:bg-emerald-700 dark:border-emerald-600';
                  }
                  if (isCurrent) {
                    cls += ' ring-2 ring-blue-700 dark:ring-blue-400 ring-offset-1 dark:ring-offset-slate-900';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentQ(idx)}
                      aria-label={`Question ${idx + 1}${isAns ? ' answered' : ''}${isRev ? ' marked for review' : ''}`}
                      className={`h-10 rounded-lg border font-mono-num text-xs font-semibold transition-colors ${cls}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Explicit Text + Color Legend */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <span>{lang === 'hi' ? 'उत्तर दिए' : 'Answered'}</span>
                  <span className="font-mono-num font-bold text-emerald-700 dark:text-emerald-400">
                    {answeredCount}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{lang === 'hi' ? 'शेष प्रश्न' : 'Remaining'}</span>
                  <span className="font-mono-num font-bold text-slate-800 dark:text-slate-200">
                    {totalQ - answeredCount}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{lang === 'hi' ? 'रिव्यू मार्क' : 'Review'}</span>
                  <span className="font-mono-num font-bold text-amber-700 dark:text-amber-400">
                    {markedReview.size}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{lang === 'hi' ? 'वर्तमान' : 'Current'}</span>
                  <span className="font-mono-num font-bold text-blue-800 dark:text-blue-400">
                    #{currentQ + 1}
                  </span>
                </div>
              </div>
            </div>

            {/* Negative Marking Practice Control */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-3">
                {lang === 'hi' ? 'नेगेटिव मार्किंग विकल्प' : 'Negative Marking Mode'}
              </p>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                {[
                  { val: 0, label: 'None (0)' },
                  { val: 0.25, label: '-0.25' },
                  { val: 0.33, label: '-1/3' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setNegativeMark(opt.val)}
                    className={`py-2 text-xs font-mono-num font-semibold rounded-md transition-colors ${
                      negativeMark === opt.val
                        ? 'bg-white dark:bg-slate-900 text-blue-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                {lang === 'hi'
                  ? 'राजस्थान लैब असिस्टेंट व RSMSSB परीक्षाओं के अभ्यास हेतु -1/3 चुनें।'
                  : 'Choose -1/3 for RSMSSB Lab Assistant exam simulation.'}
              </p>
            </div>
          </aside>
        </div>

        {/* Submit Confirmation Dialog */}
        {showSubmitModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-modal-title"
          >
            <div className="w-full max-w-md rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
              <h3
                id="submit-modal-title"
                className="font-display text-lg font-bold text-slate-950 dark:text-white"
              >
                {lang === 'hi' ? 'क्या आप टेस्ट सबमिट करना चाहते हैं?' : 'Submit Mock Test?'}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {lang === 'hi'
                  ? `आपने ${totalQ} में से ${answeredCount} प्रश्नों के उत्तर दिए हैं (${totalQ - answeredCount} प्रश्न अनुत्तरित हैं)।`
                  : `You have answered ${answeredCount} out of ${totalQ} questions (${totalQ - answeredCount} unanswered).`}
              </p>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  {lang === 'hi' ? 'वापस जाएं' : 'Continue Test'}
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleFinishTest}
                  className="rounded-lg bg-blue-900 dark:bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 disabled:opacity-50"
                >
                  {submitting
                    ? lang === 'hi'
                      ? 'सेव हो रहा है...'
                      : 'Submitting...'
                    : lang === 'hi'
                      ? 'हाँ, सबमिट करें'
                      : 'Yes, Submit'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ===================== RESULT & ANALYSIS PHASE ===================== */
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Scorecard Header */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
              {testData.exam} · {testData.subject}
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
              {testData.title}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 dark:bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'पुनः टेस्ट दें' : 'Re-attempt'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/dashboard.html')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'डैशबोर्ड' : 'All Tests'}</span>
            </button>
          </div>
        </div>

        {/* Quantitative Breakdown */}
        {scoreSummary && (
          <>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'अंतिम स्कोर' : 'Net Score'}
                </p>
                <p className="mt-1 font-mono-num text-2xl font-bold text-blue-900 dark:text-blue-400">
                  {scoreSummary.score}/{scoreSummary.maxScore}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'एक्यूरेसी' : 'Accuracy'}
                </p>
                <p className="mt-1 font-mono-num text-2xl font-bold text-slate-950 dark:text-white">
                  {scoreSummary.accuracy}%
                </p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'सही उत्तर' : 'Correct'}
                </p>
                <p className="mt-1 font-mono-num text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                  {scoreSummary.correct}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'गलत उत्तर' : 'Incorrect'}
                </p>
                <p className="mt-1 font-mono-num text-2xl font-bold text-red-700 dark:text-red-400">
                  {scoreSummary.wrong}
                  {scoreSummary.negativeDeduction > 0 && (
                    <span className="text-xs font-normal ml-1">
                      (-{scoreSummary.negativeDeduction})
                    </span>
                  )}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 col-span-2 sm:col-span-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'छोड़े गए' : 'Skipped'}
                </p>
                <p className="mt-1 font-mono-num text-2xl font-bold text-slate-700 dark:text-slate-300">
                  {scoreSummary.skipped}
                </p>
              </div>
            </div>

            {/* WhatsApp & Copy Score Share Bar */}
            {(() => {
              const examLanding = EXAM_LANDING_BY_NAME.get(
                (testData.exam || '').trim().toLowerCase()
              );
              const shareTargetUrl = examLanding
                ? `https://janzeducation.online${examLanding.slugPath}`
                : 'https://janzeducation.online/dashboard.html';
              const shareText = `मैंने Janz Education पर "${testData.title}" (${testData.exam}) मॉक टेस्ट में ${scoreSummary.score}/${scoreSummary.maxScore} अंक (${scoreSummary.accuracy}% सटीकता) हासिल किए!\n\nआप भी अपनी तैयारी जांचने के लिए फ्री मॉक टेस्ट दें:\n${shareTargetUrl}`;
              const waHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

              return (
                <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {lang === 'hi'
                      ? 'अपने दोस्तों या स्टडी ग्रुप के साथ स्कोर शेयर करें और उन्हें चैलेंज करें:'
                      : 'Share your scorecard with friends or study groups:'}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'hi' ? 'WhatsApp पर स्कोर शेयर करें' : 'Share Score on WhatsApp'}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(shareText);
                          onNotify(
                            lang === 'hi'
                              ? 'स्कोर टेक्स्ट कॉपी हो गया!'
                              : 'Scorecard text copied!',
                            'success'
                          );
                        } catch {
                          onNotify(
                            lang === 'hi' ? 'कॉपी करने में समस्या आई।' : 'Could not copy text.',
                            'error'
                          );
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'कॉपी करें' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              );
            })()}
          </>
        )}

        {/* Attempt History Table */}
        {pastAttempts.length > 0 && (
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
            <h2 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              {lang === 'hi' ? 'पिछले प्रयास (Attempt History)' : 'Past Attempt History'}
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {pastAttempts.slice(0, 5).map((att, i) => (
                <div key={i} className="py-2 flex items-center justify-between font-mono-num">
                  <span className="text-slate-600 dark:text-slate-400">{att.date}</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {att.score}/{totalQ} · {att.accuracy}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Filterable Detailed Question Analysis */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {lang === 'hi' ? 'प्रश्न-वार एनालिसिस' : 'Question-by-Question Analysis'}
          </h2>
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 self-start">
            {(
              [
                { id: 'all', hi: 'सभी', en: 'All' },
                { id: 'wrong', hi: 'गलत', en: 'Wrong' },
                { id: 'correct', hi: 'सही', en: 'Correct' },
                { id: 'skipped', hi: 'छोड़े गए', en: 'Skipped' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setAnalysisFilter(f.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  analysisFilter === f.id
                    ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {lang === 'hi' ? f.hi : f.en}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredAnalysisItems.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
              {lang === 'hi'
                ? 'इस श्रेणी में कोई प्रश्न नहीं है।'
                : 'No questions in this filter category.'}
            </p>
          ) : (
            filteredAnalysisItems.map(({ q, idx, uAns, status }) => (
              <article
                key={idx}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3 text-xs mb-3">
                  <span className="font-mono-num font-semibold text-slate-500 dark:text-slate-400">
                    Q{idx + 1}
                  </span>
                  {status === 'correct' && (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'सही उत्तर' : 'Correct'}</span>
                    </span>
                  )}
                  {status === 'wrong' && (
                    <span className="inline-flex items-center gap-1 font-semibold text-red-700 dark:text-red-400">
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'गलत उत्तर' : 'Incorrect'}</span>
                    </span>
                  )}
                  {status === 'skipped' && (
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                      {lang === 'hi' ? 'अनुत्तरित (Skipped)' : 'Skipped'}
                    </span>
                  )}
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-slate-950 dark:text-white leading-relaxed mb-4">
                  {q.question}
                </h3>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isCorrectOpt = optIdx === q.answer;
                    const isUserWrong = optIdx === uAns && uAns !== q.answer;
                    return (
                      <div
                        key={optIdx}
                        className={`p-3 rounded-lg border text-sm flex items-center justify-between gap-3 ${
                          isCorrectOpt
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold'
                            : isUserWrong
                              ? 'border-red-400 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200 font-semibold'
                              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <span>
                          <strong className="font-mono-num mr-2">
                            {String.fromCharCode(65 + optIdx)}.
                          </strong>
                          {opt}
                        </span>
                        {isCorrectOpt && (
                          <span className="text-xs whitespace-nowrap shrink-0">
                            {lang === 'hi' ? 'सही' : 'Correct Answer'}
                          </span>
                        )}
                        {isUserWrong && (
                          <span className="text-xs whitespace-nowrap shrink-0">
                            {lang === 'hi' ? 'आपका उत्तर' : 'Your Answer'}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {q.explanation && (
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-900 dark:text-white mr-1.5">
                      {lang === 'hi' ? 'व्याख्या:' : 'Explanation:'}
                    </span>
                    {q.explanation}
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
