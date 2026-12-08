import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Search, Share2 } from 'lucide-react';
import { BLOG_POSTS } from '../data/posts';
import { EXAM_LANDING_BY_NAME } from '../data/examLandingPages';
import { useSEO } from '../hooks/useSEO';
import { Language } from '../types';

interface BlogUpdatesProps {
  slug?: string;
  lang: Language;
  onNavigate: (path: string) => void;
  onNotify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const BlogUpdates: React.FC<BlogUpdatesProps> = ({
  slug,
  lang,
  onNavigate,
  onNotify,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const activePost = useMemo(
    () => (slug ? BLOG_POSTS.find((p) => p.slug === slug) || null : null),
    [slug]
  );

  const categories = useMemo(
    () => Array.from(new Set(BLOG_POSTS.map((p) => p.category))),
    []
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      if (selectedCategory !== 'ALL' && p.category !== selectedCategory) return false;
      if (q) {
        const hay = `${p.title} ${p.description} ${p.tags.join(' ')} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  // Dynamic SEO + BlogPosting & BreadcrumbList JSON-LD
  useSEO(
    activePost
      ? {
          title: `${activePost.title} | Janz Education`,
          description: activePost.description,
          keywords: activePost.keywords,
          path: activePost.urlPath,
          ogType: 'article',
          ogImage: activePost.coverImage,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BlogPosting',
                headline: activePost.title,
                description: activePost.description,
                image: `https://janzeducation.online${activePost.coverImage}`,
                datePublished: activePost.date,
                dateModified: activePost.date,
                inLanguage: 'hi-IN',
                keywords: activePost.keywords,
                mainEntityOfPage: {
                  '@type': 'WebPage',
                  '@id': `https://janzeducation.online${activePost.urlPath}`,
                },
                author: {
                  '@type': 'Person',
                  name: activePost.author,
                },
                publisher: {
                  '@type': 'EducationalOrganization',
                  name: 'Janz Education',
                  url: 'https://janzeducation.online',
                },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://janzeducation.online/' },
                  { '@type': 'ListItem', position: 2, name: 'Blog & Updates', item: 'https://janzeducation.online/blog.html' },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: activePost.title,
                    item: `https://janzeducation.online${activePost.urlPath}`,
                  },
                ],
              },
            ],
          },
        }
      : {
          title: 'Blog & Updates | Janz Education',
          description:
            'Latest verified Rajasthan exam notifications, RBSE 10th/12th results, RUHS & MMU B.Sc Nursing syllabus, and Lab Assistant 41-district updates.',
          path: '/blog.html',
          keywords:
            'Rajasthan Exam Updates 2026, RBSE Result 2026, RUHS Syllabus, MMU ET 2026, Lab Assistant 41 Districts',
        }
  );

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share && activePost) {
        await navigator.share({ title: activePost.title, url: shareUrl });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        onNotify(lang === 'hi' ? 'लेख का लिंक कॉपी हो गया!' : 'Article link copied!', 'success');
      }
    } catch {
      // User dismissed native share dialog
    }
  };

  /* ===================== SINGLE ARTICLE VIEW ===================== */
  if (slug) {
    if (!activePost) {
      return (
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
            {lang === 'hi' ? 'लेख नहीं मिला' : 'Article not found'}
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('/blog.html')}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-900 text-white px-5 py-2.5 text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'hi' ? 'सभी अपडेट्स देखें' : 'Back to Updates'}</span>
          </button>
        </div>
      );
    }

    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="hover:text-blue-900 dark:hover:text-blue-400"
          >
            {lang === 'hi' ? 'होम' : 'Home'}
          </button>
          <span className="mx-2">/</span>
          <button
            type="button"
            onClick={() => onNavigate('/blog.html')}
            className="hover:text-blue-900 dark:hover:text-blue-400"
          >
            {lang === 'hi' ? 'अपडेट्स' : 'Updates'}
          </button>
          <span className="mx-2">/</span>
          <span className="text-slate-800 dark:text-slate-200">{activePost.category}</span>
        </nav>

        <header className="space-y-4 pb-8 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {activePost.category} · {activePost.displayDate} · {activePost.readTime} ·{' '}
            {lang === 'hi' ? 'लेखक:' : 'By'} {activePost.author}
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white leading-tight">
            {activePost.title}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {activePost.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {activePost.tags.join(' · ')}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `${activePost.title}\n\nपूरी जानकारी और फ्री मॉक टेस्ट पढ़ें:\nhttps://janzeducation.online${activePost.urlPath}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'WhatsApp पर शेयर करें' : 'Share on WhatsApp'}</span>
              </a>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'लिंक कॉपी करें' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Cover Media */}
        <div className="my-8 aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
          <img
            src={activePost.coverImage}
            alt={activePost.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Table of Contents */}
        {activePost.sections.length > 1 && (
          <div className="mb-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
              {lang === 'hi' ? 'इस लेख में शामिल मुख्य बिंदु' : 'In this article'}
            </p>
            <ol className="space-y-1.5 text-sm text-blue-900 dark:text-blue-400 list-decimal pl-5">
              {activePost.sections.map((sec, idx) => (
                <li key={idx}>
                  <a href={`#sec-${idx}`} className="hover:underline">
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Article Body Sections */}
        <div className="space-y-10">
          {activePost.sections.map((sec, idx) => (
            <React.Fragment key={idx}>
              <section id={`sec-${idx}`} className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                {sec.heading}
              </h2>

              {sec.paragraphs?.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  {para}
                </p>
              ))}

              {sec.callout && (
                <div className="rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/70 dark:bg-blue-950/40 p-5 text-sm text-blue-950 dark:text-blue-200 leading-relaxed">
                  {sec.callout}
                </div>
              )}

              {sec.bullets && (
                <ul className="space-y-2.5 pl-5 list-disc text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
                      <tr>
                        {sec.table.headers.map((h, hIdx) => (
                          <th
                            key={hIdx}
                            className="px-4 py-3 font-semibold text-slate-900 dark:text-white"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="px-4 py-3 text-slate-700 dark:text-slate-300"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.links && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {sec.links.map((lk, lIdx) => (
                    <a
                      key={lIdx}
                      href={lk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-900 dark:bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 dark:hover:bg-blue-500 transition-colors"
                    >
                      <span>{lk.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
              </section>
            </React.Fragment>
          ))}
        </div>

        {/* Practice CTA */}
        {(() => {
          const matchedExam = activePost.relatedExam
            ? EXAM_LANDING_BY_NAME.get(activePost.relatedExam.toLowerCase())
            : undefined;
          const targetHref = matchedExam ? matchedExam.slugPath : '/dashboard.html';
          return (
            <div className="mt-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  {matchedExam
                    ? lang === 'hi'
                      ? `${matchedExam.shortLabelHi} के निशुल्क टॉपिक-वार मॉक टेस्ट हल करें`
                      : `Practice Free ${matchedExam.shortLabelEn} Mock Tests`
                    : lang === 'hi'
                      ? 'इस परीक्षा के निशुल्क मॉक टेस्ट हल करें'
                      : 'Practice Free Mock Tests for This Exam'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {lang === 'hi'
                    ? 'लाइव टाइमर, Question Palette और तुरंत एनालिसिस के साथ अपनी तैयारी जांचें।'
                    : 'Test your readiness with CBT timers, negative marking, and instant score analysis.'}
                </p>
              </div>
              <a
                href={targetHref}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(targetHref);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-900 dark:bg-blue-600 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                <span>{lang === 'hi' ? 'मॉक टेस्ट खोलें' : 'Explore Mock Tests'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          );
        })()}
      </article>
    );
  }

  /* ===================== UPDATES INDEX VIEW ===================== */
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            {lang === 'hi' ? 'परीक्षा अपडेट्स, सिलेबस और रिज़ल्ट' : 'Exam Updates, Syllabus & Results'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            {lang === 'hi'
              ? 'राजस्थान बोर्ड, लैब असिस्टेंट, RUHS व MMU नर्सिंग की प्रमाणित जानकारी।'
              : 'Verified guides on RBSE results, Lab Assistant 41-district updates, RUHS, and MMU Nursing.'}
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'hi' ? 'लेख या परीक्षा खोजें...' : 'Search articles...'}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-blue-700"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-fit">
        <button
          type="button"
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            selectedCategory === 'ALL'
              ? 'bg-white dark:bg-slate-800 text-blue-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          {lang === 'hi' ? 'सभी अपडेट्स' : 'All Updates'} ({BLOG_POSTS.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-white dark:bg-slate-800 text-blue-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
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
                <h2 className="mt-2 font-display text-base font-bold text-slate-950 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {post.description}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-blue-900 dark:text-blue-400">
                {lang === 'hi' ? 'पूरा लेख पढ़ें →' : 'Read full article →'}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
