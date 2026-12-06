import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Clock,
  FolderOpen,
  History,
  Play,
  RotateCcw,
  Search,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/posts';
import { useSEO } from '../hooks/useSEO';
import { Language, MockTest } from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import { AdUnit } from './AdUnit';

interface HomeAndTestsProps {
  mode: 'home' | 'tests';
  tests: MockTest[];
  loadingTests: boolean;
  testsError: string | null;
  attemptedIds: Set<string>;
  onRetryLoad: () => void;
  onNavigate: (path: string) => void;
  lang: Language;
  initialSearch?: string;
}

const FAQS = [
  {
    qHi: 'क्या Janz Education पर सभी मॉक टेस्ट पूरी तरह निशुल्क हैं?',
    aHi: 'हाँ, राजस्थान लैब असिस्टेंट, RBSE, REET, BSTC, RUHS और MMU नर्सिंग के सभी ऑनलाइन मॉक टेस्ट, स्कोरकार्ड और प्रश्न-वार एनालिसिस 100% फ्री हैं।',
    qEn: 'Are all mock tests on Janz Education completely free?',
    aEn: 'Yes. Every mock test, scorecard, and question-by-question analysis for Rajasthan Lab Assistant, RBSE, REET, BSTC, RUHS, and MMU Nursing is 100% free.',
  },
  {
    qHi: 'क्या राजस्थान जीके टेस्ट नए 41 जिलों के पैटर्न के अनुसार हैं?',
    aHi: 'जी हाँ, भूगोल, इतिहास और कला-संस्कृति के नए मॉक टेस्ट राजस्थान के नवीनतम 41 जिलों के आधार पर अपडेट किए जाते हैं।',
    qEn: 'Are Rajasthan GK tests updated for the new 41-district pattern?',
    aEn: 'Yes, all new Rajasthan geography, history, and art-culture mock tests follow the updated 41-district administrative pattern.',
  },
  {
    qHi: 'क्या बिना लॉगिन किए मॉक टेस्ट दिया जा सकता है?',
    aHi: 'हाँ, आप बिना अकाउंट बनाए भी टेस्ट दे सकते हैं और आपका स्कोर ब्राउज़र में सेव रहता है। Google या Email से लॉगिन करने पर आपकी हिस्ट्री क्लाउड में सुरक्षित रहती है और आप लीडरबोर्ड में शामिल होते हैं।',
    qEn: 'Can I attempt mock tests without creating an account?',
    aEn: 'Yes, guests can take any mock test immediately with local history saved on their device. Signing in syncs your results across devices and adds you to the leaderboard.',
  },
  {
    qHi: 'क्या टेस्ट में नेगेटिव मार्किंग और Question Palette की सुविधा है?',
    aHi: 'बिल्कुल! नया Test Player असली CBT परीक्षा जैसा अनुभव देता है — इसमें Question Palette, Mark for Review, लाइव टाइमर और नेगेटिव मार्किंग (-0.25 / -0.33) शामिल है।',
    qEn: 'Does the test player support negative marking and a question palette?',
    aEn: 'Yes. Our CBT-style test player includes a clickable Question Palette, Mark for Review, live countdown timer, and configurable negative marking (-0.25 / -0.33).',
  },
];

