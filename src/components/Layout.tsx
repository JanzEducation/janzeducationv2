import React, { useState } from 'react';
import { Menu, Moon, Sun, WifiOff, X, Languages } from 'lucide-react';
import { Language, UserProfile } from '../types';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import { PWAInstallButton } from './PWAInstallButton';
import { JanzLogo } from './BrandAndExamLogos';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  user: UserProfile | null;
  lang: Language;
  onToggleLang: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  hideChrome?: boolean;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentPath,
  onNavigate,
  user,
  lang,
  onToggleLang,
  darkMode,
  onToggleDarkMode,
  hideChrome = false,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isOnline = useOnlineStatus();
  const isAdmin = user?.role === 'admin';

  const navItems = [
    { path: '/dashboard.html', label: lang === 'hi' ? 'मॉक टेस्ट' : 'Mock Tests' },
    { path: '/blog.html', label: lang === 'hi' ? 'अपडेट्स' : 'Updates' },
    { path: '/leaderboard.html', label: lang === 'hi' ? 'लीडरबोर्ड' : 'Leaderboard' },
    { path: '/about.html', label: lang === 'hi' ? 'परिचय' : 'About' },
    ...(isAdmin ? [{ path: '/admin.html', label: lang === 'hi' ? 'एडमिन' : 'Admin' }] : []),
  ];

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  if (hideChrome) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        {children}
        {!isOnline && (
          <div
            role="status"
            className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
          >
            <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lang === 'hi'
                ? 'ऑफलाइन मोड — कैश्ड डेटा उपयोग हो रहा है'
                : 'Offline Mode — Using cached data'}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-blue-950 dark:text-white whitespace-nowrap shrink-0"
          >
            <JanzLogo size="sm" />
            <span>Janz Education</span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {navItems.map((item) => {
              const active =
                currentPath === item.path ||
                (item.path !== '/' && currentPath.startsWith(item.path + '/'));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-blue-900 dark:text-blue-400 font-semibold border-b-2 border-blue-900 dark:border-blue-400'
                      : 'hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={user ? '/profile.html' : '/login.html'}
              onClick={(e) => handleLinkClick(e, user ? '/profile.html' : '/login.html')}
              className="inline-flex items-center justify-center rounded-lg bg-blue-900 dark:bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {user
                ? lang === 'hi'
                  ? 'मेरी प्रोफाइल'
                  : 'My Profile'
                : lang === 'hi'
                  ? 'लॉगिन करें'
                  : 'Sign In'}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-2">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
                  currentPath === '/'
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 font-semibold'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {lang === 'hi' ? 'होम' : 'Home'}
              </a>
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
                    currentPath === item.path
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'English' : 'हिन्दी'}</span>
              </button>
              <button
                type="button"
                onClick={onToggleDarkMode}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{darkMode ? 'Light' : 'Dark'}</span>
              </button>
              <PWAInstallButton lang={lang} />
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Clean Institutional Footer (No personal emails, cities, extra brands, or sitemap/robots clutter) */}
      <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200 dark:border-slate-800">
            <div className="md:col-span-5 space-y-3">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold text-blue-950 dark:text-white"
              >
                <JanzLogo size="sm" />
                <span>Janz Education</span>
              </a>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
                {lang === 'hi'
                  ? 'राजस्थान प्रतियोगी और बोर्ड परीक्षाओं के लिए ऑनलाइन मॉक टेस्ट सीरीज़, प्रैक्टिस पेपर और प्रमाणित परीक्षा अपडेट्स।'
                  : 'Online mock test series, structured practice sets, and verified exam updates for Rajasthan competitive and board examinations.'}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'Switch to English' : 'हिन्दी में देखें'}</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  aria-label="Toggle color theme"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  {darkMode ? (
                    <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
                <PWAInstallButton lang={lang} />
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="text-xs font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
                {lang === 'hi' ? 'अध्ययन पोर्टल' : 'Study Portal'}
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a
                    href="/dashboard.html"
                    onClick={(e) => handleLinkClick(e, '/dashboard.html')}
                    className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors"
                  >
                    {lang === 'hi' ? 'सभी मॉक टेस्ट' : 'Mock Tests'}
                  </a>
                </li>
                <li>
                  <a
                    href="/blog.html"
                    onClick={(e) => handleLinkClick(e, '/blog.html')}
                    className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors"
                  >
                    {lang === 'hi' ? 'परीक्षा अपडेट्स' : 'Exam Updates'}
                  </a>
                </li>
                <li>
                  <a
                    href="/leaderboard.html"
                    onClick={(e) => handleLinkClick(e, '/leaderboard.html')}
                    className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors"
                  >
                    {lang === 'hi' ? 'लीडरबोर्ड' : 'Leaderboard'}
                  </a>
                </li>
                <li>
                  <a
                    href="/profile.html"
                    onClick={(e) => handleLinkClick(e, '/profile.html')}
                    className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors"
                  >
                    {lang === 'hi' ? 'मेरी प्रोफाइल' : 'My Profile'}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h2 className="text-xs font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
                {lang === 'hi' ? 'जानकारी व नियम' : 'Information & Policies'}
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a
                    href="/about.html"
                    onClick={(e) => handleLinkClick(e, '/about.html')}
                    className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy.html"
                    onClick={(e) => handleLinkClick(e, '/privacy.html')}
                    className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms.html"
                    onClick={(e) => handleLinkClick(e, '/terms.html')}
                    className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 text-xs text-slate-500 dark:text-slate-400">
            <p>© {new Date().getFullYear()} Janz Education. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {!isOnline && (
        <div
          role="status"
          className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
        >
          <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {lang === 'hi'
              ? 'ऑफलाइन मोड — कैश्ड डेटा उपयोग हो रहा है'
              : 'Offline Mode — Using cached data'}
          </span>
        </div>
      )}
    </div>
  );
};
