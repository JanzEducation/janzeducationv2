import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

interface StaticRouteMeta {
  file: string;
  title: string;
  description: string;
  canonical: string;
  h1?: string;
  keywords?: string;
  robots?: string;
}

const INDEXED_HTML_ROUTES: StaticRouteMeta[] = [
  {
    file: 'dashboard.html',
    title: 'All Free Mock Tests – RPSC 2nd Grade, REET, Lab Assistant, BSTC, RUHS | Janz Education',
    description:
      'Attempt free category-wise and topic-wise online CBT mock tests for RPSC 2nd Grade Teacher (Arts & SST), Rajasthan Lab Assistant, RBSE, REET, BSTC, RUHS, and MMU B.Sc Nursing.',
    canonical: 'https://janzeducation.online/dashboard.html',
    h1: 'कैटेगरी-वार मॉक टेस्ट सीरीज़ 2026 — Janz Education',
  },
  {
    file: 'rpsc-2nd-grade-arts-mock-test.html',
    title: 'RPSC 2nd Grade Arts & SST Free Mock Test 2026 | Janz Education',
    description:
      'Attempt topic-wise RPSC 2nd Grade Teacher (Arts & SST) mock tests for Paper-1 Rajasthan GK, Psychology, History, Geography, Polity, Economics, Sociology & Hindi.',
    canonical: 'https://janzeducation.online/rpsc-2nd-grade-arts-mock-test.html',
    h1: 'RPSC 2nd Grade Teacher (Arts & SST) — विषय-वार व टॉपिक-वार मॉक टेस्ट 2026',
    keywords:
      'RPSC 2nd Grade Mock Test, 2nd Grade Arts SST Online Test, RPSC Senior Teacher Paper 1 GK MCQ, 2nd Grade Hindi Geography History Polity Quiz',
  },
  {
    file: 'reet-mock-test.html',
    title: 'REET 2026 Free Online Mock Test – Level 1 & 2 CDP, SST | Janz Education',
    description:
      'Practice REET 2026 Level 1 & Level 2 free online mock tests for Child Development & Pedagogy (CDP), RTE-2009, NEP-2020, Rajasthan GK, and Social Studies (SST).',
    canonical: 'https://janzeducation.online/reet-mock-test.html',
    h1: 'REET 2026 (Level 1 & Level 2 — Arts / SST) फ्री ऑनलाइन मॉक टेस्ट सीरीज़',
    keywords:
      'REET Mock Test 2026, REET Level 2 SST Quiz, REET CDP Pedagogy MCQ, RTE 2009 NCF 2005 Questions',
  },
  {
    file: 'rajasthan-lab-assistant-mock-test.html',
    title: 'Rajasthan Lab Assistant Mock Test 2026 – 41 Districts GK & Science | Janz Education',
    description:
      'Practice RSMSSB Rajasthan Lab Assistant 2026 mock tests with updated 41 districts Rajasthan GK, Physics, Chemistry, and Biology NCERT 11th-12th MCQs.',
    canonical: 'https://janzeducation.online/rajasthan-lab-assistant-mock-test.html',
    h1: 'राजस्थान लैब असिस्टेंट 2026 — नए 41 जिलों का जीके व साइंस मॉक टेस्ट',
    keywords:
      'Rajasthan Lab Assistant Mock Test 2026, RSMSSB Lab Assistant Science Quiz, Rajasthan 41 Districts GK MCQ',
  },
  {
    file: 'bstc-pre-deled-mock-test.html',
    title: 'BSTC / Pre D.El.Ed 2026 Free Mock Test – Rajasthan GK & Aptitude | Janz Education',
    description:
      'Attempt free Rajasthan BSTC (Pre D.El.Ed) 2026 online mock tests covering Rajasthan GK, Teaching Aptitude (शिक्षण अभिरुचि), and instant analysis.',
    canonical: 'https://janzeducation.online/bstc-pre-deled-mock-test.html',
    h1: 'BSTC / Pre D.El.Ed 2026 — राजस्थान जीके व शिक्षण अभिरुचि मॉक टेस्ट',
    keywords:
      'BSTC Mock Test 2026, Pre D.El.Ed Free Online Test, BSTC Rajasthan GK Questions, BSTC Shikshan Abhiruchi MCQ',
  },
  {
    file: 'ruhs-mmu-bsc-nursing-mock-test.html',
    title: 'RUHS & MMU B.Sc Nursing Entrance Mock Test 2026 (NCERT 12th) | Janz Education',
    description:
      'Practice free RUHS & MMU Jodhpur B.Sc Nursing 2026 entrance mock tests based strictly on NCERT Class 12th Biology, Chemistry, and Physics.',
    canonical: 'https://janzeducation.online/ruhs-mmu-bsc-nursing-mock-test.html',
    h1: 'RUHS व MMU B.Sc Nursing 2026 — NCERT 12th प्रवेश परीक्षा मॉक टेस्ट',
    keywords:
      'RUHS BSc Nursing Mock Test 2026, MMU ET Nursing Practice Test, NCERT 12th Biology Chemistry Nursing MCQ',
  },
  {
    file: 'rbse-12th-mock-test.html',
    title: 'RBSE Class 12th Arts & Science Online MCQ Mock Test 2026 | Janz Education',
    description:
      'Practice chapter-wise NCERT Class 12th History and Political Science objective MCQ mock tests for Rajasthan Board (RBSE) 2026 exams.',
    canonical: 'https://janzeducation.online/rbse-12th-mock-test.html',
    h1: 'RBSE कक्षा 12वीं बोर्ड परीक्षा 2026 — NCERT वस्तुनिष्ठ (MCQ) मॉक टेस्ट',
    keywords:
      'RBSE 12th Mock Test 2026, RBSE 12th Arts History Political Science MCQ, Rajasthan Board Objective Questions Hindi',
  },
  {
    file: 'blog.html',
    title: 'Blog & Updates | Janz Education',
    description:
      'RPSC 2nd Grade, REET, BSTC, राजस्थान लैब असिस्टेंट, RBSE बोर्ड रिज़ल्ट, RUHS व MMU नर्सिंग और अन्य प्रतियोगी परीक्षाओं के ताज़ा अपडेट्स और सिलेबस।',
    canonical: 'https://janzeducation.online/blog.html',
    h1: 'परीक्षा अपडेट्स, सिलेबस और रिज़ल्ट — Janz Education',
  },
  {
    file: 'about.html',
    title: 'About Us | Janz Education',
    description:
      'Learn about Janz Education, founded by Mohammad Ayub Janz — an online mock test and exam preparation platform for Rajasthan competitive and board exam students.',
    canonical: 'https://janzeducation.online/about.html',
    h1: 'About Janz Education',
  },
  {
    file: 'privacy.html',
    title: 'Privacy Policy | Janz Education',
    description:
      'Privacy Policy of Janz Education. Learn how we protect student account information and test data.',
    canonical: 'https://janzeducation.online/privacy.html',
    h1: 'Privacy Policy — Janz Education',
  },
  {
    file: 'terms.html',
    title: 'Terms of Service | Janz Education',
    description:
      'Terms of Service governing access to mock tests, study materials, and student accounts on Janz Education.',
    canonical: 'https://janzeducation.online/terms.html',
    h1: 'Terms of Service — Janz Education',
  },
  {
    file: 'leaderboard.html',
    title: 'Student Leaderboard | Janz Education',
    description:
      'Live Rajasthan mock test rankings based on student scores and accuracy on Janz Education.',
    canonical: 'https://janzeducation.online/leaderboard.html',
    h1: 'Student Leaderboard — Janz Education',
  },
  {
    file: 'profile.html',
    title: 'Student Profile & Test History | Janz Education',
    description: 'View your mock test scores, accuracy, and past analysis on Janz Education.',
    canonical: 'https://janzeducation.online/profile.html',
    robots: 'noindex, nofollow',
  },
  {
    file: 'login.html',
    title: 'Login | Janz Education',
    description: 'Janz Education छात्र पोर्टल में सुरक्षित लॉगिन करें।',
    canonical: 'https://janzeducation.online/login.html',
    robots: 'noindex, nofollow',
  },
  {
    file: 'admin.html',
    title: 'Admin Control | Janz Education',
    description: 'Janz Education Admin Control Panel.',
    canonical: 'https://janzeducation.online/admin.html',
    robots: 'noindex, nofollow',
  },
  {
    file: 'test-player.html',
    title: 'Exam Player | Janz Education',
    description: 'Janz Education CBT Mock Test Player.',
    canonical: 'https://janzeducation.online/test-player.html',
    robots: 'noindex, nofollow',
  },
  {
    file: '2026/05/01/rpsc-2nd-grade-teacher-arts-sst-syllabus-exam-pattern.html',
    title:
      'RPSC 2nd Grade Teacher (Arts & SST) Syllabus & Exam Pattern 2026: Paper-1 व Paper-2 की पूरी जानकारी | Janz Education',
    description:
      'RPSC वरिष्ठ अध्यापक (2nd Grade Teacher Arts / Social Science SST) 2026 का संपूर्ण सिलेबस, परीक्षा पैटर्न, -1/3 नेगेटिव मार्किंग नियम और विषयवार फ्री टॉपिक मॉक टेस्ट।',
    canonical:
      'https://janzeducation.online/2026/05/01/rpsc-2nd-grade-teacher-arts-sst-syllabus-exam-pattern.html',
    h1: 'RPSC 2nd Grade Teacher (Arts & SST) Syllabus & Exam Pattern 2026',
  },
  {
    file: '2026/05/02/reet-2026-syllabus-exam-pattern-level-1-2.html',
    title:
      'REET 2026 Syllabus & Exam Pattern (Level 1 & Level 2): पात्रता, विषय और तैयारी गाइड | Janz Education',
    description:
      'राजस्थान अध्यापक पात्रता परीक्षा (REET 2026) लेवल-1 व लेवल-2 (SST/Arts) का परीक्षा पैटर्न, न्यूनतम पासिंग अंक, CDP व RTE-2009 महत्वपूर्ण टॉपिक्स और फ्री मॉक टेस्ट।',
    canonical:
      'https://janzeducation.online/2026/05/02/reet-2026-syllabus-exam-pattern-level-1-2.html',
    h1: 'REET 2026 Syllabus & Exam Pattern (Level 1 & Level 2)',
  },
  {
    file: '2026/05/03/bstc-pre-deled-2026-syllabus-exam-pattern.html',
    title:
      'BSTC / Pre D.El.Ed 2026 Syllabus & Exam Pattern: 200 प्रश्न, विषयवार अंक और तैयारी रणनीति | Janz Education',
    description:
      'राजस्थान BSTC (Pre D.El.Ed) 2026 प्रवेश परीक्षा का पूरा सिलेबस, 600 अंकों का परीक्षा पैटर्न, बिना नेगेटिव मार्किंग रणनीति और फ्री राजस्थान जीके व शिक्षण अभिरुचि मॉक टेस्ट।',
    canonical:
      'https://janzeducation.online/2026/05/03/bstc-pre-deled-2026-syllabus-exam-pattern.html',
    h1: 'BSTC / Pre D.El.Ed 2026 Syllabus & Exam Pattern',
  },
  {
    file: '2026/04/11/mmu-et-2026-syllabus-and-exam-pattern.html',
    title: 'MMU ET 2026 Syllabus & Exam Pattern: मारवाड़ मेडिकल यूनिवर्सिटी B.Sc Nursing | Janz Education',
    description:
      'MMU ET 2026 (Marwar Medical University, Jodhpur) B.Sc Nursing प्रवेश परीक्षा के ऑनलाइन फॉर्म, सिलेबस और एग्जाम पैटर्न की पूरी जानकारी।',
    canonical: 'https://janzeducation.online/2026/04/11/mmu-et-2026-syllabus-and-exam-pattern.html',
    h1: 'MMU ET 2026 Syllabus & Exam Pattern: मारवाड़ मेडिकल यूनिवर्सिटी B.Sc Nursing',
  },
  {
    file: '2026/03/23/rbse-board-result-class-10-8-5-direct-link.html',
    title: 'RBSE Board Result 2026: कक्षा 10वीं, 8वीं और 5वीं Direct Link | Janz Education',
    description:
      'राजस्थान बोर्ड (RBSE) कक्षा 10वीं, 8वीं और 5वीं का रिजल्ट चेक करने के लिए rajeduboard.rajasthan.gov.in और Shala Darpan डायरेक्ट लिंक्स।',
    canonical: 'https://janzeducation.online/2026/03/23/rbse-board-result-class-10-8-5-direct-link.html',
    h1: 'RBSE Board Result 2026: कक्षा 10वीं, 8वीं और 5वीं Direct Link',
  },
  {
    file: '2026/03/13/rbse-board-result-2026.html',
    title: 'RBSE Result 2026: 10वीं व 12वीं रिजल्ट डेट और 80 में 13 नंबर पासिंग नियम | Janz Education',
    description:
      'राजस्थान बोर्ड 10वीं और 12वीं रिजल्ट 2026 कॉपी चेकिंग और थ्योरी में 80 में से 13 नंबर पासिंग नियम की पूरी जानकारी।',
    canonical: 'https://janzeducation.online/2026/03/13/rbse-board-result-2026.html',
    h1: 'RBSE Result 2026: 10वीं व 12वीं रिजल्ट डेट और 80 में 13 नंबर पासिंग नियम',
  },
  {
    file: '2026/03/12/rbse-10th-result-2026-direct-link.html',
    title: 'RBSE 10th Result 2026: राजस्थान बोर्ड 10वीं का रिजल्ट और ऑफिशियल लिंक | Janz Education',
    description:
      'RBSE Rajasthan Board 10th Result 2026 कैसे चेक करें और डिवीजन/ग्रेडिंग सिस्टम की पूरी जानकारी।',
    canonical: 'https://janzeducation.online/2026/03/12/rbse-10th-result-2026-direct-link.html',
    h1: 'RBSE 10th Result 2026: राजस्थान बोर्ड 10वीं का रिजल्ट और ऑफिशियल लिंक',
  },
  {
    file: '2026/03/11/ruhs-paramedical-nursing-syllabus.html',
    title: 'RUHS Paramedical 2026 & B.Sc Nursing 2026: 12वीं का PCB सिलेबस और फ्री मॉक टेस्ट | Janz Education',
    description:
      'RUHS Paramedical और B.Sc Nursing 2026 की परीक्षा तिथि, हिंदी में 12वीं PCB सिलेबस, एग्जाम पैटर्न और फ्री मॉक टेस्ट।',
    canonical: 'https://janzeducation.online/2026/03/11/ruhs-paramedical-nursing-syllabus.html',
    h1: 'RUHS Paramedical 2026 & B.Sc Nursing 2026: 12वीं का PCB सिलेबस',
  },
  {
    file: '2026/03/10/first-update.html',
    title: 'राजस्थान लैब असिस्टेंट 2026: क्या 41 जिलों के अनुसार आएगा पेपर? | Janz Education',
    description:
      'जानें राजस्थान के नए 41 जिलों के अनुसार भूगोल और कला-संस्कृति में क्या बदलाव हुए हैं और तैयारी कैसे करें।',
    canonical: 'https://janzeducation.online/2026/03/10/first-update.html',
    h1: 'राजस्थान लैब असिस्टेंट 2026: क्या 41 जिलों के अनुसार आएगा पेपर?',
  },
];

