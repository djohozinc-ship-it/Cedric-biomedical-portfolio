import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faDroplet, faMicrochip, faMobileScreenButton, faShieldHalved, faChartLine, faScrewdriverWrench, faLeaf, faTriangleExclamation, faCircleCheck, faGaugeHigh, faNetworkWired, faVideo, faFlask, faFilePdf, faDownload, faBookOpen } from '@fortawesome/free-solid-svg-icons';
import './SacruroDetails.scss';
import { useLanguage } from '../i18n/LanguageContext';
import type { Tr } from '../i18n/LanguageContext';
import osmoseurImg from '../assets/images/sacruro/chd-zou-osmoseur.jpg';
import tdsImg from '../assets/images/sacruro/mesure-tds.jpg';
import labImg from '../assets/images/sacruro/rapport-laboratoire.jpg';
import dashboardImg from '../assets/images/sacruro/app-tableau-de-bord.jpg';
import synopticImg from '../assets/images/sacruro/app-synoptique.jpg';
import historyImg from '../assets/images/sacruro/app-historique.jpg';
import hydraulicImg from '../assets/images/sacruro/schema-hydraulique.png';
import architectureImg from '../assets/images/sacruro/architecture-electronique.jpg';
import electricalImg from '../assets/images/sacruro/schema-electrique.png';
import prototypeImg from '../assets/images/sacruro/prototype-electronique.jpg';

// Raccourci pour écrire un texte traduit : L(fr, en, tr, zh, ru).
const L = <N,>(fr: N, en: N, tr: N, zh: N, ru: N): Tr<N> => ({ fr, en, tr, zh, ru });

// Mémoire complet : le PDF est déposé dans public/documents/. Le bloc n'apparaît que si le fichier existe,
// ce qui évite un lien de téléchargement cassé.
const MEMOIRE_URL = `${process.env.PUBLIC_URL || ''}/documents/memoire-sacruro.pdf`;
const MEMOIRE_FILENAME = 'Memoire-SACRURO-Djohozin-Sossounon.pdf';

const MEMOIRE_SIZE_UNIT = L('Mo', 'MB', 'MB', '兆字节', 'МБ');

// Renvoie la taille du fichier en octets (0 si inconnue) ; le formatage et l'unité dépendent de la langue au rendu.
function useMemoire(): { bytes: number } | null {
  const [info, setInfo] = useState<{ bytes: number } | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(MEMOIRE_URL, { method: 'HEAD' })
      .then((response) => {
        if (cancelled || !response.ok) return;
        if (!(response.headers.get('content-type') || '').includes('pdf')) return; // page 404 renvoyée en HTML
        const bytes = Number(response.headers.get('content-length'));
        setInfo({ bytes: bytes > 0 ? bytes : 0 });
      })
      .catch(() => { /* hors ligne ou fichier absent : on n'affiche rien */ });
    return () => { cancelled = true; };
  }, []);
  return info;
}

type FigureData = { src: string; title: Tr; text?: Tr; variant?: 'wide' | 'portrait'; ratio?: string };

const figures: Record<'tds' | 'lab' | 'dashboard' | 'history' | 'synoptic', FigureData> = {
  tds: { src: tdsImg, title: L('Mesure du TDS sur le terrain', 'On-site TDS measurement', 'Sahada TDS ölçümü', '现场 TDS 测量', 'Измерение TDS на месте'), text: L('TDS-mètre utilisé directement sur le terrain.', 'TDS meter used directly in the field.', 'Doğrudan sahada kullanılan TDS ölçer.', '直接在现场使用的 TDS 测量仪。', 'TDS-метр, используемый непосредственно на объекте.'), variant: 'portrait', ratio: '1800 / 2400' },
  lab: { src: labImg, title: L('Rapport d’analyses de laboratoire', 'Laboratory analysis report', 'Laboratuvar analiz raporu', '实验室分析报告', 'Отчёт о лабораторных анализах'), text: L('Analyses physico-chimiques réalisées au laboratoire.', 'Physico-chemical analyses carried out in the laboratory.', 'Laboratuvarda yapılan fizikokimyasal analizler.', '在实验室完成的理化分析。', 'Физико-химические анализы, выполненные в лаборатории.'), ratio: '1418 / 928' },
  dashboard: { src: dashboardImg, title: L('Application mobile — tableau de bord', 'Mobile app — dashboard', 'Mobil uygulama — gösterge paneli', '移动应用——仪表盘', 'Мобильное приложение — панель мониторинга'), text: L('Supervision en temps réel.', 'Real-time supervision.', 'Gerçek zamanlı gözetim.', '实时监控。', 'Контроль в реальном времени.'), variant: 'portrait', ratio: '1080 / 2280' },
  history: { src: historyImg, title: L('Application mobile — historique', 'Mobile app — history', 'Mobil uygulama — geçmiş', '移动应用——历史记录', 'Мобильное приложение — история'), text: L('Historique des mesures.', 'Measurement history.', 'Ölçüm geçmişi.', '测量历史记录。', 'История измерений.'), variant: 'portrait', ratio: '1080 / 2280' },
  synoptic: { src: synopticImg, title: L('Application mobile — synoptique', 'Mobile app — synoptic view', 'Mobil uygulama — sinoptik görünüm', '移动应用——系统示意图', 'Мобильное приложение — мнемосхема'), text: L('Synoptique hydraulique.', 'Hydraulic synoptic view.', 'Hidrolik sinoptik görünüm.', '水力系统示意图。', 'Гидравлическая мнемосхема.'), ratio: '1800 / 888' },
};

// Vraie image (balise <img>) avec légende : plus de fond CSS ni de cadre vide.
const Figure = ({ src, title, text, variant = 'wide', ratio }: FigureData) => {
  const { t } = useLanguage();
  const titleText = t(title);
  const captionText = text ? t(text) : '';
  return (
    <figure className={`sacruro-figure sacruro-figure--${variant}`}>
      <button type="button" onClick={() => window.open(src, '_blank', 'noopener,noreferrer')} aria-label={`${t(L('Ouvrir en grand', 'Open full size', 'Büyük aç', '放大查看', 'Открыть в полном размере'))} : ${titleText}`} title={t(L('Cliquer pour afficher en grand', 'Click to view full size', 'Büyük görmek için tıklayın', '点击放大查看', 'Нажмите, чтобы открыть в полном размере'))}>
        <img src={src} alt={captionText ? `${titleText} — ${captionText}` : titleText} loading="lazy" decoding="async" style={ratio ? { aspectRatio: ratio } : undefined} />
      </button>
      <figcaption><strong>{titleText}</strong>{captionText ? <span>{captionText}</span> : null}</figcaption>
    </figure>
  );
};

const Section = ({ number, title, icon, children, className = '' }: { number: string; title: Tr; icon: any; children: React.ReactNode; className?: string }) => {
  const { t } = useLanguage();
  return (
    <section className={`sacruro-section ${className}`}>
      <div className="sacruro-section-heading">
        <span aria-hidden="true">{number}</span>
        <h2><FontAwesomeIcon icon={icon} /> {t(title)}</h2>
      </div>
      <div className="sacruro-section-content">{children}</div>
    </section>
  );
};

const metaTags: Tr[] = [
  L('Génie biomédical', 'Biomedical engineering', 'Biyomedikal mühendislik', '生物医学工程', 'Биомедицинская инженерия'),
  L('Automatisation', 'Automation', 'Otomasyon', '自动化', 'Автоматизация'),
  L('Électronique', 'Electronics', 'Elektronik', '电子学', 'Электроника'),
  L('IoT', 'IoT', 'IoT', '物联网', 'IoT'),
  L('Gestion de l’eau', 'Water management', 'Su yönetimi', '水资源管理', 'Управление водными ресурсами'),
  L('Protection de l\'environnement', 'Environmental protection', 'Çevre koruma', '环境保护', 'Охрана окружающей среды'),
];

const objectives: Tr[] = [
  L('Étudier les possibilités de valorisation du rejet.', 'Study the possibilities for valorizing the reject water.', 'Atık suyun değerlendirilme olanaklarını incelemek.', '研究浓水回收利用的可能性。', 'Изучить возможности полезного использования сбросной воды.'),
  L('Estimer le volume quotidien rejeté à partir des mesures de terrain.', 'Estimate the daily reject volume from field measurements.', 'Günlük atık su hacmini saha ölçümlerinden tahmin etmek.', '根据现场测量估算每日浓水排放量。', 'Оценить суточный объём сброса по результатам полевых измерений.'),
  L('Caractériser l’eau par des mesures de terrain et des analyses de laboratoire.', 'Characterize the water through field measurements and laboratory analyses.', 'Suyu saha ölçümleri ve laboratuvar analizleriyle karakterize etmek.', '通过现场测量和实验室分析对水质进行表征。', 'Охарактеризовать воду с помощью полевых измерений и лабораторных анализов.'),
  L('Concevoir l’architecture hydraulique et dimensionner les réservoirs.', 'Design the hydraulic architecture and size the tanks.', 'Hidrolik mimariyi tasarlamak ve tankları boyutlandırmak.', '设计水力系统架构并确定储水箱容量。', 'Спроектировать гидравлическую архитектуру и рассчитать объёмы резервуаров.'),
  L('Concevoir l’architecture électronique et la commande automatique des actionneurs.', 'Design the electronic architecture and the automatic control of the actuators.', 'Elektronik mimariyi ve aktüatörlerin otomatik kontrolünü tasarlamak.', '设计电子系统架构及执行器的自动控制。', 'Спроектировать электронную архитектуру и автоматическое управление исполнительными устройствами.'),
  L('Assurer la supervision des volumes, paramètres de qualité et alarmes.', 'Ensure supervision of volumes, quality parameters and alarms.', 'Hacimlerin, kalite parametrelerinin ve alarmların izlenmesini sağlamak.', '实现对水量、水质参数和报警的监控。', 'Обеспечить контроль объёмов, показателей качества и аварийных сигналов.'),
  L('Permettre la surveillance à distance et la continuité locale en cas de perte de communication.', 'Enable remote monitoring and local continuity in case of loss of communication.', 'Uzaktan izlemeyi ve iletişim kaybı durumunda yerel sürekliliği sağlamak.', '支持远程监控，并在通信中断时保持本地运行的连续性。', 'Обеспечить удалённый мониторинг и локальную непрерывность работы при потере связи.'),
  L('Évaluer les impacts économiques et environnementaux attendus.', 'Assess the expected economic and environmental impacts.', 'Beklenen ekonomik ve çevresel etkileri değerlendirmek.', '评估预期的经济和环境影响。', 'Оценить ожидаемое экономическое и экологическое воздействие.'),
];

const mainFlow: Tr[] = [
  L('Rejet de l’osmoseur', 'Reverse osmosis reject', 'Ters ozmoz atık suyu', '反渗透机浓水', 'Сброс установки обратного осмоса'),
  L('Préfiltration', 'Pre-filtration', 'Ön filtrasyon', '预过滤', 'Предфильтрация'),
  L('Réservoir tampon 1 000 L', '1,000 L buffer tank', '1.000 L tampon tank', '1 000 L 缓冲水箱', 'Буферный резервуар 1 000 л'),
  L('Pompe P0', 'Pump P0', 'P0 pompası', '水泵 P0', 'Насос P0'),
  L('Ultrafiltration', 'Ultrafiltration', 'Ultrafiltrasyon', '超滤', 'Ультрафильтрация'),
  L('Stockage 10 000 L', '10,000 L storage', '10.000 L depolama', '10 000 L 储水', 'Хранение 10 000 л'),
  L('Filtration de sortie', 'Outlet filtration', 'Çıkış filtrasyonu', '出水过滤', 'Выходная фильтрация'),
  L('Pompe P2', 'Pump P2', 'P2 pompası', '水泵 P2', 'Насос P2'),
  L('Points d’utilisation', 'Points of use', 'Kullanım noktaları', '用水点', 'Точки потребления'),
];

