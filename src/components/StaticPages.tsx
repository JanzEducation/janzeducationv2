import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { Language } from '../types';

interface StaticPageProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  useSEO({
    title: 'About Us | Janz Education',
    description:
      'Learn about Janz Education — an independent online learning and CBT mock test platform for Rajasthan competitive and board examination preparation.',
    path: '/about.html',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Janz Education',
      url: 'https://janzeducation.online/about.html',
      mainEntity: {
        '@type': 'EducationalOrganization',
        name: 'Janz Education',
        url: 'https://janzeducation.online',
        founder: {
          '@type': 'Person',
          name: 'Mohammad Ayub Janz',
        },
      },
    },
  });

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
          About Janz Education
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
          Structured Online Mock Tests &amp; Exam Preparation
        </h1>
      </header>

      <div className="space-y-6 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        <p>
          <strong>Janz Education</strong> is an independent online educational platform built for
          students preparing for Rajasthan board and competitive examinations. We focus on making
          structured, exam-oriented practice accessible from any mobile phone or computer without
          barriers.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            Our Mission
          </h2>
          <p>
            Our mission is to provide accurate, syllabus-aligned mock test series and timely exam
            updates so aspirants can measure their readiness in real exam conditions. Whether you
            are preparing for Rajasthan Lab Assistant, RBSE Board Exams, REET, BSTC, RUHS, or MMU
            B.Sc Nursing, Janz Education organizes every subject into clear, easy-to-navigate
            categories.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            What We Offer
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Category-Wise Mock Tests:</strong> Practice tests organized systematically by
              exam and subject, with an instant free preview test available in every category before
              signing in.
            </li>
            <li>
              <strong>CBT Exam Interface:</strong> Timed computer-based test simulation featuring
              a clickable Question Palette, Mark for Review, and optional negative marking (-0.25
              and -1/3).
            </li>
            <li>
              <strong>Instant Scorecards &amp; Analysis:</strong> Immediate accuracy metrics,
              question-by-question answer review, explanations, and saved attempt history for
              registered students.
            </li>
            <li>
              <strong>Verified Exam Guides:</strong> Syllabus breakdowns, pattern changes, and
              preparation articles tailored to the latest examination structure.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            Founder
          </h2>
          <p>
            Janz Education was founded and is independently maintained by{' '}
            <strong>Mohammad Ayub Janz</strong>, dedicated to helping students across Rajasthan
            prepare effectively for board and competitive examinations through structured, free
            online mock tests and study updates.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            Editorial Independence
          </h2>
          <p>
            Janz Education operates as an independent educational portal and is not affiliated with
            any government examination board or university. Students are always encouraged to verify
            official schedules, admit cards, and final notifications directly on the respective
            official board websites.
          </p>
        </section>

        <section className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs font-semibold text-blue-900 dark:text-blue-400">
            <button
              type="button"
              onClick={() => onNavigate('/privacy.html')}
              className="hover:underline"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/terms.html')}
              className="hover:underline"
            >
              Terms of Service
            </button>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/dashboard.html')}
            className="rounded-lg bg-blue-900 dark:bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800"
          >
            Explore Mock Tests
          </button>
        </section>
      </div>
    </article>
  );
};

