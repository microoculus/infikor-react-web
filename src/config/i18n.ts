import { DEFAULT_LOCALE, type SupportedLocale } from './constants';

export interface StaticTranslations {
  nav: {
    home: string;
    about: string;
    subsidiaries: string;
    blog: string;
    contact: string;
  };
  header: {
    selectLanguage: string;
    openMenu: string;
    closeMenu: string;
    languageSelectorLabel: string;
  };
  footer: {
    intro: string;
    menuHeading: string;
    supportHeading: string;
    copyrightSuffix: string;
  };
  home: {
    readMore: string;
    browseUpdates: string;
    ourFocusAreas: string;
    whyInfikor: string;
    subsidiaries: string;
    subsidiariesHeading: string;
    subsidiariesDescription: string;
    globalFootprint: string;
    operatingHubs: string;
    activeTerritories: string;
    confirmedLocations: string;
    filterCountryPlaceholder: string;
    noMatchingLocations: string;
    loadingMap: string;
    useCtrlScroll: string;
  };
  subsidiaries: {
    backToSubsidiaries: string;
    founded: string;
    contactDetails: string;
    readMore: string;
    directoryEyebrow: string;
    directoryHeading: string;
  };
  contact: {
    leaveMessage: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    thankYouPrefix: string;
    inquiryValidatedPrefix: string;
    sendAnother: string;
    headOffice: string;
    phone: string;
    email: string;
    pageTitle: string;
    introEyebrow: string;
    introHeading: string;
    introDescription: string;
    regionalEyebrow: string;
    regionalHeading: string;
  };
  blog: {
    backToBlog: string;
    readArticle: string;
    latestUpdates: string;
    publishedOn: string;
  };
}

