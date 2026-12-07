import type { Locale } from '@/i18n/routing';

export const environmentalRegister = 'https://omr.gov.ua/Files/2026/Ekonomika/zvit-SEO_.pdf';
export const churchConvent = 'https://live.church.ua/monasteries/220/?lang=en';

const cityOwner = {
  zh: '敖德萨市府的园林保护名录将敖德萨市议会列为该公园的土地所有方或使用方。',
  en: 'Odesa’s protected park register lists the Odesa City Council as the landowner or user for this park.',
  uk: 'У міському переліку парків-пам’яток Одеська міська рада зазначена як власник або користувач цієї території.',
  ru: 'В городском перечне парков-памятников Одесский городской совет указан как собственник или пользователь этой территории.',
};

export const additionalManagement: Record<string, { source: string; text: Record<Locale, string> }> = {
  'city-garden': {
    source: 'https://ecology.od.gov.ua/wp-content/uploads/2025/06/zvit_seo_rpuv_2035.pdf#page=107',
    text: {
      zh: '敖德萨州环境名录将市政园林企业「Міськзелентрест」列为城市花园的维护责任单位。',
      en: 'The regional environmental register names the municipal enterprise Miskzelentrest as the body responsible for maintaining the City Garden.',
      uk: 'Обласний природоохоронний перелік називає КП «Міськзелентрест» відповідальним за утримання Міського саду.',
      ru: 'В областном природоохранном перечне ответственным за содержание Городского сада указано КП «Миськзелентрест».',
    },
  },
  'shevchenko-park': { source: environmentalRegister, text: {
    zh: '敖德萨市府园林保护名录将敖德萨市议会与市政企业「敖德萨公园」列为该公园的土地所有方或使用方。',
    en: 'The protected park register lists the Odesa City Council and the municipal enterprise Parks of Odesa as owner or user of the park.',
    uk: 'У переліку парків-пам’яток власником або користувачем території зазначено Одеську міську раду й КП «Парки Одеси».',
    ru: 'В перечне парков-памятников собственником или пользователем территории указаны Одесский городской совет и КП «Парки Одессы».',
  } },
  'victory-park': { source: environmentalRegister, text: cityOwner },
  'luzanivka-hydropark': { source: environmentalRegister, text: cityOwner },
  'saint-michael-monastery': { source: churchConvent, text: {
    zh: '圣米迦勒女子修道院隶属乌克兰东正教会敖德萨教区，院内参访依修道院安排。',
    en: 'St Michael’s Convent belongs to the Odesa Diocese of the Ukrainian Orthodox Church. Follow the convent’s arrangements on its grounds.',
    uk: 'Свято-Михайлівська жіноча обитель належить до Одеської єпархії Української православної церкви. Відвідування двору відбувається за правилами монастиря.',
    ru: 'Свято-Михайловская женская обитель относится к Одесской епархии Украинской православной церкви. Во дворе действуют правила монастыря.',
  } },
};

export const attractionSources: Record<string, string> = {
  'potemkin-stairs': 'https://odesa365.omr.gov.ua/locations/potyomkinski-sxodi',
  'city-garden': 'https://odesa365.omr.gov.ua/locations/miskii-sad',
  'prymorskyi-boulevard': 'https://odesa365.omr.gov.ua/locations/primorskii-bulvar',
  'dumska-square': 'https://odesa365.omr.gov.ua/locations/dumska-ploshha',
  'preobrazhenskyi-park': 'https://odesa365.omr.gov.ua/locations/preobrazenskii-park',
  'victory-park': 'https://odesa365.omr.gov.ua/locations/park-peremogi',
  'shevchenko-park': 'https://odesa365.omr.gov.ua/locations/centralnii-park-kulturi-ta-vidpocinku-im-tg-sevcenka',
};

export const routeGroups = [
  ['opera-house', 'dumska-square', 'prymorskyi-boulevard', 'potemkin-stairs', 'yevropeiska-square', 'hohol-street'],
  ['transfiguration-cathedral', 'city-garden', 'derybasivska-street', 'greek-square', 'saint-paul-church', 'puppet-theatre'],
  ['philharmonic', 'brody-synagogue', 'choral-synagogue', 'holy-trinity-cathedral', 'arab-cultural-center', 'assumption-cathedral'],
  ['saint-clement-church', 'preobrazhenskyi-park', 'odesa-zoo', 'railway-station', 'saint-pantaleon-church', 'saint-elijah-church'],
  ['saint-michael-monastery', 'shevchenko-park', 'lanzheron-cape'],
  ['botanical-garden', 'victory-park', 'arkadia'],
];