export const HomeAndTests: React.FC<HomeAndTestsProps> = ({
  mode,
  tests,
  loadingTests,
  testsError,
  attemptedIds,
  onRetryLoad,
  onNavigate,
  lang,
  initialSearch = '',
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedExam, setSelectedExam] = useState<string>('ALL');
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'attempted' | 'pending'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useSEO({
    title:
      mode === 'home'
        ? 'Janz Education – Free Rajasthan Mock Tests & Updates'
        : 'All Free Mock Tests – Lab Assistant, RBSE, REET, RUHS | Janz Education',
    description:
      mode === 'home'
        ? 'Attempt free online mock tests, chapter-wise test series, and verified exam updates for Rajasthan Lab Assistant, RBSE, REET, BSTC, RUHS, and MMU Nursing.'
        : 'Browse and search free online CBT mock tests by exam and subject. Instant results, question palette, negative marking, and detailed analysis.',
    path: mode === 'home' ? '/' : '/dashboard.html',
    keywords:
      'Janz Education, Rajasthan Lab Assistant Mock Test, RBSE Mock Test, REET Free Test Series, RUHS BSc Nursing Test, BSTC Practice Set',
  });

  const exams = useMemo(() => {
    const map = new Map<string, number>();
    tests.forEach((t) => {
      const ex = (t.exam || 'General').trim();
      map.set(ex, (map.get(ex) || 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [tests]);

  const subjectsForExam = useMemo(() => {
    if (selectedExam === 'ALL') return [];
    const map = new Map<string, number>();
    tests
      .filter((t) => (t.exam || 'General').trim() === selectedExam)
      .forEach((t) => {
        const sub = (t.subject || 'General').trim();
        map.set(sub, (map.get(sub) || 0) + 1);
      });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [tests, selectedExam]);

  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tests.filter((t) => {
      const examName = (t.exam || 'General').trim();
      const subjectName = (t.subject || 'General').trim();
      if (selectedExam !== 'ALL' && examName !== selectedExam) return false;
      if (selectedSubject !== 'ALL' && subjectName !== selectedSubject) return false;
      if (statusFilter === 'attempted' && !attemptedIds.has(t.id)) return false;
      if (statusFilter === 'pending' && attemptedIds.has(t.id)) return false;
      if (q) {
        const hay = `${t.title} ${examName} ${subjectName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tests, selectedExam, selectedSubject, statusFilter, searchQuery, attemptedIds]);

  const totalQuestionsBank = useMemo(
    () => tests.reduce((acc, t) => acc + (t.questions?.length || t.totalQuestions || 0), 0),
    [tests]
  );

  const handleSelectExam = (examName: string) => {
    setSelectedExam(examName);
    setSelectedSubject('ALL');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* HERO SECTION (Home only) */}
      {mode === 'home' && (
        <section className="pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div className="space-y-5">
                <p className="text-xs font-semibold text-blue-900 dark:text-blue-400 tracking-wide">
                  {lang === 'hi'
                    ? 'राजस्थान प्रतियोगी व बोर्ड परीक्षा पोर्टल · बालोतरा, राजस्थान'
                    : 'Rajasthan Competitive & Board Exam Portal · Balotra, Rajasthan'}
                </p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-white leading-[1.15] tracking-tight">
                  {lang === 'hi'
                    ? 'राजस्थान परीक्षाओं की सटीक तैयारी — 100% निशुल्क मॉक टेस्ट और अपडेट्स'
                    : 'Focused Preparation for Rajasthan Exams — Free CBT Mock Tests & Updates'}
                </h1>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {lang === 'hi'
                    ? 'Lab Assistant, RBSE Board, REET, BSTC, RUHS और MMU B.Sc Nursing के लिए नए 41 जिलों के पैटर्न पर आधारित मॉक टेस्ट, लाइव टाइमर, नेगेटिव मार्किंग और तुरंत एनालिसिस।'
                    : 'Practice chapter-wise and full-length mock tests for Lab Assistant, RBSE, REET, BSTC, RUHS, and MMU B.Sc Nursing with live timers, question palettes, and detailed explanations.'}
                </p>
              </div>

              <div className="pt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#mock-tests-explorer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-900 dark:bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'hi' ? 'मॉक टेस्ट शुरू करें' : 'Start Free Mock Test'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/blog.html')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'hi' ? 'ताज़ा परीक्षा अपडेट्स' : 'Latest Exam Updates'}</span>
                </button>
                <PWAInstallButton lang={lang} />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-64 sm:h-80 lg:h-full w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 relative">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/hero_janz_study_1796444244809.jpg"
                    alt={
                      lang === 'hi'
                        ? 'Janz Education के साथ राजस्थान परीक्षा की तैयारी करते छात्र'
                        : 'Student preparing for Rajasthan competitive exams with Janz Education'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-blue-950 to-slate-900 text-white">
                    <BookOpen className="w-10 h-10 mb-3 text-amber-400" aria-hidden="true" />
                    <p className="font-display font-bold text-lg">Janz Education</p>
                    <p className="text-xs text-slate-300 mt-1">
                      Rajasthan Free Mock Test Series
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Quantitative Strip (Full-Width Row Below Hero Split) */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900/40 rounded-xl border">
            <div className="p-5">
              <p className="font-mono-num text-2xl font-bold text-slate-950 dark:text-white">
                {loadingTests ? '—' : tests.length}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {lang === 'hi' ? 'लाइव मॉक टेस्ट सीरीज़' : 'Live Mock Tests'}
              </p>
            </div>
            <div className="p-5">
              <p className="font-mono-num text-2xl font-bold text-slate-950 dark:text-white">
                {loadingTests ? '—' : totalQuestionsBank}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {lang === 'hi' ? 'अभ्यास प्रश्न बैंक' : 'Practice Questions'}
              </p>
            </div>
            <div className="p-5">
              <p className="font-mono-num text-2xl font-bold text-slate-950 dark:text-white">
                {exams.length || 4}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {lang === 'hi' ? 'प्रमुख परीक्षा श्रेणियाँ' : 'Exam Categories'}
              </p>
            </div>
            <div className="p-5">
              <p className="font-mono-num text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                100% Free
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {lang === 'hi' ? 'सभी छात्रों के लिए निशुल्क' : 'Open Access Forever'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* MOCK TEST EXPLORER SECTION */}
      <section id="mock-tests-explorer" className={mode === 'tests' ? 'pt-10 pb-12' : 'py-10'}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            {mode === 'tests' ? (
              <h1 className="font-display text-3xl font-extrabold text-slate-950 dark:text-white">
                {lang === 'hi' ? 'ऑनलाइन मॉक टेस्ट सीरीज़ 2026' : 'Online Mock Test Series 2026'}
              </h1>
            ) : (
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                {lang === 'hi' ? 'मॉक टेस्ट चुनें और अभ्यास शुरू करें' : 'Explore Mock Tests by Exam'}
              </h2>
            )}
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {lang === 'hi'
                ? 'परीक्षा, विषय या कीवर्ड से तुरंत अपना टेस्ट खोजें।'
                : 'Filter by exam category, subject, or search directly by topic.'}
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'टेस्ट, विषय या परीक्षा खोजें...'
                  : 'Search tests, subjects, exams...'
              }
              aria-label={lang === 'hi' ? 'मॉक टेस्ट खोजें' : 'Search mock tests'}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-700 dark:focus:border-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Interactive Exam Filter Tabs + Status Filter */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Exam filter"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedExam === 'ALL'}
              onClick={() => handleSelectExam('ALL')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedExam === 'ALL'
                  ? 'bg-white dark:bg-slate-800 text-blue-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {lang === 'hi' ? 'सभी परीक्षाएँ' : 'All Exams'} ({tests.length})
            </button>
            {exams.map(([examName, count]) => (
              <button
                key={examName}
                type="button"
                role="tab"
                aria-selected={selectedExam === examName}
                onClick={() => handleSelectExam(examName)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedExam === examName
                    ? 'bg-white dark:bg-slate-800 text-blue-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {examName} ({count})
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 self-start">
            {(
              [
                { id: 'all', hi: 'सभी', en: 'All' },
                { id: 'pending', hi: 'बचे हुए', en: 'Unattempted' },
                { id: 'attempted', hi: 'पूर्ण', en: 'Attempted' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === st.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lang === 'hi' ? st.hi : st.en}
              </button>
            ))}
          </div>
        </div>

        {/* Subject Sub-Filter when an Exam is chosen */}
        {selectedExam !== 'ALL' && subjectsForExam.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectExam('ALL')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-900 dark:text-blue-400 hover:underline mr-2"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'सभी परीक्षाएँ' : 'All Exams'}</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedSubject('ALL')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                selectedSubject === 'ALL'
                  ? 'border-blue-900 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
              }`}
            >
              {lang === 'hi' ? 'सभी विषय' : 'All Subjects'}
            </button>
            {subjectsForExam.map(([subName, count]) => (
              <button
                key={subName}
                type="button"
                onClick={() => setSelectedSubject(subName)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  selectedSubject === subName
                    ? 'border-blue-900 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                }`}
              >
                {subName} ({count})
              </button>
            ))}
          </div>
        )}

        {/* Loading / Error / Empty / Test Cards */}
        <div className="mt-8">
          {loadingTests ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="h-44 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 animate-pulse"
                >
                  <div className="h-3 w-28 bg-slate-200 dark:bg-slate-800 rounded mb-4" />
                  <div className="h-5 w-3/4 bg-slate-200 dark:bg-slate-800 rounded mb-3" />
                  <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-800 rounded" />
                </div>
              ))}
            </div>
          ) : testsError ? (
            <div className="rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-slate-900 p-8 text-center">
              <p className="text-sm font-semibold text-red-700 dark:text-red-400">{testsError}</p>
              <button
                type="button"
                onClick={onRetryLoad}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-2 text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'पुनः प्रयास करें' : 'Retry'}</span>
              </button>
            </div>
          ) : filteredTests.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
              <FolderOpen className="w-8 h-8 mx-auto text-slate-400 mb-3" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi'
                  ? 'इस फ़िल्टर के अनुसार कोई मॉक टेस्ट नहीं मिला।'
                  : 'No mock tests match your current search or filter.'}
              </p>
              {(searchQuery || selectedExam !== 'ALL' || statusFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedExam('ALL');
                    setSelectedSubject('ALL');
                    setStatusFilter('all');
                  }}
                  className="mt-4 text-xs font-semibold text-blue-900 dark:text-blue-400 hover:underline"
                >
                  {lang === 'hi' ? 'सभी फ़िल्टर हटाएँ' : 'Reset all filters'}
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTests.map((test) => {
                const isDone = attemptedIds.has(test.id);
                const qCount = test.questions?.length || test.totalQuestions || 0;
                const durationMin = test.duration || Math.max(qCount, 10);
                return (
                  <article
                    key={test.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="truncate">
                          {test.exam || 'General'} · {test.subject || 'General'}
                        </span>
                        {isDone && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold whitespace-nowrap shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'पूर्ण' : 'Attempted'}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-display text-base font-bold text-slate-950 dark:text-white leading-snug">
                        {test.title}
                      </h3>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400 font-mono-num">
                        <span>
                          {qCount} {lang === 'hi' ? 'प्रश्न' : 'Questions'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {durationMin} {lang === 'hi' ? 'मिनट' : 'min'}
                        </span>
                        {test.negativeMarking ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>-{test.negativeMarking} Neg.</span>
                          </>
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/test-player.html?id=${test.id}`)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isDone
                            ? 'bg-amber-600 hover:bg-amber-700 text-white'
                            : 'bg-blue-900 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white'
                        }`}
                      >
                        {isDone ? (
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isDone
                            ? lang === 'hi'
                              ? 'पुनः प्रयास करें'
                              : 'Re-attempt'
                            : lang === 'hi'
                              ? 'टेस्ट शुरू करें'
                              : 'Attempt Now'}
                        </span>
                      </button>

                      {isDone && (
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate(`/test-player.html?id=${test.id}&view=history`)
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                        >
                          <History className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'एनालिसिस' : 'Analysis'}</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Responsive AdSense Banner below Mock Tests */}
      <AdUnit format="auto" />

      {/* LATEST EXAM UPDATES PREVIEW (Home only) */}
      {mode === 'home' && (
        <section className="py-12 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                {lang === 'hi' ? 'ताज़ा परीक्षा अपडेट्स व सिलेबस' : 'Latest Exam Updates & Syllabus'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {lang === 'hi'
                  ? 'RBSE रिज़ल्ट, MMU & RUHS नर्सिंग सिलेबस और लैब असिस्टेंट 41 जिलों के अपडेट्स।'
                  : 'Verified Rajasthan board results, nursing entrance syllabi, and exam pattern guides.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/blog.html')}
              className="text-sm font-semibold text-blue-900 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              {lang === 'hi' ? 'सभी लेख देखें →' : 'View all articles →'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                onClick={() => onNavigate(post.urlPath)}
                className="group cursor-pointer rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {post.category} · {post.displayDate} · {post.readTime}
                    </p>
                    <h3 className="mt-2 font-display text-base font-bold text-slate-950 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {post.description}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-semibold text-blue-900 dark:text-blue-400">
                    {lang === 'hi' ? 'पूरा लेख पढ़ें →' : 'Read full guide →'}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Responsive AdSense Banner above FAQ */}
      {mode === 'home' && <AdUnit format="auto" />}

      {/* SEO FAQ ACCORDION SECTION (Home only) */}
      {mode === 'home' && (
        <section className="py-12 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
              {lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {lang === 'hi'
                ? 'Janz Education मॉक टेस्ट सीरीज़ और परीक्षा पैटर्न से जुड़े सामान्य सवाल।'
                : 'Common questions about Janz Education free mock tests and Rajasthan exam preparation.'}
            </p>

            <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                        {lang === 'hi' ? item.qHi : item.qEn}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {lang === 'hi' ? item.aHi : item.aEn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
