import { nearbyLocale } from '@/data/nearby';
import { environmentalRegister, guideLabels } from '@/data/nearby-visit';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import HistorySection from '@/components/HistorySection';
import NatureSection from '@/components/NatureSection';
import OdesaParksSection from '@/components/OdesaParksSection';
import LandmarksSection from '@/components/LandmarksSection';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import WeatherSection from '@/components/WeatherSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import ThingsToDoSection from '@/components/ThingsToDoSection';
import RouteSection from '@/components/RouteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FaqSection from '@/components/FaqSection';
import SourcesSection from '@/components/SourcesSection';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';

const baseUrl = 'https://diukivskyisad.com';
const ogImageUrl = baseUrl + '/gallery/diukivskyi-sad%20(2).jpg';

const touristAttractionSchema = (description: string) => ({
  '@context': 'https://schema.org',
  '@type': ['TouristAttraction', 'Park'],
  '@id': `${baseUrl}/#attraction`,
  name: 'Diukivskyi Sad (Дюківський Сад)',
  alternateName: [
    'Дюківський Сад',
    'Дюківський сад',
    'Дюківський парк',
    'Дюковський сад',
    'Дюковський парк',
    'Дюковский парк',
    'Дюковский сад',
    'Парк Дюка',
    "Duke's Garden",
    'Duke Garden',
    'Dyukovsky Park',
    'Dyukivsky Park',
  ],
  description: description || 'Visitor guide to Diukivskyi Sad in Odesa, Odesa Oblast, Ukraine.',
  url: `${baseUrl}/`,
  image: [
    ogImageUrl,
    `${baseUrl}/gallery/diukivskyi-sad%20(3).jpg`,
    `${baseUrl}/gallery/diukivskyi-sad%20(1).jpg`,
  ],
  isAccessibleForFree: true,
  publicAccess: true,
  address: {
    '@type': 'PostalAddress',
    streetAddress: "Rozkydailivs'ka St, 56",
    addressLocality: 'Odesa',
    addressRegion: 'Odesa Oblast',
    postalCode: '65000',
    addressCountry: 'UA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 46.4822407,
    longitude: 30.7046189,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Free entry', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Pets allowed', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Children playground', value: true },
  ],
  hasMap: 'https://maps.app.goo.gl/drj7Vr1ua1Lsm4UM8',
  sameAs: [
    'https://maps.app.goo.gl/drj7Vr1ua1Lsm4UM8',
    'https://www.tourism.gov.ua/',
    'https://omr.gov.ua/',
    'https://oda.od.gov.ua/',
  ],
});

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const metadata = await getTranslations('meta');
  const park = guideLabels[nearbyLocale(locale)];
  const schema = touristAttractionSchema(metadata('description'));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <Header />
      <main>
        <Hero />
        <section className="section-padding">
          <div className="mx-auto max-w-5xl rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-5 sm:p-7">
            <h2 className="font-display mb-3 text-2xl font-semibold">{park.mainPark}</h2>
            <p className="mb-3 leading-relaxed text-[var(--text-secondary)]">{park.mainParkManagement}</p>
            <a href={environmentalRegister} className="text-[var(--accent)] underline">{park.registry}</a>
          </div>
        </section>
        <Intro />
        <HistorySection />
        <NatureSection />
        <OdesaParksSection />
        <LandmarksSection />
        <ThingsToDoSection />
        <BasicInfo />
        <HoursSection />
        <WeatherSection />
        <TicketsSection />
        <TransportSection />
        <FacilitiesSection />
        <RouteSection />
        <PhotoSpotsSection />
        <Gallery />
        <Reviews />
        <FaqSection />
        <SourcesSection />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}