export const homeHighlights = ['opera-house', 'potemkin-stairs', 'city-garden', 'prymorskyi-boulevard', 'shevchenko-park', 'lanzheron-cape'];

export const guideLabels = {
  zh: {
    about: '关于', management: '管理与参访', history: '历史与观察重点', photo: '拍照机位',
    tips: '游览建议', continuation: '下一站', directions: '公交路线',
    unknownPublic: '市政公共空间的通行以敖德萨市公告和现场标识为准。沿线场馆或商户的开放由各自运营方安排。',
    unknownWorship: '院内开放、礼拜及拍摄由该场所的宗教团体安排，入内前按入口公告办理。',
    unknownVenue: '入场与服务安排由场馆发布，出发前可查看场馆的当日公告。',
    accessQA: '现场怎样判断该走哪条路？', cameraQA: '第一张照片适合在哪里拍？',
    paired: '可与这一站连游', additional: '更多实景', mainPark: '关于久基夫斯基花园',
    mainParkManagement: '敖德萨市府园林保护名录列明该公园的土地所有方或使用方包括敖德萨市议会和「卡秋莎中心」。花园位于罗兹基达伊利夫斯卡街 56 号，是敖德萨受保护的历史园林。',
    registry: '查看市府园林资料',
  },
  en: {
    about: 'About', management: 'Management and access', history: 'History and what to look for', photo: 'Photographing the site',
    tips: 'Planning your visit', continuation: 'Next stop', directions: 'Public transport directions',
    unknownPublic: 'For access to the public space, follow Odesa’s municipal notices and signs on site. Individual venues and businesses set their own opening arrangements.',
    unknownWorship: 'The religious community sets arrangements for worship, interior access and photography. Follow its notices at the entrance.',
    unknownVenue: 'The venue publishes its own admission and service arrangements. Check the day’s notice before setting out.',
    accessQA: 'How do I choose the approach on site?', cameraQA: 'Where should I take my first photo?',
    paired: 'Pair this with', additional: 'More photographs', mainPark: 'About Diukivskyi Sad',
    mainParkManagement: 'Odesa’s protected park register lists the Odesa City Council and Centre Katiusha as owner or user. At 56 Rozkydailivska Street, the garden is a protected historic park in Odesa.',
    registry: 'Read the city’s park register',
  },
  uk: {
    about: 'Про пам’ятку', management: 'Управління та відвідування', history: 'Історія й деталі', photo: 'Де фотографувати',
    tips: 'Поради для відвідування', continuation: 'Наступна зупинка', directions: 'Маршрут громадським транспортом',
    unknownPublic: 'Доступ до громадського простору визначають оголошення міста та знаки на місці. Заклади й підприємства на маршруті мають власний режим роботи.',
    unknownWorship: 'Релігійна громада визначає порядок богослужінь, входу та знімання. Ознайомтеся з оголошеннями біля входу.',
    unknownVenue: 'Заклад публікує правила допуску й обслуговування. Перед виходом звірте поточні оголошення.',
    accessQA: 'Як обрати підхід на місці?', cameraQA: 'Звідки зробити перший знімок?',
    paired: 'Поєднайте з відвідуванням', additional: 'Більше світлин', mainPark: 'Про Дюківський сад',
    mainParkManagement: 'У міському переліку парків-пам’яток власником або користувачем території зазначено Одеську міську раду й ТОВ «Центр «Катюша»». Сад за адресою Розкидайлівська, 56 є історичним парком Одеси, що охороняється.',
    registry: 'Міський перелік парків',
  },
  ru: {
    about: 'О достопримечательности', management: 'Управление и посещение', history: 'История и детали', photo: 'Где фотографировать',
    tips: 'Советы для посещения', continuation: 'Следующая остановка', directions: 'Маршрут на общественном транспорте',
    unknownPublic: 'В общественном пространстве ориентируйтесь на объявления города и указатели на месте. У заведений и магазинов на маршруте свой режим работы.',
    unknownWorship: 'Религиозная община устанавливает порядок богослужений, входа и съёмки. Сверьтесь с объявлениями у входа.',
    unknownVenue: 'Площадка публикует свои правила допуска и обслуживания. Перед выходом проверьте текущие объявления.',
    accessQA: 'Как выбрать подход на месте?', cameraQA: 'Откуда сделать первый снимок?',
    paired: 'Совместите с посещением', additional: 'Другие фотографии', mainPark: 'О Дюковском саде',
    mainParkManagement: 'В городском перечне парков-памятников собственником или пользователем территории указаны Одесский городской совет и ООО «Центр „Катюша“». Сад по адресу Разкидайловская, 56 — охраняемый исторический парк Одессы.',
    registry: 'Городской перечень парков',
  },
};
