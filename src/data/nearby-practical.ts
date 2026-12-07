import type { Locale } from '@/i18n/routing';

export const reviewSnapshots: Record<string, { score: number; count: number; source: string; label: string }> = {
  'potemkin-stairs': {
    score: 4.7, count: 40338, label: 'Google Maps / Google Travel',
    source: 'https://www.google.com/travel/hotels/entity/CgoI_t6D1426pNpgEAE',
  },
  'odesa-zoo': {
    score: 4.1, count: 9063, label: 'Google Maps / Google Travel',
    source: 'https://www.google.com/travel/hotels/entity/ChkI7qKL27DEm4kdGg0vZy8xMWI1d3FrZjN4EAE',
  },
};

type Practical = {
  explore: string;
  highlights: string;
  charm: string;
  hours: string;
  prices: string;
  notice: string;
  location: string;
  kind: string;
  name: string;
  duration: string;
  minute: string;
  country: string;
  city: string;
  directions: string;
  walk: string;
  rating: string;
  reviews: string;
  continue: string;
  timeQuestion: string;
  ticketQuestion: string;
  shorterQuestion: string;
  shorter: string;
  categories: Record<'public' | 'worship' | 'venue' | 'station', string>;
  accessHours: Record<'public' | 'worship' | 'venue' | 'station', string>;
  price: Record<'public' | 'worship' | 'venue' | 'station', string>;
  zooHours: string;
  zooPrice: string;
  operaHours: string;
  operaPrice: string;
  botanicalHours: string;
  botanicalPrice: string;
};

