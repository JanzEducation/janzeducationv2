import { useEffect } from 'react';

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  path?: string;
  robots?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

const SITE_ORIGIN = 'https://janzeducation.online';

function toAbsoluteUrl(urlOrPath: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  const normalized = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`;
  return `${SITE_ORIGIN}${normalized}`;
}

export function useSEO(config: SEOConfig) {
  const {
    title,
    description,
    keywords,
    path,
    robots = 'index, follow, max-image-preview:large',
    ogType = 'website',
    ogImage = '/src/assets/images/hero_janz_study_1796444244809.jpg',
    jsonLd,
  } = config;

  const jsonLdSerialized = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;

    const routePath =
      path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    const canonicalUrl = toAbsoluteUrl(routePath);
    const absoluteImage = toAbsoluteUrl(ogImage);

    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', robots);
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }

    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', absoluteImage);

    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', absoluteImage);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = canonicalUrl;

    document
      .querySelectorAll('script[data-dynamic-jsonld="true"], #dynamic-route-jsonld')
      .forEach((node) => node.remove());

    if (jsonLdSerialized) {
      try {
        const parsed = JSON.parse(jsonLdSerialized);
        const schemas: Record<string, unknown>[] = Array.isArray(parsed) ? parsed : [parsed];
        schemas.forEach((schemaObj) => {
          const script = document.createElement('script');
          script.type = 'application/ld+json';
          script.setAttribute('data-dynamic-jsonld', 'true');
          script.textContent = JSON.stringify(schemaObj);
          document.head.appendChild(script);
        });
      } catch {
        // Ignore malformed JSON-LD
      }
    }

    return () => {
      document
        .querySelectorAll('script[data-dynamic-jsonld="true"], #dynamic-route-jsonld')
        .forEach((node) => node.remove());
    };
  }, [title, description, keywords, path, robots, ogType, ogImage, jsonLdSerialized]);
}