export const STATIC_TRANSLATIONS: Record<SupportedLocale, StaticTranslations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      subsidiaries: 'Subsidiaries',
      blog: 'Blog & News',
      contact: 'Contact Us',
    },
    header: {
      selectLanguage: 'Select Language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageSelectorLabel: 'Language selector',
    },
    footer: {
      intro:
        'INFIKOR Holdings, headquartered in Dubai and established in 2022, is a visionary investment and strategic management group focused on advancing global healthcare.',
      menuHeading: 'Menu',
      supportHeading: 'Support',
      copyrightSuffix: 'Infikor. All Rights Reserved.',
    },
    home: {
      readMore: 'Read more',
      browseUpdates: 'Browse updates',
      ourFocusAreas: 'Our Focus Areas',
      whyInfikor: 'Why INFIKOR',
      subsidiaries: 'Subsidiaries',
      subsidiariesHeading: 'Our Subsidiary Companies',
      subsidiariesDescription:
        'These companies were successfully operating prior to the founding of INFIKOR in 2022 and now benefit from its strategic leadership:',
      globalFootprint: 'Global Footprint',
      operatingHubs: 'Operating Hubs & Distribution Channels',
      activeTerritories: 'Active Territories',
      confirmedLocations: 'Confirmed Operating Locations',
      filterCountryPlaceholder: 'Filter operating country...',
      noMatchingLocations: 'No operating locations match',
      loadingMap: 'Loading interactive map...',
      useCtrlScroll: 'Use Ctrl + scroll to zoom',
    },
    subsidiaries: {
      backToSubsidiaries: 'Back to Subsidiaries',
      founded: 'Founded',
      contactDetails: 'Contact Details',
      readMore: 'Read more',
      directoryEyebrow: 'Operating Portfolio',
      directoryHeading: 'Companies across our network',
    },
    contact: {
      leaveMessage: 'Leave Us a Message',
      nameLabel: 'Name',
      namePlaceholder: 'Full Name *',
      emailLabel: 'Email',
      emailPlaceholder: 'Email *',
      phoneLabel: 'Phone',
      phonePlaceholder: 'Contact No. *',
      messageLabel: 'Message',
      messagePlaceholder: 'Comments',
      submit: 'Submit',
      thankYouPrefix: 'Thank you for reaching out,',
      inquiryValidatedPrefix: 'Your inquiry has been validated. You can also directly reach us at',
      sendAnother: 'Send Another Message',
      headOffice: 'Head Office',
      phone: 'Phone',
      email: 'Email',
      pageTitle: 'Contact Us',
      introEyebrow: 'Our Focus Areas',
      introHeading: 'Let’s connect and create impact',
      introDescription:
        'We welcome conversations with partners, healthcare innovators and industry representatives. Get in touch with the INFIKOR team.',
      regionalEyebrow: 'Regional Office Contact',
      regionalHeading: 'Our Subsidiary Companies',
    },
    blog: {
      backToBlog: 'Back to Blog & News',
      readArticle: 'Read article',
      latestUpdates: 'Latest Updates',
      publishedOn: 'Published on',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      subsidiaries: 'Filiales',
      blog: 'Blog & Actualités',
      contact: 'Contactez-nous',
    },
    header: {
      selectLanguage: 'Choisir la langue',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      languageSelectorLabel: 'Sélecteur de langue',
    },
    footer: {
      intro:
        'INFIKOR Holdings, basée à Dubaï et fondée en 2022, est un groupe visionnaire d’investissement et de gestion stratégique dédié au progrès de la santé mondiale.',
      menuHeading: 'Menu',
      supportHeading: 'Support',
      copyrightSuffix: 'Infikor. Tous droits réservés.',
    },
    home: {
      readMore: 'En savoir plus',
      browseUpdates: 'Voir les actualités',
      ourFocusAreas: 'Nos Domaines d’Action',
      whyInfikor: 'Pourquoi INFIKOR',
      subsidiaries: 'Filiales',
      subsidiariesHeading: 'Nos filiales',
      subsidiariesDescription:
        'Ces sociétés fonctionnaient avec succès avant la création d’INFIKOR en 2022 et bénéficient désormais de son leadership stratégique.',
      globalFootprint: 'Présence Mondiale',
      operatingHubs: 'Pôles Opérationnels & Canaux de Distribution',
      activeTerritories: 'Territoires Actifs',
      confirmedLocations: 'Pays d’Opération Confirmés',
      filterCountryPlaceholder: 'Filtrer un pays...',
      noMatchingLocations: 'Aucun pays ne correspond à',
      loadingMap: 'Chargement de la carte interactive...',
      useCtrlScroll: 'Utilisez Ctrl + molette pour zoomer',
    },
    subsidiaries: {
      backToSubsidiaries: 'Retour aux filiales',
      founded: 'Fondée en',
      contactDetails: 'Coordonnées',
      readMore: 'En savoir plus',
      directoryEyebrow: 'Portefeuille Opérationnel',
      directoryHeading: 'Entreprises de notre réseau',
    },
    contact: {
      leaveMessage: 'Laissez-nous un message',
      nameLabel: 'Nom',
      namePlaceholder: 'Nom complet *',
      emailLabel: 'E-mail',
      emailPlaceholder: 'E-mail *',
      phoneLabel: 'Téléphone',
      phonePlaceholder: 'N° de téléphone *',
      messageLabel: 'Message',
      messagePlaceholder: 'Commentaires',
      submit: 'Envoyer',
      thankYouPrefix: 'Merci de nous avoir contactés,',
      inquiryValidatedPrefix: 'Votre demande a été enregistrée. Vous pouvez également nous écrire à',
      sendAnother: 'Envoyer un autre message',
      headOffice: 'Siège Social',
      phone: 'Téléphone',
      email: 'E-mail',
      pageTitle: 'Contactez-nous',
      introEyebrow: 'Nos Domaines d’Action',
      introHeading: 'Connectons-nous et créons un impact',
      introDescription:
        'Nous accueillons avec plaisir les échanges avec nos partenaires, les innovateurs de la santé et les acteurs du secteur. Contactez l’équipe INFIKOR.',
      regionalEyebrow: 'Contacts des Bureaux Régionaux',
      regionalHeading: 'Nos Filiales',
    },
    blog: {
      backToBlog: 'Retour au Blog & Actualités',
      readArticle: 'Lire l’article',
      latestUpdates: 'Dernières Actualités',
      publishedOn: 'Publié le',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      about: 'О нас',
      subsidiaries: 'Дочерние компании',
      blog: 'Блог и новости',
      contact: 'Контакты',
    },
    header: {
      selectLanguage: 'Выберите язык',
      openMenu: 'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      languageSelectorLabel: 'Выбор языка',
    },
    footer: {
      intro:
        'INFIKOR Holdings, со штаб-квартирой в Дубае и основанная в 2022 году, — дальновидная инвестиционная и стратегическая управляющая группа, развивающая мировое здравоохранение.',
      menuHeading: 'Меню',
      supportHeading: 'Поддержка',
      copyrightSuffix: 'Infikor. Все права защищены.',
    },
    home: {
      readMore: 'Подробнее',
      browseUpdates: 'Все новости',
      ourFocusAreas: 'Наши направления',
      whyInfikor: 'Почему INFIKOR',
      subsidiaries: 'Дочерние компании',
      subsidiariesHeading: 'Наши дочерние компании',
      subsidiariesDescription:
        'Эти компании успешно работали до основания ИНФиКОР в 2022 году и теперь извлекают выгоду из её стратегического лидерства.',
      globalFootprint: 'Глобальное присутствие',
      operatingHubs: 'Операционные центры и каналы дистрибуции',
      activeTerritories: 'Активных территорий',
      confirmedLocations: 'Страны присутствия',
      filterCountryPlaceholder: 'Фильтр по стране...',
      noMatchingLocations: 'Нет совпадений для',
      loadingMap: 'Загрузка интерактивной карты...',
      useCtrlScroll: 'Используйте Ctrl + колесо мыши для масштаба',
    },
    subsidiaries: {
      backToSubsidiaries: 'Назад к компаниям',
      founded: 'Основана',
      contactDetails: 'Контактная информация',
      readMore: 'Подробнее',
      directoryEyebrow: 'Операционный портфель',
      directoryHeading: 'Компании нашей сети',
    },
    contact: {
      leaveMessage: 'Оставьте нам сообщение',
      nameLabel: 'Имя',
      namePlaceholder: 'Полное имя *',
      emailLabel: 'Электронная почта',
      emailPlaceholder: 'Email *',
      phoneLabel: 'Телефон',
      phonePlaceholder: 'Контактный номер *',
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Комментарий',
      submit: 'Отправить',
      thankYouPrefix: 'Спасибо за обращение,',
      inquiryValidatedPrefix: 'Ваш запрос принят. Вы также можете связаться с нами напрямую по адресу',
      sendAnother: 'Отправить ещё одно сообщение',
      headOffice: 'Головной офис',
      phone: 'Телефон',
      email: 'Эл. почта',
      pageTitle: 'Контакты',
      introEyebrow: 'Наши направления',
      introHeading: 'Давайте объединяться и создавать результат',
      introDescription:
        'Мы открыты к диалогу с партнёрами, новаторами в сфере здравоохранения и представителями отрасли. Свяжитесь с командой INFIKOR.',
      regionalEyebrow: 'Контакты региональных офисов',
      regionalHeading: 'Наши дочерние компании',
    },
    blog: {
      backToBlog: 'Назад к блогу и новостям',
      readArticle: 'Читать статью',
      latestUpdates: 'Последние новости',
      publishedOn: 'Опубликовано',
    },
  },
  uk: {
    nav: {
      home: 'Головна',
      about: 'Про нас',
      subsidiaries: 'Дочірні компанії',
      blog: 'Блог та новини',
      contact: 'Контакти',
    },
    header: {
      selectLanguage: 'Оберіть мову',
      openMenu: 'Відкрити меню навігації',
      closeMenu: 'Закрити меню навігації',
      languageSelectorLabel: 'Вибір мови',
    },
    footer: {
      intro:
        'INFIKOR Holdings зі штаб-квартирою в Дубаї, заснована у 2022 році, є інвестиційною та стратегічною групою управління, зосередженою на розвитку глобальної охорони здоров’я.',
      menuHeading: 'Меню',
      supportHeading: 'Підтримка',
      copyrightSuffix: 'Infikor. Усі права захищено.',
    },
    home: {
      readMore: 'Дізнатися більше',
      browseUpdates: 'Усі новини',
      ourFocusAreas: 'Наші напрямки',
      whyInfikor: 'Чому INFIKOR',
      subsidiaries: 'Дочірні компанії',
      subsidiariesHeading: 'Наші дочірні компанії',
      subsidiariesDescription:
        'Ці компанії успішно працювали до заснування ІНФіКОР у 2022 році і тепер отримують переваги від його стратегічного лідерства.',
      globalFootprint: 'Глобальна присутність',
      operatingHubs: 'Операційні центри та канали дистрибуції',
      activeTerritories: 'Активних територій',
      confirmedLocations: 'Підтверджені країни присутності',
      filterCountryPlaceholder: 'Пошук країни...',
      noMatchingLocations: 'Немає збігів для',
      loadingMap: 'Завантаження інтерактивної карти...',
      useCtrlScroll: 'Використовуйте Ctrl + прокрутку для масштабування',
    },
    subsidiaries: {
      backToSubsidiaries: 'Назад до компаній',
      founded: 'Засновано',
      contactDetails: 'Контактна інформація',
      readMore: 'Дізнатися більше',
      directoryEyebrow: 'Операційний портфель',
      directoryHeading: 'Компанії нашої мережі',
    },
    contact: {
      leaveMessage: 'Залиште нам повідомлення',
      nameLabel: 'Ім’я',
      namePlaceholder: 'Повне ім’я *',
      emailLabel: 'Електронна пошта',
      emailPlaceholder: 'Email *',
      phoneLabel: 'Телефон',
      phonePlaceholder: 'Контактний номер *',
      messageLabel: 'Повідомлення',
      messagePlaceholder: 'Коментар',
      submit: 'Надіслати',
      thankYouPrefix: 'Дякуємо за звернення,',
      inquiryValidatedPrefix: 'Ваш запит прийнято. Ви також можете зв’язатися з нами за адресою',
      sendAnother: 'Надіслати ще одне повідомлення',
      headOffice: 'Головний офіс',
      phone: 'Телефон',
      email: 'Ел. пошта',
      pageTitle: 'Контакти',
      introEyebrow: 'Наші напрямки',
      introHeading: 'Зв’яжіться з нами для співпраці',
      introDescription:
        'Ми раді спілкуванню з партнерами, інноваторами у сфері охорони здоров’я та представниками галузі. Звертайтеся до команди INFIKOR.',
      regionalEyebrow: 'Контакти регіональних офісів',
      regionalHeading: 'Наші дочірні компанії',
    },
    blog: {
      backToBlog: 'Назад до блогу та новин',
      readArticle: 'Читати статтю',
      latestUpdates: 'Останні новини',
      publishedOn: 'Опубліковано',
    },
  },
  de: {
    nav: {
      home: 'Startseite',
      about: 'Über uns',
      subsidiaries: 'Tochtergesellschaften',
      blog: 'Blog & News',
      contact: 'Kontakt',
    },
    header: {
      selectLanguage: 'Sprache wählen',
      openMenu: 'Navigationsmenü öffnen',
      closeMenu: 'Navigationsmenü schließen',
      languageSelectorLabel: 'Sprachauswahl',
    },
    footer: {
      intro:
        'INFIKOR Holdings mit Hauptsitz in Dubai und Gründung im Jahr 2022 ist eine visionäre Investment- und Managementgruppe für globale Gesundheitsversorgung.',
      menuHeading: 'Menü',
      supportHeading: 'Support',
      copyrightSuffix: 'Infikor. Alle Rechte vorbehalten.',
    },
    home: {
      readMore: 'Mehr erfahren',
      browseUpdates: 'Alle Neuigkeiten',
      ourFocusAreas: 'Unsere Schwerpunkte',
      whyInfikor: 'Warum INFIKOR',
      subsidiaries: 'Tochtergesellschaften',
      subsidiariesHeading: 'Unsere Tochtergesellschaften',
      subsidiariesDescription:
        'Diese Unternehmen waren bereits vor der Gründung von INFIKOR im Jahr 2022 erfolgreich tätig und profitieren nun von ihrer strategischen Führung.',
      globalFootprint: 'Globale Präsenz',
      operatingHubs: 'Operative Standorte & Vertriebskanäle',
      activeTerritories: 'Aktive Länder',
      confirmedLocations: 'Bestätigte Standorte',
      filterCountryPlaceholder: 'Land filtern...',
      noMatchingLocations: 'Keine Standorte gefunden für',
      loadingMap: 'Interaktive Karte wird geladen...',
      useCtrlScroll: 'Strg + Scrollen zum Zoomen verwenden',
    },
    subsidiaries: {
      backToSubsidiaries: 'Zurück zu den Tochtergesellschaften',
      founded: 'Gegründet',
      contactDetails: 'Kontaktdaten',
      readMore: 'Mehr erfahren',
      directoryEyebrow: 'Operatives Portfolio',
      directoryHeading: 'Unternehmen unseres Netzwerks',
    },
    contact: {
      leaveMessage: 'Hinterlassen Sie uns eine Nachricht',
      nameLabel: 'Name',
      namePlaceholder: 'Vollständiger Name *',
      emailLabel: 'E-Mail',
      emailPlaceholder: 'E-Mail *',
      phoneLabel: 'Telefon',
      phonePlaceholder: 'Telefonnummer *',
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Kommentare',
      submit: 'Absenden',
      thankYouPrefix: 'Vielen Dank für Ihre Nachricht,',
      inquiryValidatedPrefix: 'Ihre Anfrage wurde erfasst. Sie erreichen uns auch direkt unter',
      sendAnother: 'Weitere Nachricht senden',
      headOffice: 'Hauptsitz',
      phone: 'Telefon',
      email: 'E-Mail',
      pageTitle: 'Kontakt',
      introEyebrow: 'Unsere Schwerpunkte',
      introHeading: 'Lassen Sie uns gemeinsam Wirkung erzielen',
      introDescription:
        'Wir freuen uns auf den Austausch mit Partnern, Innovatoren im Gesundheitswesen und Branchenvertretern. Kontaktieren Sie das INFIKOR-Team.',
      regionalEyebrow: 'Regionale Bürokontakte',
      regionalHeading: 'Unsere Tochtergesellschaften',
    },
    blog: {
      backToBlog: 'Zurück zu Blog & News',
      readArticle: 'Artikel lesen',
      latestUpdates: 'Aktuelle Neuigkeiten',
      publishedOn: 'Veröffentlicht am',
    },
  },
};

