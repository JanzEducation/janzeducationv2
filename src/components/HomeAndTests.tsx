import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FolderOpen,
  History,
  Lock,
  Play,
  RotateCcw,
  Search,
  Unlock,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/posts';
import { EXAM_LANDING_BY_NAME, EXAM_LANDING_PAGES } from '../data/examLandingPages';
import { useSEO } from '../hooks/useSEO';
import { Language, MockTest, UserProfile } from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import { ExamLogo, SubjectLogo } from './BrandAndExamLogos';

interface HomeAndTestsProps {
  mode: 'home' | 'tests';
  tests: MockTest[];
  loadingTests: boolean;
  testsError: string | null;
  attemptedIds: Set<string>;
  user: UserProfile | null;
  freeTestIds: Set<string>;
  onRetryLoad: () => void;
  onNavigate: (path: string) => void;
  lang: Language;
  initialSearch?: string;
}

const FAQS = [
  {
    qHi: 'क्या Janz Education पर सभी मॉक टेस्ट निशुल्क हैं?',
    aHi: 'हाँ, राजस्थान लैब असिस्टेंट, RBSE, REET, BSTC, RUHS और MMU नर्सिंग के सभी ऑनलाइन मॉक टेस्ट, स्कोरकार्ड और प्रश्न-वार एनालिसिस 100% निशुल्क हैं।',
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
    aHi: 'हर परीक्षा और विषय श्रेणी में पहला मॉक टेस्ट बिना लॉगिन के पूरी तरह फ्री है। उस श्रेणी के बाकी सभी टेस्ट अनलॉक करने, क्लाउड में स्कोर हिस्ट्री सेव रखने और लीडरबोर्ड रैंक देखने के लिए फ्री लॉगिन अनिवार्य है।',
    qEn: 'Can I attempt mock tests without creating an account?',
    aEn: 'The first mock test in every exam and subject category is open without login. Creating a free account unlocks all remaining tests, saves your score history, and enables leaderboard ranking.',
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
  user,
  freeTestIds,
  onRetryLoad,
  onNavigate,
  lang,
  initialSearch = '',
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedExam, setSelectedExam] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'attempted' | 'pending'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useSEO({
    title:
      mode === 'home'
        ? 'Janz Education – Free Rajasthan Mock Tests & Updates'
        : 'All Free Mock Tests – RPSC 2nd Grade, REET, Lab Assistant, BSTC, RUHS | Janz Education',
    description:
      mode === 'home'
        ? 'Attempt free online mock tests, topic-wise test series, and verified exam updates for RPSC 2nd Grade Teacher (Arts & SST), Lab Assistant, RBSE, REET, BSTC, RUHS, and MMU Nursing.'
        : 'Browse category-wise and topic-wise free online CBT mock tests by exam and subject. Instant results, question palette, negative marking, and detailed analysis.',
    path: mode === 'home' ? '/' : '/dashboard.html',
    keywords:
      'Janz Education, RPSC 2nd Grade Arts Mock Test, 2nd Grade SST MCQ, Rajasthan Lab Assistant Mock Test, RBSE Mock Test, REET Free Test Series, RUHS BSc Nursing Test, BSTC Practice Set',
    jsonLd:
      mode === 'home'
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              name: 'Rajasthan Free Online Mock Test Categories',
              itemListElement: EXAM_LANDING_PAGES.map((p, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: p.examName,
                url: `https://janzeducation.online${p.slugPath}`,
              })),
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: FAQS.map((f) => ({
                '@type': 'Question',
                name: f.qHi,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.aHi,
                },
              })),
            },
          ]
        : {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://janzeducation.online/' },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Mock Tests',
                item: 'https://janzeducation.online/dashboard.html',
              },
            ],
          },
  });

  // Group tests by Exam -> Subject for structured category browsing
  const examCategories = useMemo(() => {
    const map = new Map<
      string,
      {
        exam: string;
        testCount: number;
        subjectCount: number;
        freeCount: number;
        attemptedCount: number;
        subjects: Map<
          string,
          {
            subject: string;
            testCount: number;
            freeCount: number;
            attemptedCount: number;
          }
        >;
      }
    >();

    tests.forEach((t) => {
      const ex = (t.exam || 'General').trim();
      const sub = (t.subject || 'General').trim();
      const isFree = freeTestIds.has(t.id);
      const isDone = attemptedIds.has(t.id);

      let exEntry = map.get(ex);
      if (!exEntry) {
        exEntry = {
          exam: ex,
          testCount: 0,
          subjectCount: 0,
          freeCount: 0,
          attemptedCount: 0,
          subjects: new Map(),
        };
        map.set(ex, exEntry);
      }
      exEntry.testCount += 1;
      if (isFree) exEntry.freeCount += 1;
      if (isDone) exEntry.attemptedCount += 1;

      let subEntry = exEntry.subjects.get(sub);
      if (!subEntry) {
        subEntry = { subject: sub, testCount: 0, freeCount: 0, attemptedCount: 0 };
        exEntry.subjects.set(sub, subEntry);
      }
      subEntry.testCount += 1;
      if (isFree) subEntry.freeCount += 1;
      if (isDone) subEntry.attemptedCount += 1;
    });

    return Array.from(map.values())
      .map((entry) => ({
        ...entry,
        subjectCount: entry.subjects.size,
        subjectList: Array.from(entry.subjects.values()).sort(
          (a, b) => b.testCount - a.testCount || a.subject.localeCompare(b.subject)
        ),
      }))
      .sort((a, b) => b.testCount - a.testCount || a.exam.localeCompare(b.exam));
  }, [tests, freeTestIds, attemptedIds]);

  const activeExamObj = useMemo(
    () => examCategories.find((c) => c.exam === selectedExam) || null,
    [examCategories, selectedExam]
  );

  const isSearching = searchQuery.trim().length > 0;

  // Tests shown either in Level 3 (Exam + Subject selected) or during Search
  const visibleTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = tests.filter((t) => {
      const examName = (t.exam || 'General').trim();
      const subjectName = (t.subject || 'General').trim();

      if (q) {
        const hay = `${t.title} ${t.topic || ''} ${examName} ${subjectName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      } else {
        if (!selectedExam || !selectedSubject) return false;
        if (examName !== selectedExam || subjectName !== selectedSubject) return false;
      }

      if (statusFilter === 'attempted' && !attemptedIds.has(t.id)) return false;
      if (statusFilter === 'pending' && attemptedIds.has(t.id)) return false;
      return true;
    });

    // Always surface the 1 Free Preview test first inside each view
    return [...list].sort((a, b) => {
      const aFree = freeTestIds.has(a.id) ? 0 : 1;
      const bFree = freeTestIds.has(b.id) ? 0 : 1;
      if (aFree !== bFree) return aFree - bFree;
      return (a.title || '').localeCompare(b.title || '');
    });
  }, [tests, searchQuery, selectedExam, selectedSubject, statusFilter, attemptedIds, freeTestIds]);

  const totalQuestionsBank = useMemo(
    () => tests.reduce((acc, t) => acc + (t.questions?.length || t.totalQuestions || 0), 0),
    [tests]
  );

  const handleOpenTest = (test: MockTest) => {
    const isFree = freeTestIds.has(test.id);
    if (!user && !isFree) {
      const target = `/test-player.html?id=${test.id}`;
      onNavigate(`/login.html?next=${encodeURIComponent(target)}`);
      return;
    }
    onNavigate(`/test-player.html?id=${test.id}`);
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
                    ? 'राजस्थान प्रतियोगी व बोर्ड परीक्षा पोर्टल'
                    : 'Rajasthan Competitive & Board Exam Portal'}
                </p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-white leading-[1.15] tracking-tight">
                  {lang === 'hi'
                    ? 'राजस्थान परीक्षाओं की सटीक तैयारी — 100% निशुल्क मॉक टेस्ट और अपडेट्स'
                    : 'Focused Preparation for Rajasthan Exams — Free CBT Mock Tests & Updates'}
                </h1>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {lang === 'hi'
                    ? 'RPSC 2nd Grade Teacher (Arts & SST), REET, Lab Assistant, RBSE Board, BSTC और RUHS-MMU B.Sc Nursing के लिए विषय-वार व टॉपिक-वार वेरिफाइड मॉक टेस्ट, लाइव टाइमर और तुरंत एनालिसिस।'
                    : 'Practice subject-wise and topic-wise verified mock tests for RPSC 2nd Grade Teacher (Arts & SST), REET, Lab Assistant, RBSE, BSTC, and RUHS-MMU B.Sc Nursing.'}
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

          {/* 4-Column Quantitative Strip */}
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
                {examCategories.length || 4}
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

      {/* CATEGORY-WISE MOCK TEST EXPLORER */}
      <section id="mock-tests-explorer" className={mode === 'tests' ? 'pt-10 pb-12' : 'py-10'}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            {mode === 'tests' ? (
              <h1 className="font-display text-3xl font-extrabold text-slate-950 dark:text-white">
                {lang === 'hi'
                  ? 'कैटेगरी-वार मॉक टेस्ट सीरीज़ 2026'
                  : 'Category-Wise Mock Test Series 2026'}
              </h1>
            ) : (
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                {lang === 'hi'
                  ? 'परीक्षा कैटेगरी चुनें और अभ्यास शुरू करें'
                  : 'Browse Mock Tests by Category'}
              </h2>
            )}
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {!user
                ? lang === 'hi'
                  ? 'हर विषय श्रेणी में पहला टेस्ट बिना लॉगिन के फ्री है · बाकी सभी टेस्ट के लिए फ्री लॉगिन करें।'
                  : '1st test in every subject category is free without login · Sign in free to unlock all tests.'
                : lang === 'hi'
                  ? 'परीक्षा और विषय चुनें — आपके लिए सभी मॉक टेस्ट अनलॉक हैं।'
                  : 'Select an exam and subject category — all mock tests are unlocked for your account.'}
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

        {/* Breadcrumb Navigation & Filter Bar */}
        {!loadingTests && !testsError && (selectedExam || isSearching) && (
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <nav aria-label="Category breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedExam(null);
                  setSelectedSubject(null);
                  setStatusFilter('all');
                }}
                className="inline-flex items-center gap-1 text-blue-900 dark:text-blue-400 hover:underline"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'सभी परीक्षा श्रेणियाँ' : 'All Exam Categories'}</span>
              </button>

              {!isSearching && selectedExam && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSubject(null);
                      setStatusFilter('all');
                    }}
                    className={
                      selectedSubject
                        ? 'text-blue-900 dark:text-blue-400 hover:underline'
                        : 'text-slate-900 dark:text-white'
                    }
                  >
                    {selectedExam}
                  </button>
                </>
              )}

              {!isSearching && selectedSubject && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span className="text-slate-900 dark:text-white">{selectedSubject}</span>
                </>
              )}

              {isSearching && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span className="text-slate-700 dark:text-slate-300">
                    {lang === 'hi' ? `खोज परिणाम: "${searchQuery.trim()}"` : `Search: "${searchQuery.trim()}"`}
                  </span>
                </>
              )}
            </nav>

            {(isSearching || selectedSubject) && (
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
            )}
          </div>
        )}

        {/* Explorer Body */}
        <div className="mt-7">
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
          ) : !isSearching && !selectedExam ? (
            /* LEVEL 1: EXAM CATEGORY CARDS */
            examCategories.length === 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
                <FolderOpen className="w-8 h-8 mx-auto text-slate-400 mb-3" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'hi' ? 'अभी कोई मॉक टेस्ट उपलब्ध नहीं है।' : 'No mock tests available yet.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {examCategories.map((cat) => {
                  const dedicatedPage = EXAM_LANDING_BY_NAME.get(cat.exam.toLowerCase());
                  const cardInner = (
                    <>
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <ExamLogo examName={cat.exam} />
                          <span className="font-mono-num text-xs font-semibold text-slate-500 dark:text-slate-400 text-right">
                            {cat.subjectCount} {lang === 'hi' ? 'विषय' : 'Subjects'} · {cat.testCount}{' '}
                            {lang === 'hi' ? 'टॉपिक टेस्ट' : 'Topic Tests'}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors leading-snug">
                          {cat.exam}
                        </h3>

                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {!user
                            ? lang === 'hi'
                              ? `${cat.freeCount} फ्री टेस्ट बिना लॉगिन · सभी ${cat.testCount} टॉपिक टेस्ट के लिए लॉगिन करें`
                              : `${cat.freeCount} free preview tests without login · Sign in for all ${cat.testCount}`
                            : lang === 'hi'
                              ? `${cat.attemptedCount}/${cat.testCount} टेस्ट पूर्ण · सभी टॉपिक टेस्ट अनलॉक`
                              : `${cat.attemptedCount}/${cat.testCount} completed · All topic tests unlocked`}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-blue-900 dark:text-blue-400">
                        <span>{lang === 'hi' ? 'विषय श्रेणियाँ खोलें' : 'Open Subjects'}</span>
                        <ArrowRight
                          className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </div>
                    </>
                  );

                  if (dedicatedPage) {
                    return (
                      <a
                        key={cat.exam}
                        href={dedicatedPage.slugPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(dedicatedPage.slugPath);
                        }}
                        className="group text-left flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-blue-600 dark:hover:border-blue-500 transition-colors"
                      >
                        {cardInner}
                      </a>
                    );
                  }

                  return (
                    <button
                      key={cat.exam}
                      type="button"
                      onClick={() => {
                        setSelectedExam(cat.exam);
                        setSelectedSubject(null);
                      }}
                      className="group text-left flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-blue-600 dark:hover:border-blue-500 transition-colors"
                    >
                      {cardInner}
                    </button>
                  );
                })}
              </div>
            )
          ) : !isSearching && activeExamObj && !selectedSubject ? (
            /* LEVEL 2: SUBJECT CATEGORY CARDS INSIDE SELECTED EXAM */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeExamObj.subjectList.map((sub) => (
                <button
                  key={sub.subject}
                  type="button"
                  onClick={() => setSelectedSubject(sub.subject)}
                  className="group text-left flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-blue-600 dark:hover:border-blue-500 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <SubjectLogo subjectName={sub.subject} />
                      <span className="font-mono-num text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                        {sub.testCount} {lang === 'hi' ? 'टॉपिक टेस्ट' : 'Topic Tests'}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 truncate">
                      {activeExamObj.exam}
                    </p>

                    <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors leading-snug">
                      {sub.subject}
                    </h3>

                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                      {!user ? (
                        sub.testCount > 1 ? (
                          lang === 'hi'
                            ? `1 टॉपिक टेस्ट बिना लॉगिन फ्री · ${sub.testCount - 1} टेस्ट लॉगिन के बाद`
                            : `1 free test without login · ${sub.testCount - 1} require login`
                        ) : lang === 'hi' ? (
                          '1 टॉपिक टेस्ट बिना लॉगिन फ्री'
                        ) : (
                          '1 free preview test without login'
                        )
                      ) : lang === 'hi' ? (
                        `${sub.attemptedCount}/${sub.testCount} पूर्ण · सभी अनलॉक`
                      ) : (
                        `${sub.attemptedCount}/${sub.testCount} completed · All unlocked`
                      )}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-blue-900 dark:text-blue-400">
                    <span>{lang === 'hi' ? 'मॉक टेस्ट देखें' : 'View Mock Tests'}</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          ) : visibleTests.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
              <FolderOpen className="w-8 h-8 mx-auto text-slate-400 mb-3" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi'
                  ? 'इस फ़िल्टर या खोज के अनुसार कोई मॉक टेस्ट नहीं मिला।'
                  : 'No mock tests match your current search or filter.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                }}
                className="mt-4 text-xs font-semibold text-blue-900 dark:text-blue-400 hover:underline"
              >
                {lang === 'hi' ? 'फ़िल्टर रीसेट करें' : 'Reset filters'}
              </button>
            </div>
          ) : (
            /* LEVEL 3 (OR SEARCH): MOCK TEST CARDS WITH 1 FREE + REST LOGIN LOCK */
            <div className="space-y-5">
              {!user && (
                <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/30 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {lang === 'hi'
                      ? 'इस श्रेणी में पहला मॉक टेस्ट बिना लॉगिन के उपलब्ध है। बाकी सभी टेस्ट अनलॉक करने के लिए फ्री लॉगिन करें।'
                      : 'The first mock test in this category is open without login. Sign in free to unlock all remaining tests.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/login.html')}
                    className="rounded-lg bg-blue-900 dark:bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    {lang === 'hi' ? 'फ्री लॉगिन करें' : 'Free Sign In'}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleTests.map((test) => {
                  const isDone = attemptedIds.has(test.id);
                  const isFree = freeTestIds.has(test.id);
                  const isLocked = !user && !isFree;
                  const qCount = test.questions?.length || test.totalQuestions || 0;
                  const durationMin = test.duration || Math.max(qCount, 10);

                  return (
                    <article
                      key={test.id}
                      className={`flex flex-col justify-between rounded-xl border bg-white dark:bg-slate-900 p-5 transition-colors ${
                        isLocked
                          ? 'border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600'
                          : 'border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="truncate">
                            {test.exam || 'General'} · {test.subject || 'General'}
                          </span>

                          {isDone ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold whitespace-nowrap shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{lang === 'hi' ? 'पूर्ण' : 'Attempted'}</span>
                            </span>
                          ) : !user && isFree ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold whitespace-nowrap shrink-0">
                              <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{lang === 'hi' ? 'बिना लॉगिन फ्री' : 'Free Preview'}</span>
                            </span>
                          ) : isLocked ? (
                            <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold whitespace-nowrap shrink-0">
                              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{lang === 'hi' ? 'लॉगिन अनिवार्य' : 'Login Required'}</span>
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-2.5 font-display text-base font-bold text-slate-950 dark:text-white leading-snug">
                          {test.title}
                        </h3>

                        {test.topic && (
                          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                            {test.topic}
                            {test.level ? ` · ${test.level}` : ''}
                          </p>
                        )}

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
                          onClick={() => handleOpenTest(test)}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            isLocked
                              ? 'border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700'
                              : isDone
                                ? 'bg-amber-600 hover:bg-amber-700 text-white'
                                : 'bg-blue-900 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white'
                          }`}
                        >
                          {isLocked ? (
                            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : isDone ? (
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {isLocked
                              ? lang === 'hi'
                                ? 'लॉगिन करके अनलॉक करें'
                                : 'Sign In to Unlock'
                              : isDone
                                ? lang === 'hi'
                                  ? 'पुनः प्रयास करें'
                                  : 'Re-attempt'
                                : lang === 'hi'
                                  ? 'टेस्ट शुरू करें'
                                  : 'Attempt Now'}
                          </span>
                        </button>

                        {isDone && !isLocked && (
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
            </div>
          )}
        </div>
      </section>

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
              <a
                key={post.slug}
                href={post.urlPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(post.urlPath);
                }}
                className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex flex-col"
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
              </a>
            ))}
          </div>
        </section>
      )}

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
