type NearbyCopy = {
  title: string;
  intro: string;
  browse: string;
  about: string;
  basics: string;
  location: string;
  visit: string;
  transport: string;
  maps: string;
  reviews: string;
  reviewsHelp: string;
  photo: string;
  source: string;
  route: string;
  stepOne: string;
  stepThree: string;
  faq: string;
  questions: [string, string, string, string, string];
  access: Record<string, string>;
  accessQuestion: string;
  stay: string;
  stayHelp: string;
  safety: string;
  cityMap: string;
  outdoors: string;
};
export const nearbyCopy: Record<'zh' | 'en' | 'ru' | 'uk', NearbyCopy> = {
  zh: {
    title: '敖德萨周边景点',
    intro: '从久基夫斯基花园出发，逛敖德萨的老城街巷、剧院和公园。选择一处景点查看入口、实景照片和步行建议。',
    browse: '查看全部周边景点', about: '关于景点', basics: '基本信息', location: '地址或入口',
    visit: '开放与费用', transport: '交通指南', maps: '在 Google 地图打开',
    reviews: '游客评价', reviewsHelp: '打开该地点的 Google 地图条目，查看当前评分、评价数和访客照片。',
    photo: '实景照片来源', source: '访问信息来源', route: '现场游览路线',
    stepOne: '在地图中选择本地点，导航至上方街道或入口。', stepThree: '离开前可打开下方同语种景点链接查看下一站的入口。',
    faq: '常见问题', questions: ['从哪里开始游览？', '到访前要核对什么？', '到哪里看位置和访客照片？', '从其他街区怎么过去？', '如果当天遇到警报或临时封路怎么办？'],
    access: {public: '沿开放的公共路段游览。公共街道和广场无需购票，沿途场馆另按各自规定。', venue: '按场馆当日公告确认入场时段和费用；观看演出时，按所选场次提前安排。', worship: '外观可在开放街道上观察。入内时段、拍摄和参观安排以场所当日公告为准。'},
    accessQuestion: '跨街区可先导航到表中标出的街道，再走公共人行通道抵达；出发前用地图查看当天的步行或公交线路。',
    stay: '住宿区位', stayHelp: '计划连续看几个老城地标时，可住在市中心，按当天首站和末站选择步行或公交。海岸与市中心分开安排更从容。',
    safety: '按当地公告选择开放路线。遇警报按当地指示前往避难点，海岸和港区只走开放的公共路段。',
    cityMap: '敖德萨市游客信息与避难点地图', outdoors: '街区和户外地标',
  },
  en: {
    title: 'Nearby attractions in Odesa',
    intro: 'Explore Odesa’s old streets, theatres and parks from Diukivskyi Sad. Pick a stop for its entrance, a location photograph and ideas for exploring on foot.',
    browse: 'Browse all nearby attractions', about: 'About the attraction', basics: 'At a glance', location: 'Address or entrance',
    visit: 'Opening and admission', transport: 'Getting there', maps: 'Open in Google Maps',
    reviews: 'Visitor reviews', reviewsHelp: 'Open this place in Google Maps for its current rating, review count and visitor photos.',
    photo: 'Photograph source', source: 'Visitor information', route: 'A short route at the site',
    stepOne: 'Select the location on the map and navigate to the street or entrance listed above.', stepThree: 'Before leaving, open a nearby guide below to find the entrance to your next stop.',
    faq: 'Frequently asked questions', questions: ['Where should I start?', 'What should I check before going?', 'Where can I find the pin and visitor photos?', 'How do I approach from another neighbourhood?', 'What if an alert or closure affects my route?'],
    access: {public: 'Use open public paths. Public streets and squares are free to enter; venues along the way set their own admission.', venue: 'Check the venue’s current admission hours and charges. For performances, plan around the specific show time.', worship: 'View the exterior from open streets. Follow the posted arrangements for entry, photography and services.'},
    accessQuestion: 'Across neighbourhoods, navigate to the listed street and approach on public footpaths. Check current walking or public transport directions on the map before leaving.',
    stay: 'Where to base yourself', stayHelp: 'The centre suits a day of several old-town stops. Choose walking or transit from your first and last stops, and allow a separate outing for the coast.',
    safety: 'Follow local notices and use open public routes. During an alert, follow local directions to shelter. Keep to open public areas by the coast and port.',
    cityMap: 'Odesa visitor information and shelter map', outdoors: 'Streets and outdoor landmarks',
  },
  ru: {
    title: 'Достопримечательности Одессы поблизости',
    intro: 'Из Дюковского сада можно продолжить знакомство со старыми улицами, театрами и парками Одессы. Выберите место, чтобы посмотреть вход, фотографию и советы для прогулки.',
    browse: 'Все достопримечательности поблизости', about: 'О месте', basics: 'Основная информация', location: 'Адрес или вход',
    visit: 'Режим посещения и билеты', transport: 'Как добраться', maps: 'Открыть в Google Картах',
    reviews: 'Отзывы посетителей', reviewsHelp: 'В карточке этого места на Google Картах доступны актуальная оценка, количество отзывов и фотографии посетителей.',
    photo: 'Источник фотографии', source: 'Информация для посетителей', route: 'Короткий маршрут на месте',
    stepOne: 'Выберите это место на карте и проложите путь к указанной улице или входу.', stepThree: 'Перед уходом откройте одну из ссылок ниже, чтобы найти вход к следующей остановке.',
    faq: 'Частые вопросы', questions: ['Откуда начать прогулку?', 'Что проверить перед посещением?', 'Где посмотреть точку на карте и фотографии?', 'Как подойти из другого района?', 'Что делать при тревоге или перекрытии?'],
    access: {public: 'Пользуйтесь открытыми общественными проходами. Вход на улицы и площади свободный, у заведений свои условия.', venue: 'Проверьте время допуска и стоимость по объявлениям площадки. Для спектакля или концерта ориентируйтесь на выбранный сеанс.', worship: 'Фасад можно осмотреть с открытой улицы. Условия входа, съёмки и посещения уточняйте по объявлениям на месте.'},
    accessQuestion: 'Из другого района проложите маршрут до указанной улицы и подходите по общедоступным тротуарам. Перед выходом проверьте пеший маршрут или общественный транспорт на карте.',
    stay: 'Где остановиться', stayHelp: 'Для нескольких остановок в старом городе удобно остановиться в центре. Транспорт выбирайте по первой и последней точкам дня, а на побережье выделите отдельную прогулку.',
    safety: 'Соблюдайте местные объявления и выбирайте открытые маршруты. При тревоге следуйте местным указаниям к укрытию. У моря и порта пользуйтесь открытыми общественными зонами.',
    cityMap: 'Информация для гостей Одессы и карта укрытий', outdoors: 'Улицы и места под открытым небом',
  },
  uk: {
    title: 'Пам’ятки Одеси поблизу',
    intro: 'Від Дюківського саду можна продовжити прогулянку старими вулицями, театрами й парками Одеси. Виберіть місце, щоб переглянути вхід, фото й поради для прогулянки.',
    browse: 'Усі пам’ятки поблизу', about: 'Про місце', basics: 'Основна інформація', location: 'Адреса або вхід',
    visit: 'Години відвідування та квитки', transport: 'Як дістатися', maps: 'Відкрити в Google Картах',
    reviews: 'Відгуки відвідувачів', reviewsHelp: 'У картці цього місця на Google Картах є поточна оцінка, кількість відгуків і світлини відвідувачів.',
    photo: 'Джерело світлини', source: 'Інформація для відвідувачів', route: 'Короткий маршрут на місці',
    stepOne: 'Виберіть місце на карті та прокладіть шлях до вказаної вулиці або входу.', stepThree: 'Перед відходом відкрийте одну з карток нижче, щоб знайти вхід до наступної зупинки.',
    faq: 'Поширені запитання', questions: ['Звідки почати прогулянку?', 'Що перевірити перед відвідуванням?', 'Де знайти мітку та світлини відвідувачів?', 'Як підійти з іншого району?', 'Що робити під час тривоги або перекриття?'],
    access: {public: 'Користуйтеся відкритими громадськими проходами. Вхід на вулиці й площі вільний, у закладів діють власні умови.', venue: 'Перевірте час допуску й ціну за поточними оголошеннями закладу. Для вистави чи концерту орієнтуйтеся на обраний сеанс.', worship: 'Фасад можна оглянути з відкритої вулиці. Правила входу, знімання й відвідування уточнюйте за оголошеннями на місці.'},
    accessQuestion: 'З іншого району прокладіть маршрут до вказаної вулиці та підходьте громадськими тротуарами. Перед виходом перевірте пішохідний маршрут або громадський транспорт на карті.',
    stay: 'Де зупинитися', stayHelp: 'Для кількох зупинок у старому місті зручно зупинитися в центрі. Транспорт обирайте за першою й останньою точками дня, а на узбережжя відведіть окрему прогулянку.',
    safety: 'Дотримуйтеся місцевих оголошень і обирайте відкриті маршрути. Під час тривоги прямуйте до укриття за місцевими вказівками. Біля моря та порту користуйтеся відкритими громадськими зонами.',
    cityMap: 'Інформація для гостей Одеси й мапа укриттів', outdoors: 'Вулиці та пам’ятки просто неба',
  },
};
