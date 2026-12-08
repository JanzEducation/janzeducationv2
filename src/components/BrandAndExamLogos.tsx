import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Custom institutional crest emblem for Janz Education:
 * Deep Academic Navy shield + crisp open study book + saffron gold rising flame/nib.
 */
export const JanzLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  const dim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dim} shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="janz-shield-bg" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="janz-gold" x1="18" y1="7" x2="30" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Academic Shield Crest */}
      <path
        d="M24 3L41 9.5V22.5C41 33.4 33.8 41.4 24 45C14.2 41.4 7 33.4 7 22.5V9.5L24 3Z"
        fill="url(#janz-shield-bg)"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />

      {/* Inner Hairline Crest */}
      <path
        d="M24 6.4L37.8 11.6V22.3C37.8 31.3 31.8 38.1 24 41.2C16.2 38.1 10.2 31.3 10.2 22.3V11.6L24 6.4Z"
        stroke="#FFFFFF"
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      {/* Rising Knowledge Quill / Torch Spark */}
      <path
        d="M24 10.5L27.4 16.4L24 20.5L20.6 16.4L24 10.5Z"
        fill="url(#janz-gold)"
      />
      <circle cx="24" cy="15.8" r="1.4" fill="#FEF3C7" />

      {/* Open Book Pages */}
      <path
        d="M14.5 23.2C17.8 22.2 21.4 23.1 23.4 25.1V34.6C21.3 32.9 17.8 32.2 14.5 33.1V23.2Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <path
        d="M33.5 23.2C30.2 22.2 26.6 23.1 24.6 25.1V34.6C26.7 32.9 30.2 32.2 33.5 33.1V23.2Z"
        fill="#E2E8F0"
      />

      {/* Spine & Subtle Book Lines */}
      <path d="M24 24.8V35.2" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M16.8 26.3H21.2" stroke="#1E3A8A" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.5" />
      <path d="M16.8 29.2H21.2" stroke="#1E3A8A" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.5" />
      <path d="M26.8 26.3H31.2" stroke="#1E3A8A" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.5" />
      <path d="M26.8 29.2H31.2" stroke="#1E3A8A" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.5" />
    </svg>
  );
};

interface ExamLogoProps {
  examName: string;
  className?: string;
}

/**
 * Tailored exam-specific vector emblem for each exam category card.
 * Matches real Rajasthan exam identity (2nd Grade, Lab Assistant, REET, Nursing, BSTC, RBSE, etc.).
 */
