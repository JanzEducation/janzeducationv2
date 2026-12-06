import React from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { Language } from '../types';

interface StaticPageProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<StaticPageProps> = ({ lang, onNavigate }) => {
  useSEO({
    title: 'About Janz Education – Founded by Mohammad Ayub Janz',
    description:
      'Learn about Janz Education, founded by Mohammad Ayub Janz from Balotra, Rajasthan, offering free mock tests and study materials for RBSE, Lab Assistant, REET, and BSTC.',
    path: '/about.html',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Janz Education',
      url: 'https://janzeducation.online/about.html',
      mainEntity: {
        '@type': 'EducationalOrganization',
        name: 'Janz Education',
        founder: {
          '@type': 'Person',
          name: 'Mohammad Ayub Janz',
          homeLocation: {
            '@type': 'Place',
            name: 'Vadun Nadi Bhata, Balotra, Rajasthan, India',
          },
        },
        email: 'janztales@gmail.com',
      },
    },
  });

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
          {lang === 'hi' ? 'हमारे बारे में' : 'About Janz Education'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
          {lang === 'hi'
            ? 'राजस्थान के छात्रों के लिए निशुल्क व सटीक डिजिटल शिक्षण मंच'
            : 'Empowering Students Across Rajasthan'}
        </h1>
      </header>

      <div className="space-y-6 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        <p>
          {lang === 'hi'
            ? 'Janz Education एक समर्पित ऑनलाइन लर्निंग पोर्टल है जिसे विशेष रूप से राजस्थान बोर्ड और प्रतियोगी परीक्षाओं की तैयारी कर रहे छात्रों के लिए बनाया गया है।'
            : 'Welcome to Janz Education, a dedicated online learning portal designed for students preparing for Rajasthan board and competitive examinations.'}
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {lang === 'hi' ? 'हमारा उद्देश्य (Our Mission)' : 'Our Mission'}
          </h2>
          <p>
            {lang === 'hi'
              ? 'हमारा लक्ष्य स्पष्ट है: हर छात्र तक गुणवत्तापूर्ण, सिलेबस-आधारित और 100% निशुल्क मॉक टेस्ट, टेस्ट सीरीज़ और समय पर सटीक परीक्षा अपडेट्स पहुँचाना — चाहे वह Lab Assistant, RBSE, REET, BSTC, RUHS या MMU Nursing की तैयारी कर रहा हो।'
              : 'Our core objective is to provide high-quality, accessible, and syllabus-oriented free mock tests, detailed test series, and verified exam updates for RBSE, Lab Assistant, REET, BSTC, RUHS, and MMU Nursing.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {lang === 'hi' ? 'संस्थापक (The Founder)' : 'The Founder'}
          </h2>
          <p>
            {lang === 'hi'
              ? 'Janz Education की स्थापना और संचालन Mohammad Ayub Janz द्वारा स्वतंत्र रूप से किया जाता है। Vadun Nadi Bhata (बालोतरा), राजस्थान से एक छात्र व वेब डेवलपर होने के नाते वे प्रतियोगी छात्रों की वास्तविक चुनौतियों को समझते हैं और भरोसेमंद निशुल्क संसाधन उपलब्ध कराने हेतु यह मंच तैयार किया है।'
              : 'Janz Education is independently founded and operated by Mohammad Ayub Janz from Vadun Nadi Bhata (Balotra), Rajasthan. As a student and web developer, he built this portal to bridge the gap between aspirants and reliable, free educational resources.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {lang === 'hi' ? 'हमारा सहयोगी मंच: Janz Tales' : 'Our Sister Platform: Janz Tales'}
          </h2>
          <p>
            {lang === 'hi'
              ? 'नवीनतम शैक्षणिक समाचार, बोर्ड रिज़ल्ट, एडमिट कार्ड और विस्तृत ब्लॉग के लिए हमारे आधिकारिक न्यूज़ पोर्टल पर जाएँ:'
              : 'For the latest educational news, board results, admit cards, and articles, visit our official news portal:'}{' '}
            <a
              href="https://janztales.online"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-blue-900 dark:text-blue-400 hover:underline"
            >
              <span>janztales.online</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </p>
        </section>

        <section className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <a
            href="mailto:janztales@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-blue-900 dark:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>janztales@gmail.com</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('/dashboard.html')}
            className="rounded-lg bg-blue-900 dark:bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800"
          >
            {lang === 'hi' ? 'मॉक टेस्ट शुरू करें' : 'Explore Mock Tests'}
          </button>
        </section>
      </div>
    </article>
  );
};

export const PrivacyPage: React.FC<StaticPageProps> = ({ lang }) => {
  useSEO({
    title: 'Privacy Policy | Janz Education',
    description:
      'Privacy Policy of Janz Education (janzeducation.online). Learn how we protect student account information and test data.',
    path: '/privacy.html',
  });

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs font-semibold text-blue-900 dark:text-blue-400">
          janzeducation.online
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
          {lang === 'hi' ? 'गोपनीयता नीति (Privacy Policy)' : 'Privacy Policy'}
        </h1>
      </header>

      <div className="space-y-6 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        <p>
          Welcome to <strong>Janz Education</strong>. We respect your privacy and are committed to
          protecting your personal data when you use <strong>janzeducation.online</strong>.
        </p>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            1. Information We Collect
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Profile Data:</strong> Your name and email address when you sign in to save
              mock test history and participate in leaderboards.
            </li>
            <li>
              <strong>Test Progress Data:</strong> Your mock test scores, accuracy, and selected
              answers so you can review detailed analysis later.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>To manage your student account and secure login via Firebase Authentication.</li>
            <li>To store and display your personal test series results and analysis.</li>
            <li>To improve educational content and maintain platform security.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            3. Data Security &amp; Zero Third-Party Sharing
          </h2>
          <p>
            We never ask for sensitive financial information and we{' '}
            <strong>do not sell, trade, or rent</strong> your personal information to third-party
            advertisers or marketing agencies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            4. Cookies, Google AdSense &amp; Offline Storage
          </h2>
          <p>
            We use essential browser storage (localStorage and Service Worker caches) to preserve
            guest mock test history, dark/light theme preference, and fast offline loading.
          </p>
          <p>
            We also use <strong>Google AdSense</strong> to display advertisements and keep all mock
            tests free for students. Google and its partners use advertising cookies to serve ads
            based on a user&apos;s prior visits to this website or other websites. Users may opt out
            of personalized advertising by visiting{' '}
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

        <section className="space-y-2 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            5. Contact Us
          </h2>
          <p>
            For any privacy questions or data deletion requests, email us at{' '}
            <a
              href="mailto:janztales@gmail.com"
              className="font-semibold text-blue-900 dark:text-blue-400 hover:underline"
            >
              janztales@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
};