function escapeHtmlAttr(val: string): string {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildStaticRootMarkup(meta: StaticRouteMeta): string {
  const heading = escapeHtmlAttr(meta.h1 || meta.title);
  const desc = escapeHtmlAttr(meta.description);
  return `<div id="root">
      <main style="max-width:960px;margin:0 auto;padding:32px 16px;font-family:system-ui,sans-serif">
        <h1>${heading}</h1>
        <p>${desc}</p>
        <nav aria-label="Janz Education Navigation">
          <ul>
            <li><a href="/">Home — Janz Education</a></li>
            <li><a href="/dashboard.html">All Free Mock Tests</a></li>
            <li><a href="/rpsc-2nd-grade-arts-mock-test.html">RPSC 2nd Grade Teacher (Arts &amp; SST) Mock Tests</a></li>
            <li><a href="/reet-mock-test.html">REET 2026 Mock Tests</a></li>
            <li><a href="/rajasthan-lab-assistant-mock-test.html">Rajasthan Lab Assistant Mock Tests</a></li>
            <li><a href="/bstc-pre-deled-mock-test.html">BSTC / Pre D.El.Ed Mock Tests</a></li>
            <li><a href="/ruhs-mmu-bsc-nursing-mock-test.html">RUHS &amp; MMU B.Sc Nursing Mock Tests</a></li>
            <li><a href="/rbse-12th-mock-test.html">RBSE Class 12th Mock Tests</a></li>
            <li><a href="/blog.html">Syllabus &amp; Exam Updates</a></li>
          </ul>
        </nav>
      </main>
    </div>`;
}

function customizeHtmlForRoute(baseHtml: string, meta: StaticRouteMeta): string {
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeCanon = escapeHtmlAttr(meta.canonical);
  let out = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${safeCanon}" />`
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${safeCanon}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(/<div id="root">[\s\S]*?<\/div>/, buildStaticRootMarkup(meta));

  if (meta.keywords) {
    out = out.replace(
      /<meta\s+name="keywords"[\s\S]*?\/>/,
      `<meta name="keywords" content="${escapeHtmlAttr(meta.keywords)}" />`
    );
  }

  if (meta.robots) {
    out = out.replace(
      /<meta\s+name="robots"[\s\S]*?\/>/,
      `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`
    );
  }
  return out;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'robots.txt',
          'sitemap.xml',
          'CNAME',
          'ads.txt',
        ],
        manifest: {
          id: '/',
          name: 'Janz Education – Rajasthan Mock Tests & Updates',
          short_name: 'JanzEdu',
          description:
            'Free mock tests, syllabus, and exam updates for Rajasthan Lab Assistant, RBSE, REET, BSTC, RUHS, and MMU Nursing.',
          theme_color: '#1e3a8a',
          background_color: '#f8fafc',
          display: 'standalone',
          orientation: 'portrait-primary',
          start_url: '/',
          scope: '/',
          lang: 'hi-IN',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
          globIgnores: ['**/assets/aistudio/**'],
          navigateFallback: '/index.html',
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Generates real HTTP 200 static HTML entry files for every Google-indexed URL
      // plus 404.html SPA fallback for GitHub Pages.
      {
        name: 'generate-seo-html-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) return;
          const baseHtml = fs.readFileSync(indexPath, 'utf-8');

          // Remove any temporary uploaded reference attachments from production dist
          const attachedDir = path.join(distDir, 'assets', 'aistudio');
          if (fs.existsSync(attachedDir)) {
            fs.rmSync(attachedDir, {recursive: true, force: true});
          }

          // Generate 404.html for GitHub Pages SPA fallback
          fs.writeFileSync(path.join(distDir, '404.html'), baseHtml);

          // Generate dedicated SEO HTML files for every pre-indexed route
          for (const route of INDEXED_HTML_ROUTES) {
            const outPath = path.join(distDir, route.file);
            fs.mkdirSync(path.dirname(outPath), {recursive: true});
            fs.writeFileSync(outPath, customizeHtmlForRoute(baseHtml, route));
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
