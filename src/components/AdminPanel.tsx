import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Download,
  Edit3,
  FileJson,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { ADMIN_EMAIL, db } from '../lib/firebase';
import { useSEO } from '../hooks/useSEO';
import { Language, MockTest, Question, TestResult, UserProfile } from '../types';

interface AdminPanelProps {
  user: UserProfile | null;
  tests: MockTest[];
  lang: Language;
  onRefreshTests: () => void;
  onNavigate: (path: string) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

const EMPTY_QUESTION: Question = {
  question: '',
  options: ['', '', '', ''],
  answer: 0,
  explanation: '',
};

const SAMPLE_JSON = JSON.stringify(
  {
    exam: 'Lab Assistant',
    subject: 'Rajasthan GK',
    title: 'राजस्थान के नए 41 जिले — मॉक टेस्ट 01',
    duration: 20,
    negativeMarking: 0.33,
    questions: [
      {
        question: 'बालोतरा जिला किस नदी के किनारे स्थित है?',
        options: ['लूनी नदी', 'चंबल नदी', 'बनास नदी', 'माही नदी'],
        answer: 0,
        explanation: 'बालोतरा जिला लूनी नदी के किनारे स्थित है।',
      },
    ],
  },
  null,
  2
);

export const AdminPanel: React.FC<AdminPanelProps> = ({
  user,
  tests,
  lang,
  onRefreshTests,
  onNavigate,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<'builder' | 'json' | 'manage'>('builder');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Visual Builder Form State
  const [exam, setExam] = useState('Lab Assistant');
  const [subject, setSubject] = useState('Rajasthan GK');
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(30);
  const [negativeMarking, setNegativeMarking] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([
    { ...EMPTY_QUESTION, options: ['', '', '', ''] },
  ]);
  const [saving, setSaving] = useState(false);

  // JSON Tab State
  const [jsonInput, setJsonInput] = useState('');

  // Manage & Results State
  const [testSearch, setTestSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<MockTest | null>(null);
  const [resultsRows, setResultsRows] = useState<
    Array<{
      id: string;
      student: string;
      testTitle: string;
      score: number;
      accuracy: number;
      date: string;
    }>
  >([]);
  const [loadingResults, setLoadingResults] = useState(false);
  const [resultSearch, setResultSearch] = useState('');

  const isAdmin = user?.email === ADMIN_EMAIL;

  useSEO({
    title: 'Admin Control | Janz Education',
    description: 'Janz Education administrative test builder and student results manager.',
    path: '/admin.html',
    robots: 'noindex, nofollow',
  });

  const loadStudentResults = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingResults(true);
    try {
      const [uSnap, tSnap, rSnap] = await Promise.all([
        getDocs(collection(db, 'users')),
        getDocs(collection(db, 'tests')),
        getDocs(query(collection(db, 'results'), orderBy('timestamp', 'desc'))),
      ]);
      const usersMap: Record<string, string> = {};
      uSnap.forEach((d) => {
        const u = d.data();
        usersMap[d.id] = u.name || (u.email ? String(u.email).split('@')[0] : 'Student');
      });
      const testsMap: Record<string, string> = {};
      tSnap.forEach((d) => {
        testsMap[d.id] = d.data().title || 'Untitled Test';
      });
      const rows: typeof resultsRows = [];
      rSnap.forEach((d) => {
        const r = d.data() as TestResult;
        const sec =
          typeof r.timestamp === 'number'
            ? r.timestamp
            : (r.timestamp?.seconds || 0) * 1000;
        rows.push({
          id: d.id,
          student: r.userName || usersMap[r.userId] || 'Student',
          testTitle: testsMap[r.testId] || 'Deleted Test',
          score: r.score,
          accuracy: r.accuracy,
          date: sec ? new Date(sec).toLocaleDateString('hi-IN') : 'Recent',
        });
      });
      setResultsRows(rows);
    } catch {
      onNotify(
        lang === 'hi' ? 'रिज़ल्ट लोड नहीं हो पाए।' : 'Could not load student results.',
        'error'
      );
    } finally {
      setLoadingResults(false);
    }
  }, [isAdmin, lang, onNotify]);

  useEffect(() => {
    if (isAdmin && activeTab === 'manage') {
      loadStudentResults();
    }
  }, [isAdmin, activeTab, loadStudentResults]);

  const filteredTests = useMemo(() => {
    const q = testSearch.trim().toLowerCase();
    if (!q) return tests;
    return tests.filter((t) =>
      `${t.title} ${t.exam} ${t.subject}`.toLowerCase().includes(q)
    );
  }, [tests, testSearch]);

  const filteredResults = useMemo(() => {
    const q = resultSearch.trim().toLowerCase();
    if (!q) return resultsRows;
    return resultsRows.filter((r) =>
      `${r.student} ${r.testTitle}`.toLowerCase().includes(q)
    );
  }, [resultsRows, resultSearch]);

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
          {lang === 'hi' ? 'एडमिन अनुमति आवश्यक' : 'Admin Access Required'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {lang === 'hi'
            ? 'यह पैनल केवल अधिकृत एडमिन अकाउंट (mdayubjanz@gmail.com) के लिए उपलब्ध है।'
            : 'This control panel is restricted to the authorized administrator account.'}
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/login.html')}
            className="rounded-lg bg-blue-900 text-white px-5 py-2.5 text-xs font-semibold"
          >
            {lang === 'hi' ? 'लॉगिन करें' : 'Sign In'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="rounded-lg border border-slate-200 dark:border-slate-700 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            {lang === 'hi' ? 'होम' : 'Home'}
          </button>
        </div>
      </div>
    );
  }

  const resetBuilder = () => {
    setEditingId(null);
    setExam('Lab Assistant');
    setSubject('Rajasthan GK');
    setTitle('');
    setDuration(30);
    setNegativeMarking(0);
    setQuestions([{ ...EMPTY_QUESTION, options: ['', '', '', ''] }]);
  };

  const handleLoadForEdit = (t: MockTest) => {
    setEditingId(t.id);
    setExam(t.exam || '');
    setSubject(t.subject || '');
    setTitle(t.title || '');
    setDuration(t.duration || Math.max(t.questions.length, 10));
    setNegativeMarking(t.negativeMarking || 0);
    setQuestions(
      t.questions.map((q) => ({
        question: q.question,
        options: [...q.options],
        answer: q.answer,
        explanation: q.explanation || '',
      }))
    );
    setActiveTab('builder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveBuilder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !exam.trim() || !subject.trim()) {
      onNotify(
        lang === 'hi' ? 'कृपया परीक्षा, विषय और शीर्षक भरें।' : 'Please fill exam, subject, and title.',
        'error'
      );
      return;
    }
    const cleanedQuestions = questions
      .map((q) => ({
        question: q.question.trim(),
        options: q.options.map((o) => o.trim()),
        answer: q.answer,
        ...(q.explanation?.trim() ? { explanation: q.explanation.trim() } : {}),
      }))
      .filter((q) => q.question && q.options.every(Boolean));

    if (cleanedQuestions.length === 0) {
      onNotify(
        lang === 'hi'
          ? 'कम से कम 1 पूरा प्रश्न (सभी 4 विकल्पों के साथ) जोड़ें।'
          : 'Add at least one complete question with all 4 options.',
        'error'
      );
      return;
    }

    setSaving(true);
    try {
      const payload = {
        exam: exam.trim(),
        subject: subject.trim(),
        title: title.trim(),
        duration: Number(duration) || cleanedQuestions.length,
        negativeMarking: Number(negativeMarking) || 0,
        questions: cleanedQuestions,
        totalQuestions: cleanedQuestions.length,
      };
      if (editingId) {
        await updateDoc(doc(db, 'tests', editingId), payload);
        onNotify(lang === 'hi' ? 'टेस्ट अपडेट हो गया!' : 'Test updated successfully!', 'success');
      } else {
        await addDoc(collection(db, 'tests'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        onNotify(lang === 'hi' ? 'नया टेस्ट पब्लिश हो गया!' : 'New test published!', 'success');
      }
      resetBuilder();
      onRefreshTests();
    } catch (err) {
      onNotify(
        `Error: ${err instanceof Error ? err.message : 'Save failed'}`,
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePublishJSON = async () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!parsed.title || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
        throw new Error('JSON must include "title" and a non-empty "questions" array.');
      }
      setSaving(true);
      await addDoc(collection(db, 'tests'), {
        ...parsed,
        exam: parsed.exam || 'General',
        subject: parsed.subject || 'General',
        duration: parsed.duration || parsed.questions.length,
        totalQuestions: parsed.questions.length,
        createdAt: serverTimestamp(),
      });
      setJsonInput('');
      onRefreshTests();
      onNotify(
        lang === 'hi' ? 'JSON टेस्ट पब्लिश हो गया!' : 'JSON test published!',
        'success'
      );
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Invalid JSON format',
        'error'
      );
    } finally {
      setSaving(false);
    }
  };

  const confirmDeleteTest = async () => {
    if (!deleteTarget) return;
    try {
      await deleteDoc(doc(db, 'tests', deleteTarget.id));
      onNotify(lang === 'hi' ? 'टेस्ट डिलीट हो गया।' : 'Test deleted.', 'success');
      setDeleteTarget(null);
      onRefreshTests();
    } catch {
      onNotify(lang === 'hi' ? 'डिलीट करने में त्रुटि आई।' : 'Failed to delete test.', 'error');
    }
  };

  const handleExportCSV = () => {
    const header = ['Student', 'Test Title', 'Score', 'Accuracy (%)', 'Date'];
    const lines = [
      header.join(','),
      ...filteredResults.map((r) =>
        [
          `"${r.student.replace(/"/g, '""')}"`,
          `"${r.testTitle.replace(/"/g, '""')}"`,
          r.score,
          r.accuracy,
          `"${r.date}"`,
        ].join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `janz-student-results-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadTestJSON = (t: MockTest) => {
    const clean = {
      exam: t.exam,
      subject: t.subject,
      title: t.title,
      duration: t.duration || t.questions.length,
      negativeMarking: t.negativeMarking || 0,
      questions: t.questions,
    };
    const blob = new Blob([JSON.stringify(clean, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${t.title.toLowerCase().replace(/[^a-z0-9]+/gi, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
            {user?.email}
          </p>
          <h1 className="font-display text-3xl font-extrabold text-slate-950 dark:text-white mt-1">
            {lang === 'hi' ? 'एडमिन कंट्रोल पैनल' : 'Admin Control Panel'}
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 self-start">
          {(
            [
              { id: 'builder', hi: editingId ? 'टेस्ट एडिट करें' : 'टेस्ट बिल्डर', en: editingId ? 'Edit Test' : 'Test Builder' },
              { id: 'json', hi: 'JSON अपलोड', en: 'JSON Import' },
              { id: 'manage', hi: 'टेस्ट व रिज़ल्ट्स', en: 'Manage & Results' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-slate-800 text-blue-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {lang === 'hi' ? tab.hi : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: VISUAL TEST BUILDER & EDITOR */}
      {activeTab === 'builder' && (
        <form onSubmit={handleSaveBuilder} className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                {editingId
                  ? lang === 'hi'
                    ? 'टेस्ट संपादित करें'
                    : 'Editing Existing Test'
                  : lang === 'hi'
                    ? 'नया मॉक टेस्ट बनाएँ'
                    : 'Create New Mock Test'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetBuilder}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  {lang === 'hi' ? 'एडिट रद्द करें' : 'Cancel Edit'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === 'hi' ? 'परीक्षा (Exam)' : 'Exam Category'}
                </label>
                <input
                  type="text"
                  required
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  placeholder="Lab Assistant / RBSE / REET"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === 'hi' ? 'विषय (Subject)' : 'Subject'}
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Physics / Biology / Rajasthan GK"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === 'hi' ? 'समय (मिनट)' : 'Duration (minutes)'}
                </label>
                <input
                  type="number"
                  min={1}
                  max={300}
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono-num outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === 'hi' ? 'नेगेटिव मार्किंग' : 'Negative Marking'}
                </label>
                <select
                  value={negativeMarking}
                  onChange={(e) => setNegativeMarking(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-700"
                >
                  <option value={0}>None (0)</option>
                  <option value={0.25}>-0.25</option>
                  <option value={0.33}>-0.33 (-1/3)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {lang === 'hi' ? 'टेस्ट का शीर्षक (Test Title)' : 'Test Title'}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="उदा. राजस्थान भूगोल (41 जिले) — मॉक टेस्ट 01"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-700"
              />
            </div>
          </div>

          {/* Dynamic Question Cards */}
          <div className="space-y-4">
            {questions.map((q, qIdx) => (
              <div
                key={qIdx}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-num text-xs font-bold text-blue-900 dark:text-blue-400">
                    {lang === 'hi' ? `प्रश्न #${qIdx + 1}` : `Question #${qIdx + 1}`}
                  </span>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setQuestions((prev) => prev.filter((_, i) => i !== qIdx))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'हटाएँ' : 'Remove'}</span>
                    </button>
                  )}
                </div>

                <textarea
                  rows={2}
                  required
                  value={q.question}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuestions((prev) =>
                      prev.map((item, i) => (i === qIdx ? { ...item, question: val } : item))
                    );
                  }}
                  placeholder={lang === 'hi' ? 'प्रश्न यहाँ लिखें...' : 'Enter question text...'}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-700"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt, oIdx) => (
                    <div key={oIdx} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={`correct-${qIdx}`}
                        checked={q.answer === oIdx}
                        onChange={() =>
                          setQuestions((prev) =>
                            prev.map((item, i) =>
                              i === qIdx ? { ...item, answer: oIdx } : item
                            )
                          )
                        }
                        aria-label={`Mark option ${String.fromCharCode(65 + oIdx)} correct`}
                        className="w-4 h-4 accent-emerald-600 shrink-0"
                      />
                      <span className="font-mono-num text-xs font-bold text-slate-500 w-4">
                        {String.fromCharCode(65 + oIdx)}.
                      </span>
                      <input
                        type="text"
                        required
                        value={opt}
                        onChange={(e) => {
                          const val = e.target.value;
                          setQuestions((prev) =>
                            prev.map((item, i) => {
                              if (i !== qIdx) return item;
                              const nextOpts = [...item.options];
                              nextOpts[oIdx] = val;
                              return { ...item, options: nextOpts };
                            })
                          );
                        }}
                        placeholder={`Option ${String.fromCharCode(65 + oIdx)}`}
                        className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:border-blue-700"
                      />
                    </div>
                  ))}
                </div>

                <input
                  type="text"
                  value={q.explanation || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuestions((prev) =>
                      prev.map((item, i) =>
                        i === qIdx ? { ...item, explanation: val } : item
                      )
                    );
                  }}
                  placeholder={
                    lang === 'hi'
                      ? 'व्याख्या / Explanation (वैकल्पिक — एनालिसिस में दिखेगी)'
                      : 'Optional explanation shown during test analysis'
                  }
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs outline-none focus:border-blue-700"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setQuestions((prev) => [
                  ...prev,
                  { ...EMPTY_QUESTION, options: ['', '', '', ''] },
                ])
              }
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'नया प्रश्न जोड़ें' : 'Add Question'}</span>
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-900 dark:bg-blue-600 px-6 py-3 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>
                {saving
                  ? lang === 'hi'
                    ? 'सेव हो रहा है...'
                    : 'Saving...'
                  : editingId
                    ? lang === 'hi'
                      ? 'परिवर्तन सेव करें'
                      : 'Update Test'
                    : lang === 'hi'
                      ? 'टेस्ट पब्लिश करें'
                      : 'Publish Test'}
              </span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: JSON IMPORT */}
      {activeTab === 'json' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                {lang === 'hi' ? 'JSON से सीधा टेस्ट अपलोड करें' : 'Bulk JSON Test Upload'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {lang === 'hi'
                  ? 'आपके पुराने Janz Education JSON फॉर्मेट के साथ 100% संगत।'
                  : '100% backward-compatible with your existing Janz Education JSON schema.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setJsonInput(SAMPLE_JSON)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <FileJson className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'सैंपल JSON भरें' : 'Load Sample JSON'}</span>
            </button>
          </div>

          <textarea
            rows={14}
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder="Paste test JSON here..."
            className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs outline-none focus:border-blue-700"
          />

          <button
            type="button"
            disabled={saving || !jsonInput.trim()}
            onClick={handlePublishJSON}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-900 dark:bg-blue-600 px-6 py-3 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'hi' ? 'JSON टेस्ट पब्लिश करें' : 'Publish JSON Test'}</span>
          </button>
        </div>
      )}

      {/* TAB 3: MANAGE TESTS & STUDENT RESULTS */}
      {activeTab === 'manage' && (
        <div className="space-y-8">
          {/* Manage Tests List */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                {lang === 'hi' ? `प्रकाशित टेस्ट (${tests.length})` : `Published Tests (${tests.length})`}
              </h2>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={testSearch}
                  onChange={(e) => setTestSearch(e.target.value)}
                  placeholder={lang === 'hi' ? 'टेस्ट खोजें...' : 'Filter tests...'}
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs outline-none"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[420px] overflow-y-auto">
              {filteredTests.map((t) => (
                <div
                  key={t.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.exam} · {t.subject} · {t.questions?.length || t.totalQuestions || 0} Qs
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                      {t.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleLoadForEdit(t)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'एडिट' : 'Edit'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadTestJSON(t)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>JSON</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(t)}
                      aria-label={`Delete ${t.title}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 dark:border-red-900/60 px-3 py-1.5 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'डिलीट' : 'Delete'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Student Results Table */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                {lang === 'hi' ? 'छात्रों के रिज़ल्ट्स' : 'Student Results'}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="search"
                  value={resultSearch}
                  onChange={(e) => setResultSearch(e.target.value)}
                  placeholder={lang === 'hi' ? 'छात्र या टेस्ट खोजें...' : 'Search student or test...'}
                  className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={loadStudentResults}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'रिफ्रेश' : 'Refresh'}</span>
                </button>
                <button
                  type="button"
                  disabled={filteredResults.length === 0}
                  onClick={handleExportCSV}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-3 py-2 text-xs font-semibold disabled:opacity-40"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download CSV</span>
                </button>
              </div>
            </div>

            {loadingResults ? (
              <p className="text-sm text-slate-500 py-8 text-center">Loading results...</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="py-3 pr-4 font-semibold">Student</th>
                      <th className="py-3 pr-4 font-semibold">Test</th>
                      <th className="py-3 px-4 font-semibold text-right">Score</th>
                      <th className="py-3 px-4 font-semibold text-right">Accuracy</th>
                      <th className="py-3 pl-4 font-semibold text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredResults.slice(0, 100).map((r) => (
                      <tr key={r.id}>
                        <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100">
                          {r.student}
                        </td>
                        <td className="py-3 pr-4 text-slate-600 dark:text-slate-400">
                          {r.testTitle}
                        </td>
                        <td className="py-3 px-4 text-right font-mono-num font-bold text-blue-900 dark:text-blue-400">
                          {r.score}
                        </td>
                        <td className="py-3 px-4 text-right font-mono-num text-emerald-700 dark:text-emerald-400 font-semibold">
                          {r.accuracy}%
                        </td>
                        <td className="py-3 pl-4 text-right font-mono-num text-xs text-slate-500">
                          {r.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
              {lang === 'hi' ? 'टेस्ट डिलीट करें?' : 'Delete Test?'}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {deleteTarget.title}
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold"
              >
                {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={confirmDeleteTest}
                className="rounded-lg bg-red-600 text-white px-4 py-2 text-xs font-semibold hover:bg-red-700"
              >
                {lang === 'hi' ? 'हाँ, डिलीट करें' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