export const practical: Record<Locale, Practical> = {
  zh: {
    explore: '探索景点', highlights: '景区特色', charm: '发现魅力', hours: '开放时间', prices: '门票价格',
    notice: '游览须知', location: '交通指南与地图', kind: '景点类型', name: '景点名称', duration: '建议停留', minute: '分钟',
    country: '乌克兰', city: '敖德萨', directions: '地点导航', walk: '查看步行路线', rating: '评分记录于 2026 年 12 月 7 日',
    reviews: '条评价', continue: '继续前往', timeQuestion: '第一次到访要留多久？', ticketQuestion: '应该在哪儿看当天的票价？',
    shorterQuestion: '时间紧时怎么缩短游览？', shorter: '先到表中所列入口，把现场路线中的观察点作为终点，再从原路返回。',
    categories: { public: '公共户外景点', worship: '宗教及文化建筑', venue: '场馆或园区', station: '铁路站与建筑地标' },
    accessHours: { public: '安排在白天，按现场标志走开放的公共步道。', worship: '外观可从开放街道观赏。入内安排看门口访客或礼拜公告。', venue: '按场馆当日场次或入场时段安排。', station: '看外观可从公共站前区开始。乘车按车票时间和车站公告进站。' },
    price: { public: '开放的公共街道、广场或步道无需门票，商业设施另计。', worship: '从公共人行道看外观无需购票。导览或室内参访按场所公告安排。', venue: '按所选场次或入场项目查价，购票前核对日期、座位或票种。', station: '在公共站前区看外观无需火车票。乘车费用按日期、车次和席别查询。' },
    zooHours: '每日 09:00–17:00 售票入场，动物园可参观至 18:00。水族爬虫馆可参观至 17:30。',
    zooPrice: '动物园成人 150 乌克兰格里夫纳，5–14 岁儿童 70。水族爬虫馆另计，成人 70，5–14 岁儿童 50。',
    operaHours: '剧院票房周二至周日 11:00–19:30。看演出按节目单上的开演时间到场。',
    operaPrice: '票价随演出和座位变化。在剧院节目单选日期与座位后查看金额，电子票可直接验票。',
    botanicalHours: '法国大道 87 号园区的导览需提前预约，按确认的集合时间和入口到场。',
    botanicalPrice: '预约 87 号园区导览时向大学园方确认费用与付款方式。',
  },
  en: {
    explore: 'Explore the attraction', highlights: 'Highlights', charm: 'History, architecture and local life', hours: 'Opening hours', prices: 'Admission and prices',
    notice: 'Before you go', location: 'Address and map', kind: 'Type of attraction', name: 'Attraction name', duration: 'Suggested visit', minute: 'minutes',
    country: 'Ukraine', city: 'Odesa', directions: 'Get directions', walk: 'Walking directions', rating: 'Rating checked on 7 December 2026',
    reviews: 'reviews', continue: 'Continue to', timeQuestion: 'How much time should I allow for a first visit?', ticketQuestion: 'Where should I check the price for my date?',
    shorterQuestion: 'What is the shortest useful visit?', shorter: 'Start at the listed entrance, make the observation point in the route your turnaround, and return the same way.',
    categories: { public: 'Outdoor public landmark', worship: 'Religious and cultural building', venue: 'Venue or grounds', station: 'Railway station and architectural landmark' },
    accessHours: { public: 'Visit in daylight and follow the signs for open public paths.', worship: 'See the exterior from the open street. Read the visiting or worship notices by the door for interior access.', venue: 'Plan around the venue’s admission times or the show listed for your date.', station: 'Use the public forecourt for the exterior. For travel, use the time on your ticket and the station’s notices.' },
    price: { public: 'Open public streets, squares and paths are free to use. Commercial facilities charge separately.', worship: 'Viewing the exterior from a public pavement is free. For tours or interior visits, follow the notices on site.', venue: 'Check the price for your chosen show or visit. Confirm the date, seat or ticket category before buying.', station: 'The public forecourt requires no train ticket. Check fares for your travel date, service and class.' },
    zooHours: 'Ticket sales and entry daily from 09:00 to 17:00. Zoo viewing continues to 18:00 and aquaterrarium viewing to 17:30.',
    zooPrice: 'Zoo: UAH 150 per adult and UAH 70 for ages 5–14. Separate aquaterrarium admission: UAH 70 per adult and UAH 50 for ages 5–14.',
    operaHours: 'The box office opens Tuesday to Sunday, 11:00–19:30. For performances, use the start time in the programme.',
    operaPrice: 'Prices vary by performance and seat. Choose a date and seat in the theatre programme to see the price. Electronic tickets are accepted.',
    botanicalHours: 'Tours at 87 Frantsuzkyi Boulevard require advance booking. Use the meeting time and gate provided when booking.',
    botanicalPrice: 'Ask the university garden for its tour charge and payment arrangements when booking for number 87.',
  },
  uk: {
    explore: 'Знайомство з місцем', highlights: 'Що подивитися', charm: 'Історія, архітектура й життя міста', hours: 'Години роботи', prices: 'Квитки та ціни',
    notice: 'Перед відвідуванням', location: 'Адреса й мапа', kind: 'Тип пам’ятки', name: 'Назва пам’ятки', duration: 'Рекомендований час', minute: 'хв',
    country: 'Україна', city: 'Одеса', directions: 'Прокласти маршрут', walk: 'Пішохідний маршрут', rating: 'Оцінку переглянуто 7 грудня 2026 року',
    reviews: 'відгуків', continue: 'Далі до', timeQuestion: 'Скільки часу виділити на перший візит?', ticketQuestion: 'Де подивитися ціну на обрану дату?',
    shorterQuestion: 'Як скоротити прогулянку?', shorter: 'Почніть від зазначеного входу, дійдіть до точки огляду з маршруту й поверніться тією ж дорогою.',
    categories: { public: 'Громадське місце просто неба', worship: 'Релігійна та культурна споруда', venue: 'Заклад або територія для відвідування', station: 'Залізничний вокзал і пам’ятка архітектури' },
    accessHours: { public: 'Плануйте візит удень і рухайтеся позначеними відкритими громадськими доріжками.', worship: 'Фасад оглядайте з відкритої вулиці. Для входу звірте оголошення про відвідування чи богослужіння.', venue: 'Орієнтуйтеся на години допуску або час події в афіші на обрану дату.', station: 'Для огляду фасаду підійде громадська привокзальна площа. Для поїздки орієнтуйтеся на квиток і повідомлення вокзалу.' },
    price: { public: 'Відкриті громадські вулиці, площі й доріжки безоплатні. Комерційні заклади мають окремі ціни.', worship: 'Огляд фасаду з громадського тротуару безоплатний. Для екскурсії чи входу дотримуйтеся оголошень.', venue: 'Перегляньте ціну на обрану виставу або відвідування. Перед купівлею звірте дату, місце чи категорію квитка.', station: 'Для огляду з привокзальної площі квиток на поїзд не потрібен. Тариф залежить від дати, рейсу й класу.' },
    zooHours: 'Каса та вхід щодня з 09:00 до 17:00. Огляд зоопарку до 18:00, акватераріуму до 17:30.',
    zooPrice: 'Зоопарк: дорослий квиток 150 грн, дитячий від 5 до 14 років 70 грн. Окремий квиток до акватераріуму: 70 та 50 грн відповідно.',
    operaHours: 'Каса театру працює з вівторка до неділі, 11:00–19:30. Час початку вистави дивіться в афіші.',
    operaPrice: 'Ціна залежить від вистави та місця. Виберіть дату й місце в афіші, щоб побачити вартість. Електронні квитки приймають.',
    botanicalHours: 'Екскурсії на Французькому бульварі, 87 проводять за попереднім записом. Приходьте до погодженого входу в призначений час.',
    botanicalPrice: 'Під час запису на екскурсію за № 87 уточніть у саду університету вартість і спосіб оплати.',
  },
  ru: {
    explore: 'Знакомство с местом', highlights: 'Что посмотреть', charm: 'История, архитектура и жизнь города', hours: 'Часы работы', prices: 'Билеты и цены',
    notice: 'Перед посещением', location: 'Адрес и карта', kind: 'Тип достопримечательности', name: 'Название места', duration: 'Рекомендуемое время', minute: 'мин',
    country: 'Украина', city: 'Одесса', directions: 'Проложить маршрут', walk: 'Пеший маршрут', rating: 'Оценка проверена 7 декабря 2026 года',
    reviews: 'отзывов', continue: 'Далее к', timeQuestion: 'Сколько времени выделить на первый визит?', ticketQuestion: 'Где узнать цену на нужную дату?',
    shorterQuestion: 'Как сократить прогулку?', shorter: 'Начните у указанного входа, дойдите до точки осмотра из маршрута и вернитесь той же дорогой.',
    categories: { public: 'Общественное место под открытым небом', worship: 'Религиозное и культурное здание', venue: 'Площадка или территория для посещения', station: 'Железнодорожный вокзал и архитектурный памятник' },
    accessHours: { public: 'Планируйте визит днём и следуйте указателям открытых общественных дорожек.', worship: 'Фасад виден с открытой улицы. Для входа сверяйтесь с объявлениями о посещении или службах.', venue: 'Ориентируйтесь на часы допуска или время события в афише на выбранную дату.', station: 'Для осмотра фасада подойдёт общественная привокзальная площадь. Для поездки ориентируйтесь на билет и объявления вокзала.' },
    price: { public: 'Открытые общественные улицы, площади и дорожки бесплатны. У коммерческих заведений свои цены.', worship: 'Осмотр фасада с общественного тротуара бесплатный. Для экскурсий или входа следуйте объявлениям.', venue: 'Посмотрите цену выбранного спектакля или посещения. До покупки проверьте дату, место или категорию билета.', station: 'Для осмотра с привокзальной площади билет не требуется. Тариф зависит от даты, рейса и класса.' },
    zooHours: 'Касса и вход ежедневно с 09:00 до 17:00. Осмотр зоопарка до 18:00, акватеррариума до 17:30.',
    zooPrice: 'Зоопарк: взрослый билет 150 грн, детский от 5 до 14 лет 70 грн. Отдельный билет в акватеррариум: 70 и 50 грн соответственно.',
    operaHours: 'Касса работает со вторника по воскресенье, 11:00–19:30. Начало спектакля смотрите в афише.',
    operaPrice: 'Цена зависит от спектакля и места. Выберите дату и место в афише, чтобы узнать стоимость. Электронные билеты принимаются.',
    botanicalHours: 'Экскурсии на Французском бульваре, 87 проводят по предварительной записи. Приходите к согласованному входу в назначенное время.',
    botanicalPrice: 'При записи на экскурсию по адресу № 87 уточните в саду университета стоимость и способ оплаты.',
  },
};

export const visitSources: Record<string, string> = {
  'opera-house': 'https://operahouse.od.ua/about/faq/',
  'odesa-zoo': 'https://zoo.ua/tseny.html',
  'botanical-garden': 'https://onu.edu.ua/uk/oholoshennia/botanichnyi-sad-onu-im-iimechnykova-zaproshuie-vidviduvachiv',
  philharmonic: 'https://filarmonia.odessa.ua/',
  'puppet-theatre': 'https://www.teatr-kukol.od.ua/',
  'railway-station': 'https://booking.uz.gov.ua/',
};