export const PrivacyPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  useSEO({
    title: 'Privacy Policy | Janz Education',
    description:
      'Privacy Policy for Janz Education explaining how student account information, mock test history, cookies, and Google AdSense data are handled.',
    path: '/privacy.html',
  });

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
          Janz Education · Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Last updated: January 2026</p>
      </header>

      <div className="space-y-6 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        <p>
          At <strong>Janz Education</strong>, we value your privacy and are committed to
          safeguarding your personal information. This Privacy Policy outlines what data we collect,
          how it is used, and the choices available to you when using our educational platform.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            1. Information We Collect
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Account Information:</strong> When you voluntarily register or sign in, we
              store your display name, email address, and profile identifier through Firebase
              Authentication to unlock full mock tests and synchronize your progress.
            </li>
            <li>
              <strong>Mock Test Activity:</strong> Your submitted test scores, accuracy percentages,
              and selected responses are stored so you can review past performance and participate
              in student rankings.
            </li>
            <li>
              <strong>Device Preferences:</strong> Non-personal settings such as language preference
              and light or dark theme selection are stored locally in your browser.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            2. How We Use Information
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>To authenticate registered students and protect account access.</li>
            <li>To record mock test results and display question-by-question analysis.</li>
            <li>To maintain platform reliability, prevent abuse, and improve study materials.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            3. Data Protection &amp; Confidentiality
          </h2>
          <p>
            Janz Education does <strong>not sell, rent, or trade</strong> student personal
            information to third parties. Access to private user records and administrative tools is
            strictly restricted through server-side authentication and database security rules.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            4. Cookies, Local Storage &amp; Google AdSense
          </h2>
          <p>
            We use browser local storage and service worker caching to deliver fast page loads and
            preserve your display preferences.
          </p>
          <p>
            To keep our mock tests free for students, Janz Education displays advertisements served
            by <strong>Google AdSense</strong>. Google and third-party vendors may use cookies to
            serve ads based on a user&apos;s prior visits to this site or other websites across the
            internet. You may opt out of personalized advertising at any time through{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-900 dark:text-blue-400 hover:underline"
            >
              Google Ads Settings
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            5. Your Rights &amp; Account Control
          </h2>
          <p>
            You may sign out at any time, clear local browser storage from your browser settings, or
            manage your student profile directly inside your account page. We may update this
            Privacy Policy periodically, and any changes will be posted on this page with an updated
            revision date.
          </p>
        </section>

        <section className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4 text-xs font-semibold text-blue-900 dark:text-blue-400">
          <button type="button" onClick={() => onNavigate('/terms.html')} className="hover:underline">
            Terms of Service
          </button>
          <button type="button" onClick={() => onNavigate('/about.html')} className="hover:underline">
            About Janz Education
          </button>
        </section>
      </div>
    </article>
  );
};

export const TermsPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  useSEO({
    title: 'Terms of Service | Janz Education',
    description:
      'Terms of Service governing access to Janz Education online mock tests, student accounts, and educational content.',
    path: '/terms.html',
  });

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
          Janz Education · Legal
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Last updated: January 2026</p>
      </header>

      <div className="space-y-6 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        <p>
          By accessing or using <strong>Janz Education</strong>, you agree to be bound by these
          Terms of Service. If you do not agree with any part of these terms, please discontinue use
          of the platform.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            1. Educational Purpose &amp; Content Accuracy
          </h2>
          <p>
            All mock tests, question banks, syllabus summaries, and study articles published on Janz
            Education are intended solely for educational practice and self-assessment. While we
            strive to keep every question and update accurate, Janz Education is an independent
            study platform and does not represent any official examination authority.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            2. Free Access &amp; Student Accounts
          </h2>
          <p>
            Guest visitors may attempt one designated free preview mock test inside each exam and
            subject category without creating an account. Access to all additional mock tests,
            cloud-saved scorecards, and leaderboard rankings requires signing in with a free student
            account. You are responsible for maintaining the confidentiality of your login
            credentials.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            3. Acceptable Use
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              You agree not to attempt unauthorized access to administrative systems, private user
              records, or underlying databases.
            </li>
            <li>
              Automated scraping, bulk copying, or commercial redistribution of mock test questions
              and explanations without prior permission is prohibited.
            </li>
            <li>
              Any attempt to manipulate scores, disrupt platform availability, or misuse student
              accounts may result in account suspension.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            4. Intellectual Property
          </h2>
          <p>
            The platform design, curated practice sets, explanations, and original articles belong
            to Janz Education. You may use them strictly for personal, non-commercial study.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            5. Advertisements &amp; Third-Party Links
          </h2>
          <p>
            Janz Education displays third-party advertisements (such as Google AdSense) to support
            free educational access and may link to official government or university websites for
            student convenience. We are not responsible for the content or practices of external
            websites.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            6. Limitation of Liability &amp; Modifications
          </h2>
          <p>
            Janz Education is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
            basis without warranties of any kind. We reserve the right to update, modify, or remove
            mock tests, features, or these Terms of Service at any time without prior notice.
          </p>
        </section>

        <section className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4 text-xs font-semibold text-blue-900 dark:text-blue-400">
          <button
            type="button"
            onClick={() => onNavigate('/privacy.html')}
            className="hover:underline"
          >
            Privacy Policy
          </button>
          <button type="button" onClick={() => onNavigate('/about.html')} className="hover:underline">
            About Janz Education
          </button>
        </section>
      </div>
    </article>
  );
};
