import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export const ADSENSE_CLIENT_ID = 'ca-pub-9086198351759529';

interface AdUnitProps {
  /** Optional AdSense ad slot ID from your AdSense dashboard (leave empty for Auto/Responsive slot) */
  slot?: string;
  format?: 'auto' | 'fluid' | 'horizontal' | 'rectangle';
  layout?: 'in-article';
  className?: string;
}

export const AdUnit: React.FC<AdUnitProps> = ({
  slot,
  format = 'auto',
  layout,
  className = '',
}) => {
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current || !insRef.current) return;
    // Skip if AdSense has already initialized this element
    if (insRef.current.getAttribute('data-adsbygoogle-status')) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or pending approval may prevent push; fail silently
    }
  }, []);

  return (
    <aside
      aria-label="Advertisement"
      className={`my-8 w-full overflow-hidden text-center ${className}`}
    >
      <p className="text-[11px] text-slate-400 dark:text-slate-500 mb-1.5 select-none">
        Advertisement
      </p>
      <div className="w-full min-h-[90px] flex items-center justify-center">
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{
            display: 'block',
            width: '100%',
            textAlign: layout === 'in-article' ? 'center' : undefined,
          }}
          data-ad-client={ADSENSE_CLIENT_ID}
          {...(slot ? { 'data-ad-slot': slot } : {})}
          {...(layout ? { 'data-ad-layout': layout } : {})}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
};
