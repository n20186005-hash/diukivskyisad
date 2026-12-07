import { setRequestLocale } from 'next-intl/server';
import NearbyLayout from '@/components/NearbyLayout';
import { nearbyLocale, nearbyMetadata, nearbyPlaces } from '@/data/nearby';
import { nearbyCopy } from '@/data/nearby-copy';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = nearbyLocale((await params).locale);
  const copy = nearbyCopy[locale];
  return nearbyMetadata(locale, '/nearby', copy.title, copy.intro);
}

export default async function NearbyPage({ params }: Props) {
  const locale = nearbyLocale((await params).locale);
  setRequestLocale(locale);
  const copy = nearbyCopy[locale];

  return (
    <NearbyLayout>
      <a href={`/${locale}`} className="text-[var(--accent)] hover:underline">Diukivskyi Sad</a>
      <h1 className="font-display mt-4 mb-5 text-4xl font-semibold sm:text-5xl">{copy.title}</h1>
      <p className="max-w-3xl leading-relaxed text-[var(--text-secondary)]">{copy.intro}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {nearbyPlaces.map((place) => (
          <li key={place.slug}>
            <a
              href={`/${locale}/nearby/${place.slug}`}
              className="block h-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-5 hover:border-[var(--accent)]"
            >
              <h2 className="font-display text-xl font-semibold">{place.translations[locale].name}</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{place.translations[locale].localAddress}</p>
            </a>
          </li>
        ))}
      </ul>
    </NearbyLayout>
  );
}