export const ExamLogo: React.FC<ExamLogoProps> = ({ examName, className = '' }) => {
  const key = examName.toLowerCase();

  // 1. RPSC 2nd Grade Teacher (Senior Teacher / Arts / SST)
  if (key.includes('2nd grade') || key.includes('second grade') || key.includes('rpsc') || key.includes('grade')) {
    return (
      <div
        className={`w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/70 flex items-center justify-center shrink-0 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          {/* Heritage Pillar / Academic Crest */}
          <path d="M20 5L32 10.5V13.5H8V10.5L20 5Z" fill="#312E81" />
          <path d="M12 15.5V27.5M17.3 15.5V27.5M22.7 15.5V27.5M28 15.5V27.5" stroke="#4338CA" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="8" y="28.5" width="24" height="3.2" rx="1.2" fill="#312E81" />
          <circle cx="20" cy="10" r="2.1" fill="#F59E0B" />
          <path d="M14 34.5H26" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // 2. Lab Assistant (Science Flask + Atom)
  if (key.includes('lab') || key.includes('science')) {
    return (
      <div
        className={`w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/70 flex items-center justify-center shrink-0 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          <path
            d="M16 7H24M17.5 7V15.5L10.6 28.4C9.7 30.1 10.9 32.2 12.9 32.2H27.1C29.1 32.2 30.3 30.1 29.4 28.4L22.5 15.5V7"
            stroke="#047857"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.5 24.5H26.5L28.6 28.5C29.1 29.5 28.4 30.8 27.2 30.8H12.8C11.6 30.8 10.9 29.5 11.4 28.5L13.5 24.5Z"
            fill="#10B981"
            fillOpacity="0.35"
          />
          <circle cx="18" cy="27.5" r="1.4" fill="#059669" />
          <circle cx="22.8" cy="26.5" r="1.1" fill="#059669" />
          <circle cx="20.5" cy="21" r="1.2" fill="#10B981" />
        </svg>
      </div>
    );
  }

  // 3. RUHS / MMU B.Sc Nursing (Medical Shield + Cross)
  if (key.includes('nursing') || key.includes('ruhs') || key.includes('mmu') || key.includes('medical')) {
    return (
      <div
        className={`w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200/80 dark:border-rose-800/70 flex items-center justify-center shrink-0 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          <path
            d="M20 5L32 9.5V19.5C32 27.1 26.9 32.8 20 35.5C13.1 32.8 8 27.1 8 19.5V9.5L20 5Z"
            fill="#FFE4E6"
            stroke="#BE123C"
            strokeWidth="2"
          />
          <rect x="17.8" y="13" width="4.4" height="14" rx="1.2" fill="#E11D48" />
          <rect x="13" y="17.8" width="14" height="4.4" rx="1.2" fill="#E11D48" />
        </svg>
      </div>
    );
  }

  // 4. REET (Graduation Cap & Open Book)
  if (key.includes('reet') || key.includes('tet') || key.includes('teacher')) {
    return (
      <div
        className={`w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-800/70 flex items-center justify-center shrink-0 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          <path d="M20 7L34 14L20 21L6 14L20 7Z" fill="#B45309" />
          <path
            d="M12 18V25.5C12 28 15.6 30.2 20 30.2C24.4 30.2 28 28 28 25.5V18"
            stroke="#92400E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M32 15.5V25.5" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="27" r="1.8" fill="#F59E0B" />
        </svg>
      </div>
    );
  }

  // 5. BSTC / Pre D.El.Ed (Classroom Board & Quill)
  if (key.includes('bstc') || key.includes('d.el.ed') || key.includes('ptet')) {
    return (
      <div
        className={`w-12 h-12 rounded-xl bg-violet-50 dark:bg-violet-950/60 border border-violet-200/80 dark:border-violet-800/70 flex items-center justify-center shrink-0 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          <rect x="6" y="8" width="28" height="19" rx="2.5" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.1" />
          <path d="M12 15H22M12 20H18" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
          <path d="M25.5 21.5L29.5 13.5L31.5 14.5L27.5 22.5L25 23.2L25.5 21.5Z" fill="#F59E0B" />
          <path d="M15 27L12 33M25 27L28 33M20 27V32" stroke="#5B21B6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  // 6. RBSE Board Exams (Scroll & Medal)
  if (key.includes('rbse') || key.includes('board') || key.includes('12th') || key.includes('10th')) {
    return (
      <div
        className={`w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-800/70 flex items-center justify-center shrink-0 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          <rect x="9" y="7" width="22" height="26" rx="3" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
          <path d="M14 14H26M14 19H26M14 24H21" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <circle cx="26.5" cy="26.5" r="4.8" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M24.8 26.6L26 27.8L28.4 25.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  // 7. Default Rajasthan Competitive Exam Crest
  return (
    <div
      className={`w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/70 flex items-center justify-center shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path
          d="M20 5L32 9.5V19.5C32 27.1 26.9 32.8 20 35.5C13.1 32.8 8 27.1 8 19.5V9.5L20 5Z"
          fill="#DBEAFE"
          stroke="#1E40AF"
          strokeWidth="2"
        />
        <path d="M15 20L18.5 23.5L26 16" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

interface SubjectLogoProps {
  subjectName: string;
}

/**
 * Clean subject-specific emblem for Level 2 Subject Category cards.
 */
export const SubjectLogo: React.FC<SubjectLogoProps> = ({ subjectName }) => {
  const key = subjectName.toLowerCase();

  if (key.includes('history') || key.includes('इतिहास')) {
    return (
      <span className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60 flex items-center justify-center shrink-0" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" />
        </svg>
      </span>
    );
  }

  if (key.includes('geography') || key.includes('भूगोल')) {
    return (
      <span className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/60 flex items-center justify-center shrink-0" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
        </svg>
      </span>
    );
  }

  if (key.includes('polity') || key.includes('political') || key.includes('राजनीति') || key.includes('संविधान')) {
    return (
      <span className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/60 flex items-center justify-center shrink-0" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3L4 7v2h16V7l-8-4zM6 11v7M10 11v7M14 11v7M18 11v7M3 21h18" />
        </svg>
      </span>
    );
  }

  if (key.includes('economics') || key.includes('sociology') || key.includes('अर्थशास्त्र') || key.includes('समाजशास्त्र')) {
    return (
      <span className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60 flex items-center justify-center shrink-0" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19h16M7 15v-4M12 15V8M17 15v-6" />
        </svg>
      </span>
    );
  }

  if (key.includes('hindi') || key.includes('हिंदी') || key.includes('साहित्य')) {
    return (
      <span className="w-9 h-9 rounded-lg bg-orange-50 dark:bg-orange-950/50 text-orange-800 dark:text-orange-300 border border-orange-200/70 dark:border-orange-800/60 flex items-center justify-center shrink-0" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M9 7h7M9 11h5" />
        </svg>
      </span>
    );
  }

  if (key.includes('psychology') || key.includes('cdp') || key.includes('मनोविज्ञान') || key.includes('बाल विकास')) {
    return (
      <span className="w-9 h-9 rounded-lg bg-purple-50 dark:bg-purple-950/50 text-purple-800 dark:text-purple-300 border border-purple-200/70 dark:border-purple-800/60 flex items-center justify-center shrink-0" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        </svg>
      </span>
    );
  }

  if (key.includes('biology') || key.includes('chemistry') || key.includes('physics') || key.includes('science')) {
    return (
      <span className="w-9 h-9 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 text-cyan-800 dark:text-cyan-300 border border-cyan-200/70 dark:border-cyan-800/60 flex items-center justify-center shrink-0" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.31L4.72 19a2 2 0 0 0 1.72 3h11.12a2 2 0 0 0 1.72-3L14 9.31V2M8.5 2h7M7 16h10" />
        </svg>
      </span>
    );
  }

  // Default: Rajasthan GK / General Subject
  return (
    <span className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/60 flex items-center justify-center shrink-0" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    </span>
  );
};
