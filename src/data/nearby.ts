import data from './nearby.json';
import { routing, type Locale } from '@/i18n/routing';

export const nearbyPlaces = data;
export const siteUrl = 'https://diukivskyisad.com';

export function nearbyLocale(locale: string): Locale {
  return routing.locales.find((language) => language === locale) ?? routing.defaultLocale;
}

export function nearbyMetadata(locale: Locale, path: string, title: string, description: string) {
  return {
    title,
    description,
    alternates: {
      canonical: siteUrl + '/' + locale + path,
      languages: {
        ...Object.fromEntries(routing.locales.map((lang) => [lang, siteUrl + '/' + lang + path])),
        'x-default': siteUrl + '/ru' + path,
      },
    },
    openGraph: { title, description, url: siteUrl + '/' + locale + path },
  };
}

export const visitorSources: Record<string, string> = {
  'opera-house': 'https://operahouse.od.ua/about/faq/',
  'puppet-theatre': 'https://odesa365.omr.gov.ua/locations/odeskii-akademicnii-oblasnii-teatr-lialyok',
  'philharmonic': 'https://culture.od.gov.ua/zaklady-kultury-ta-mystecztv-oblasnogo-pidporyadkuvannya/',
  'odesa-zoo': 'https://odesa365.omr.gov.ua/locations/odeskii-zoopark',
  'botanical-garden': 'https://odesa365.omr.gov.ua/locations/botanicnii-sad',
  'railway-station': 'https://booking.uz.gov.ua/',
  'brody-synagogue': 'https://historicsynagogueseurope.org/browser.php?id=33149&mode=set',
  'saint-michael-monastery': 'https://live.church.ua/monasteries/220/?lang=en',
};

export const cityGuide = 'https://odesa365.omr.gov.ua/en';
export const heritageGuide = 'https://whc.unesco.org/en/list/1703/';

export const managementLabels = {
  zh: '管理主体', en: 'Operator', ru: 'Управление', uk: 'Управління',
};

export const management: Record<string, Record<Locale, string>> = {
  'opera-house': {
    zh: '敖德萨国立学院歌剧与芭蕾舞剧院负责演出、票务及访客安排。',
    en: 'The Odesa National Academic Opera and Ballet Theatre runs performances, ticketing and visitor arrangements.',
    ru: 'Одесский национальный академический театр оперы и балета организует спектакли, продажу билетов и приём зрителей.',
    uk: 'Одеський національний академічний театр опери та балету організовує вистави, продаж квитків і прийом глядачів.',
  },
  'puppet-theatre': {
    zh: '敖德萨州立学院木偶剧院负责节目及观众接待，隶属州文化机构体系。',
    en: 'The Odesa Regional Academic Puppet Theatre is a regional cultural institution that runs the programme and receives audiences.',
    ru: 'Одесский академический областной театр кукол, учреждение областного подчинения, отвечает за репертуар и приём зрителей.',
    uk: 'Одеський академічний обласний театр ляльок, заклад обласного підпорядкування, відповідає за репертуар і прийом глядачів.',
  },
  'philharmonic': {
    zh: '敖德萨州爱乐机构负责音乐会节目与场馆安排。',
    en: 'The Odesa Regional Philharmonic programmes concerts and manages venue arrangements.',
    ru: 'Одесская областная филармония составляет концертную программу и организует работу зала.',
    uk: 'Одеська обласна філармонія формує концертну програму й організовує роботу залу.',
  },
  'odesa-zoo': {
    zh: '敖德萨动物园负责园区接待与动物展区管理。',
    en: 'Odesa Zoo operates the visitor facilities and animal exhibits.',
    ru: 'Одесский зоопарк отвечает за приём посетителей и работу экспозиций.',
    uk: 'Одеський зоопарк відповідає за прийом відвідувачів і роботу експозицій.',
  },
  'botanical-garden': {
    zh: '敖德萨梅奇尼科夫国立大学管理植物园及其科研收藏。',
    en: 'Odesa I. I. Mechnikov National University manages the botanical garden and its research collections.',
    ru: 'Одесский национальный университет имени Мечникова ведёт ботанический сад и его научные коллекции.',
    uk: 'Одеський національний університет імені Мечникова опікується ботанічним садом та його науковими колекціями.',
  },
  'railway-station': {
    zh: '乌克兰铁路负责铁路客运服务及列车票务。',
    en: 'Ukrainian Railways operates railway passenger services and train ticket sales.',
    ru: 'Укрзализныця обслуживает пассажирские перевозки и продаёт железнодорожные билеты.',
    uk: 'Укрзалізниця надає послуги пасажирських перевезень і продає залізничні квитки.',
  },
};
