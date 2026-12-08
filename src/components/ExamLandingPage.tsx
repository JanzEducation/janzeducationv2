import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  History,
  Lock,
  Play,
  RotateCcw,
  Share2,
  Unlock,
} from 'lucide-react';
import { EXAM_LANDING_PAGES, ExamLandingConfig } from '../data/examLandingPages';
import { BLOG_POSTS } from '../data/posts';
import { useSEO } from '../hooks/useSEO';
import { Language, MockTest, UserProfile } from '../types';
import { ExamLogo, SubjectLogo } from './BrandAndExamLogos';

interface ExamLandingPageProps {
  config: ExamLandingConfig;
  tests: MockTest[];
  attemptedIds: Set<string>;
  freeTestIds: Set<string>;
  user: UserProfile | null;
  lang: Language;
  onNavigate: (path: string) => void;
}

export const ExamLandingPage: React.FC<ExamLandingPageProps> = ({
  config,
  tests,
  attemptedIds,
  freeTestIds,
  user,
  lang,
  onNavigate,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const examTests = useMemo(
    () =>
      tests.filter(
        (t) => (t.exam || '').trim().toLowerCase() === config.examName.toLowerCase()
      ),
    [tests, config.examName]
  );

  const subjects = useMemo(() => {
    const map = new Map<
      string,
      { subject: string; tests: MockTest[]; attemptedCount: number }
    >();
    examTests.forEach((t) => {
      const sub = (t.subject || 'General').trim();
      const entry = map.get(sub) || { subject: sub, tests: [], attemptedCount: 0 };
      entry.tests.push(t);
      if (attemptedIds.has(t.id)) entry.attemptedCount += 1;
      map.set(sub, entry);
    });
    return Array.from(map.values());
  }, [examTests, attemptedIds]);

  const activeSubjectTests = useMemo(() => {
    const targetList = selectedSubject
      ? subjects.find((s) => s.subject === selectedSubject)?.tests || []
      : [];
    return [...targetList].sort((a, b) => {
      const aFree = freeTestIds.has(a.id) ? 0 : 1;
      const bFree = freeTestIds.has(b.id) ? 0 : 1;
      if (aFree !== bFree) return aFree - bFree;
      return (a.title || '').localeCompare(b.title || '');
    });
  }, [subjects, selectedSubject, freeTestIds]);

  const totalQuestions = useMemo(
    () => examTests.reduce((acc, t) => acc + (t.questions?.length || t.totalQuestions || 0), 0),
    [examTests]
  );

  const relatedPosts = useMemo(
    () => BLOG_POSTS.filter((p) => config.relatedPostSlugs.includes(p.slug)),
    [config.relatedPostSlugs]
  );

  const otherExams = useMemo(
    () => EXAM_LANDING_PAGES.filter((p) => p.slugPath !== config.slugPath),
    [config.slugPath]
  );

  const pageUrl = `https://janzeducation.online${config.slugPath}`;

  useSEO({
    title: config.seoTitle,
    description: config.seoDescription,
    keywords: config.keywords,
    path: config.slugPath,
    jsonLd: [
      {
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
          { '@type': 'ListItem', position: 3, name: config.examName, item: pageUrl },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: config.examName,
        description: config.seoDescription,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'Janz Education',
          sameAs: 'https://janzeducation.online',
        },
        isAccessibleForFree: true,
        inLanguage: ['hi', 'en'],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((f) => ({
          '@type': 'Question',
          name: f.qHi,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.aHi,
          },
        })),
      },
    ],
  });

  const handleOpenTest = (test: MockTest) => {
    const isFree = freeTestIds.has(test.id);
    if (!user && !isFree) {
      onNavigate(`/login.html?next=${encodeURIComponent(`/test-player.html?id=${test.id}`)}`);
      return;
    }
    onNavigate(`/test-player.html?id=${test.id}`);
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${config.h1Hi}\n\nफ्री ऑनलाइन मॉक टेस्ट और व्याख्या सहित उत्तर यहाँ हल करें:\n${pageUrl}`
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-blue-900 dark:hover:text-blue-400"
        >
          {lang === 'hi' ? 'होम' : 'Home'}
        </a>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <a
          href="/dashboard.html"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/dashboard.html');
          }}
          className="hover:text-blue-900 dark:hover:text-blue-400"
        >
          {lang === 'hi' ? 'सभी परीक्षा श्रेणियाँ' : 'All Exam Categories'}
        </a>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-slate-900 dark:text-white">{config.examName}</span>
      </nav>

      {/* Exam Hub Hero */}
      <header className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <ExamLogo examName={config.examName} />
            <div className="space-y-2">
              <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
                {lang === 'hi'
                  ? 'वेरिफाइड CBT ऑनलाइन टेस्ट सीरीज़ · Janz Education'
                  : 'Verified CBT Online Test Series · Janz Education'}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 dark:text-white leading-tight">
                {lang === 'hi' ? config.h1Hi : config.h1En}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {lang === 'hi' ? config.introHi : config.introEn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 transition-colors whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'WhatsApp पर शेयर करें' : 'Share on WhatsApp'}</span>
            </a>
          </div>
        </div>

        {/* Quantitative Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-slate-100 dark:border-slate-800">
          <div>
            <p className="font-mono-num text-xl font-bold text-slate-950 dark:text-white">
              {subjects.length}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'hi' ? 'विषय श्रेणियाँ' : 'Subject Sections'}
            </p>
          </div>
          <div>
            <p className="font-mono-num text-xl font-bold text-slate-950 dark:text-white">
              {examTests.length}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'hi' ? 'टॉपिक-वार मॉक टेस्ट' : 'Topic-Wise Tests'}
            </p>
          </div>
          <div>
            <p className="font-mono-num text-xl font-bold text-slate-950 dark:text-white">
              {totalQuestions}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'hi' ? 'वेरिफाइड प्रश्न' : 'Verified MCQs'}
            </p>
          </div>
          <div>
            <p className="font-mono-num text-xl font-bold text-emerald-700 dark:text-emerald-400">
              1 Free / Subject
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'hi' ? 'बाकी फ्री लॉगिन से अनलॉक' : 'Rest unlock on free sign-in'}
            </p>
          </div>
        </div>
      </header>

      {/* Interactive Subject -> Topic Tests Explorer */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
              {selectedSubject
                ? selectedSubject
                : lang === 'hi'
                  ? 'विषय चुनें और टॉपिक-वार टेस्ट शुरू करें'
                  : 'Select Subject & Start Topic-Wise Mock Tests'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {selectedSubject
                ? lang === 'hi'
                  ? 'पहला टॉपिक टेस्ट बिना लॉगिन के फ्री है · बाकी सभी टेस्ट फ्री छात्र लॉगिन पर खुलते हैं।'
                  : 'First topic test is free without login · Remaining tests unlock with a free student account.'
                : lang === 'hi'
                  ? 'किसी भी विषय कार्ड पर क्लिक करके उसके अंदर के सभी टॉपिक-वार टेस्ट देखें।'
                  : 'Open any subject below to access its verified topic-wise tests.'}
            </p>
          </div>

          {selectedSubject && (
            <button
              type="button"
              onClick={() => setSelectedSubject(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-900 dark:text-blue-400 hover:underline self-start sm:self-auto"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'सभी विषय देखें' : 'All Subjects'}</span>
            </button>
          )}
        </div>

        {!selectedSubject ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {subjects.map((sub) => (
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
                      {sub.tests.length} {lang === 'hi' ? 'टॉपिक टेस्ट' : 'Topic Tests'}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors leading-snug">
                    {sub.subject}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                    {!user
                      ? sub.tests.length > 1
                        ? lang === 'hi'
                          ? `1 टॉपिक टेस्ट बिना लॉगिन फ्री · ${sub.tests.length - 1} लॉगिन पर अनलॉक`
                          : `1 free test without login · ${sub.tests.length - 1} require login`
                        : lang === 'hi'
                          ? '1 टॉपिक टेस्ट बिना लॉगिन फ्री'
                          : '1 free test without login'
                      : lang === 'hi'
                        ? `${sub.attemptedCount}/${sub.tests.length} पूर्ण · सभी अनलॉक`
                        : `${sub.attemptedCount}/${sub.tests.length} completed · All unlocked`}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-blue-900 dark:text-blue-400">
                  <span>{lang === 'hi' ? 'टॉपिक टेस्ट खोलें' : 'Open Topic Tests'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeSubjectTests.map((test) => {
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
                      <span className="truncate">{test.topic || test.subject}</span>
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
        )}
      </section>

      {/* Official Exam Pattern & Marking Scheme Table (Rich SEO Content) */}
      <section className="space-y-4">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
          {lang === 'hi' ? 'परीक्षा पैटर्न व अंक योजना (Exam Pattern)' : 'Exam Pattern & Marking Scheme'}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {config.patternRows.map((row, idx) => (
                <tr key={idx}>
                  <th className="py-3.5 px-5 font-semibold text-slate-900 dark:text-white w-1/3 bg-slate-50/70 dark:bg-slate-800/40">
                    {row.label}
                  </th>
                  <td className="py-3.5 px-5 text-slate-700 dark:text-slate-300 leading-relaxed">
                    {row.detail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Related Syllabus & Preparation Articles */}
      {relatedPosts.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
            {lang === 'hi' ? 'संबंधित सिलेबस व तैयारी गाइड' : 'Related Syllabus & Exam Guides'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedPosts.map((post) => (
              <a
                key={post.slug}
                href={post.urlPath}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(post.urlPath);
                }}
                className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-blue-500 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {post.category} · {post.displayDate} · {post.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-950 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-400 leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                    {post.description}
                  </p>
                </div>
                <p className="mt-4 text-xs font-semibold text-blue-900 dark:text-blue-400">
                  {lang === 'hi' ? 'पूरा सिलेबस पढ़ें →' : 'Read full guide →'}
                </p>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Exam-Specific FAQ Accordion */}
      <section className="max-w-3xl space-y-5">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
          {lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions'}
        </h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {config.faqs.map((item, idx) => {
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
      </section>

      {/* Internal Cross-Links to Other Exam Landing Pages */}
      <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
          {lang === 'hi' ? 'अन्य प्रमुख राजस्थान परीक्षा मॉक टेस्ट' : 'Explore Other Rajasthan Exam Mock Tests'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {otherExams.map((ex) => (
            <a
              key={ex.slugPath}
              href={ex.slugPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(ex.slugPath);
              }}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-600 hover:text-blue-900 dark:hover:text-blue-400 transition-colors flex items-center justify-between gap-2"
            >
              <span className="truncate">{lang === 'hi' ? ex.shortLabelHi : ex.shortLabelEn}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
