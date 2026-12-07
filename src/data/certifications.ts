import { Tr } from '../i18n/LanguageContext';

export type Certification = {
  id: string;
  title: string;          // intitulé du document (ou de la formation qu'il atteste)
  issuer: string;
  date?: Tr;              // absent si le document ne porte pas de date
  year?: number;          // idem : sert au badge d'année et à la période du bandeau de chiffres
  kind: Tr;
  details?: Tr;           // contenu de la formation, tel qu'il figure sur le document
  featured?: boolean;     // affiché en grande carte, en tête de son groupe
  image?: string;         // aperçu dans public/images/certifications/
};

export type CertificationGroup = { id: string; label: Tr; items: Certification[] };

const certificate: Tr = { fr: 'Certificat', en: 'Certificate', tr: 'Sertifika', zh: '证书', ru: 'Сертификат' };

const internship: Tr = { fr: 'Attestation de stage', en: 'Internship certificate', tr: 'Staj belgesi', zh: '实习证明', ru: 'Свидетельство о стажировке' };

export const certificationGroups: CertificationGroup[] = [
  {
    id: 'challenges',
    label: { fr: 'Défis et hackathons', en: 'Challenges and hackathons', tr: 'Yarışmalar ve hackathonlar', zh: '挑战赛与黑客松', ru: 'Конкурсы и хакатоны' },
    items: [
      {
        id: 'nasa-space-apps', title: 'NASA Space Apps Challenge — Galactic Problem Solver', issuer: 'NASA Space Apps Challenge',
        date: { fr: '14–15 novembre 2026', en: '14–15 November 2026', tr: '14–15 Kasım 2026', zh: '2026年11月14日至15日', ru: '14–15 ноября 2026' },
        year: 2026, featured: true,
        kind: { fr: 'Certificat de participation', en: 'Certificate of participation', tr: 'Katılım sertifikası', zh: '参与证书', ru: 'Сертификат участника' },
        image: 'nasa-space-apps-2026.jpg',
      },
    ],
  },
  {
    id: 'internships',
    label: { fr: 'Attestations de stage', en: 'Internship certificates', tr: 'Staj belgeleri', zh: '实习证明', ru: 'Свидетельства о стажировках' },
    items: [
      {
        id: 'chd-2026', title: 'Stage en maintenance biomédicale et hospitalière', issuer: 'CHD-Zou — Direction de l’Équipement et de la Maintenance',
        date: { fr: '23 mars – 12 juin 2026', en: '23 March – 12 June 2026', tr: '23 Mart – 12 Haziran 2026', zh: '2026年3月23日至6月12日', ru: '23 марта – 12 июня 2026' },
        year: 2026,
        kind: internship,
      },
      {
        id: 'chd-2025', title: 'Stage pratique', issuer: 'CHD-Zou — Direction des Équipements et de la Maintenance',
        date: { fr: '11 août – 5 septembre 2025', en: '11 August – 5 September 2025', tr: '11 Ağustos – 5 Eylül 2025', zh: '2025年8月11日至9月5日', ru: '11 августа – 5 сентября 2025' },
        year: 2025,
        kind: internship,
      },
      {
        id: 'cove-2024', title: 'Stage en maintenance des équipements', issuer: 'Hôpital de Zone de Covè',
        date: { fr: '12 août – 6 septembre 2024', en: '12 August – 6 September 2024', tr: '12 Ağustos – 6 Eylül 2024', zh: '2024年8月12日至9月6日', ru: '12 августа – 6 сентября 2024' },
        year: 2024,
        kind: internship,
      },
      {
        id: 'serib', title: 'Moteurs électriques et rembobinage', issuer: 'SERIB',
        date: { fr: '25 juillet – 1er septembre 2022', en: '25 July – 1 September 2022', tr: '25 Temmuz – 1 Eylül 2022', zh: '2022年7月25日至9月1日', ru: '25 июля – 1 сентября 2022' },
        year: 2022,
        kind: internship,
        details: {
          fr: 'Montage et démontage des moteurs électriques, entretien, rembobinage.',
          en: 'Assembly and disassembly of electric motors, maintenance, rewinding.',
          tr: 'Elektrik motorlarının montajı ve demontajı, bakım, yeniden sarım.',
          zh: '电动机的装配与拆卸、保养、重绕。',
          ru: 'Сборка и разборка электродвигателей, обслуживание, перемотка.',
        },
        image: 'serib-attestation-stage.jpg',
      },
    ],
  },
  {
    id: 'electronics',
    label: { fr: 'Électronique et électrotechnique', en: 'Electronics and electrical engineering', tr: 'Elektronik ve elektroteknik', zh: '电子与电气技术', ru: 'Электроника и электротехника' },
    items: [
      {
        id: 'aavico-test-mesure', title: 'Équipement d’essai et de mesure', issuer: 'AAVICO Académie',
        date: { fr: '7 décembre 2026', en: '7 December 2026', tr: '7 Aralık 2026', zh: '2026年12月7日', ru: '7 декабря 2026' },
        year: 2026,
        kind: { fr: 'Certificat d’achèvement, cours débutant de 3 h', en: 'Certificate of completion, 3-hour beginner course', tr: 'Tamamlama sertifikası, 3 saatlik başlangıç dersi', zh: '结业证书，3小时入门课程', ru: 'Сертификат о прохождении, начальный курс 3 часа' },
        details: {
          fr: '20 leçons terminées, 5 évaluations sur 5 réussies, score moyen de 96 %.',
          en: '20 lessons completed, 5 out of 5 assessments passed, average score of 96%.',
          tr: '20 ders tamamlandı, 5 değerlendirmenin 5’i geçildi, ortalama puan %96.',
          zh: '完成20节课程，5项测评全部通过，平均得分96%。',
          ru: 'Пройдено 20 уроков, сдано 5 из 5 тестов, средний балл 96 %.',
        },
        image: 'aavico-test-mesure.jpg',
      },
      {
        id: 'openlearn', title: 'An introduction to electronics', issuer: 'OpenLearn (The Open University)',
        date: { fr: '26 août 2026', en: '26 August 2026', tr: '26 Ağustos 2026', zh: '2026年8月26日', ru: '26 августа 2026' },
        year: 2026,
        kind: { fr: 'Attestation de participation, cours de 10 h', en: 'Statement of participation, 10-hour course', tr: 'Katılım belgesi, 10 saatlik ders', zh: '参与证明，10学时课程', ru: 'Свидетельство об участии, курс 10 часов' },
        image: 'openlearn-electronics.jpg',
      },
      {
        id: 'cefore', title: 'Formation en électronique et électrotechnique', issuer: 'CeFoRE SONON — Bohicon',
        date: { fr: '5 – 31 juillet 2021', en: '5 – 31 July 2021', tr: '5 – 31 Temmuz 2021', zh: '2021年7月5日至31日', ru: '5 – 31 июля 2021' },
        year: 2021,
        kind: { fr: 'Attestation de fin de formation', en: 'Training completion certificate', tr: 'Eğitim tamamlama belgesi', zh: '培训结业证明', ru: 'Свидетельство об окончании обучения' },
        details: {
          fr: 'Antennes paraboliques, moteurs asynchrones triphasés, systèmes solaires photovoltaïques, vidéosurveillance.',
          en: 'Satellite dishes, three-phase induction motors, photovoltaic solar systems, video surveillance.',
          tr: 'Parabolik antenler, üç fazlı asenkron motorlar, fotovoltaik güneş enerjisi sistemleri, video gözetim.',
          zh: '抛物面天线、三相异步电动机、光伏太阳能系统、视频监控。',
          ru: 'Параболические антенны, трёхфазные асинхронные двигатели, фотоэлектрические солнечные системы, видеонаблюдение.',
        },
        image: 'cefore-formation-electronique.jpg',
      },
    ],
  },
  {
    id: 'ai-data',
    label: { fr: 'Intelligence artificielle et données', en: 'Artificial intelligence and data', tr: 'Yapay zekâ ve veri', zh: '人工智能与数据', ru: 'Искусственный интеллект и данные' },
    items: [
      {
        id: 'edge-ai', title: 'Edge AI', issuer: 'Edge Impulse',
        date: { fr: '25 septembre 2026', en: '25 September 2026', tr: '25 Eylül 2026', zh: '2026年9月25日', ru: '25 сентября 2026' },
        year: 2026, kind: certificate, image: 'edge-impulse-edge-ai.jpg',
      },
      {
        id: 'force-n', title: 'Intelligence Artificielle pour tous', issuer: 'Programme FORCE-N',
        date: { fr: 'Août 2026', en: 'August 2026', tr: 'Ağustos 2026', zh: '2026年8月', ru: 'Август 2026' },
        year: 2026,
        kind: { fr: 'Attestation de réussite', en: 'Certificate of achievement', tr: 'Başarı belgesi', zh: '结业合格证明', ru: 'Свидетельство об успешном прохождении' },
        image: 'force-n-ia.jpg',
      },
      {
        id: 'prompt', title: 'Prompt Engineering', issuer: 'Sololearn',
        date: { fr: '15 mars 2026', en: '15 March 2026', tr: '15 Mart 2026', zh: '2026年3月15日', ru: '15 марта 2026' },
        year: 2026, kind: certificate, image: 'sololearn-prompt-engineering.jpg',
      },
      {
        id: 'dataviz', title: 'Visualize Your Data', issuer: 'Sololearn',
        date: { fr: '15 mars 2026', en: '15 March 2026', tr: '15 Mart 2026', zh: '2026年3月15日', ru: '15 марта 2026' },
        year: 2026, kind: certificate, image: 'sololearn-visualize-data.jpg',
      },
      {
        id: 'matlab', title: 'MATLAB Onramp', issuer: 'MathWorks',
        date: { fr: '2 février 2026', en: '2 February 2026', tr: '2 Şubat 2026', zh: '2026年2月2日', ru: '2 февраля 2026' },
        year: 2026, kind: certificate, image: 'mathworks-matlab-onramp.jpg',
      },
      { id: 'fluency-framework', title: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic', kind: certificate, image: 'anthropic-ai-fluency-framework.jpg' },
      { id: 'fluency-students', title: 'AI Fluency for students', issuer: 'Anthropic', kind: certificate, image: 'anthropic-ai-fluency-students.jpg' },
    ],
  },
];