type ParamRow = [Tr, Tr, Tr];
const LAB = L('Laboratoire', 'Laboratory', 'Laboratuvar', '实验室', 'Лаборатория');
const FIELD = L('Terrain', 'Field', 'Saha', '现场', 'Объект');
const NO_TRACE = L('Pas de trace', 'No trace', 'İz yok', '未检出', 'Следов нет');
const paramRows: ParamRow[] = [
  [L('Turbidité', 'Turbidity', 'Bulanıklık', '浊度', 'Мутность'), L('0,713 NTU', '0.713 NTU', '0,713 NTU', '0.713 NTU', '0,713 NTU'), LAB],
  [L('Calcium', 'Calcium', 'Kalsiyum', '钙', 'Кальций'), NO_TRACE, LAB],
  [L('Magnésium', 'Magnesium', 'Magnezyum', '镁', 'Магний'), NO_TRACE, LAB],
  [L('Chlorures', 'Chlorides', 'Klorürler', '氯化物', 'Хлориды'), L('2,1 mg/L', '2.1 mg/L', '2,1 mg/L', '2.1 mg/L', '2,1 мг/л'), LAB],
  [L('Nitrates', 'Nitrates', 'Nitratlar', '硝酸盐', 'Нитраты'), L('5,75 mg/L', '5.75 mg/L', '5,75 mg/L', '5.75 mg/L', '5,75 мг/л'), LAB],
  [L('TDS', 'TDS', 'TDS', 'TDS', 'TDS'), L('39 ppm', '39 ppm', '39 ppm', '39 ppm', '39 ppm'), FIELD],
  [L('Conductivité', 'Conductivity', 'İletkenlik', '电导率', 'Электропроводность'), L('47,9 µS/cm', '47.9 µS/cm', '47,9 µS/cm', '47.9 µS/cm', '47,9 мкСм/см'), LAB],
  [L('pH', 'pH', 'pH', 'pH', 'pH'), L('6,67', '6.67', '6,67', '6.67', '6,67'), LAB],
];

const uses: Tr[] = [
  L('Chasse d’eau des toilettes', 'Toilet flushing', 'Tuvalet rezervuarı sifonu', '厕所冲水', 'Смыв в туалетах'),
  L('Arrosage des plantes et espaces verts', 'Watering of plants and green spaces', 'Bitkilerin ve yeşil alanların sulanması', '浇灌植物和绿地', 'Полив растений и зелёных зон'),
  L('Nettoyage des sols', 'Floor cleaning', 'Zemin temizliği', '地面清洁', 'Мытьё полов'),
  L('Lavage des véhicules de service', 'Washing of service vehicles', 'Servis araçlarının yıkanması', '清洗公务车辆', 'Мойка служебных автомобилей'),
];

const instruments: { name: Tr; text: Tr }[] = [
  { name: L('Niveau', 'Level', 'Seviye', '液位', 'Уровень'), text: L('JSN-SR04T ultrasonique étanche, utilisé pour suivre le niveau des réservoirs.', 'Waterproof JSN-SR04T ultrasonic sensor, used to monitor the tank levels.', 'Tank seviyelerini izlemek için kullanılan, su geçirmez JSN-SR04T ultrasonik sensör.', '防水超声波传感器 JSN-SR04T，用于监测水箱液位。', 'Водонепроницаемый ультразвуковой датчик JSN-SR04T для контроля уровня в резервуарах.') },
  { name: L('Débit', 'Flow rate', 'Debi', '流量', 'Расход'), text: L('YF-B10 à effet Hall, placé à la sortie du réservoir de stockage.', 'Hall-effect YF-B10, placed at the outlet of the storage tank.', 'Depolama tankının çıkışına yerleştirilmiş, Hall etkili YF-B10.', '霍尔效应传感器 YF-B10，安装在储水箱出口处。', 'Датчик на эффекте Холла YF-B10, установленный на выходе накопительного резервуара.') },
  { name: L('TDS / conductivité', 'TDS / conductivity', 'TDS / iletkenlik', 'TDS / 电导率', 'TDS / электропроводность'), text: L('SEN0244 DFRobot pour le suivi de la qualité physico-chimique.', 'DFRobot SEN0244 for monitoring physico-chemical quality.', 'Fizikokimyasal kalitenin izlenmesi için DFRobot SEN0244.', 'DFRobot SEN0244，用于监测理化水质。', 'DFRobot SEN0244 для контроля физико-химического качества воды.') },
  { name: L('pH', 'pH', 'pH', 'pH', 'pH'), text: L('SEN0161-V2 pour la mesure du pH.', 'SEN0161-V2 for pH measurement.', 'pH ölçümü için SEN0161-V2.', 'SEN0161-V2，用于测量 pH 值。', 'SEN0161-V2 для измерения pH.') },
  { name: L('Température', 'Temperature', 'Sıcaklık', '温度', 'Температура'), text: L('DS18B20 pour la surveillance thermique.', 'DS18B20 for thermal monitoring.', 'Termal izleme için DS18B20.', 'DS18B20，用于温度监测。', 'DS18B20 для температурного контроля.') },
];

const relayChips = ['E1 · NF · 24 V', 'E2 · NF · 24 V', 'E3 · NO · 24 V', 'E4 · NO · 24 V', 'E5 · NO · 24 V', 'E6 · NF · 24 V'];

const thresholds: { name: Tr; value: Tr }[] = [
  { name: L('pH', 'pH', 'pH', 'pH', 'pH'), value: L('6,5 – 8,5', '6.5 – 8.5', '6,5 – 8,5', '6.5 – 8.5', '6,5 – 8,5') },
  { name: L('TDS', 'TDS', 'TDS', 'TDS', 'TDS'), value: L('≤ 600 ppm', '≤ 600 ppm', '≤ 600 ppm', '≤ 600 ppm', '≤ 600 ppm') },
  { name: L('Température', 'Temperature', 'Sıcaklık', '温度', 'Температура'), value: L('≤ 37 °C', '≤ 37 °C', '≤ 37 °C', '≤ 37 °C', '≤ 37 °C') },
  { name: L('Niveau', 'Level', 'Seviye', '液位', 'Уровень'), value: L('seuils min. / max.', 'min. / max. thresholds', 'min. / maks. eşikler', '最低 / 最高阈值', 'пороги мин. / макс.') },
];

const iotFlow: Tr[] = [
  L('Application mobile', 'Mobile app', 'Mobil uygulama', '移动应用', 'Мобильное приложение'),
  L('Internet', 'Internet', 'İnternet', '互联网', 'Интернет'),
  L('MQTT', 'MQTT', 'MQTT', 'MQTT', 'MQTT'),
  L('ESP32', 'ESP32', 'ESP32', 'ESP32', 'ESP32'),
];

const economics: { value: Tr; label: Tr }[] = [
  { value: L('3 142 200 FCFA', '3,142,200 FCFA', '3.142.200 FCFA', '3,142,200 FCFA', '3 142 200 FCFA'), label: L('investissement initial estimé', 'estimated initial investment', 'tahmini ilk yatırım', '预计初始投资', 'ориентировочные первоначальные инвестиции') },
  { value: L('500 000 FCFA', '500,000 FCFA', '500.000 FCFA', '500,000 FCFA', '500 000 FCFA'), label: L('maintenance préventive et corrective estimée sur 5 ans', 'estimated preventive and corrective maintenance over 5 years', '5 yıl için tahmini önleyici ve düzeltici bakım', '预计 5 年的预防性和纠正性维护费用', 'ориентировочные затраты на профилактическое и корректирующее обслуживание за 5 лет') },
  { value: L('1 231 608 FCFA/an', '1,231,608 FCFA/year', '1.231.608 FCFA/yıl', '1,231,608 FCFA/年', '1 231 608 FCFA/год'), label: L('économie annuelle estimée', 'estimated annual savings', 'tahmini yıllık tasarruf', '预计年度节约额', 'ориентировочная годовая экономия') },
  { value: L('2 ans 9 mois', '2 years 9 months', '2 yıl 9 ay', '2 年 9 个月', '2 года 9 месяцев'), label: L('retour sur investissement estimé', 'estimated return on investment', 'tahmini yatırım geri dönüş süresi', '预计投资回收期', 'ориентировочный срок окупаемости') },
];

const perspectives: Tr[] = [
  L('Réaliser les analyses microbiologiques nécessaires avant toute mise en œuvre réelle.', 'Carry out the necessary microbiological analyses before any real-world implementation.', 'Herhangi bir gerçek uygulamadan önce gerekli mikrobiyolojik analizleri yapmak.', '在任何实际实施之前，完成必要的微生物学分析。', 'Выполнить необходимые микробиологические анализы до любого реального внедрения.'),
  L('Obtenir les autorisations environnementales et sanitaires appropriées.', 'Obtain the appropriate environmental and health authorizations.', 'Uygun çevre ve sağlık izinlerini almak.', '获得相应的环境和卫生许可。', 'Получить соответствующие экологические и санитарные разрешения.'),
  L('Étudier l’intégration éventuelle de panneaux solaires.', 'Study the possible integration of solar panels.', 'Güneş panellerinin olası entegrasyonunu incelemek.', '研究集成太阳能电池板的可能性。', 'Изучить возможность интеграции солнечных панелей.'),
  L('Évaluer une étape complémentaire de réduction des sels dissous, par exemple la déionisation capacitive ou une technologie équivalente.', 'Evaluate a complementary step to reduce dissolved salts, for example capacitive deionization or an equivalent technology.', 'Çözünmüş tuzları azaltmaya yönelik tamamlayıcı bir aşamayı, örneğin kapasitif deiyonizasyonu veya eşdeğer bir teknolojiyi değerlendirmek.', '评估用于降低溶解盐含量的补充环节，例如电容去离子或同等技术。', 'Оценить дополнительный этап снижения содержания растворённых солей, например ёмкостную деионизацию или аналогичную технологию.'),
  L('Étudier la reproductibilité du concept dans d’autres établissements hospitaliers de la zone.', 'Study the reproducibility of the concept in other hospitals in the area.', 'Konseptin bölgedeki diğer hastanelerde tekrarlanabilirliğini incelemek.', '研究该方案在本地区其他医院推广复制的可行性。', 'Изучить возможность тиражирования концепции в других больницах региона.'),
];

const technologies = ['ESP32', 'C/C++', 'ADS1115', 'MCP23017', 'TLC555', 'JSN-SR04T', 'YF-B10', 'SEN0244', 'SEN0161-V2', 'DS18B20', 'MQTT', 'WSS/TLS', 'React Native', 'Expo', 'KiCad'];

const skills: Tr[] = [
  L('Analyse d’un besoin hospitalier', 'Analysis of a hospital need', 'Hastane ihtiyacının analizi', '医院需求分析', 'Анализ потребностей больницы'),
  L('Conception hydraulique', 'Hydraulic design', 'Hidrolik tasarım', '水力设计', 'Гидравлическое проектирование'),
  L('Dimensionnement', 'Sizing', 'Boyutlandırma', '容量设计与选型', 'Расчёт и подбор параметров'),
  L('Électronique embarquée', 'Embedded electronics', 'Gömülü elektronik', '嵌入式电子', 'Встраиваемая электроника'),
  L('Acquisition analogique', 'Analog acquisition', 'Analog veri toplama', '模拟信号采集', 'Аналоговый сбор данных'),
  L('Automatisation', 'Automation', 'Otomasyon', '自动化', 'Автоматизация'),
  L('Firmware', 'Firmware', 'Yazılım (firmware)', '固件', 'Прошивка'),
  L('IoT et MQTT', 'IoT and MQTT', 'IoT ve MQTT', '物联网与 MQTT', 'IoT и MQTT'),
  L('Développement mobile', 'Mobile development', 'Mobil geliştirme', '移动应用开发', 'Мобильная разработка'),
  L('Cybersécurité appliquée', 'Applied cybersecurity', 'Uygulamalı siber güvenlik', '应用网络安全', 'Прикладная кибербезопасность'),
  L('Analyse de risques', 'Risk analysis', 'Risk analizi', '风险分析', 'Анализ рисков'),
  L('Maintenance biomédicale', 'Biomedical maintenance', 'Biyomedikal bakım', '生物医学设备维护', 'Биомедицинское обслуживание'),
  L('Évaluation économique', 'Economic evaluation', 'Ekonomik değerlendirme', '经济评估', 'Экономическая оценка'),
];

