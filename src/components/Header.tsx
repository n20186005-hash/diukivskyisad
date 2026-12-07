'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import { useState, useEffect } from 'react';

export default function Header({ solid = false }: { solid?: boolean }) {
  const t = useTranslations('header');
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const solidBackground = solid || scrolled;
  const homeHref = `/${locale}`;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: solidBackground ? 'var(--bg-secondary)' : 'transparent',
        borderBottom: solidBackground ? '1px solid var(--border-color)' : 'none',
        backdropFilter: solidBackground ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 min-h-16 flex flex-wrap items-center justify-between">
        <a href={homeHref} className="font-display text-lg font-semibold tracking-tight" style={{ color: solidBackground ? 'var(--text-primary)' : '#fff' }}>
          Diukivskyi Sad
        </a>

        <nav className="order-last flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-1 py-2 md:order-none md:w-auto md:gap-x-6 md:py-0">
          {(['gallery', 'reviews', 'map', 'landmarks'] as const).map((section) => (
            <a
              key={section}
              href={section === 'landmarks' ? homeHref + '/nearby' : homeHref + '/#' + section}
              className="whitespace-nowrap text-sm font-medium transition-colors"
              style={{ color: solidBackground ? 'var(--text-secondary)' : 'rgba(255,255,255,0.85)' }}
            >
              {t(section)}
            </a>
          ))}
        </nav>

        <div className="flex min-h-16 items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