export function getTranslations(locale?: string): StaticTranslations {
  if (locale && locale in STATIC_TRANSLATIONS) {
    return STATIC_TRANSLATIONS[locale as SupportedLocale];
  }
  return STATIC_TRANSLATIONS[DEFAULT_LOCALE];
}

export interface LocalizedSubsidiaryText {
  location: string;
  description: string;
}

const SUBSIDIARY_CARD_TRANSLATIONS: Record<
  SupportedLocale,
  Record<string, LocalizedSubsidiaryText>
> = {
  en: {
    'sky-pharma': {
      location: 'Dubai, UAE',
      description: 'Pharmaceutical sales & marketing, logistics, regulatory affairs, licensing.',
    },
    'aice-healthcare': {
      location: 'Bangalore, India',
      description: 'Eye care support services, practice development, behavioural insights for eye care professionals.',
    },
    'skymed-pharma': {
      location: 'Dubai, UAE',
      description: 'Regulatory strategy, licensing, CIS and GCC region distribution.',
    },
    'llc-solutions': {
      location: 'Ukraine',
      description: 'Pharmaceutical support services and operational consulting in Ukraine.',
    },
    'gydan-lifescience': {
      location: 'India',
      description: 'Development, manufacturing, and marketing of generic pharmaceuticals.',
    },
    blooming: {
      location: 'Ukraine',
      description: 'Sales and marketing of medical devices and nutraceuticals.',
    },
    'sance-steriles': {
      location: 'India',
      description: 'Sterile medicine manufacturing, import/export of healthcare products.',
    },
    'skynity-pharma': {
      location: 'Malaysia',
      description: 'Pharmaceutical sales and marketing, logistics, regulatory affairs, and licensing.',
    },
    'skynity-life-scince': {
      location: 'Dubai',
      description: 'Skynity Life Sciences, based in Dubai, UAE, is a strategic arm of the INFIKOR Group, overseeing the company’s retail and tender pharmaceutical operations across French-speaking Africa.',
    },
    'sance-sky-scientific': {
      location: 'GCC',
      description: 'Sance Scientific Office marks a key milestone in our GCC expansion strategy, strengthening our presence and infrastructure across the UAE, Bahrain, Qatar, and Oman.',
    },
  },
  fr: {
    'sky-pharma': {
      location: 'Dubaï, ÉAU',
      description: 'Ventes et marketing pharmaceutiques, logistique, affaires réglementaires et licences.',
    },
    'aice-healthcare': {
      location: 'Bangalore, Inde',
      description: 'Services de soutien en soins oculaires, développement de cabinets et analyses comportementales.',
    },
    'skymed-pharma': {
      location: 'Dubaï, ÉAU',
      description: 'Stratégie réglementaire, licences et distribution dans les régions CEI et CCG.',
    },
    'llc-solutions': {
      location: 'Ukraine',
      description: 'Services de soutien pharmaceutique et conseil opérationnel en Ukraine.',
    },
    'gydan-lifescience': {
      location: 'Inde',
      description: 'Développement, fabrication et commercialisation de médicaments génériques.',
    },
    blooming: {
      location: 'Ukraine',
      description: 'Vente et marketing de dispositifs médicaux et de nutraceutiques.',
    },
    'sance-steriles': {
      location: 'Inde',
      description: 'Fabrication de médicaments stériles, import/export de produits de santé.',
    },
    'skynity-pharma': {
      location: 'Malaisie',
      description: 'Ventes et marketing pharmaceutiques, logistique, affaires réglementaires et licences.',
    },
    'skynity-life-scince': {
      location: 'Dubaï',
      description: 'Skynity Life Sciences, basée à Dubaï, supervise les opérations pharmaceutiques de détail et d’appels d’offres du groupe INFIKOR en Afrique francophone.',
    },
    'sance-sky-scientific': {
      location: 'CCG',
      description: 'Sance Scientific Office renforce notre présence et notre infrastructure dans les ÉAU, à Bahreïn, au Qatar et à Oman.',
    },
  },
  ru: {
    'sky-pharma': {
      location: 'Дубай, ОАЭ',
      description: 'Фармацевтические продажи и маркетинг, логистика, регуляторные вопросы и лицензирование.',
    },
    'aice-healthcare': {
      location: 'Бангалор, Индия',
      description: 'Услуги поддержки офтальмологии, развитие клиник и аналитика для специалистов.',
    },
    'skymed-pharma': {
      location: 'Дубай, ОАЭ',
      description: 'Регуляторная стратегия, лицензирование и дистрибуция в странах СНГ и ССАГПЗ.',
    },
    'llc-solutions': {
      location: 'Украина',
      description: 'Фармацевтическая поддержка и операционный консалтинг в Украине.',
    },
    'gydan-lifescience': {
      location: 'Индия',
      description: 'Разработка, производство и маркетинг дженериков.',
    },
    blooming: {
      location: 'Украина',
      description: 'Продажа и маркетинг медицинских изделий и нутрицевтиков.',
    },
    'sance-steriles': {
      location: 'Индия',
      description: 'Производство стерильных препаратов, импорт и экспорт медицинской продукции.',
    },
    'skynity-pharma': {
      location: 'Малайзия',
      description: 'Фармацевтические продажи и маркетинг, логистика, регуляторные вопросы и лицензирование.',
    },
    'skynity-life-scince': {
      location: 'Дубай',
      description: 'Skynity Life Sciences в Дубае курирует розничные и тендерные фармацевтические операции группы INFIKOR во франкоязычной Африке.',
    },
    'sance-sky-scientific': {
      location: 'ССАГПЗ',
      description: 'Sance Scientific Office укрепляет присутствие и инфраструктуру группы в ОАЭ, Бахрейне, Катаре и Омане.',
    },
  },
  uk: {
    'sky-pharma': {
      location: 'Дубай, ОАЕ',
      description: 'Фармацевтичні продажі та маркетинг, логістика, регуляторні питання та ліцензування.',
    },
    'aice-healthcare': {
      location: 'Бангалор, Індія',
      description: 'Послуги підтримки офтальмології, розвиток практик та аналітика для фахівців.',
    },
    'skymed-pharma': {
      location: 'Дубай, ОАЕ',
      description: 'Регуляторна стратегія, ліцензування та дистрибуція в регіонах СНД і РСАДПЗ.',
    },
    'llc-solutions': {
      location: 'Україна',
      description: 'Фармацевтична підтримка та операційний консалтинг в Україні.',
    },
    'gydan-lifescience': {
      location: 'Індія',
      description: 'Розробка, виробництво та маркетинг генеричних лікарських засобів.',
    },
    blooming: {
      location: 'Україна',
      description: 'Продаж і маркетинг медичних виробів та нутрицевтиків.',
    },
    'sance-steriles': {
      location: 'Індія',
      description: 'Виробництво стерильних препаратів, імпорт і експорт продукції охорони здоров’я.',
    },
    'skynity-pharma': {
      location: 'Малайзія',
      description: 'Фармацевтичні продажі та маркетинг, логістика, регуляторні питання та ліцензування.',
    },
    'skynity-life-scince': {
      location: 'Дубай',
      description: 'Skynity Life Sciences у Дубаї координує роздрібні та тендерні фармацевтичні операції групи INFIKOR у франкомовній Африці.',
    },
    'sance-sky-scientific': {
      location: 'РСАДПЗ',
      description: 'Sance Scientific Office зміцнює нашу присутність та інфраструктуру в ОАЕ, Бахрейні, Катарі та Омані.',
    },
  },
  de: {
    'sky-pharma': {
      location: 'Dubai, VAE',
      description: 'Pharmazeutischer Vertrieb & Marketing, Logistik, Zulassungswesen und Lizenzierung.',
    },
    'aice-healthcare': {
      location: 'Bangalore, Indien',
      description: 'Unterstützungsdienste für Augenheilkunde, Praxisentwicklung und Verhaltensanalysen.',
    },
    'skymed-pharma': {
      location: 'Dubai, VAE',
      description: 'Regulatorische Strategie, Lizenzierung und Distribution in den GUS- und GCC-Regionen.',
    },
    'llc-solutions': {
      location: 'Ukraine',
      description: 'Pharmazeutische Unterstützungsdienste und operative Beratung in der Ukraine.',
    },
    'gydan-lifescience': {
      location: 'Indien',
      description: 'Entwicklung, Herstellung und Vermarktung von Generika.',
    },
    blooming: {
      location: 'Ukraine',
      description: 'Vertrieb und Marketing von Medizinprodukten und Nutrazeutika.',
    },
    'sance-steriles': {
      location: 'Indien',
      description: 'Sterile Arzneimittelherstellung, Import/Export von Gesundheitsprodukten.',
    },
    'skynity-pharma': {
      location: 'Malaysia',
      description: 'Pharmazeutischer Vertrieb & Marketing, Logistik, Zulassungswesen und Lizenzierung.',
    },
    'skynity-life-scince': {
      location: 'Dubai',
      description: 'Skynity Life Sciences mit Sitz in Dubai steuert die pharmazeutischen Einzelhandels- und Ausschreibungsgeschäfte der INFIKOR-Gruppe im frankophonen Afrika.',
    },
    'sance-sky-scientific': {
      location: 'GCC',
      description: 'Sance Scientific Office stärkt unsere Präsenz und Infrastruktur in den VAE, Bahrain, Katar und Oman.',
    },
  },
};

export function getLocalizedSubsidiaryText(
  slug: string,
  locale?: string
): LocalizedSubsidiaryText | null {
  const validLocale: SupportedLocale =
    locale && locale in SUBSIDIARY_CARD_TRANSLATIONS
      ? (locale as SupportedLocale)
      : DEFAULT_LOCALE;
  return SUBSIDIARY_CARD_TRANSLATIONS[validLocale][slug] ?? null;
}