const keywords: Tr[] = [
  L('Génie biomédical', 'Biomedical engineering', 'Biyomedikal mühendislik', '生物医学工程', 'Биомедицинская инженерия'),
  L('Osmose inverse', 'Reverse osmosis', 'Ters ozmoz', '反渗透', 'Обратный осмос'),
  L('Réutilisation de l’eau', 'Water reuse', 'Suyun yeniden kullanımı', '水的再利用', 'Повторное использование воды'),
  L('ESP32', 'ESP32', 'ESP32', 'ESP32', 'ESP32'),
  L('Automatisation', 'Automation', 'Otomasyon', '自动化', 'Автоматизация'),
  L('IoT', 'IoT', 'IoT', '物联网', 'IoT'),
  L('MQTT', 'MQTT', 'MQTT', 'MQTT', 'MQTT'),
  L('Ultrafiltration', 'Ultrafiltration', 'Ultrafiltrasyon', '超滤', 'Ультрафильтрация'),
  L('React Native', 'React Native', 'React Native', 'React Native', 'React Native'),
  L('Maintenance hospitalière', 'Hospital maintenance', 'Hastane bakımı', '医院设备维护', 'Больничное обслуживание'),
];

export default function SacruroDetails() {
  const { t, lang } = useLanguage();
  const memoire = useMemoire();
  const decimalComma = lang === 'fr' || lang === 'tr' || lang === 'ru';
  const memoireSize = memoire && memoire.bytes > 0
    ? `${(memoire.bytes / 1048576).toFixed(1)}`.replace('.', decimalComma ? ',' : '.') + ` ${t(MEMOIRE_SIZE_UNIT)}`
    : '';
  const memoireNote = t(L(
    'Rapport de stage de fin de formation, soutenu le 22 juillet 2026 · EPAC / UAC',
    'End-of-program internship report, defended on 22 July 2026 · EPAC / UAC',
    'Eğitim sonu staj raporu, 22 Temmuz 2026 tarihinde savunuldu · EPAC / UAC',
    '毕业实习报告，于 2026 年 7 月 22 日答辩 · EPAC / UAC',
    'Отчёт о стажировке по окончании обучения, защищён 22 июля 2026 г. · EPAC / UAC',
  ));
  return (
    <main className="sacruro-page">
      <div className="sacruro-container">
        <button className="sacruro-back" onClick={() => { window.location.hash = ''; window.scrollTo(0, 0); }}>
          <FontAwesomeIcon icon={faArrowLeft} /> {t({ fr: 'Retour aux projets', en: 'Back to projects', tr: 'Projelere dön', zh: '返回项目列表', ru: 'Назад к проектам' })}
        </button>

        <header className="sacruro-hero">
          <div className="sacruro-hero-copy">
            <span className="sacruro-eyebrow">{t(L('PROJET DE FIN D’ÉTUDES · 22 JUILLET 2026', 'GRADUATION PROJECT · 22 JULY 2026', 'BİTİRME PROJESİ · 22 TEMMUZ 2026', '毕业设计 · 2026 年 7 月 22 日', 'ВЫПУСКНОЙ ПРОЕКТ · 22 ИЮЛЯ 2026'))}</span>
            <h1>SACRURO</h1>
            <h3>{t(L(
              'Système Automatique Connecté de Récupération et de Valorisation des Rejets d’Osmoseur au CHD/Zou',
              'Automatic Connected System for the Recovery and Valorization of Reverse Osmosis Reject Water at CHD/Zou',
              'CHD/Zou’da Ters Ozmoz Atık Suyunun Geri Kazanımı ve Değerlendirilmesi için Otomatik Bağlantılı Sistem',
              '用于回收并利用 CHD/Zou 反渗透机浓水的自动联网系统',
              'Автоматическая подключённая система рекуперации и полезного использования сбросной воды установки обратного осмоса в CHD/Zou',
            ))}</h3>
            <p className="sacruro-lead">{t(L(
              'Étude et conception d’un système automatique connecté destiné à récupérer et valoriser les rejets de l\'osmoseur de l\'unité de dialyse du Centre Hospitalier Départemental du Zou pour des usages non médicaux et non alimentaires dans le cadre de mon projet de fin d\'etude en licence de génie Biomédical option Maintenance Biomédicale et hospitaliere.',
              'Study and design of an automatic connected system intended to recover and valorize the reject water from the reverse osmosis unit of the dialysis department of the Zou Departmental Hospital Center, for non-medical and non-food uses, as part of my final-year project for the bachelor’s degree in Biomedical Engineering, Biomedical and Hospital Maintenance option.',
              'Zou Departmental Hastane Merkezi diyaliz biriminin ozmoz cihazının atık suyunu, tıbbi ve gıda dışı kullanımlar için geri kazanmak ve değerlendirmek üzere tasarlanan otomatik bağlantılı bir sistemin incelenmesi ve tasarımı; Biyomedikal Mühendisliği lisansı, Biyomedikal ve Hastane Bakımı seçeneği bitirme projem kapsamında.',
              '本项目研究并设计一套自动联网系统，用于回收并利用佐省省级医院中心（CHD/Zou）透析科反渗透机的浓水，供非医疗、非食用用途使用，是我生物医学工程学士学位（生物医学与医院设备维护方向）毕业设计的一部分。',
              'Исследование и проектирование автоматической подключённой системы для рекуперации и полезного использования сбросной воды установки обратного осмоса отделения диализа Департаментского больничного центра Зу для немедицинских и непищевых целей в рамках моего выпускного проекта на степень бакалавра по биомедицинской инженерии (специализация: биомедицинское и больничное обслуживание).',
            ))}</p>
            <div className="sacruro-meta">{metaTags.map((tag, i) => <span key={i}>{t(tag)}</span>)}</div>
            <div className="sacruro-authors"><strong>DJOHOZIN Cédric</strong><span>·</span><strong>SOSSOUNON Médessè Géraldine</strong><br/><small>{t(L(
              'Licence Professionnelle — Maintenance Biomédicale et Hospitalière · Département de Génie Biomédical · EPAC/UAC',
              'Professional Bachelor’s Degree — Biomedical and Hospital Maintenance · Department of Biomedical Engineering · EPAC/UAC',
              'Meslek Lisansı — Biyomedikal ve Hastane Bakımı · Biyomedikal Mühendisliği Bölümü · EPAC/UAC',
              '专业学士学位——生物医学与医院设备维护 · 生物医学工程系 · EPAC/UAC',
              'Профессиональный бакалавриат — биомедицинское и больничное обслуживание · Кафедра биомедицинской инженерии · EPAC/UAC',
            ))}</small></div>
          </div>
          <button type="button" className="sacruro-hero-card" style={{ backgroundImage: `linear-gradient(180deg, rgba(5,10,18,.2), rgba(5,10,18,.78)), url(${osmoseurImg})` }} onClick={() => window.open(osmoseurImg, '_blank', 'noopener,noreferrer')} aria-label={t(L('Ouvrir la photo de l’osmoseur en grand', 'Open the photo of the reverse osmosis unit full size', 'Ozmoz cihazının fotoğrafını büyük aç', '放大查看反渗透机照片', 'Открыть фото установки обратного осмоса в полном размере'))} title={t(L('Cliquer pour afficher la photo en grand', 'Click to view the photo full size', 'Fotoğrafı büyük görmek için tıklayın', '点击放大查看照片', 'Нажмите, чтобы открыть фото в полном размере'))}>
            <div className="sacruro-orbit"><FontAwesomeIcon icon={faDroplet} /></div>
            <div className="sacruro-hero-card-label">{t(L('ÉTUDE DE CONCEPTION & PRÉVALIDATION', 'DESIGN & PRE-VALIDATION STUDY', 'TASARIM VE ÖN DOĞRULAMA ÇALIŞMASI', '设计与预验证研究', 'ПРОЕКТНОЕ ИССЛЕДОВАНИЕ И ПРЕДВАРИТЕЛЬНАЯ ВАЛИДАЦИЯ'))}</div>
            <div className="sacruro-stat"><strong>{t(L('5 850 L/j', '5,850 L/day', '5.850 L/gün', '5,850 L/天', '5 850 л/сут'))}</strong><span>{t(L('rejet estimé sur la base des observations de terrain', 'reject volume estimated from field observations', 'saha gözlemlerine dayanarak tahmin edilen atık su hacmi', '根据现场观测估算的浓水排放量', 'объём сброса, оценённый по результатам наблюдений на объекте'))}</span></div>
            <div className="sacruro-stat"><strong>{t(L('10 000 L', '10,000 L', '10.000 L', '10,000 L', '10 000 л'))}</strong><span>{t(L('capacité du réservoir de stockage étudié', 'capacity of the storage tank studied', 'incelenen depolama tankının kapasitesi', '所研究储水箱的容量', 'ёмкость исследуемого накопительного резервуара'))}</span></div>
          </button>
        </header>

        {memoire ? (
          <aside className="sacruro-memoire" aria-labelledby="sacruro-memoire-title">
            <div className="sacruro-memoire-icon" aria-hidden="true"><FontAwesomeIcon icon={faFilePdf} /></div>
            <div className="sacruro-memoire-text">
              <h2 id="sacruro-memoire-title">{t({ fr: 'Mémoire complet', en: 'Full thesis', tr: 'Tezin tamamı', zh: '完整论文', ru: 'Полный текст работы' })}</h2>
              <p>{memoireNote}{memoireSize ? ` · PDF, ${memoireSize}` : ' · PDF'}</p>
            </div>
            <div className="sacruro-memoire-actions">
              <a className="sacruro-memoire-btn" href={MEMOIRE_URL} target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faBookOpen} /> {t({ fr: 'Lire en ligne', en: 'Read online', tr: 'Çevrimiçi oku', zh: '在线阅读', ru: 'Читать онлайн' })}</a>
              <a className="sacruro-memoire-btn sacruro-memoire-btn--primary" href={MEMOIRE_URL} download={MEMOIRE_FILENAME}><FontAwesomeIcon icon={faDownload} /> {t({ fr: 'Télécharger', en: 'Download', tr: 'İndir', zh: '下载', ru: 'Скачать' })}</a>
            </div>
          </aside>
        ) : null}

        <Section number="01" title={L('Contexte', 'Context', 'Bağlam', '背景', 'Контекст')} icon={faDroplet}>
          <p>{t(L(
            'Dans l’unité de dialyse du CHD-Zou, l’osmoseur permettant de produire de l\'eau adéquat pour la dialyse produit une eau traitée destinée au fonctionnement des générateurs de dialyse et un concentrat rejeté. Ce rejet est évacué alors qu’il représente un volume d’eau potentiellement valorisable pour des usages non médicaux. L’étude SACRURO part de ce constat afin de proposer une solution automatique de récupération, de surveillance et de distribution.',
            'In the dialysis unit of CHD-Zou, the reverse osmosis system that produces water suitable for dialysis yields treated water intended for the operation of the dialysis machines, and a rejected concentrate. This reject is discharged even though it represents a volume of water that could potentially be valorized for non-medical uses. The SACRURO study starts from this observation in order to propose an automatic solution for recovery, monitoring and distribution.',
            'CHD-Zou diyaliz biriminde, diyaliz için uygun su üreten ozmoz cihazı, diyaliz makinelerinin çalışması için kullanılan arıtılmış suyun yanı sıra atılan bir konsantre üretir. Bu atık, tıbbi olmayan kullanımlar için potansiyel olarak değerlendirilebilecek bir su hacmi oluşturmasına rağmen tahliye edilmektedir. SACRURO çalışması, otomatik bir geri kazanım, izleme ve dağıtım çözümü önermek üzere bu tespitten yola çıkar.',
            '在 CHD-Zou 的透析科，用于制备透析用水的反渗透机会产生供透析机运行的处理水，同时排出浓水。这部分浓水被直接排放，而其水量本可用于非医疗用途。SACRURO 研究即由此出发，提出一套自动化的回收、监测与分配方案。',
            'В отделении диализа CHD-Zou установка обратного осмоса, вырабатывающая воду надлежащего качества для диализа, производит очищенную воду для работы аппаратов диализа и сбрасываемый концентрат. Этот сброс удаляется, хотя представляет собой объём воды, потенциально пригодный для немедицинских целей. Исследование SACRURO исходит из этого наблюдения, чтобы предложить автоматическое решение для рекуперации, контроля и распределения.',
          ))}</p>
          <p>{t(L(
            'Le fonctionnement observé concerne 10 générateurs de dialyse, utilisés approximativement 10 heures par jour, du lundi au samedi.',
            'The observed operation involves 10 dialysis machines, used approximately 10 hours per day, from Monday to Saturday.',
            'Gözlemlenen çalışma, pazartesiden cumartesiye günde yaklaşık 10 saat kullanılan 10 diyaliz makinesini kapsamaktadır.',
            '所观察的运行情况涉及 10 台透析机，每天使用约 10 小时，周一至周六运行。',
            'Наблюдаемый режим работы относится к 10 аппаратам диализа, используемым примерно по 10 часов в день с понедельника по субботу.',
          ))}</p>
        </Section>
        <Section number="02" title={L('Problématique', 'Problem statement', 'Problem tanımı', '研究问题', 'Постановка проблемы')} icon={faTriangleExclamation}>
          <div className="sacruro-highlight"><p>{t(L(
            'Comment récupérer, surveiller et distribuer de facon responsable les rejets de l’osmoseur de manière contrôlée, tout en respectant les contraintes techniques, sanitaires et opérationnelles d’un environnement hospitalier ?',
            'How can the reject water from the reverse osmosis unit be recovered, monitored and distributed responsibly and in a controlled manner, while respecting the technical, health and operational constraints of a hospital environment?',
            'Ozmoz cihazının atık suyu, bir hastane ortamının teknik, sağlık ve operasyonel kısıtlarına uyularak, sorumlu ve kontrollü biçimde nasıl geri kazanılabilir, izlenebilir ve dağıtılabilir?',
            '如何在遵守医院环境的技术、卫生和运行约束的前提下，以负责任且可控的方式回收、监测并分配反渗透机的浓水？',
            'Как ответственно и контролируемо рекуперировать, контролировать и распределять сбросную воду установки обратного осмоса, соблюдая технические, санитарные и эксплуатационные ограничения больничной среды?',
          ))}</p></div>
          <p>{t(L(
            'Le rejet actuellement évacué contribue au gaspillage d’eau et peut participer aux débordements fréquents du puisard, à l’humidité persistante et à la dégradation des abords du local de traitement d’eau.',
            'The reject currently discharged contributes to water waste and may contribute to the frequent overflows of the sump, persistent dampness and the deterioration of the surroundings of the water treatment room.',
            'Şu anda tahliye edilen atık, su israfına katkıda bulunur ve su arıtma odasının çevresindeki sık taşmalara, kalıcı neme ve yıpranmaya yol açabilir.',
            '目前被排放的浓水造成水资源浪费，并可能导致集水坑频繁溢流、持续潮湿以及水处理间周边设施受损。',
            'Сбрасываемая в настоящее время вода способствует потерям воды и может быть причиной частых переполнений приямка, постоянной влажности и разрушения территории вокруг помещения водоподготовки.',
          ))}</p>
        </Section>
        <Section number="03" title={L('Objectif général', 'General objective', 'Genel amaç', '总体目标', 'Общая цель')} icon={faCircleCheck}>
          <p>{t(L(
            'Faire une caracterisation du rejet afin d\'en deduire les usages possible et Concevoir un système automatique, connecté et sécurisé permettant de récupérer les rejets de l’osmoseur du CHD-Zou pour des usages non médicaux, tout en contribuant à la réduction du gaspillage d’eau et à la protection de l’environnement et des infrastructures autour du local de traitement d’eau.',
            'To characterize the reject water in order to deduce its possible uses, and to design an automatic, connected and secure system that recovers the reject water of the CHD-Zou reverse osmosis unit for non-medical uses, while helping to reduce water waste and to protect the environment and the infrastructure around the water treatment room.',
            'Atık suyu karakterize ederek olası kullanım alanlarını belirlemek ve CHD-Zou ozmoz cihazının atık suyunu tıbbi olmayan kullanımlar için geri kazanan; aynı zamanda su israfının azaltılmasına ve su arıtma odası çevresindeki çevrenin ve altyapının korunmasına katkıda bulunan otomatik, bağlantılı ve güvenli bir sistem tasarlamak.',
            '对浓水进行表征以推断其可行用途，并设计一套自动、联网且安全的系统，回收 CHD-Zou 反渗透机的浓水用于非医疗用途，同时减少水资源浪费，保护水处理间周边的环境和基础设施。',
            'Охарактеризовать сбросную воду, чтобы определить возможные направления её использования, и разработать автоматическую, подключённую и безопасную систему, позволяющую рекуперировать сбросную воду установки обратного осмоса CHD-Zou для немедицинских целей, способствуя при этом сокращению потерь воды и защите окружающей среды и инфраструктуры вокруг помещения водоподготовки.',
          ))}</p>
        </Section>
        <Section number="04" title={L('Objectifs spécifiques', 'Specific objectives', 'Özel amaçlar', '具体目标', 'Специальные цели')} icon={faChartLine}>
          <ul className="sacruro-list">{objectives.map((item, i) => <li key={i}>{t(item)}</li>)}</ul>
        </Section>
        <Section number="05" title={L('Principe général de fonctionnement', 'General operating principle', 'Genel çalışma prensibi', '总体工作原理', 'Общий принцип работы')} icon={faNetworkWired}>
          <div className="sacruro-flow">{mainFlow.map((step, i) => <React.Fragment key={i}>{i > 0 ? <b>→</b> : null}<span>{t(step)}</span></React.Fragment>)}</div>
          <p>{t(L(
            'Une branche dédiée permet le rétrolavage de la membrane d’ultrafiltration avec la pompe P1 et les électrovannes associées. Des dispositifs de dérivation automatique et manuelle permettent de basculer vers l’eau SONEB lorsque l’eau récupérée est insuffisante ou lorsque le système doit être isolé.',
            'A dedicated branch allows backwashing of the ultrafiltration membrane with pump P1 and the associated solenoid valves. Automatic and manual bypass devices make it possible to switch to SONEB water when the recovered water is insufficient or when the system needs to be isolated.',
            'Ayrılmış bir hat, P1 pompası ve ilgili selenoid vanalar ile ultrafiltrasyon membranının ters yıkanmasını sağlar. Otomatik ve manuel baypas düzenekleri, geri kazanılan su yetersiz olduğunda veya sistemin izole edilmesi gerektiğinde SONEB suyuna geçişe olanak tanır.',
            '专用支路通过 P1 泵及相关电磁阀对超滤膜进行反冲洗。自动和手动旁通装置可在回收水不足或系统需要隔离时切换到 SONEB 供水。',
            'Отдельная ветка обеспечивает обратную промывку ультрафильтрационной мембраны с помощью насоса P1 и соответствующих электромагнитных клапанов. Устройства автоматического и ручного байпаса позволяют переключаться на воду SONEB, когда рекуперированной воды недостаточно или когда систему необходимо изолировать.',
          ))}</p>
        </Section>
        <Section number="06" title={L('Mesures réalisées sur le terrain', 'Field measurements', 'Sahada yapılan ölçümler', '现场测量', 'Измерения на объекте')} icon={faChartLine}>
          <p>{t(L(
            'Les observations de terrain ont permis d’estimer le rejet à partir des cycles de fonctionnement. Une observation expérimentale a relevé 9 L en 3 s, soit 3 L/s. Le 19 juin 2026, 13 événements de débit d’environ 15 s par heure ont été observés, soit 195 s/h et un débit moyen estimé à 585 L/h ; sur une durée de fonctionnement de 10 h/jour, cela correspond à environ 5 850 L/jour.',
            'Field observations made it possible to estimate the reject from the operating cycles. An experimental observation recorded 9 L in 3 s, i.e. 3 L/s. On 19 June 2026, 13 flow events of about 15 s per hour were observed, i.e. 195 s/h and an estimated average flow of 585 L/h; over an operating period of 10 h/day, this corresponds to approximately 5,850 L/day.',
            'Saha gözlemleri, atık suyun çalışma çevrimlerinden tahmin edilmesini sağlamıştır. Deneysel bir gözlemde 3 sn’de 9 L, yani 3 L/s ölçülmüştür. 19 Haziran 2026’da saatte yaklaşık 15 sn süren 13 debi olayı gözlemlenmiştir; bu, 195 sn/sa ve 585 L/sa’lik tahmini ortalama debiye karşılık gelir; günde 10 saatlik çalışma süresi üzerinden bu, yaklaşık 5.850 L/gün eder.',
            '现场观测使我们能够根据运行周期估算浓水排放量。一次实验观测记录到 3 s 内排出 9 L，即 3 L/s。2026 年 6 月 19 日观察到每小时 13 次、每次约 15 s 的排水事件，合计 195 s/h，估算平均流量为 585 L/h；按每天运行 10 h 计算，约合 5,850 L/天。',
            'Наблюдения на объекте позволили оценить сброс по рабочим циклам. В ходе экспериментального наблюдения зафиксировано 9 л за 3 с, то есть 3 л/с. 19 июня 2026 г. наблюдалось 13 событий расхода продолжительностью около 15 с в час, то есть 195 с/ч, а средний расход оценён в 585 л/ч; при продолжительности работы 10 ч/сут это соответствует примерно 5 850 л/сут.',
          ))}</p>
          <p>{t(L(
            'Par ailleurs, le débitmètre intégré à l’osmoseur a indiqué 1 500 L/h côté perméat et 650 L/h côté concentrat, avec un taux de récupération de 70 %. Ces deux valeurs de débit de rejet sont conservées séparément, car elles proviennent de méthodes de mesure différentes.',
            'In addition, the flowmeter built into the reverse osmosis unit indicated 1,500 L/h on the permeate side and 650 L/h on the concentrate side, with a recovery rate of 70%. These two reject flow values are kept separate because they come from different measurement methods.',
            'Ayrıca ozmoz cihazının entegre debimetresi, permeat tarafında 1.500 L/sa ve konsantre tarafında 650 L/sa değerini, %70 geri kazanım oranıyla göstermiştir. Bu iki atık debisi değeri farklı ölçüm yöntemlerinden geldiği için ayrı tutulmuştur.',
            '此外，反渗透机内置流量计显示产水侧为 1,500 L/h、浓水侧为 650 L/h，回收率为 70%。这两个浓水流量值来自不同的测量方法，因此分别保留。',
            'Кроме того, встроенный в установку обратного осмоса расходомер показал 1 500 л/ч со стороны пермеата и 650 л/ч со стороны концентрата при коэффициенте извлечения 70 %. Эти два значения расхода сброса приводятся раздельно, так как получены разными методами измерения.',
          ))}</p>
          <Figure {...figures.tds} />
        </Section>
        <Section number="07" title={L('Caractérisation physico-chimique', 'Physico-chemical characterization', 'Fizikokimyasal karakterizasyon', '理化特性分析', 'Физико-химическая характеристика')} icon={faFlask}>
          <p>{t(L(
            'La caractérisation combine les mesures réalisées directement sur le terrain et les analyses effectuées au laboratoire. Le TDS du concentrat a notamment été mesuré sur place avec un TDS-mètre, tandis que plusieurs autres paramètres ont été déterminés à partir d’analyses de laboratoire.',
            'The characterization combines measurements made directly in the field and analyses carried out in the laboratory. In particular, the TDS of the concentrate was measured on site with a TDS meter, while several other parameters were determined from laboratory analyses.',
            'Karakterizasyon, doğrudan sahada yapılan ölçümleri ve laboratuvarda gerçekleştirilen analizleri birleştirir. Özellikle konsantrenin TDS değeri sahada bir TDS ölçerle ölçülmüş, diğer birçok parametre ise laboratuvar analizlerinden belirlenmiştir.',
            '该表征结合了直接在现场完成的测量和实验室分析。其中浓水的 TDS 由 TDS 测量仪在现场测得，其余多项参数则来自实验室分析。',
            'Характеристика сочетает измерения, выполненные непосредственно на объекте, и анализы, проведённые в лаборатории. В частности, TDS концентрата был измерен на месте с помощью TDS-метра, тогда как ряд других показателей определён по результатам лабораторных анализов.',
          ))}</p>
          <div className="sacruro-table-wrap"><table><thead><tr><th>{t(L('Paramètre', 'Parameter', 'Parametre', '参数', 'Параметр'))}</th><th>{t(L('Valeur', 'Value', 'Değer', '数值', 'Значение'))}</th><th>{t(L('Origine', 'Source', 'Kaynak', '来源', 'Источник'))}</th></tr></thead><tbody>{paramRows.map((row, i) => <tr key={i}><td>{t(row[0])}</td><td>{t(row[1])}</td><td>{t(row[2])}</td></tr>)}</tbody></table></div>
          <p>{t(L(
            'Le TDS-mètre TDS-3 a été utilisé le 21 mai 2026 à 14 h 09 : eau SONEB 25 ppm, perméat 3 ppm et concentrat 39 ppm. Les résultats d’analyses de laboratoire complètent cette mesure de terrain avec la turbidité, le calcium, le magnésium, les chlorures et les nitrates, ainsi que les autres paramètres disponibles dans le rapport.',
            'The TDS-3 TDS meter was used on 21 May 2026 at 14:09: SONEB water 25 ppm, permeate 3 ppm and concentrate 39 ppm. The laboratory analysis results complement this field measurement with turbidity, calcium, magnesium, chlorides and nitrates, as well as the other parameters available in the report.',
            'TDS-3 TDS ölçer 21 Mayıs 2026’da saat 14:09’da kullanılmıştır: SONEB suyu 25 ppm, permeat 3 ppm ve konsantre 39 ppm. Laboratuvar analiz sonuçları bu saha ölçümünü bulanıklık, kalsiyum, magnezyum, klorürler ve nitratlar ile rapordaki diğer mevcut parametrelerle tamamlar.',
            '2026 年 5 月 21 日 14 时 09 分使用了 TDS-3 测量仪：SONEB 供水 25 ppm，产水 3 ppm，浓水 39 ppm。实验室分析结果以浊度、钙、镁、氯化物和硝酸盐以及报告中的其他参数补充了这项现场测量。',
            'Измеритель TDS-3 использовался 21 мая 2026 г. в 14:09: вода SONEB — 25 ppm, пермеат — 3 ppm, концентрат — 39 ppm. Результаты лабораторных анализов дополняют это полевое измерение данными о мутности, кальции, магнии, хлоридах и нитратах, а также другими показателями, приведёнными в отчёте.',
          ))}</p>
          <p>{t(L(
            'Le pH mesuré à 6,67 se situe dans la plage de surveillance retenue de 6,5 à 8,5, mais reste proche de la limite basse. Le sodium n’a pas pu être analysé en raison des contraintes du laboratoire et la microbiologie n’a pas été réalisée.',
            'The pH measured at 6.67 lies within the retained monitoring range of 6.5 to 8.5, but remains close to the lower limit. Sodium could not be analyzed because of laboratory constraints, and microbiology was not performed.',
            '6,67 olarak ölçülen pH, belirlenen 6,5 – 8,5 izleme aralığı içinde yer alır ancak alt sınıra yakındır. Sodyum, laboratuvar kısıtları nedeniyle analiz edilememiş ve mikrobiyoloji yapılmamıştır.',
            '测得的 pH 值为 6.67，处于选定的 6.5 至 8.5 监测范围内，但接近下限。由于实验室条件限制，未能分析钠含量，也未进行微生物学检测。',
            'Измеренное значение pH 6,67 находится в принятом диапазоне контроля от 6,5 до 8,5, но близко к нижней границе. Натрий не удалось проанализировать из-за ограничений лаборатории, микробиологические исследования не проводились.',
          ))}</p>
          <Figure {...figures.lab} />
          <p>{t(L(
            'Ces résultats permettent d’appuyer l’étude de valorisation, mais ils ne constituent pas une validation sanitaire définitive pour un usage direct.',
            'These results help support the valorization study, but they do not constitute a definitive health validation for direct use.',
            'Bu sonuçlar değerlendirme çalışmasını destekler ancak doğrudan kullanım için kesin bir sağlık doğrulaması oluşturmaz.',
            '这些结果有助于支撑回收利用研究，但不构成对直接使用的最终卫生验证。',
            'Эти результаты поддерживают исследование по полезному использованию, но не являются окончательным санитарным подтверждением пригодности для прямого использования.',
          ))}</p>
        </Section>
        <Section number="08" title={L('Usages envisagés', 'Envisaged uses', 'Öngörülen kullanımlar', '设想的用途', 'Предполагаемое использование')} icon={faDroplet}>
          <div className="sacruro-use-grid">{uses.map((item, i) => <span key={i}>{t(item)}</span>)}</div>
        </Section>
        <Section number="09" title={L('Architecture hydraulique', 'Hydraulic architecture', 'Hidrolik mimari', '水力系统架构', 'Гидравлическая архитектура')} icon={faDroplet}>
          <Figure ratio="2020 / 842" src={hydraulicImg} title={L('Schéma hydraulique complet du système SACRURO', 'Complete hydraulic diagram of the SACRURO system', 'SACRURO sisteminin eksiksiz hidrolik şeması', 'SACRURO 系统完整水力原理图', 'Полная гидравлическая схема системы SACRURO')} text={L('Récupération · préfiltration · stockage tampon · ultrafiltration · rétrolavage · stockage · distribution · dérivations.', 'Recovery · pre-filtration · buffer storage · ultrafiltration · backwash · storage · distribution · bypasses.', 'Geri kazanım · ön filtrasyon · tampon depolama · ultrafiltrasyon · ters yıkama · depolama · dağıtım · baypaslar.', '回收 · 预过滤 · 缓冲储存 · 超滤 · 反冲洗 · 储水 · 分配 · 旁通。', 'Рекуперация · предфильтрация · буферное хранение · ультрафильтрация · обратная промывка · хранение · распределение · байпасы.')} />
        </Section>
        <Section number="10" title={L('Instrumentation', 'Instrumentation', 'Enstrümantasyon', '检测仪表', 'Контрольно-измерительные приборы')} icon={faGaugeHigh}>
          <div className="sacruro-grid">{instruments.map((item, i) => <div key={i}><strong>{t(item.name)}</strong><p>{t(item.text)}</p></div>)}</div>
        </Section>
        <Section number="11" title={L('Architecture électronique', 'Electronic architecture', 'Elektronik mimari', '电子系统架构', 'Электронная архитектура')} icon={faMicrochip}>
          <div className="sacruro-figure-pair">
            <Figure ratio="1006 / 571" src={architectureImg} title={L('Architecture électronique', 'Electronic architecture', 'Elektronik mimari', '电子系统架构', 'Электронная архитектура')} text={L('ESP32 · acquisition · extension E/S · watchdog · commande de puissance.', 'ESP32 · acquisition · I/O expansion · watchdog · power control.', 'ESP32 · veri toplama · G/Ç genişletme · watchdog · güç kontrolü.', 'ESP32 · 数据采集 · I/O 扩展 · 看门狗 · 功率控制。', 'ESP32 · сбор данных · расширение ввода-вывода · сторожевой таймер · управление мощностью.')} />
            <Figure ratio="1322 / 915" src={electricalImg} title={L('Schéma électronique complet', 'Complete electronic schematic', 'Eksiksiz elektronik şema', '完整电子原理图', 'Полная электронная схема')} text={L('Alimentation · interfaces locales · commande des actionneurs.', 'Power supply · local interfaces · actuator control.', 'Güç kaynağı · yerel arayüzler · aktüatör kontrolü.', '电源 · 本地接口 · 执行器控制。', 'Электропитание · локальные интерфейсы · управление исполнительными устройствами.')} />
          </div>
        </Section>
        <Section number="12" title={L('Acquisition analogique', 'Analog acquisition', 'Analog veri toplama', '模拟信号采集', 'Аналоговый сбор данных')} icon={faMicrochip}>
          <p>{t(L(
            'L’ADS1115IDGS est un convertisseur analogique-numérique 16 bits à quatre entrées analogiques et interface I²C. Il est utilisé notamment pour l’acquisition du pH et de la conductivité/TDS, avec une résolution supérieure à celle des entrées analogiques intégrées de l’ESP32.',
            'The ADS1115IDGS is a 16-bit analog-to-digital converter with four analog inputs and an I²C interface. It is used in particular for the acquisition of pH and conductivity/TDS, with a higher resolution than the built-in analog inputs of the ESP32.',
            'ADS1115IDGS, dört analog girişi ve I²C arayüzü olan 16 bit’lik bir analog-dijital dönüştürücüdür. Özellikle pH ve iletkenlik/TDS verilerinin toplanmasında, ESP32’nin dahili analog girişlerinden daha yüksek çözünürlükle kullanılır.',
            'ADS1115IDGS 是一款具有四路模拟输入和 I²C 接口的 16 位模数转换器。它主要用于采集 pH 值和电导率/TDS，分辨率高于 ESP32 内置的模拟输入。',
            'ADS1115IDGS — 16-разрядный аналого-цифровой преобразователь с четырьмя аналоговыми входами и интерфейсом I²C. Он используется, в частности, для измерения pH и электропроводности/TDS и обеспечивает более высокое разрешение, чем встроенные аналоговые входы ESP32.',
          ))}</p>
        </Section>
        <Section number="13" title={L('Surveillance matérielle', 'Hardware monitoring', 'Donanımsal gözetim', '硬件监控', 'Аппаратный контроль')} icon={faShieldHalved}>
          <p>{t(L(
            'Le TLC555 est utilisé comme watchdog matériel en mode monostable. L’ESP32 envoie périodiquement un signal de maintien ; en cas d’absence de ce signal, le TLC555 déclenche une réinitialisation afin de renforcer la continuité de fonctionnement.',
            'The TLC555 is used as a hardware watchdog in monostable mode. The ESP32 periodically sends a keep-alive signal; if this signal is absent, the TLC555 triggers a reset in order to strengthen operational continuity.',
            'TLC555, monostabil modda bir donanım watchdog’u olarak kullanılır. ESP32 periyodik olarak bir canlı tutma sinyali gönderir; bu sinyal olmadığında TLC555, çalışma sürekliliğini güçlendirmek için bir sıfırlama tetikler.',
            'TLC555 以单稳态模式用作硬件看门狗。ESP32 会定期发送保活信号；若该信号缺失，TLC555 将触发复位，以增强运行的连续性。',
            'TLC555 используется как аппаратный сторожевой таймер в ждущем (моностабильном) режиме. ESP32 периодически посылает сигнал поддержания; при его отсутствии TLC555 инициирует сброс, чтобы повысить непрерывность работы.',
          ))}</p>
        </Section>
        <Section number="14" title={L('Commande de puissance', 'Power control', 'Güç kontrolü', '功率控制', 'Силовое управление')} icon={faMicrochip}>
          <p>{t(L(
            'Les actionneurs sont commandés par relais et interfaces de commutation adaptées. L’ESP32 ne pilote pas directement les bobines des relais. L’alimentation est organisée sur quatre niveaux : 5 V continu pour les capteurs et l’afficheur, 3,3 V continu pour l’ESP32 et la logique, 24 V continu pour les électrovannes et 220 V alternatif pour les pompes P0, P1 et P2.',
            'The actuators are controlled by relays and suitable switching interfaces. The ESP32 does not directly drive the relay coils. Power is organized on four levels: 5 V DC for the sensors and the display, 3.3 V DC for the ESP32 and the logic, 24 V DC for the solenoid valves and 220 V AC for pumps P0, P1 and P2.',
            'Aktüatörler röleler ve uygun anahtarlama arayüzleri ile kontrol edilir. ESP32 röle bobinlerini doğrudan sürmez. Güç beslemesi dört seviyede düzenlenmiştir: sensörler ve ekran için 5 V DC, ESP32 ve lojik için 3,3 V DC, selenoid vanalar için 24 V DC ve P0, P1 ve P2 pompaları için 220 V AC.',
            '执行器通过继电器和适配的开关接口控制，ESP32 不直接驱动继电器线圈。供电分为四个等级：传感器和显示屏使用 5 V 直流，ESP32 和逻辑电路使用 3.3 V 直流，电磁阀使用 24 V 直流，水泵 P0、P1 和 P2 使用 220 V 交流。',
            'Исполнительными устройствами управляют реле и соответствующие коммутационные интерфейсы. ESP32 не управляет катушками реле напрямую. Электропитание организовано на четырёх уровнях: 5 В постоянного тока для датчиков и дисплея, 3,3 В постоянного тока для ESP32 и логики, 24 В постоянного тока для электромагнитных клапанов и 220 В переменного тока для насосов P0, P1 и P2.',
          ))}</p>
          <div className="sacruro-chips">{relayChips.map((chip) => <span key={chip}>{chip}</span>)}</div>
          <Figure ratio="1800 / 2400" src={prototypeImg} title={L('Prototype électronique', 'Electronic prototype', 'Elektronik prototip', '电子原型', 'Электронный прототип')} text={L('Carte de commande et interfaces du prototype.', 'Control board and interfaces of the prototype.', 'Prototipin kontrol kartı ve arayüzleri.', '原型的控制板和接口。', 'Плата управления и интерфейсы прототипа.')} variant="portrait" />
        </Section>
        <Section number="15" title={L('Interface locale', 'Local interface', 'Yerel arayüz', '本地界面', 'Локальный интерфейс')} icon={faMobileScreenButton}>
          <p>{t<React.ReactNode>(L<React.ReactNode>(
            <>L’interface locale associe un avertisseur sonore, des voyants d’état et un afficheur LCD 16×2 via I²C. Le vert indique un fonctionnement normal, le jaune une situation de vigilance et le rouge une situation critique. Un voyant vert dédié signale l’appairage qui constitue une mesure de sécurité. Cinq boutons permettent les commandes <strong>Valider</strong>, <strong>Haut</strong>, <strong>Bas</strong>, <strong>Retour</strong> et <strong>Appairage</strong>.</>,
            <>The local interface combines a buzzer, status indicator lights and a 16×2 LCD display via I²C. Green indicates normal operation, yellow a situation requiring vigilance and red a critical situation. A dedicated green indicator signals pairing, which is a security measure. Five buttons provide the commands <strong>Confirm</strong>, <strong>Up</strong>, <strong>Down</strong>, <strong>Back</strong> and <strong>Pairing</strong>.</>,
            <>Yerel arayüz bir sesli uyarıcıyı, durum ışıklarını ve I²C üzerinden bağlı 16×2 LCD ekranı bir araya getirir. Yeşil normal çalışmayı, sarı dikkat gerektiren bir durumu, kırmızı ise kritik bir durumu belirtir. Güvenlik önlemi olan eşleştirmeyi ayrı bir yeşil ışık bildirir. Beş düğme <strong>Onayla</strong>, <strong>Yukarı</strong>, <strong>Aşağı</strong>, <strong>Geri</strong> ve <strong>Eşleştirme</strong> komutlarını sağlar.</>,
            <>本地界面包含蜂鸣器、状态指示灯以及通过 I²C 连接的 16×2 LCD 显示屏。绿色表示运行正常，黄色表示需要留意，红色表示严重状况。专用绿色指示灯用于提示配对，配对是一项安全措施。五个按键提供<strong>确认</strong>、<strong>上</strong>、<strong>下</strong>、<strong>返回</strong>和<strong>配对</strong>命令。</>,
            <>Локальный интерфейс включает звуковой сигнализатор, индикаторы состояния и ЖК-дисплей 16×2 с интерфейсом I²C. Зелёный цвет означает нормальную работу, жёлтый — состояние, требующее внимания, красный — критическую ситуацию. Отдельный зелёный индикатор сигнализирует о сопряжении, которое является мерой безопасности. Пять кнопок обеспечивают команды <strong>Подтвердить</strong>, <strong>Вверх</strong>, <strong>Вниз</strong>, <strong>Назад</strong> и <strong>Сопряжение</strong>.</>,
          ))}</p>
        </Section>
        <Section number="16" title={L('Automatisation', 'Automation', 'Otomasyon', '自动化', 'Автоматизация')} icon={faScrewdriverWrench}>
          <p>{t(L(
            'Le système gère automatiquement le remplissage, l’ultrafiltration, la distribution et le rétrolavage selon les niveaux, mesures et états des actionneurs. La pompe de distribution est arrêtée lorsque le niveau du réservoir tampon devient insuffisant afin d’éviter un fonctionnement à sec. À niveau maximal, l’électrovanne E1 est fermée automatiquement pour limiter le risque de débordement.',
            'The system automatically manages filling, ultrafiltration, distribution and backwashing according to the levels, measurements and actuator states. The distribution pump is stopped when the buffer tank level becomes insufficient, in order to avoid dry running. At maximum level, solenoid valve E1 is closed automatically to limit the risk of overflow.',
            'Sistem; dolum, ultrafiltrasyon, dağıtım ve ters yıkamayı seviyelere, ölçümlere ve aktüatör durumlarına göre otomatik olarak yönetir. Tampon tank seviyesi yetersiz hale geldiğinde kuru çalışmayı önlemek için dağıtım pompası durdurulur. Maksimum seviyede, taşma riskini sınırlamak için E1 selenoid vanası otomatik olarak kapatılır.',
            '系统根据液位、测量值和执行器状态，自动管理注水、超滤、分配和反冲洗。当缓冲水箱液位不足时，分配泵会停止，以避免干运转。液位达到最高时，电磁阀 E1 自动关闭，以降低溢流风险。',
            'Система автоматически управляет заполнением, ультрафильтрацией, распределением и обратной промывкой в зависимости от уровней, измерений и состояния исполнительных устройств. Распределительный насос останавливается, когда уровень в буферном резервуаре становится недостаточным, чтобы избежать работы всухую. При максимальном уровне электромагнитный клапан E1 автоматически закрывается, чтобы снизить риск переполнения.',
          ))}</p>
          <p>{t(L(
            'Le dérivatif automatique repose sur E4 et E5 : lorsque l’eau récupérée est insuffisante, E4 se ferme et E5 s’ouvre afin d’alimenter le réseau depuis la SONEB ; lorsque le volume récupéré redevient suffisant, E5 se ferme et E4 s’ouvre. Le dérivatif manuel V3/V4 permet une isolation en cas de maintenance, de panne ou de diagnostic.',
            'The automatic bypass relies on E4 and E5: when the recovered water is insufficient, E4 closes and E5 opens in order to supply the network from SONEB; when the recovered volume becomes sufficient again, E5 closes and E4 opens. The manual bypass V3/V4 allows isolation in case of maintenance, failure or diagnosis.',
            'Otomatik baypas E4 ve E5’e dayanır: geri kazanılan su yetersiz olduğunda E4 kapanır ve şebekeyi SONEB’den beslemek için E5 açılır; geri kazanılan hacim yeniden yeterli olduğunda E5 kapanır ve E4 açılır. V3/V4 manuel baypası, bakım, arıza veya teşhis durumunda izolasyona olanak tanır.',
            '自动旁通依靠 E4 和 E5 实现：当回收水不足时，E4 关闭、E5 打开，改由 SONEB 向管网供水；当回收水量重新充足时，E5 关闭、E4 打开。手动旁通 V3/V4 可在维护、故障或诊断时实现隔离。',
            'Автоматический байпас реализован на E4 и E5: когда рекуперированной воды недостаточно, E4 закрывается, а E5 открывается, чтобы подавать воду в сеть от SONEB; когда объём рекуперированной воды снова становится достаточным, E5 закрывается, а E4 открывается. Ручной байпас V3/V4 позволяет выполнить изоляцию при обслуживании, неисправности или диагностике.',
          ))}</p>
        </Section>
        <Section number="17" title={L('Seuils de surveillance', 'Monitoring thresholds', 'İzleme eşikleri', '监测阈值', 'Пороги контроля')} icon={faShieldHalved}>
          <div className="sacruro-thresholds">{thresholds.map((item, i) => <div key={i}><strong>{t(item.name)}</strong><span>{t(item.value)}</span></div>)}</div>
          <p className="sacruro-note">{t(L(
            'Le seuil TDS de 600 ppm est un seuil de conception et de surveillance retenu dans l’étude ; il ne constitue pas, à lui seul, une preuve de conformité à une norme universelle de réutilisation.',
            'The TDS threshold of 600 ppm is a design and monitoring threshold adopted in the study; on its own, it does not constitute proof of compliance with a universal reuse standard.',
            '600 ppm’lik TDS eşiği, çalışmada benimsenen bir tasarım ve izleme eşiğidir; tek başına evrensel bir yeniden kullanım standardına uygunluğun kanıtı değildir.',
            '600 ppm 的 TDS 阈值是本研究采用的设计与监测阈值；其本身并不能证明符合任何通用的再利用标准。',
            'Порог TDS 600 ppm — это проектный и контрольный порог, принятый в исследовании; сам по себе он не является доказательством соответствия какому-либо универсальному стандарту повторного использования.',
          ))}</p>
        </Section>
        <Section number="18" title={L('Connectivité IoT', 'IoT connectivity', 'IoT bağlantısı', '物联网连接', 'IoT-подключение')} icon={faNetworkWired}>
          <div className="sacruro-flow">{iotFlow.map((step, i) => <React.Fragment key={i}>{i > 0 ? <b>→</b> : null}<span>{t(step)}</span></React.Fragment>)}</div>
          <p>{t(L(
            'En mode local, l’application communique directement avec le point d’accès Wi-Fi de l’ESP32, sans dépendre d’Internet. Ce mode est utile pour la maintenance, le diagnostic, la configuration initiale et la continuité lorsque la connexion distante n’est plus disponible.',
            'In local mode, the app communicates directly with the ESP32 Wi-Fi access point, without depending on the Internet. This mode is useful for maintenance, diagnosis, initial configuration and continuity when the remote connection is no longer available.',
            'Yerel modda uygulama, İnternet’e bağımlı olmadan doğrudan ESP32’nin Wi-Fi erişim noktasıyla iletişim kurar. Bu mod; bakım, teşhis, ilk yapılandırma ve uzak bağlantı artık mevcut olmadığında süreklilik için yararlıdır.',
            '在本地模式下，应用直接与 ESP32 的 Wi-Fi 接入点通信，无需依赖互联网。该模式适用于维护、诊断、初始配置，以及远程连接不可用时保持运行连续性。',
            'В локальном режиме приложение взаимодействует напрямую с точкой доступа Wi-Fi ESP32, не завися от Интернета. Этот режим полезен для обслуживания, диагностики, начальной настройки и обеспечения непрерывности работы, когда удалённое соединение недоступно.',
          ))}</p>
        </Section>
        <Section number="19" title={L('Communication MQTT et sécurité', 'MQTT communication and security', 'MQTT iletişimi ve güvenlik', 'MQTT 通信与安全', 'Связь MQTT и безопасность')} icon={faShieldHalved}>
          <p>{t(L(
            'La communication repose sur MQTT avec étude des niveaux de qualité de service QoS 0, 1 et 2 ; le QoS 1 a été retenu pour assurer une livraison au moins une fois tout en limitant la surcharge. Les communications distantes utilisent WSS/TLS. L’accès initial passe par un appairage physique avec mécanisme de défi-réponse, les paramètres sensibles sont conservés localement de manière sécurisée et les commandes sont limitées à 10 requêtes sur 15 secondes.',
            'Communication is based on MQTT, with a study of the QoS 0, 1 and 2 quality-of-service levels; QoS 1 was selected to ensure at-least-once delivery while limiting overhead. Remote communications use WSS/TLS. Initial access goes through physical pairing with a challenge-response mechanism, sensitive parameters are stored locally in a secure manner and commands are limited to 10 requests per 15 seconds.',
            'İletişim MQTT’ye dayanır ve QoS 0, 1 ve 2 hizmet kalitesi seviyeleri incelenmiştir; en az bir kez teslimat sağlarken ek yükü sınırlamak için QoS 1 seçilmiştir. Uzak iletişimlerde WSS/TLS kullanılır. İlk erişim, meydan okuma-yanıt mekanizmalı fiziksel bir eşleştirme ile gerçekleşir, hassas parametreler yerel olarak güvenli biçimde saklanır ve komutlar 15 saniyede 10 istekle sınırlandırılmıştır.',
            '通信基于 MQTT，并对 QoS 0、1 和 2 三种服务质量等级进行了研究；最终选用 QoS 1，以保证至少送达一次，同时限制额外开销。远程通信使用 WSS/TLS。初次接入通过带有质询-响应机制的物理配对完成，敏感参数在本地安全保存，命令限制为每 15 秒最多 10 次请求。',
            'Связь основана на MQTT; были изучены уровни качества обслуживания QoS 0, 1 и 2, и выбран QoS 1 для гарантии доставки как минимум один раз при ограниченных накладных расходах. Удалённая связь использует WSS/TLS. Первоначальный доступ осуществляется через физическое сопряжение с механизмом «запрос-ответ», конфиденциальные параметры безопасно хранятся локально, а команды ограничены 10 запросами за 15 секунд.',
          ))}</p>
        </Section>
        <Section number="20" title={L('Application mobile', 'Mobile application', 'Mobil uygulama', '移动应用', 'Мобильное приложение')} icon={faMobileScreenButton}>
          <p>{t<React.ReactNode>(L<React.ReactNode>(
            <>Développée avec React Native et Expo, l’application regroupe les fonctions d’<strong>Appairage</strong>, de <strong>Tableau de bord</strong>, de <strong>Synoptique hydraulique</strong>, d’<strong>Historique</strong>, d’<strong>Assistant conversationnel</strong> et de <strong>Configuration</strong>. Le tableau de bord présente en temps réel le pH, la conductivité, le TDS, le débit, la température, les niveaux et les alarmes. L’historique conserve les 50 dernières valeurs de pH, TDS et débit. L’assistant accepte notamment les commandes <strong>Rapport</strong>, <strong>Alarmes</strong> et <strong>Exporter en PDF</strong>.</>,
            <>Developed with React Native and Expo, the app brings together the functions of <strong>Pairing</strong>, <strong>Dashboard</strong>, <strong>Hydraulic synoptic view</strong>, <strong>History</strong>, <strong>Conversational assistant</strong> and <strong>Settings</strong>. The dashboard displays pH, conductivity, TDS, flow rate, temperature, levels and alarms in real time. The history keeps the last 50 values of pH, TDS and flow rate. The assistant accepts in particular the commands <strong>Report</strong>, <strong>Alarms</strong> and <strong>Export to PDF</strong>.</>,
            <>React Native ve Expo ile geliştirilen uygulama; <strong>Eşleştirme</strong>, <strong>Gösterge paneli</strong>, <strong>Hidrolik sinoptik görünüm</strong>, <strong>Geçmiş</strong>, <strong>Sohbet asistanı</strong> ve <strong>Yapılandırma</strong> işlevlerini bir araya getirir. Gösterge paneli pH, iletkenlik, TDS, debi, sıcaklık, seviyeler ve alarmları gerçek zamanlı olarak sunar. Geçmiş, pH, TDS ve debinin son 50 değerini saklar. Asistan özellikle <strong>Rapor</strong>, <strong>Alarmlar</strong> ve <strong>PDF olarak dışa aktar</strong> komutlarını kabul eder.</>,
            <>该应用使用 React Native 和 Expo 开发，集成了<strong>配对</strong>、<strong>仪表盘</strong>、<strong>水力系统示意图</strong>、<strong>历史记录</strong>、<strong>对话助手</strong>和<strong>配置</strong>功能。仪表盘实时显示 pH 值、电导率、TDS、流量、温度、液位和报警。历史记录保存最近 50 个 pH、TDS 和流量数值。助手支持的命令包括<strong>报告</strong>、<strong>报警</strong>和<strong>导出为 PDF</strong>。</>,
            <>Приложение, разработанное на React Native и Expo, объединяет функции <strong>Сопряжения</strong>, <strong>Панели мониторинга</strong>, <strong>Гидравлической мнемосхемы</strong>, <strong>Истории</strong>, <strong>Диалогового ассистента</strong> и <strong>Конфигурации</strong>. Панель мониторинга в реальном времени отображает pH, электропроводность, TDS, расход, температуру, уровни и аварийные сигналы. История хранит последние 50 значений pH, TDS и расхода. Ассистент, в частности, принимает команды <strong>Отчёт</strong>, <strong>Аварийные сигналы</strong> и <strong>Экспорт в PDF</strong>.</>,
          ))}</p>
          <div className="sacruro-media-grid"><Figure {...figures.dashboard} /><Figure {...figures.history} /></div>
          <div className="sacruro-figure-limit"><Figure {...figures.synoptic} /></div>
        </Section>
        <Section number="21" title={L('Continuité de fonctionnement', 'Operational continuity', 'Çalışma sürekliliği', '运行连续性', 'Непрерывность работы')} icon={faShieldHalved}>
          <p>{t(L(
            'La surveillance de la communication considère l’absence de message pendant 30 secondes comme une perte de connexion et déclenche le passage automatique vers le mode local. Cette continuité de communication complète l’automatisation hydraulique, qui est conçue pour fonctionner indépendamment de la présence permanente de l’application mobile.',
            'Communication monitoring considers the absence of a message for 30 seconds as a loss of connection and triggers the automatic switch to local mode. This communication continuity complements the hydraulic automation, which is designed to operate independently of the permanent presence of the mobile app.',
            'İletişim izleme, 30 saniye boyunca mesaj alınmamasını bağlantı kaybı olarak kabul eder ve yerel moda otomatik geçişi tetikler. Bu iletişim sürekliliği, mobil uygulamanın sürekli varlığından bağımsız çalışacak şekilde tasarlanmış hidrolik otomasyonu tamamlar.',
            '通信监控将 30 秒内未收到任何消息视为连接丢失，并自动切换到本地模式。这种通信连续性对水力自动化形成补充，而水力自动化的设计本身不依赖移动应用的持续在线。',
            'Контроль связи рассматривает отсутствие сообщений в течение 30 секунд как потерю соединения и инициирует автоматический переход в локальный режим. Эта непрерывность связи дополняет гидравлическую автоматику, которая спроектирована так, чтобы работать независимо от постоянного присутствия мобильного приложения.',
          ))}</p>
        </Section>
        <Section number="22" title={L('Gestion des risques', 'Risk management', 'Risk yönetimi', '风险管理', 'Управление рисками')} icon={faTriangleExclamation}>
          <p>{t(L(
            'L’analyse de risques couvre 16 scénarios. Les criticités les plus élevées concernent notamment la qualité microbiologique (20), le débordement du réservoir tampon (16), la coupure d’alimentation (16), la non-conformité sanitaire ou réglementaire (16), le retour d’eau vers le réseau potable (15), la dégradation de la membrane d’ultrafiltration (15) et les erreurs de mesure du pH/TDS (15). Le risque de fonctionnement à sec et le colmatage des filtres sont également surveillés.',
            'The risk analysis covers 16 scenarios. The highest criticality levels concern in particular microbiological quality (20), overflow of the buffer tank (16), power failure (16), health or regulatory non-compliance (16), backflow of water into the drinking water network (15), degradation of the ultrafiltration membrane (15) and pH/TDS measurement errors (15). The risk of dry running and filter clogging are also monitored.',
            'Risk analizi 16 senaryoyu kapsar. En yüksek kritiklik düzeyleri özellikle mikrobiyolojik kalite (20), tampon tankın taşması (16), elektrik kesintisi (16), sağlık veya mevzuat uygunsuzluğu (16), suyun içme suyu şebekesine geri dönmesi (15), ultrafiltrasyon membranının bozulması (15) ve pH/TDS ölçüm hataları (15) ile ilgilidir. Kuru çalışma riski ve filtrelerin tıkanması da izlenmektedir.',
            '风险分析涵盖 16 种情景。危急程度最高的包括微生物质量（20）、缓冲水箱溢流（16）、供电中断（16）、卫生或法规不合规（16）、水倒流至饮用水管网（15）、超滤膜性能退化（15）以及 pH/TDS 测量误差（15）。干运转风险和滤器堵塞同样受到监控。',
            'Анализ рисков охватывает 16 сценариев. Наиболее высокая критичность отмечена, в частности, для микробиологического качества (20), переполнения буферного резервуара (16), отключения электропитания (16), несоответствия санитарным или нормативным требованиям (16), обратного потока воды в сеть питьевого водоснабжения (15), деградации ультрафильтрационной мембраны (15) и ошибок измерения pH/TDS (15). Риск работы всухую и засорение фильтров также находятся под контролем.',
          ))}</p>
        </Section>
        <Section number="23" title={L('Résultats économiques estimés', 'Estimated economic results', 'Tahmini ekonomik sonuçlar', '预计经济成果', 'Ориентировочные экономические результаты')} icon={faChartLine}>
          <div className="sacruro-economic">{economics.map((item, i) => <div key={i}><strong>{t(item.value)}</strong><span>{t(item.label)}</span></div>)}</div>
          <p>{t(L(
            'Sur 5 ans, l’économie estimée atteint 6 158 040 FCFA. Après prise en compte de l’investissement initial et de la maintenance estimée, l’économie nette théorique est de 2 515 840 FCFA. Ces valeurs sont des estimations économiques de l’étude et ne correspondent pas à des économies déjà réalisées.',
            'Over 5 years, the estimated savings reach 6,158,040 FCFA. After taking into account the initial investment and the estimated maintenance, the theoretical net savings amount to 2,515,840 FCFA. These values are economic estimates from the study and do not correspond to savings already achieved.',
            '5 yıl boyunca tahmini tasarruf 6.158.040 FCFA’ya ulaşır. İlk yatırım ve tahmini bakım maliyeti dikkate alındığında teorik net tasarruf 2.515.840 FCFA’dır. Bu değerler çalışmanın ekonomik tahminleridir ve halihazırda gerçekleşmiş tasarruflara karşılık gelmez.',
            '5 年内预计节约额可达 6,158,040 FCFA。扣除初始投资和预计维护费用后，理论净节约额为 2,515,840 FCFA。这些数值是本研究的经济估算，并不对应已经实现的节约。',
            'За 5 лет ориентировочная экономия достигает 6 158 040 FCFA. С учётом первоначальных инвестиций и ориентировочных затрат на обслуживание теоретическая чистая экономия составляет 2 515 840 FCFA. Эти значения являются экономическими оценками исследования и не соответствуют уже достигнутой экономии.',
          ))}</p>
        </Section>
        <Section number="24" title={L('Impact environnemental attendu', 'Expected environmental impact', 'Beklenen çevresel etki', '预期环境影响', 'Ожидаемое воздействие на окружающую среду')} icon={faLeaf}>
          <p>{t(L(
            'La récupération du rejet vise à réduire les volumes d’eau perdus et à limiter les débordements du puisard, l’infiltration, l’humidité et les dégradations potentielles des murs et fondations autour du local de traitement d’eau. Le projet s’inscrit ainsi dans une démarche de gestion plus durable de la ressource en eau en milieu hospitalier.',
            'Recovering the reject aims to reduce the volumes of water lost and to limit sump overflows, infiltration, dampness and the potential damage to walls and foundations around the water treatment room. The project thus forms part of a more sustainable approach to managing water resources in a hospital setting.',
            'Atık suyun geri kazanımı, kaybedilen su hacimlerini azaltmayı ve su arıtma odası çevresinde çukur taşmalarını, sızmayı, nemi ve duvarlarda ile temellerde oluşabilecek hasarları sınırlamayı amaçlar. Böylece proje, hastane ortamında su kaynağının daha sürdürülebilir yönetimine yönelik bir yaklaşımın parçasıdır.',
            '回收浓水旨在减少水资源损失，并限制集水坑溢流、渗漏、潮湿以及水处理间周边墙体和地基可能出现的损坏。该项目由此成为医院环境中更可持续的水资源管理做法的一部分。',
            'Рекуперация сбросной воды направлена на сокращение потерь воды и на ограничение переполнений приямка, просачивания, влажности и возможных повреждений стен и фундаментов вокруг помещения водоподготовки. Таким образом, проект вписывается в более устойчивый подход к управлению водными ресурсами в условиях больницы.',
          ))}</p>
        </Section>
        <Section number="25" title={L('Limites de l’étude', 'Limitations of the study', 'Çalışmanın sınırları', '研究局限', 'Ограничения исследования')} icon={faTriangleExclamation}>
          <p>{t(L(
            'SACRURO constitue une étude de conception et de prévalidation. Elle ne modifie pas la chaîne existante de traitement de l’eau de dialyse, ne vise pas les usages médicaux ou alimentaires, ne comporte pas d’analyse microbiologique approfondie et ne traite pas d’autres osmoseurs. Les résultats physico-chimiques disponibles ne permettent donc pas, à eux seuls, de déclarer l’eau directement réutilisable sans validations complémentaires.',
            'SACRURO is a design and pre-validation study. It does not modify the existing dialysis water treatment chain, does not target medical or food uses, does not include an in-depth microbiological analysis and does not address other reverse osmosis units. The available physico-chemical results therefore do not, on their own, allow the water to be declared directly reusable without further validation.',
            'SACRURO bir tasarım ve ön doğrulama çalışmasıdır. Mevcut diyaliz suyu arıtma hattını değiştirmez, tıbbi veya gıda amaçlı kullanımları hedeflemez, kapsamlı bir mikrobiyolojik analiz içermez ve diğer ozmoz cihazlarını ele almaz. Dolayısıyla mevcut fizikokimyasal sonuçlar, ek doğrulamalar olmadan suyun doğrudan yeniden kullanılabilir olduğunu tek başına beyan etmeye izin vermez.',
            'SACRURO 是一项设计与预验证研究。它不改变现有的透析用水处理流程，不针对医疗或食用用途，不包含深入的微生物学分析，也不涉及其他反渗透机。因此，现有的理化结果本身不足以在缺少补充验证的情况下宣称该水可直接再利用。',
            'SACRURO — это проектное исследование и предварительная валидация. Оно не изменяет существующую линию водоподготовки для диализа, не ориентировано на медицинское или пищевое использование, не включает углублённого микробиологического анализа и не затрагивает другие установки обратного осмоса. Поэтому имеющиеся физико-химические результаты сами по себе не позволяют признать воду пригодной для прямого повторного использования без дополнительной валидации.',
          ))}</p>
        </Section>
        <Section number="26" title={L('Perspectives', 'Perspectives', 'Gelecek perspektifleri', '展望', 'Перспективы')} icon={faLeaf}>
          <ul className="sacruro-list">{perspectives.map((item, i) => <li key={i}>{t(item)}</li>)}</ul>
        </Section>
        <Section number="27" title={L('Technologies utilisées', 'Technologies used', 'Kullanılan teknolojiler', '使用的技术', 'Использованные технологии')} icon={faMicrochip}>
          <div className="sacruro-techs">{technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
        </Section>
        <Section number="28" title={L('Compétences mobilisées', 'Skills applied', 'Kullanılan beceriler', '运用的能力', 'Задействованные компетенции')} icon={faScrewdriverWrench}>
          <div className="sacruro-use-grid">{skills.map((item, i) => <span key={i}>{t(item)}</span>)}</div>
        </Section>
        <Section number="29" title={L('Contribution au projet', 'Contribution to the project', 'Projeye katkı', '项目贡献', 'Вклад в проект')} icon={faScrewdriverWrench}>
          <p>{t(L(
            'Travail réalisé en binôme dans le cadre du mémoire. Le projet couvre l’étude du besoin, la conception du système, l’électronique, le firmware, la logique de contrôle, la communication IoT, l’application mobile, l’analyse des risques, la maintenance et l’évaluation économique.',
            'Work carried out as a pair as part of the thesis. The project covers the needs study, system design, electronics, firmware, control logic, IoT communication, the mobile app, risk analysis, maintenance and economic evaluation.',
            'Tez kapsamında ikili olarak yürütülen çalışma. Proje; ihtiyaç analizini, sistem tasarımını, elektroniği, yazılımı (firmware), kontrol mantığını, IoT iletişimini, mobil uygulamayı, risk analizini, bakımı ve ekonomik değerlendirmeyi kapsar.',
            '该工作由两人组成的小组在毕业论文框架内共同完成。项目涵盖需求研究、系统设计、电子电路、固件、控制逻辑、物联网通信、移动应用、风险分析、维护以及经济评估。',
            'Работа выполнена в паре в рамках дипломной работы. Проект охватывает изучение потребности, проектирование системы, электронику, прошивку, логику управления, IoT-связь, мобильное приложение, анализ рисков, обслуживание и экономическую оценку.',
          ))}</p>
        </Section>
        <Section number="30" title={L('Synthèse des apports', 'Summary of contributions', 'Katkıların özeti', '成果综述', 'Обобщение результатов')} icon={faCircleCheck}>
          <div className="sacruro-highlight"><p>{t(L(
            'SACRURO met en œuvre une démarche d’ingénierie multidisciplinaire appliquée à un problème concret de gestion de l’eau en milieu hospitalier, reliant données de terrain, caractérisation de l’eau, conception hydraulique, électronique, automatisation, IoT, sécurité, gestion des risques, maintenance et évaluation économique.',
            'SACRURO implements a multidisciplinary engineering approach applied to a concrete water management problem in a hospital setting, linking field data, water characterization, hydraulic design, electronics, automation, IoT, security, risk management, maintenance and economic evaluation.',
            'SACRURO, hastane ortamındaki somut bir su yönetimi sorununa uygulanan çok disiplinli bir mühendislik yaklaşımını hayata geçirir; saha verilerini, su karakterizasyonunu, hidrolik tasarımı, elektroniği, otomasyonu, IoT’yi, güvenliği, risk yönetimini, bakımı ve ekonomik değerlendirmeyi birbirine bağlar.',
            'SACRURO 将多学科工程方法应用于医院环境中的一个具体水资源管理问题，把现场数据、水质表征、水力设计、电子、自动化、物联网、安全、风险管理、维护和经济评估联系在一起。',
            'SACRURO реализует междисциплинарный инженерный подход к конкретной проблеме управления водными ресурсами в условиях больницы, связывая данные с объекта, характеристику воды, гидравлическое проектирование, электронику, автоматизацию, IoT, безопасность, управление рисками, обслуживание и экономическую оценку.',
          ))}</p></div>
        </Section>
        <Section number="31" title={L('Mots-clés', 'Keywords', 'Anahtar kelimeler', '关键词', 'Ключевые слова')} icon={faNetworkWired}>
          <div className="sacruro-techs">{keywords.map((item, i) => <span key={i}>{t(item)}</span>)}</div>
        </Section>
        <Section number="32" title={L('Résumé du projet', 'Project summary', 'Proje özeti', '项目摘要', 'Краткое описание проекта')} icon={faCircleCheck}>
          <p className="sacruro-home-summary">{t(L(
            'SACRURO est une étude de conception d’un système automatique et connecté destiné à récupérer et valoriser les rejets d’un osmoseur d’une unité de dialyse du CHD-Zou. Le projet combine hydraulique, électronique embarquée, automatisation, IoT, supervision mobile et analyse des risques afin de proposer une solution de réutilisation pour des usages non médicaux.',
            'SACRURO is a design study of an automatic, connected system intended to recover and valorize the reject water of a reverse osmosis unit in a dialysis department at CHD-Zou. The project combines hydraulics, embedded electronics, automation, IoT, mobile supervision and risk analysis in order to propose a reuse solution for non-medical uses.',
            'SACRURO, CHD-Zou’daki bir diyaliz biriminin ozmoz cihazının atık suyunu geri kazanmak ve değerlendirmek üzere tasarlanan otomatik ve bağlantılı bir sistemin tasarım çalışmasıdır. Proje, tıbbi olmayan kullanımlar için bir yeniden kullanım çözümü önermek amacıyla hidrolik, gömülü elektronik, otomasyon, IoT, mobil gözetim ve risk analizini bir araya getirir.',
            'SACRURO 是对一套自动联网系统的设计研究，旨在回收并利用 CHD-Zou 透析科反渗透机的浓水。项目融合水力学、嵌入式电子、自动化、物联网、移动监控和风险分析，提出面向非医疗用途的再利用方案。',
            'SACRURO — это проектное исследование автоматической подключённой системы, предназначенной для рекуперации и полезного использования сбросной воды установки обратного осмоса отделения диализа CHD-Zou. Проект объединяет гидравлику, встраиваемую электронику, автоматизацию, IoT, мобильный контроль и анализ рисков, чтобы предложить решение для повторного использования воды в немедицинских целях.',
          ))}</p>
        </Section>
        <Section number="33" title={L('Démonstration de la supervision en temps réel', 'Real-time supervision demonstration', 'Gerçek zamanlı gözetim gösterimi', '实时监控演示', 'Демонстрация контроля в реальном времени')} icon={faVideo}>
          <p>{t(L(
            'La démonstration montre la chaîne complète de supervision : des potentiomètres sont utilisés pour simuler les signaux de capteurs, leurs valeurs sont transmises à l’ESP32, puis l’ESP32 envoie les données à l’application mobile. La vidéo illustre ainsi la réception et l’affichage des données en temps réel. Cette démonstration valide la chaîne de communication et de supervision du prototype ; elle ne constitue pas une validation métrologique des capteurs réels.',
            'The demonstration shows the complete supervision chain: potentiometers are used to simulate the sensor signals, their values are transmitted to the ESP32, and the ESP32 then sends the data to the mobile app. The video thus illustrates the reception and display of data in real time. This demonstration validates the prototype’s communication and supervision chain; it does not constitute a metrological validation of the actual sensors.',
            'Gösterim, eksiksiz gözetim zincirini sunar: sensör sinyallerini simüle etmek için potansiyometreler kullanılır, değerleri ESP32’ye iletilir ve ardından ESP32 verileri mobil uygulamaya gönderir. Video böylece verilerin gerçek zamanlı alınmasını ve görüntülenmesini gösterir. Bu gösterim, prototipin iletişim ve gözetim zincirini doğrular; gerçek sensörlerin metrolojik doğrulaması anlamına gelmez.',
            '演示展示了完整的监控链路：使用电位器模拟传感器信号，其数值被传送到 ESP32，再由 ESP32 将数据发送到移动应用。视频由此呈现了数据的实时接收与显示。该演示验证的是原型的通信与监控链路，并不构成对实际传感器的计量学验证。',
            'Демонстрация показывает полную цепочку контроля: потенциометры используются для имитации сигналов датчиков, их значения передаются на ESP32, а затем ESP32 отправляет данные в мобильное приложение. Таким образом, видео иллюстрирует приём и отображение данных в реальном времени. Эта демонстрация подтверждает работоспособность цепочки связи и контроля прототипа; она не является метрологической валидацией реальных датчиков.',
          ))}</p>
          <div className="sacruro-video-embed" style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', aspectRatio: '16 / 9', borderRadius: '24px', overflow: 'hidden', background: '#070a0f', border: '1px solid rgba(255,255,255,.12)', boxShadow: '0 30px 80px rgba(0,0,0,.3)' }}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/P_qlPUA7tLQ?rel=0&modestbranding=1"
              title={t(L('Démonstration vidéo du système SACRURO', 'Video demonstration of the SACRURO system', 'SACRURO sisteminin video gösterimi', 'SACRURO 系统视频演示', 'Видеодемонстрация системы SACRURO'))}
              loading="eager"
              style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </Section>
      </div>
    </main>
  );
}
