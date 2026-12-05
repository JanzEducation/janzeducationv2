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

    const canonicalUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${path ?? window.location.pathname}`
        : `https://janzeducation.online${path ?? '/'}`;

    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', robots);
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }

    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', ogImage);

    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = canonicalUrl;

    const existingScript = document.getElementById('dynamic-route-jsonld');
    if (existingScript) {
      existingScript.remove();
    }
    if (jsonLdSerialized) {
      const script = document.createElement('script');
      script.id = 'dynamic-route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = jsonLdSerialized;
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById('dynamic-route-jsonld');
      if (script) script.remove();
    };
  }, [title, description, keywords, path, robots, ogType, ogImage, jsonLdSerialized]);
}
