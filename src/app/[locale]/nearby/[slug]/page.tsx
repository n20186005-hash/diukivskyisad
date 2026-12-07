import type { ReactNode } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import NearbyLayout from '@/components/NearbyLayout';
import { cityGuide, heritageGuide, management, managementLabels, nearbyLocale, nearbyMetadata, nearbyPlaces, siteUrl, visitorSources } from '@/data/nearby';
import { additionalManagement, attractionSources, guideLabels, routeGroups } from '@/data/nearby-visit';
import { nearbyCopy } from '@/data/nearby-copy';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale: localeParam, slug } = await params;
  const place = nearbyPlaces.find((item) => item.slug === slug);
  if (!place) notFound();
  const locale = nearbyLocale(localeParam);
  const { name, note } = place.translations[locale];
  const metadata = nearbyMetadata(locale, '/nearby/' + slug, name + ' | Diukivskyi Sad', note);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, images: place.image ? [place.image] : undefined },
  };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display mb-3 text-2xl font-semibold sm:text-3xl">{title}</h2>
      <div className="space-y-3 leading-relaxed text-[var(--text-secondary)]">{children}</div>
    </section>
  );
}

export default async function AttractionPage({ params }: Props) {
  const { locale: localeParam, slug } = await params;
  const locale = nearbyLocale(localeParam);
  const index = nearbyPlaces.findIndex((item) => item.slug === slug);
  const place = nearbyPlaces[index];
  if (!place) notFound();
  setRequestLocale(locale);
  const copy = nearbyCopy[locale];
  const guide = guideLabels[locale];
  const { name, note, history, photoTip } = place.translations[locale];
  const query = place.translations.uk.name + ', ' + place.address + ', Одеса, Україна';
  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  const access = copy.access[place.kind];
  const source = visitorSources[slug] ?? attractionSources[slug];
  const documentedManagement = additionalManagement[slug];
  const operator = management[slug]?.[locale] ?? documentedManagement?.text[locale];
  const accessByKind = {
    public: guide.unknownPublic,
    worship: guide.unknownWorship,
    venue: guide.unknownVenue,
  };
  const transitUrl = 'https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=' + encodeURIComponent(query);
  const group = routeGroups.find((route) => route.includes(slug)) ?? ['luzanivka-hydropark', 'lanzheron-cape'];
  const stop = group.indexOf(slug);
  const nearby = [group[stop + 1], group[stop - 1]].flatMap((relatedSlug) => {
    const related = nearbyPlaces.find((item) => item.slug === relatedSlug);
    return related ? [related] : [];
  });
  const url = siteUrl + '/' + locale + '/nearby/' + slug;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': url + '#attraction',
    name,
    alternateName: place.translations.uk.name,
    description: note,
    url,
    image: place.image ? (place.image.startsWith('/') ? siteUrl + place.image : place.image) : undefined,
    hasMap: mapUrl,
    address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Odesa', addressCountry: 'UA' },
  };

  return (
    <NearbyLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <a className="text-[var(--accent)] hover:underline" href={`/${locale}/nearby`}>{copy.browse}</a>
      <article className="mt-4 space-y-9">
        <div>
          <h1 className="font-display mb-3 text-4xl font-semibold sm:text-5xl">{name}</h1>
          <p className="mb-2 text-[var(--text-secondary)]">{place.address} · Odesa</p>
          <p className="mb-4 max-w-3xl text-sm text-[var(--text-secondary)]">{access}</p>
          <a href={mapUrl} className="inline-flex rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-white">{copy.maps} · {name}</a>
          {place.image && (
            <figure className="mt-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={place.image} alt={name} className="max-h-[32rem] max-w-full rounded-xl bg-[var(--bg-tertiary)] object-contain" />
              <figcaption className="mt-2 text-sm text-[var(--text-secondary)]">
                <a className="underline" href={place.photoSource}>{copy.photo}</a>
              </figcaption>
            </figure>
          )}
        </div>
        <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-5 sm:p-7">
          <Section title={guide.about + ' · ' + name}>
            <p><strong>{operator ? managementLabels[locale] : guide.management}</strong> · {operator ?? accessByKind[place.kind as keyof typeof accessByKind]}</p>
            <p>{history}</p>
            {(documentedManagement || source) && <a className="underline" href={documentedManagement?.source ?? source}>{copy.source}</a>}
          </Section>
        </div>
        <Section title={guide.tips}>
          <p>{note}</p>
        </Section>
        <Section title={copy.basics}>
          <dl className="grid gap-2 rounded-xl bg-[var(--bg-tertiary)] p-4 sm:grid-cols-[max-content_1fr]">
            <dt className="font-semibold">{copy.location}</dt><dd>{place.address}, Odesa</dd>
            <dt className="font-semibold">{copy.visit}</dt><dd>{access}</dd>
          </dl>
        </Section>
        <Section title={copy.transport}>
          <p>{copy.accessQuestion}</p>
          <p>{copy.location} · {place.address}</p>
          <div className="flex flex-wrap gap-4">
            <a href={mapUrl} className="underline">{copy.maps} · {name}</a>
            <a href={transitUrl} className="underline">{guide.directions}</a>
          </div>
        </Section>
        <Section title={copy.route}>
          <ol className="list-decimal space-y-2 pl-6">
            <li>{copy.location} · {place.address}</li>
            <li><a href="#photo-spots" className="underline">{guide.photo}</a></li>
            <li>{nearby[0] ? <>{guide.continuation} · <a href={`/${locale}/nearby/${nearby[0].slug}`} className="underline">{nearby[0].translations[locale].name}</a></> : photoTip}</li>
          </ol>
          <p>{copy.safety}</p>
          <a href={cityGuide} className="underline">{copy.cityMap}</a>
        </Section>
        <div id="photo-spots" className="scroll-mt-28">
        <Section title={guide.photo}>
          <p>{photoTip}</p>
          {place.additionalPhoto && (
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={place.additionalPhoto.image} alt={name} loading="lazy" className="max-w-full rounded-xl" />
              <figcaption><a className="underline" href={place.additionalPhoto.photoSource}>{copy.photo}</a></figcaption>
            </figure>
          )}
        </Section>
        </div>
        <Section title={copy.stay}><p>{copy.stayHelp}</p></Section>
        <Section title={copy.reviews}>
          <p>{copy.reviewsHelp}</p>
          <a href={mapUrl} className="underline">{copy.maps}</a>
        </Section>
        <Section title={copy.faq}>
          <dl className="space-y-4">
            <div><dt className="font-semibold">{guide.cameraQA}</dt><dd><a href="#photo-spots" className="underline">{guide.photo}</a></dd></div>
            <div><dt className="font-semibold">{copy.questions[1]}</dt><dd>{access}</dd></div>
            <div><dt className="font-semibold">{copy.questions[2]}</dt><dd><a href={mapUrl} className="underline">{copy.maps}</a></dd></div>
            <div><dt className="font-semibold">{guide.accessQA}</dt><dd>{place.address} · <a href={transitUrl} className="underline">{guide.directions}</a></dd></div>
            <div><dt className="font-semibold">{copy.questions[4]}</dt><dd><a href={cityGuide} className="underline">{copy.cityMap}</a></dd></div>
          </dl>
        </Section>
        <Section title={guide.paired}>
          <ul className="flex flex-wrap gap-4">
            {nearby.map((item) => <li key={item.slug}><a href={`/${locale}/nearby/${item.slug}`} className="underline">{item.translations[locale].name}</a></li>)}
          </ul>
          <a className="block underline" href={`/${locale}/nearby`}>{copy.browse}</a>
          <a className="block underline" href={heritageGuide}>UNESCO · Odesa</a>
        </Section>
      </article>
    </NearbyLayout>
  );
}
