import { Tr } from '../i18n/LanguageContext';

export type EventPhoto = { file: string; caption: Tr };   // fichier dans public/images/events/
export type PortfolioEvent = {
  id: string;
  title: Tr;
  date: Tr;
  description: Tr;
  videos?: { file: string; poster: string; ratio: number; caption: Tr }[];  // fichiers dans public/videos/
  photos: EventPhoto[];
};

const p = (file: string, fr: string, en: string, tr: string, zh: string, ru: string): EventPhoto => ({ file, caption: { fr, en, tr, zh, ru } });

export const portfolioEvents: PortfolioEvent[] = [
  {
    id: 'usst',
    title: { fr: 'Activité scientifique avec l’USST sur un prototype biomédical', en: 'Scientific activity with USST on a biomedical prototype', tr: 'USST ile biyomedikal prototip üzerine bilimsel etkinlik', zh: '与上海理工大学（USST）开展的生物医学样机科研活动', ru: 'Научная работа с USST над биомедицинским прототипом' },
    date: { fr: 'Juillet 2026 · deux semaines', en: 'July 2026 · two weeks', tr: 'Temmuz 2026 · iki hafta', zh: '2026年7月 · 两周', ru: 'Июль 2026 · две недели' },
    description: {
      fr: 'Participation volontaire pendant deux semaines à une activité scientifique menée avec l’University of Shanghai for Science and Technology (USST), en collaboration avec le département de Génie Biomédical de l’École Polytechnique d’Abomey-Calavi (EPAC). Formation à l’utilisation d’un prototype biomédical, collecte de données physiologiques (signal PPG, taille, poids et pression artérielle) et transmission des données pour leur traitement et l’amélioration du prototype.',
      en: 'Two weeks of voluntary participation in a scientific activity run with the University of Shanghai for Science and Technology (USST), in collaboration with the Biomedical Engineering department of the Polytechnic School of Abomey-Calavi (EPAC). Training on the use of a biomedical prototype, collection of physiological data (PPG signal, height, weight and blood pressure), and transfer of the data for processing and to improve the prototype.',
      tr: 'University of Shanghai for Science and Technology (USST) ile, Abomey-Calavi Politeknik Okulu (EPAC) Biyomedikal Mühendisliği bölümü iş birliğiyle yürütülen bilimsel etkinliğe iki hafta gönüllü katılım. Biyomedikal bir prototipin kullanımı eğitimi, fizyolojik verilerin (PPG sinyali, boy, kilo ve kan basıncı) toplanması ve işlenmesi ile prototipin geliştirilmesi için verilerin iletilmesi.',
      zh: '自愿参加为期两周的科研活动，该活动由上海理工大学（USST）与阿波美卡拉维理工学院（EPAC）生物医学工程系合作开展。接受生物医学样机使用培训，采集生理数据（PPG信号、身高、体重和血压），并传送数据用于处理和样机改进。',
      ru: 'Добровольное участие в течение двух недель в научной работе с University of Shanghai for Science and Technology (USST) совместно с кафедрой биомедицинской инженерии Политехнической школы Абомей-Калави (EPAC). Обучение работе с биомедицинским прототипом, сбор физиологических данных (сигнал ФПГ, рост, вес и артериальное давление) и передача данных для обработки и доработки прототипа.',
    },
    photos: [
      p('usst-mesure.jpg', 'Prototype en test au poignet (mesures non validées)', 'Wrist prototype under test (unvalidated readings)', 'Bilekte test edilen prototip (doğrulanmamış ölçümler)', '腕部样机测试中（读数未经验证）', 'Тестирование прототипа на запястье (показания не проверены)'),
      p('usst-prototype.jpg', 'Prototype ouvert', 'Opened prototype', 'Açık prototip', '打开的样机', 'Прототип в открытом корпусе'),
      p('usst-carte.jpg', 'Carte électronique du prototype', 'Prototype circuit board', 'Prototipin elektronik kartı', '样机电路板', 'Плата прототипа'),
      p('usst-boitier.jpg', 'Électronique dans son boîtier', 'Electronics in the enclosure', 'Muhafaza içindeki elektronik', '外壳内的电子元件', 'Электроника в корпусе'),
      p('usst-presentation.jpg', 'Présentation sur le signal PPG', 'Presentation on the PPG signal', 'PPG sinyali sunumu', 'PPG信号讲解', 'Презентация о сигнале ФПГ'),
      p('usst-groupe.jpg', 'Moment d’échange au laboratoire', 'Group session in the lab', 'Laboratuvarda grup çalışması', '实验室交流', 'Встреча группы в лаборатории'),
    ],
  },
  {
    id: 'nexo',
    title: { fr: 'Système de traitement d’eau potable NEXO', en: 'NEXO drinking water treatment system', tr: 'NEXO içme suyu arıtma sistemi', zh: 'NEXO饮用水处理系统', ru: 'Система очистки питьевой воды NEXO' },
    date: { fr: 'Avril 2026', en: 'April 2026', tr: 'Nisan 2026', zh: '2026年4月', ru: 'Апрель 2026' },
    description: {
      fr: 'Formation sur le système de traitement d’eau potable NEXO et aide à son installation.',
      en: 'Training on the NEXO drinking water treatment system and assistance with its installation.',
      tr: 'NEXO içme suyu arıtma sistemi eğitimi ve kurulumuna yardım.',
      zh: '接受NEXO饮用水处理系统培训并协助安装。',
      ru: 'Обучение работе с системой очистки питьевой воды NEXO и помощь в её установке.',
    },
    photos: [
      p('nexo-installation.jpg', 'Démonstration sur l’appareil', 'Demonstration on the unit', 'Cihaz üzerinde uygulamalı anlatım', '设备现场演示', 'Демонстрация на установке'),
      p('nexo-atelier.jpg', 'Travail à l’atelier', 'Work in the workshop', 'Atölye çalışması', '车间工作', 'Работа в мастерской'),
      p('nexo-interieur.jpg', 'Intérieur de l’appareil', 'Inside the unit', 'Cihazın içi', '设备内部', 'Внутреннее устройство'),
    ],
  },
  {
    id: 'respirateur',
    title: { fr: 'Respirateur de réanimation CARESCAPE R860', en: 'CARESCAPE R860 intensive care ventilator', tr: 'CARESCAPE R860 yoğun bakım solunum cihazı', zh: 'CARESCAPE R860重症监护呼吸机', ru: 'Аппарат ИВЛ CARESCAPE R860 для реанимации' },
    date: { fr: 'Avril 2026', en: 'April 2026', tr: 'Nisan 2026', zh: '2026年4月', ru: 'Апрель 2026' },
    description: {
      fr: 'Formation sur le respirateur de réanimation CARESCAPE R860 (GE Healthcare).',
      en: 'Training on the CARESCAPE R860 intensive care ventilator (GE Healthcare).',
      tr: 'CARESCAPE R860 yoğun bakım solunum cihazı (GE Healthcare) eğitimi.',
      zh: '接受CARESCAPE R860重症监护呼吸机（GE Healthcare）培训。',
      ru: 'Обучение работе с аппаратом ИВЛ для реанимации CARESCAPE R860 (GE Healthcare).',
    },
    photos: [
      p('respirateur-carescape.jpg', 'Respirateur CARESCAPE R860', 'CARESCAPE R860 ventilator', 'CARESCAPE R860 solunum cihazı', 'CARESCAPE R860呼吸机', 'Аппарат ИВЛ CARESCAPE R860'),
    ],
  },
  {
    id: 'conference-prostate',
    title: { fr: 'Conférence sur le diagnostic du cancer de la prostate par imagerie médicale', en: 'Conference on prostate cancer diagnosis through medical imaging', tr: 'Tıbbi görüntüleme ile prostat kanseri tanısı konferansı', zh: '医学影像诊断前列腺癌主题讲座', ru: 'Конференция о диагностике рака предстательной железы методами медицинской визуализации' },
    date: { fr: 'Novembre 2025', en: 'November 2025', tr: 'Kasım 2025', zh: '2025年11月', ru: 'Ноябрь 2025' },
    description: {
      fr: 'Participation à l’animation d’une conférence sur les technologies d’imagerie médicale utilisées pour le diagnostic du cancer de la prostate. Elle s’est tenue dans le cadre de Novembre bleu, mois de sensibilisation à ce cancer, et était organisée par l’Amicale du Département de Génie Biomédical de l’EPAC.',
      en: 'Took part in leading a conference on the medical imaging technologies used to diagnose prostate cancer. It was held for Blue November, the awareness month for this cancer, and organised by the Biomedical Engineering Department Alumni Association of EPAC.',
      tr: 'Prostat kanserinin tanısında kullanılan tıbbi görüntüleme teknolojilerine ilişkin bir konferansın sunumuna katıldım. Konferans, bu kanserle ilgili farkındalık ayı olan Mavi Kasım kapsamında, EPAC Biyomedikal Mühendisliği Bölümü Mezunlar Derneği tarafından düzenlendi.',
      zh: '参与主持一场关于前列腺癌诊断所用医学影像技术的讲座。讲座在“蓝色十一月”（前列腺癌关注月）期间举行，由EPAC生物医学工程系校友会组织。',
      ru: 'Участие в проведении конференции о технологиях медицинской визуализации для диагностики рака предстательной железы. Она прошла в рамках «Синего ноября» — месяца осведомлённости об этом раке — и была организована Ассоциацией выпускников кафедры биомедицинской инженерии EPAC.',
    },
    videos: [
      { file: 'conference-prostate.mp4', ratio: 810 / 796, poster: 'conference-prostate-poster.jpg', caption: { fr: 'Extrait de la conférence à l’EPAC', en: 'Excerpt from the conference at EPAC', tr: 'EPAC’taki konferanstan bir bölüm', zh: 'EPAC讲座片段', ru: 'Фрагмент конференции в EPAC' } },
    ],
    photos: [],
  },
  {
    id: 'italian-training',
    title: { fr: 'Formation d’introduction au machine learning et à l’impression 3D', en: 'Introductory training in machine learning and 3D printing', tr: 'Makine öğrenmesi ve 3B baskıya giriş eğitimi', zh: '机器学习与3D打印入门培训', ru: 'Вводное обучение машинному обучению и 3D-печати' },
    date: { fr: 'Novembre 2025 · deux jours', en: 'November 2025 · two days', tr: 'Kasım 2025 · iki gün', zh: '2025年11月 · 两天', ru: 'Ноябрь 2025 · два дня' },
    description: {
      fr: 'Formation d’introduction de deux jours au machine learning et à l’impression 3D, animée par des formateurs venus d’Italie.',
      en: 'Two-day introductory training in machine learning and 3D printing, led by trainers from Italy.',
      tr: 'İtalya’dan gelen eğitmenlerin verdiği, iki gün süren makine öğrenmesi ve 3B baskıya giriş eğitimi.',
      zh: '由来自意大利的培训师讲授的为期两天的机器学习与3D打印入门培训。',
      ru: 'Двухдневное вводное обучение машинному обучению и 3D-печати, проведённое преподавателями из Италии.',
    },
    videos: [
      { file: 'formation-italienne-son.mp4', ratio: 540 / 960, poster: 'formation-italienne-poster.jpg', caption: { fr: 'Sortie de découverte avec les formateurs', en: 'Educational field trip with instructors', tr: 'Eğitmenlerle eğitim gezisi', zh: '与导师一起进行的学习参观', ru: 'Учебная экскурсия с преподавателями' } },
      { file: 'piece-imprimee.mp4', ratio: 720 / 1280, poster: 'piece-imprimee-poster.jpg', caption: { fr: 'La pièce imprimée en 3D', en: 'The 3D-printed part', tr: '3B baskı parça', zh: '3D打印成品', ru: 'Деталь, напечатанная на 3D-принтере' } },
    ],
    photos: [
      p('it-imprimante.jpg', 'Imprimante 3D utilisée', '3D printer used', 'Kullanılan 3B yazıcı', '使用的3D打印机', 'Используемый 3D-принтер'),
      p('it-plateau.jpg', 'Début d’une impression', 'Start of a print', 'Baskının başlangıcı', '打印开始', 'Начало печати'),
      p('it-impression.jpg', 'Impression en cours', 'Print in progress', 'Devam eden baskı', '打印进行中', 'Идёт печать'),
      p('it-piece.jpg', 'Pièce imprimée', 'Printed part', 'Basılan parça', '打印成品', 'Напечатанная деталь'),
    ],
  },
];
