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
  robots?: string;
}

const INDEXED_HTML_ROUTES: StaticRouteMeta[] = [
  {
    file: 'dashboard.html',
    title: 'Janz Education | Free Mock Tests & Study Materials',
    description:
      'Attempt free online mock tests for Rajasthan Lab Assistant, RBSE, REET, BSTC, RUHS, and MMU B.Sc Nursing with live timers and instant analysis.',
    canonical: 'https://janzeducation.online/dashboard.html',
  },
  {
    file: 'blog.html',
    title: 'Blog & Updates | Janz Education',
    description:
      'राजस्थान लैब असिस्टेंट, RBSE बोर्ड रिज़ल्ट, RUHS व MMU नर्सिंग और अन्य प्रतियोगी परीक्षाओं के ताज़ा अपडेट्स और सिलेबस।',
    canonical: 'https://janzeducation.online/blog.html',
  },
  {
    file: 'about.html',
    title: 'About Us | Janz Education',
    description:
      'Learn about Janz Education, an online mock test and exam preparation platform for Rajasthan competitive and board exam students.',
    canonical: 'https://janzeducation.online/about.html',
  },
  {
    file: 'privacy.html',
    title: 'Privacy Policy | Janz Education',
    description:
      'Privacy Policy of Janz Education. Learn how we protect student account information and test data.',
    canonical: 'https://janzeducation.online/privacy.html',
  },
  {
    file: 'terms.html',
    title: 'Terms of Service | Janz Education',
    description:
      'Terms of Service governing access to mock tests, study materials, and student accounts on Janz Education.',
    canonical: 'https://janzeducation.online/terms.html',
  },
  {
    file: 'leaderboard.html',
    title: 'Student Leaderboard | Janz Education',
    description:
      'Live Rajasthan mock test rankings based on student scores and accuracy on Janz Education.',
    canonical: 'https://janzeducation.online/leaderboard.html',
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
    file: '2026/04/11/mmu-et-2026-syllabus-and-exam-pattern.html',
    title: 'MMU ET 2026 Syllabus & Exam Pattern: मारवाड़ मेडिकल यूनिवर्सिटी B.Sc Nursing | Janz Education',
    description:
      'MMU ET 2026 (Marwar Medical University, Jodhpur) B.Sc Nursing प्रवेश परीक्षा के ऑनलाइन फॉर्म, सिलेबस और एग्जाम पैटर्न की पूरी जानकारी।',
    canonical: 'https://janzeducation.online/2026/04/11/mmu-et-2026-syllabus-and-exam-pattern.html',
  },
  {
    file: '2026/03/23/rbse-board-result-class-10-8-5-direct-link.html',
    title: 'RBSE Board Result 2026: कक्षा 10वीं, 8वीं और 5वीं Direct Link | Janz Education',
    description:
      'राजस्थान बोर्ड (RBSE) कक्षा 10वीं, 8वीं और 5वीं का रिजल्ट चेक करने के लिए rajeduboard.rajasthan.gov.in और Shala Darpan डायरेक्ट लिंक्स।',
    canonical: 'https://janzeducation.online/2026/03/23/rbse-board-result-class-10-8-5-direct-link.html',
  },
  {
    file: '2026/03/13/rbse-board-result-2026.html',
    title: 'RBSE Result 2026: 10वीं व 12वीं रिजल्ट डेट और 80 में 13 नंबर पासिंग नियम | Janz Education',
    description:
      'राजस्थान बोर्ड 10वीं और 12वीं रिजल्ट 2026 कॉपी चेकिंग और थ्योरी में 80 में से 13 नंबर पासिंग नियम की पूरी जानकारी।',
    canonical: 'https://janzeducation.online/2026/03/13/rbse-board-result-2026.html',
  },
  {
    file: '2026/03/12/rbse-10th-result-2026-direct-link.html',
    title: 'RBSE 10th Result 2026: राजस्थान बोर्ड 10वीं का रिजल्ट और ऑफिशियल लिंक | Janz Education',
    description:
      'RBSE Rajasthan Board 10th Result 2026 कैसे चेक करें और डिवीजन/ग्रेडिंग सिस्टम की पूरी जानकारी।',
    canonical: 'https://janzeducation.online/2026/03/12/rbse-10th-result-2026-direct-link.html',
  },
  {
    file: '2026/03/11/ruhs-paramedical-nursing-syllabus.html',
    title: 'RUHS Paramedical 2026 & B.Sc Nursing 2026: 12वीं का PCB सिलेबस और फ्री मॉक टेस्ट | Janz Education',
    description:
      'RUHS Paramedical और B.Sc Nursing 2026 की परीक्षा तिथि, हिंदी में 12वीं PCB सिलेबस, एग्जाम पैटर्न और फ्री मॉक टेस्ट।',
    canonical: 'https://janzeducation.online/2026/03/11/ruhs-paramedical-nursing-syllabus.html',
  },
  {
    file: '2026/03/10/first-update.html',
    title: 'राजस्थान लैब असिस्टेंट 2026: क्या 41 जिलों के अनुसार आएगा पेपर? | Janz Education',
    description:
      'जानें राजस्थान के नए 41 जिलों के अनुसार भूगोल और कला-संस्कृति में क्या बदलाव हुए हैं और तैयारी कैसे करें।',
    canonical: 'https://janzeducation.online/2026/03/10/first-update.html',
  },
];

function escapeHtmlAttr(val: string): string {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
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
    );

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
