import type { ReactNode } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import NearbyLayout from '@/components/NearbyLayout';
import { cityGuide, heritageGuide, management, managementLabels, nearbyLocale, nearbyMetadata, nearbyPlaces, siteUrl, visitorSources } from '@/data/nearby';
import { additionalManagement, attractionSources, guideLabels, routeGroups } from '@/data/nearby-visit';
import { practical, reviewSnapshots, visitSources } from '@/data/nearby-practical';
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

function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-28">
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
  const details = practical[locale];
  const { name, note, history, photoTip, localAddress, question, answer, headline } = place.translations[locale];
  const localName = place.translations.uk.name;
  const query = [localName, place.translations.uk.localAddress, 'Одеса, Україна'].join(', ');
  const kind = slug === 'railway-station' ? 'station' : place.kind as 'public' | 'worship' | 'venue';
  const visitSource = visitSources[slug];
  const snapshot = reviewSnapshots[slug];
  const rating = snapshot
    ? `${snapshot.score.toLocaleString(locale, { minimumFractionDigits: 1 })}/5 · ${snapshot.count.toLocaleString(locale)} ${details.reviews}`
    : undefined;
  const schedule = {
    'opera-house': { hours: details.operaHours, price: details.operaPrice },
    'odesa-zoo': { hours: details.zooHours, price: details.zooPrice },
    'botanical-garden': { hours: details.botanicalHours, price: details.botanicalPrice },
  }[slug] ?? { hours: details.accessHours[kind], price: details.price[kind] };
  const visitLength = `${place.duration} ${details.minute}`;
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
  const walkingUrl = 'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=' + encodeURIComponent(query);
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
    address: { '@type': 'PostalAddress', streetAddress: place.translations.uk.localAddress, addressLocality: 'Odesa', addressCountry: 'UA' },
  };

  return (
    <NearbyLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <a className="text-[var(--accent)] hover:underline" href={`/${locale}/nearby`}>{copy.browse}</a>
      <article className="mt-4 space-y-9">
        <div>
          <h1 className="font-display mb-3 text-4xl font-semibold sm:text-5xl">{name}</h1>
          <p className="mb-2 text-lg text-[var(--text-secondary)]">{headline}</p>
          <p className="mb-2 text-[var(--text-secondary)]">{localAddress}</p>
          <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
            <li><a href="#visitor-reviews" className="underline">{rating ?? copy.reviews}</a></li>
            <li><a href="#opening-hours" className="underline">{details.hours}</a> · {schedule.hours}</li>
          </ul>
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
        <Section title={details.explore}>
          <p>{note}</p>
        </Section>
        <Section title={guide.tips}>
          <p>{details.duration} · {visitLength}</p>
          <p>{access}</p>
        </Section>
        <Section title={details.highlights}>
          <p>{headline}</p>
          <ul className="list-disc space-y-2 pl-6">
            <li><a className="underline" href="#local-history">{details.charm}</a></li>
            <li><a className="underline" href="#photo-spots">{guide.photo}</a></li>
            <li><a className="underline" href="#walking-route">{copy.route}</a></li>
          </ul>
        </Section>
        <Section title={copy.basics}>
          <table className="w-full border-collapse text-left">
            <tbody>
              {([
                [guide.about, name],
                [details.kind, details.categories[kind]],
                [copy.location, `${localAddress} · ${details.city}, ${details.country}`],
                [details.duration, visitLength],
                [details.prices, schedule.price],
                [details.hours, schedule.hours],
                ...(operator ? [[managementLabels[locale], operator]] : []),
              ]).map(([label, value]) => (
                <tr key={label} className="border-b border-[var(--border-color)]">
                  <th scope="row" className="px-2 py-3 align-top font-semibold sm:w-1/4">{label}</th>
                  <td className="px-2 py-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
        <Section title={details.hours} id="opening-hours">
          <p>{schedule.hours}</p>
          {visitSource && <a className="underline" href={visitSource}>{copy.source}</a>}
        </Section>
        <Section title={details.prices} id="admission">
          <p>{schedule.price}</p>
          {visitSource && <a className="underline" href={visitSource}>{copy.source}</a>}
        </Section>
        <Section title={copy.transport}>
          <p>{copy.accessQuestion}</p>
          <div className="flex flex-wrap gap-4">
            <a href={walkingUrl} className="underline">{details.walk}</a>
            <a href={transitUrl} className="underline">{guide.directions}</a>
          </div>
        </Section>
        <Section title={details.charm} id="local-history">
          <p>{history}</p>
          {source && <a className="underline" href={source}>{copy.source}</a>}
        </Section>
        <Section title={copy.route} id="walking-route">
          <ol className="list-decimal space-y-3 pl-6">
            <li>{copy.location} · {localAddress} · <a href={walkingUrl} className="underline">{details.walk}</a></li>
            <li>{note}</li>
            <li>{photoTip}</li>
            {nearby[0] && <li>{details.continue} <a href={`/${locale}/nearby/${nearby[0].slug}`} className="underline">{nearby[0].translations[locale].name}</a></li>}
          </ol>
        </Section>
        <Section title={details.notice}>
          <p>{copy.safety}</p>
          <a href={cityGuide} className="underline">{copy.cityMap}</a>
        </Section>
        <Section title={guide.photo} id="photo-spots">
          <p>{photoTip}</p>
          {place.additionalPhoto && (
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={place.additionalPhoto.image} alt={name} loading="lazy" className="max-w-full rounded-xl" />
              <figcaption><a className="underline" href={place.additionalPhoto.photoSource}>{copy.photo}</a></figcaption>
            </figure>
          )}
        </Section>
        <Section title={copy.stay}><p>{copy.stayHelp}</p></Section>
        <Section title={copy.reviews} id="visitor-reviews">
          {snapshot && <p><strong>{rating}</strong> · <a href={snapshot.source} className="underline">{snapshot.label}</a> · {details.rating}</p>}
          <p>{copy.reviewsHelp}</p>
          <a href={mapUrl} className="underline">{copy.maps} · {name}</a>
        </Section>
        <Section title={details.location}>
          <p>{localAddress} · {details.city}, {details.country}</p>
          {locale !== 'uk' && <p lang="uk">{localName} · {place.translations.uk.localAddress}</p>}
          <a href={mapUrl} className="underline">{details.directions} · {name}</a>
        </Section>
        <Section title={copy.faq}>
          <dl className="space-y-4">
            <div><dt className="font-semibold">{question}</dt><dd>{answer}</dd></div>
            <div><dt className="font-semibold">{details.timeQuestion}</dt><dd>{visitLength}</dd></div>
            <div><dt className="font-semibold">{details.ticketQuestion}</dt><dd>{schedule.price} {visitSource && <a href={visitSource} className="underline">{copy.source}</a>}</dd></div>
            <div><dt className="font-semibold">{details.shorterQuestion}</dt><dd>{details.shorter}</dd></div>
            <div><dt className="font-semibold">{guide.cameraQA}</dt><dd><a href="#photo-spots" className="underline">{guide.photo}</a></dd></div>
            <div><dt className="font-semibold">{copy.questions[1]}</dt><dd>{schedule.hours}</dd></div>
            <div><dt className="font-semibold">{copy.questions[2]}</dt><dd><a href={mapUrl} className="underline">{copy.maps}</a></dd></div>
            <div><dt className="font-semibold">{guide.accessQA}</dt><dd>{localAddress} · <a href={transitUrl} className="underline">{guide.directions}</a></dd></div>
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
