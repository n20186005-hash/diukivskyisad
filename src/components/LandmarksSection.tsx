import { useTranslations, useMessages, useLocale } from 'next-intl';
import { homeHighlights } from '@/data/nearby-visit';
import { nearbyLocale, nearbyPlaces } from '@/data/nearby';
import { nearbyCopy } from '@/data/nearby-copy';

export default function LandmarksSection() {
  const locale = nearbyLocale(useLocale());
  const copy = nearbyCopy[locale];
  const highlights = homeHighlights.flatMap((slug) => nearbyPlaces.filter((place) => place.slug === slug));
  const t = useTranslations('landmarks');
  const tMap = useTranslations('mapSection');
  const messages = useMessages() as any;
  const items = (messages?.landmarks?.items || []) as Array<{
    name: string;
    note: string;
    mapUrl: string;
  }>;

  return (
    <section id="landmarks" className="scroll-mt-28 md:scroll-mt-20 section-padding">
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        <p
          className="text-lg leading-relaxed mb-10 max-w-3xl"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('intro')}
        </p>

        <div className="mb-9 rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-5 sm:p-6">
          <h3 className="font-display mb-3 text-xl font-semibold">{copy.title}</h3>
          <ul className="mb-4 grid gap-x-5 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((place) => (
              <li key={place.slug}>
                <a href={`/${locale}/nearby/${place.slug}`} className="text-[var(--accent)] underline">
                  {place.translations[locale].name}
                </a>
              </li>
            ))}
          </ul>
          <a href={`/${locale}/nearby`} className="font-medium text-[var(--accent)] underline">
            {copy.browse}
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl p-6 flex flex-col"
              style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
            >
              <div className="flex items-start gap-4 mb-3">
                <div
                  className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--accent)', color: 'white' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <h3
                  className="font-display text-lg font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'var(--text-secondary)' }}>
                {item.note}
              </p>
              <a
                href={item.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm hover:underline self-start"
                style={{ color: 'var(--accent)' }}
              >
                {tMap('openMaps')}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
