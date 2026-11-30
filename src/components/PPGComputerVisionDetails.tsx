import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faCircleCheck, faImages, faTriangleExclamation, faXmark } from '@fortawesome/free-solid-svg-icons';
import '../assets/styles/PPGComputerVisionDetails.scss';
import { Tr, useLanguage } from '../i18n/LanguageContext';

const publicUrl = process.env.PUBLIC_URL || '';

type Capture = { src: string; title: Tr; caption: Tr; alt: Tr };

const prototypeCapture: Capture = {
    src: `${publicUrl}/images/projects/ppg/signal-ppg-brut.jpg`,
    title: {
        fr: 'Prototype en fonctionnement',
        en: 'Prototype in operation',
        tr: 'Çalışan prototip',
        zh: '运行中的原型',
        ru: 'Прототип в работе',
    },
    alt: {
        fr: 'Capture du prototype : fenêtre HealthVision avec la région analysée sur le visage, fenêtre Signal, fenêtre Mask et valeurs B, G, R affichées dans la console',
        en: 'Screenshot of the prototype: HealthVision window with the analyzed region on the face, Signal window, Mask window and B, G, R values printed in the console',
        tr: 'Prototipin ekran görüntüsü: yüz üzerinde analiz edilen bölgeyi gösteren HealthVision penceresi, Signal penceresi, Mask penceresi ve konsolda yazdırılan B, G, R değerleri',
        zh: '原型截图：HealthVision 窗口（脸部上的分析区域）、Signal 窗口、Mask 窗口，以及控制台中输出的 B、G、R 值',
        ru: 'Снимок экрана прототипа: окно HealthVision с анализируемой областью на лице, окно Signal, окно Mask и значения B, G, R, выводимые в консоль',
    },
    caption: {
        fr: 'Fenêtre HealthVision (visage et région analysée), fenêtre Signal (signal temporel), fenêtre Mask (masque de la ROI) et valeurs moyennes B, G, R relevées à chaque image dans la console.',
        en: 'HealthVision window (face and analyzed region), Signal window (time signal), Mask window (ROI mask) and mean B, G, R values logged for each frame in the console.',
        tr: 'HealthVision penceresi (yüz ve analiz edilen bölge), Signal penceresi (zamansal sinyal), Mask penceresi (ROI maskesi) ve konsolda her karede kaydedilen ortalama B, G, R değerleri.',
        zh: 'HealthVision 窗口（脸部与分析区域）、Signal 窗口（时间信号）、Mask 窗口（ROI 掩码），以及控制台中逐帧记录的 B、G、R 平均值。',
        ru: 'Окно HealthVision (лицо и анализируемая область), окно Signal (временной сигнал), окно Mask (маска ROI) и средние значения B, G, R для каждого кадра в консоли.',
    },
};

const roiCapture: Capture = {
    src: `${publicUrl}/images/projects/ppg/roi.jpg`,
    title: {
        fr: 'Sélection de la ROI : problème identifié',
        en: 'ROI selection: identified problem',
        tr: 'ROI seçimi: tespit edilen sorun',
        zh: 'ROI 选取：已发现的问题',
        ru: 'Выбор ROI: выявленная проблема',
    },
    alt: {
        fr: 'Capture des fenêtres HealthVision, avec les landmarks MediaPipe numérotés, et Mask, où la région d’intérêt apparaît comme une ligne presque verticale',
        en: 'Screenshot of the HealthVision window, with numbered MediaPipe landmarks, and the Mask window, where the region of interest appears as an almost vertical line',
        tr: 'Numaralandırılmış MediaPipe landmark’larının görüldüğü HealthVision penceresi ile ilgi bölgesinin neredeyse dikey bir çizgi olarak göründüğü Mask penceresinin ekran görüntüsü',
        zh: 'HealthVision 窗口（带编号的 MediaPipe landmarks）与 Mask 窗口的截图，其中感兴趣区域呈现为近乎垂直的一条线',
        ru: 'Снимок окон HealthVision с пронумерованными landmarks MediaPipe и Mask, где область интереса выглядит как почти вертикальная линия',
    },
    caption: {
        fr: 'Landmarks MediaPipe numérotés (à gauche) et masque de la ROI (à droite). Avec les landmarks [10, 151, 9, 8], le masque se réduit à une ligne presque verticale : il ne couvre pas une surface cutanée exploitable.',
        en: 'Numbered MediaPipe landmarks (left) and ROI mask (right). With landmarks [10, 151, 9, 8], the mask collapses to an almost vertical line: it does not cover a usable skin area.',
        tr: 'Numaralandırılmış MediaPipe landmark’ları (solda) ve ROI maskesi (sağda). [10, 151, 9, 8] landmark’larıyla maske neredeyse dikey bir çizgiye indirgenir: kullanılabilir bir cilt yüzeyini kapsamaz.',
        zh: '带编号的 MediaPipe landmarks（左）与 ROI 掩码（右）。使用 landmarks [10, 151, 9, 8] 时，掩码收缩为近乎垂直的一条线：无法覆盖可用的皮肤区域。',
        ru: 'Пронумерованные landmarks MediaPipe (слева) и маска ROI (справа). При landmarks [10, 151, 9, 8] маска сводится к почти вертикальной линии: она не покрывает пригодный участок кожи.',
    },
};

const captures: Capture[] = [roiCapture, prototypeCapture];

const pipeline: [string, Tr, Tr][] = [
    ['01',
        { fr: 'Acquisition vidéo', en: 'Video acquisition', tr: 'Video yakalama', zh: '视频采集', ru: 'Захват видео' },
        { fr: 'Flux de la webcam lu en direct avec OpenCV.', en: 'Webcam stream read live with OpenCV.', tr: 'Web kamerası akışı OpenCV ile canlı olarak okunur.', zh: '使用 OpenCV 实时读取网络摄像头视频流。', ru: 'Поток с веб-камеры считывается в реальном времени с помощью OpenCV.' }],
    ['02',
        { fr: 'Détection faciale', en: 'Face detection', tr: 'Yüz tespiti', zh: '人脸检测', ru: 'Обнаружение лица' },
        { fr: 'MediaPipe Face Landmarker localise le visage et ses repères (landmarks).', en: 'MediaPipe Face Landmarker locates the face and its reference points (landmarks).', tr: 'MediaPipe Face Landmarker yüzü ve referans noktalarını (landmark) konumlandırır.', zh: 'MediaPipe Face Landmarker 定位人脸及其关键点（landmarks）。', ru: 'MediaPipe Face Landmarker находит лицо и его опорные точки (landmarks).' }],
    ['03',
        { fr: 'Extraction de la ROI', en: 'ROI extraction', tr: 'ROI çıkarımı', zh: 'ROI 提取', ru: 'Выделение ROI' },
        { fr: 'Un masque est construit à partir de landmarks choisis pour isoler une région de peau.', en: 'A mask is built from selected landmarks to isolate a skin region.', tr: 'Bir cilt bölgesini ayırmak için seçilen landmark’lardan bir maske oluşturulur.', zh: '根据选定的 landmarks 构建掩码，以分离出一块皮肤区域。', ru: 'По выбранным landmarks строится маска, выделяющая участок кожи.' }],
    ['04',
        { fr: 'Extraction des couleurs', en: 'Color extraction', tr: 'Renk çıkarımı', zh: '颜色提取', ru: 'Извлечение цветов' },
        { fr: 'Calcul de la valeur moyenne des canaux B, G et R de la région, image par image.', en: 'Mean value of the B, G and R channels of the region computed frame by frame.', tr: 'Bölgenin B, G ve R kanallarının ortalama değeri kare kare hesaplanır.', zh: '逐帧计算该区域 B、G、R 通道的平均值。', ru: 'Для каждого кадра вычисляется среднее значение каналов B, G и R в области.' }],
    ['05',
        { fr: 'Construction du signal', en: 'Signal construction', tr: 'Sinyalin oluşturulması', zh: '信号构建', ru: 'Формирование сигнала' },
        { fr: 'La moyenne du canal vert au cours du temps forme le signal PPG brut.', en: 'The mean of the green channel over time forms the raw PPG signal.', tr: 'Yeşil kanalın zaman içindeki ortalaması ham PPG sinyalini oluşturur.', zh: '绿色通道平均值随时间的变化构成原始 PPG 信号。', ru: 'Среднее значение зелёного канала во времени образует сырой сигнал PPG.' }],
    ['06',
        { fr: 'Filtrage', en: 'Filtering', tr: 'Filtreleme', zh: '滤波', ru: 'Фильтрация' },
        { fr: 'Filtre passe-bande (SciPy) pour isoler la bande de fréquences du pouls.', en: 'Band-pass filter (SciPy) to isolate the pulse frequency band.', tr: 'Nabız frekans bandını ayırmak için bant geçiren filtre (SciPy).', zh: '使用带通滤波器（SciPy）分离脉搏所在的频带。', ru: 'Полосовой фильтр (SciPy) для выделения полосы частот пульса.' }],
    ['07',
        { fr: 'Détection des pics', en: 'Peak detection', tr: 'Tepe tespiti', zh: '峰值检测', ru: 'Обнаружение пиков' },
        { fr: 'Les pics du signal filtré correspondent aux battements estimés.', en: 'The peaks of the filtered signal correspond to the estimated heartbeats.', tr: 'Filtrelenmiş sinyalin tepeleri tahmin edilen kalp atışlarına karşılık gelir.', zh: '滤波后信号的峰值对应估计的心跳。', ru: 'Пики отфильтрованного сигнала соответствуют оценочным ударам сердца.' }],
    ['08',
        { fr: 'Estimation du BPM', en: 'BPM estimation', tr: 'BPM tahmini', zh: 'BPM 估计', ru: 'Оценка BPM' },
        { fr: 'La fréquence des pics est convertie en battements par minute (estimation expérimentale).', en: 'The peak frequency is converted into beats per minute (experimental estimate).', tr: 'Tepe frekansı dakikadaki atım sayısına dönüştürülür (deneysel tahmin).', zh: '将峰值频率换算为每分钟心跳数（实验性估计）。', ru: 'Частота пиков пересчитывается в удары в минуту (экспериментальная оценка).' }],
];

const technologies: [string, Tr][] = [
    ['Python', { fr: 'Langage du prototype et de l’ensemble de la chaîne.', en: 'Language of the prototype and of the whole processing chain.', tr: 'Prototipin ve tüm işlem zincirinin dili.', zh: '原型及整条处理链所用的语言。', ru: 'Язык прототипа и всей цепочки обработки.' }],
    ['OpenCV', { fr: 'Acquisition vidéo, manipulation des images et affichage des fenêtres de contrôle.', en: 'Video acquisition, image manipulation and display of the monitoring windows.', tr: 'Video yakalama, görüntü işleme ve kontrol pencerelerinin gösterimi.', zh: '视频采集、图像处理以及监控窗口的显示。', ru: 'Захват видео, обработка изображений и отображение контрольных окон.' }],
    ['MediaPipe Face Landmarker', { fr: 'Détection du visage et des points de repère.', en: 'Face and landmark detection.', tr: 'Yüz ve referans noktası tespiti.', zh: '人脸与关键点检测。', ru: 'Обнаружение лица и опорных точек.' }],
    ['NumPy', { fr: 'Calcul des moyennes de canaux et manipulation du signal.', en: 'Channel mean computation and signal manipulation.', tr: 'Kanal ortalamalarının hesaplanması ve sinyal işleme.', zh: '通道平均值计算与信号处理。', ru: 'Вычисление средних по каналам и обработка сигнала.' }],
    ['SciPy', { fr: 'Filtrage passe-bande et détection des pics.', en: 'Band-pass filtering and peak detection.', tr: 'Bant geçiren filtreleme ve tepe tespiti.', zh: '带通滤波与峰值检测。', ru: 'Полосовая фильтрация и обнаружение пиков.' }],
    ['rPPG', { fr: 'Photopléthysmographie à distance : principe d’extraction d’une composante pulsatile à partir de la couleur de la peau.', en: 'Remote photoplethysmography: principle of extracting a pulsatile component from skin color.', tr: 'Uzaktan fotopletismografi: cilt renginden nabızlı bir bileşen çıkarma ilkesi.', zh: '远程光电容积描记：从皮肤颜色中提取脉动分量的原理。', ru: 'Дистанционная фотоплетизмография: принцип выделения пульсовой компоненты из цвета кожи.' }],
];

const operational: Tr[] = [
    { fr: 'Acquisition vidéo en direct avec une webcam', en: 'Live video acquisition with a webcam', tr: 'Web kamerasıyla canlı video yakalama', zh: '使用网络摄像头实时采集视频', ru: 'Захват видео в реальном времени с веб-камеры' },
    { fr: 'Détection du visage avec MediaPipe', en: 'Face detection with MediaPipe', tr: 'MediaPipe ile yüz tespiti', zh: '使用 MediaPipe 检测人脸', ru: 'Обнаружение лица с помощью MediaPipe' },
    { fr: 'Extraction d’une région d’intérêt (ROI)', en: 'Extraction of a region of interest (ROI)', tr: 'İlgi bölgesinin (ROI) çıkarılması', zh: '提取感兴趣区域（ROI）', ru: 'Выделение области интереса (ROI)' },
    { fr: 'Calcul des valeurs moyennes des canaux BGR', en: 'Computation of the mean BGR channel values', tr: 'BGR kanallarının ortalama değerlerinin hesaplanması', zh: '计算 BGR 通道平均值', ru: 'Вычисление средних значений каналов BGR' },
    { fr: 'Construction d’un signal temporel à partir du canal vert', en: 'Construction of a time signal from the green channel', tr: 'Yeşil kanaldan zamansal bir sinyal oluşturulması', zh: '基于绿色通道构建时间信号', ru: 'Построение временного сигнала по зелёному каналу' },
    { fr: 'Filtrage passe-bande du signal (SciPy)', en: 'Band-pass filtering of the signal (SciPy)', tr: 'Sinyalin bant geçiren filtrelenmesi (SciPy)', zh: '对信号进行带通滤波（SciPy）', ru: 'Полосовая фильтрация сигнала (SciPy)' },
    { fr: 'Détection des pics du signal filtré', en: 'Peak detection on the filtered signal', tr: 'Filtrelenmiş sinyalde tepe tespiti', zh: '检测滤波后信号的峰值', ru: 'Обнаружение пиков отфильтрованного сигнала' },
    { fr: 'Estimation expérimentale de la fréquence cardiaque en BPM', en: 'Experimental heart rate estimation in BPM', tr: 'Kalp atış hızının BPM cinsinden deneysel tahmini', zh: '以 BPM 为单位对心率进行实验性估计', ru: 'Экспериментальная оценка частоты сердечных сокращений в BPM' },
    { fr: 'Visualisation du signal filtré et des pics détectés', en: 'Visualization of the filtered signal and detected peaks', tr: 'Filtrelenmiş sinyalin ve tespit edilen tepelerin görselleştirilmesi', zh: '可视化滤波后的信号与检测到的峰值', ru: 'Визуализация отфильтрованного сигнала и обнаруженных пиков' },
];

const inDevelopment: { title: Tr; text: Tr }[] = [
    {
        title: { fr: 'Sélection de la ROI', en: 'ROI selection', tr: 'ROI seçimi', zh: 'ROI 选取', ru: 'Выбор ROI' },
        text: {
            fr: 'Les landmarks actuellement utilisés ([10, 151, 9, 8]) ne délimitent pas une surface cutanée exploitable : le masque se réduit à une ligne presque verticale. Le choix des points doit être revu.',
            en: 'The landmarks currently used ([10, 151, 9, 8]) do not delimit a usable skin area: the mask collapses to an almost vertical line. The choice of points needs to be reviewed.',
            tr: 'Şu anda kullanılan landmark’lar ([10, 151, 9, 8]) kullanılabilir bir cilt yüzeyini sınırlamıyor: maske neredeyse dikey bir çizgiye indirgeniyor. Noktaların seçimi yeniden gözden geçirilmeli.',
            zh: '目前使用的 landmarks（[10, 151, 9, 8]）无法划定可用的皮肤区域：掩码收缩为近乎垂直的一条线。需要重新选择这些点。',
            ru: 'Используемые сейчас landmarks ([10, 151, 9, 8]) не ограничивают пригодный участок кожи: маска сводится к почти вертикальной линии. Выбор точек необходимо пересмотреть.',
        },
    },
    {
        title: { fr: 'Qualité et stabilité du signal', en: 'Signal quality and stability', tr: 'Sinyal kalitesi ve kararlılığı', zh: '信号质量与稳定性', ru: 'Качество и стабильность сигнала' },
        text: {
            fr: 'Le signal dépend directement de la ROI. Tant qu’elle n’est pas corrigée, le signal extrait et les pics détectés restent à interpréter avec prudence.',
            en: 'The signal depends directly on the ROI. Until it is corrected, the extracted signal and the detected peaks must be interpreted with caution.',
            tr: 'Sinyal doğrudan ROI’ye bağlıdır. ROI düzeltilene kadar çıkarılan sinyal ve tespit edilen tepeler dikkatle yorumlanmalıdır.',
            zh: '信号直接取决于 ROI。在 ROI 得到修正之前，提取出的信号和检测到的峰值都应谨慎解读。',
            ru: 'Сигнал напрямую зависит от ROI. Пока она не исправлена, извлечённый сигнал и обнаруженные пики следует интерпретировать с осторожностью.',
        },
    },
    {
        title: { fr: 'Fiabilité du BPM', en: 'BPM reliability', tr: 'BPM güvenilirliği', zh: 'BPM 的可靠性', ru: 'Надёжность BPM' },
        text: {
            fr: 'Le BPM est calculé, mais sa précision n’a pas encore été validée par comparaison avec un dispositif de référence.',
            en: 'The BPM is computed, but its accuracy has not yet been validated against a reference device.',
            tr: 'BPM hesaplanıyor, ancak doğruluğu henüz bir referans cihazla karşılaştırılarak doğrulanmadı.',
            zh: 'BPM 已能计算，但其准确性尚未通过与参考设备的对比得到验证。',
            ru: 'BPM вычисляется, но его точность ещё не проверена сравнением с эталонным устройством.',
        },
    },
];

const limits: [Tr, Tr][] = [
    [
        { fr: 'Éclairage', en: 'Lighting', tr: 'Aydınlatma', zh: '光照', ru: 'Освещение' },
        { fr: 'Les variations de lumière ambiante, l’exposition automatique et la balance des blancs de la webcam peuvent masquer les très faibles variations de couleur liées au pouls.', en: 'Changes in ambient light, the webcam’s automatic exposure and white balance can mask the very small color variations caused by the pulse.', tr: 'Ortam ışığındaki değişimler, web kamerasının otomatik pozlaması ve beyaz dengesi, nabızdan kaynaklanan çok küçük renk değişimlerini maskeleyebilir.', zh: '环境光变化以及摄像头的自动曝光和白平衡，可能会掩盖由脉搏引起的极其微弱的颜色变化。', ru: 'Изменения внешнего освещения, автоматическая экспозиция и баланс белого веб-камеры могут скрывать очень слабые изменения цвета, связанные с пульсом.' },
    ],
    [
        { fr: 'Mouvements', en: 'Movement', tr: 'Hareketler', zh: '运动', ru: 'Движения' },
        { fr: 'Les mouvements de la tête déplacent la région analysée et introduisent des variations bien plus fortes que le signal recherché.', en: 'Head movements shift the analyzed region and introduce variations much stronger than the signal being sought.', tr: 'Baş hareketleri analiz edilen bölgeyi kaydırır ve aranan sinyalden çok daha güçlü değişimlere yol açar.', zh: '头部运动会使分析区域发生位移，并引入远强于目标信号的变化。', ru: 'Движения головы смещают анализируемую область и вносят изменения, значительно более сильные, чем искомый сигнал.' },
    ],
    [
        { fr: 'Stabilité de la ROI', en: 'ROI stability', tr: 'ROI kararlılığı', zh: 'ROI 的稳定性', ru: 'Стабильность ROI' },
        { fr: 'Une région qui change de forme ou de position d’une image à l’autre dégrade directement le signal. C’est le point actuellement le plus limitant.', en: 'A region that changes shape or position from one frame to the next directly degrades the signal. This is currently the most limiting point.', tr: 'Kareden kareye şekli veya konumu değişen bir bölge sinyali doğrudan bozar. Şu anda en sınırlayıcı nokta budur.', zh: '区域的形状或位置在帧与帧之间发生变化，会直接破坏信号。这是目前限制最大的一点。', ru: 'Область, меняющая форму или положение от кадра к кадру, напрямую ухудшает сигнал. Сейчас это самый ограничивающий фактор.' },
    ],
    [
        { fr: 'Fréquence d’acquisition', en: 'Sampling rate', tr: 'Örnekleme hızı', zh: '采集频率', ru: 'Частота дискретизации' },
        { fr: 'La cadence réelle de la webcam et sa régularité conditionnent l’échantillonnage et la précision de l’estimation en fréquence.', en: 'The webcam’s actual frame rate and its regularity determine the sampling and the accuracy of the frequency estimate.', tr: 'Web kamerasının gerçek kare hızı ve düzenliliği, örneklemeyi ve frekans tahmininin doğruluğunu belirler.', zh: '摄像头的实际帧率及其稳定性决定了采样情况和频率估计的精度。', ru: 'Реальная частота кадров веб-камеры и её равномерность определяют дискретизацию и точность оценки частоты.' },
    ],
    [
        { fr: 'Qualité du signal', en: 'Signal quality', tr: 'Sinyal kalitesi', zh: '信号质量', ru: 'Качество сигнала' },
        { fr: 'Bruit du capteur, compression vidéo et choix du filtrage influencent la détection des pics, donc le BPM obtenu.', en: 'Sensor noise, video compression and the choice of filtering influence peak detection, and therefore the resulting BPM.', tr: 'Sensör gürültüsü, video sıkıştırma ve filtreleme tercihi tepe tespitini, dolayısıyla elde edilen BPM’yi etkiler.', zh: '传感器噪声、视频压缩和滤波方式的选择会影响峰值检测，从而影响得到的 BPM。', ru: 'Шум сенсора, сжатие видео и выбор фильтрации влияют на обнаружение пиков, а значит, и на получаемое значение BPM.' },
    ],
    [
        { fr: 'Validation', en: 'Validation', tr: 'Doğrulama', zh: '验证', ru: 'Валидация' },
        { fr: 'Aucune comparaison avec un oxymètre ou un autre appareil de référence n’a encore été faite : aucune précision n’est revendiquée.', en: 'No comparison with an oximeter or another reference device has been made yet: no accuracy is claimed.', tr: 'Henüz bir oksimetre veya başka bir referans cihazla karşılaştırma yapılmadı: herhangi bir doğruluk iddia edilmemektedir.', zh: '尚未与血氧仪或其他参考设备进行过对比：不声称任何精度。', ru: 'Сравнение с пульсоксиметром или другим эталонным прибором пока не проводилось: никакая точность не заявляется.' },
    ],
];

const perspectives: [Tr, Tr][] = [
    [
        { fr: 'Améliorer la ROI', en: 'Improve the ROI', tr: 'ROI’yi iyileştirmek', zh: '改进 ROI', ru: 'Улучшить ROI' },
        { fr: 'Choisir d’autres landmarks pour obtenir une surface de peau plus large et stable (par exemple le front et les joues) et vérifier le masque visuellement.', en: 'Choose other landmarks to obtain a larger, more stable skin area (for example the forehead and cheeks) and check the mask visually.', tr: 'Daha geniş ve kararlı bir cilt yüzeyi elde etmek için başka landmark’lar seçmek (örneğin alın ve yanaklar) ve maskeyi gözle doğrulamak.', zh: '选择其他 landmarks，以获得更大且更稳定的皮肤区域（例如额头和脸颊），并通过目视检查掩码。', ru: 'Выбрать другие landmarks, чтобы получить более широкий и стабильный участок кожи (например, лоб и щёки), и визуально проверить маску.' },
    ],
    [
        { fr: 'Renforcer la robustesse du signal', en: 'Strengthen signal robustness', tr: 'Sinyal dayanıklılığını artırmak', zh: '增强信号的鲁棒性', ru: 'Повысить устойчивость сигнала' },
        { fr: 'Mieux gérer les mouvements et les changements d’éclairage, et contrôler la qualité du signal avant de calculer un BPM.', en: 'Better handle movement and lighting changes, and check signal quality before computing a BPM.', tr: 'Hareketleri ve aydınlatma değişimlerini daha iyi yönetmek ve BPM hesaplamadan önce sinyal kalitesini kontrol etmek.', zh: '更好地应对运动和光照变化，并在计算 BPM 之前检查信号质量。', ru: 'Лучше учитывать движения и изменения освещения и контролировать качество сигнала перед вычислением BPM.' },
    ],
    [
        { fr: 'Tester des algorithmes rPPG', en: 'Test rPPG algorithms', tr: 'rPPG algoritmalarını test etmek', zh: '测试 rPPG 算法', ru: 'Протестировать алгоритмы rPPG' },
        { fr: 'Comparer la méthode actuelle (canal vert) à des algorithmes établis comme POS ou CHROM, qui combinent les canaux de couleur.', en: 'Compare the current method (green channel) with established algorithms such as POS or CHROM, which combine the color channels.', tr: 'Mevcut yöntemi (yeşil kanal), renk kanallarını birleştiren POS veya CHROM gibi yerleşik algoritmalarla karşılaştırmak.', zh: '将当前方法（绿色通道）与 POS、CHROM 等成熟算法进行比较，这些算法会组合多个颜色通道。', ru: 'Сравнить текущий метод (зелёный канал) с признанными алгоритмами, такими как POS или CHROM, которые объединяют цветовые каналы.' },
    ],
    [
        { fr: 'Valider par comparaison', en: 'Validate by comparison', tr: 'Karşılaştırmayla doğrulamak', zh: '通过对比进行验证', ru: 'Проверить сравнением' },
        { fr: 'Mesurer en parallèle avec un appareil de référence et analyser l’écart, avant toute conclusion sur la précision.', en: 'Measure in parallel with a reference device and analyze the difference, before drawing any conclusion about accuracy.', tr: 'Doğruluk hakkında herhangi bir sonuca varmadan önce bir referans cihazla paralel ölçüm yapmak ve farkı analiz etmek.', zh: '在对精度下结论之前，与参考设备同步测量并分析二者的差异。', ru: 'Измерять параллельно с эталонным устройством и анализировать расхождение, прежде чем делать выводы о точности.' },
    ],
];

const architectureSteps: Tr<string[]> = {
    fr: ['Acquisition vidéo', 'détection faciale', 'ROI', 'couleurs BGR', 'signal', 'filtrage', 'pics', 'BPM'],
    en: ['Video acquisition', 'face detection', 'ROI', 'BGR colors', 'signal', 'filtering', 'peaks', 'BPM'],
    tr: ['Video yakalama', 'yüz tespiti', 'ROI', 'BGR renkleri', 'sinyal', 'filtreleme', 'tepeler', 'BPM'],
    zh: ['视频采集', '人脸检测', 'ROI', 'BGR 颜色', '信号', '滤波', '峰值', 'BPM'],
    ru: ['Захват видео', 'обнаружение лица', 'ROI', 'цвета BGR', 'сигнал', 'фильтрация', 'пики', 'BPM'],
};

const enlargeLabel: Tr = { fr: 'Agrandir : ', en: 'Enlarge: ', tr: 'Büyüt: ', zh: '放大：', ru: 'Увеличить: ' };

const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function PPGComputerVisionDetails() {
    const { t } = useLanguage();
    const [selectedImage, setSelectedImage] = useState<Capture | null>(null);

    useEffect(() => {
        if (!selectedImage) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelectedImage(null);
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedImage]);

    return (
        <main id="top" className="ppg-page">
            <section className="ppg-hero">
                <div className="ppg-hero-copy">
                    <button type="button" className="ppg-back" onClick={() => { window.location.hash = ''; }}>
                        <FontAwesomeIcon icon={faArrowLeft} /> {t({ fr: 'Retour au portfolio', en: 'Back to portfolio', tr: 'Portfolyoya dön', zh: '返回作品集', ru: 'Назад к портфолио' })}
                    </button>
                    <span className="ppg-kicker">{t({ fr: 'Prototype expérimental · vision par ordinateur · traitement du signal', en: 'Experimental prototype · computer vision · signal processing', tr: 'Deneysel prototip · bilgisayarlı görü · sinyal işleme', zh: '实验性原型 · 计算机视觉 · 信号处理', ru: 'Экспериментальный прототип · компьютерное зрение · обработка сигналов' })}</span>
                    <h1>{t({ fr: 'Estimation du rythme cardiaque par ', en: 'Heart rate estimation with ', tr: '', zh: '基于 ', ru: 'Оценка частоты сердечных сокращений по ' })}<span>PPG</span>{t({ fr: ' et vision par ordinateur', en: ' and computer vision', tr: ' ve bilgisayarlı görü ile kalp atış hızı tahmini', zh: ' 与计算机视觉的心率估计', ru: ' и компьютерному зрению' })}</h1>
                    <p className="ppg-lead">{t({
                        fr: 'Prototype de photopléthysmographie à distance (rPPG) : à partir du flux d’une webcam, il extrait un signal de la couleur de la peau du visage, le filtre, détecte les pics et en déduit une estimation du rythme cardiaque.',
                        en: 'Remote photoplethysmography (rPPG) prototype: from a webcam stream, it extracts a signal from the color of the facial skin, filters it, detects the peaks and derives an estimate of the heart rate.',
                        tr: 'Uzaktan fotopletismografi (rPPG) prototipi: bir web kamerası akışından yüz derisinin renginden bir sinyal çıkarır, filtreler, tepeleri tespit eder ve bundan kalp atış hızı tahmini üretir.',
                        zh: '远程光电容积描记（rPPG）原型：从网络摄像头视频流中提取脸部皮肤颜色信号，对其滤波并检测峰值，进而推算出心率估计值。',
                        ru: 'Прототип дистанционной фотоплетизмографии (rPPG): по потоку с веб-камеры он извлекает сигнал из цвета кожи лица, фильтрует его, обнаруживает пики и получает оценку частоты сердечных сокращений.',
                    })}</p>
                    <div className="ppg-tags"><span>Python</span><span>OpenCV</span><span>MediaPipe</span><span>NumPy</span><span>SciPy</span><span>rPPG</span></div>
                    <div className="ppg-hero-actions">
                        <button type="button" onClick={() => scrollToSection('ppg-etat')}>{t({ fr: 'État d’avancement', en: 'Progress status', tr: 'İlerleme durumu', zh: '进展情况', ru: 'Статус работ' })}</button>
                        <button type="button" onClick={() => scrollToSection('ppg-captures')}>{t({ fr: 'Captures', en: 'Screenshots', tr: 'Ekran görüntüleri', zh: '截图', ru: 'Снимки' })}</button>
                    </div>
                </div>
                <figure className="ppg-hero-figure">
                    <button type="button" className="ppg-zoom" onClick={() => setSelectedImage(prototypeCapture)} aria-label={`${t(enlargeLabel)}${t(prototypeCapture.title)}`}>
                        <img src={prototypeCapture.src} alt={t(prototypeCapture.alt)} />
                    </button>
                    <figcaption>{t(prototypeCapture.title)}{t({ fr: '. Cliquer pour agrandir.', en: '. Click to enlarge.', tr: '. Büyütmek için tıklayın.', zh: '。点击放大。', ru: '. Нажмите, чтобы увеличить.' })}</figcaption>
                </figure>
            </section>

            <section className="ppg-status" aria-label={t({ fr: 'Statut du projet', en: 'Project status', tr: 'Proje durumu', zh: '项目状态', ru: 'Статус проекта' })}>
                <FontAwesomeIcon icon={faTriangleExclamation} />
                <p><strong>{t({ fr: 'Statut : prototype de recherche.', en: 'Status: research prototype.', tr: 'Durum: araştırma prototipi.', zh: '状态：研究原型。', ru: 'Статус: исследовательский прототип.' })}</strong> {t({
                    fr: 'Ce n’est pas un dispositif médical et il ne doit pas servir au diagnostic. Il estime uniquement une fréquence cardiaque, dont la précision n’a pas encore été validée par rapport à un appareil de référence.',
                    en: 'It is not a medical device and must not be used for diagnosis. It only estimates a heart rate, whose accuracy has not yet been validated against a reference device.',
                    tr: 'Bu bir tıbbi cihaz değildir ve tanı koymak için kullanılmamalıdır. Yalnızca kalp atış hızını tahmin eder; bu tahminin doğruluğu henüz bir referans cihaza karşı doğrulanmamıştır.',
                    zh: '它不是医疗器械，不得用于诊断。它仅估计心率，而其准确性尚未与参考设备对比验证。',
                    ru: 'Это не медицинское изделие, и его нельзя использовать для диагностики. Он лишь оценивает частоту сердечных сокращений, точность которой ещё не проверена по сравнению с эталонным устройством.',
                })}</p>
            </section>

            <section className="ppg-section ppg-intro-grid">
                <div><span className="ppg-section-kicker">{t({ fr: '01 · Contexte et objectif', en: '01 · Context and objective', tr: '01 · Bağlam ve amaç', zh: '01 · 背景与目标', ru: '01 · Контекст и цель' })}</span><h2>{t({ fr: 'Extraire un pouls d’une vidéo', en: 'Extracting a pulse from a video', tr: 'Videodan nabız çıkarmak', zh: '从视频中提取脉搏', ru: 'Извлечение пульса из видео' })}</h2></div>
                <div className="ppg-prose">
                    <p>{t({
                        fr: 'À chaque battement, le volume de sang dans la peau varie très légèrement, et avec lui la quantité de lumière absorbée. La rPPG cherche à retrouver cette variation dans les canaux de couleur d’une vidéo ordinaire, sans capteur posé sur le corps.',
                        en: 'With each heartbeat, the volume of blood in the skin varies very slightly, and so does the amount of light absorbed. rPPG seeks to recover this variation in the color channels of an ordinary video, without any sensor placed on the body.',
                        tr: 'Her kalp atışında deri içindeki kan hacmi çok az değişir ve emilen ışık miktarı da onunla birlikte değişir. rPPG, vücuda hiçbir sensör yerleştirmeden bu değişimi sıradan bir videonun renk kanallarında yeniden bulmayı amaçlar.',
                        zh: '每次心跳时，皮肤中的血容量会发生极其细微的变化，吸收的光量也随之改变。rPPG 试图在普通视频的颜色通道中还原这种变化，而无需在身体上放置任何传感器。',
                        ru: 'С каждым ударом сердца объём крови в коже очень слабо меняется, а вместе с ним и количество поглощаемого света. rPPG стремится восстановить это изменение по цветовым каналам обычного видео, без датчика на теле.',
                    })}</p>
                    <p>{t({
                        fr: 'L’objectif du projet est de construire et de tester une chaîne complète, de la caméra à l’estimation du BPM, et d’identifier précisément ce qui limite aujourd’hui sa fiabilité.',
                        en: 'The goal of the project is to build and test a complete chain, from the camera to the BPM estimate, and to identify precisely what currently limits its reliability.',
                        tr: 'Projenin amacı, kameradan BPM tahminine kadar eksiksiz bir zincir kurmak ve test etmek, ayrıca güvenilirliğini bugün neyin sınırladığını tam olarak belirlemektir.',
                        zh: '本项目的目标是构建并测试从摄像头到 BPM 估计的完整处理链，并准确找出目前限制其可靠性的因素。',
                        ru: 'Цель проекта: построить и протестировать полную цепочку от камеры до оценки BPM и точно определить, что сегодня ограничивает её надёжность.',
                    })}</p>
                </div>
            </section>

            <section className="ppg-section">
                <div className="ppg-section-heading"><span className="ppg-section-kicker">{t({ fr: '02 · Chaîne de traitement', en: '02 · Processing chain', tr: '02 · İşlem zinciri', zh: '02 · 处理链', ru: '02 · Цепочка обработки' })}</span><h2>{t({ fr: 'De la webcam au BPM', en: 'From webcam to BPM', tr: 'Web kamerasından BPM’ye', zh: '从网络摄像头到 BPM', ru: 'От веб-камеры до BPM' })}</h2></div>
                <ol className="ppg-pipeline">{pipeline.map(([n, title, text]) => <li key={n}><span>{n}</span><h3>{t(title)}</h3><p>{t(text)}</p></li>)}</ol>
                <p className="ppg-architecture">{t(architectureSteps).map((step, index) => (
                    <React.Fragment key={index}>{index > 0 && <> <b>→</b> </>}{step}</React.Fragment>
                ))}</p>
            </section>

            <section className="ppg-section">
                <div className="ppg-section-heading"><span className="ppg-section-kicker">{t({ fr: '03 · Technologies', en: '03 · Technologies', tr: '03 · Teknolojiler', zh: '03 · 技术', ru: '03 · Технологии' })}</span><h2>{t({ fr: 'Outils utilisés', en: 'Tools used', tr: 'Kullanılan araçlar', zh: '使用的工具', ru: 'Используемые инструменты' })}</h2></div>
                <dl className="ppg-tech">{technologies.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{t(text)}</dd></div>)}</dl>
            </section>

            <section id="ppg-etat" className="ppg-section">
                <div className="ppg-section-heading"><span className="ppg-section-kicker">{t({ fr: '04 · État d’avancement', en: '04 · Progress status', tr: '04 · İlerleme durumu', zh: '04 · 进展情况', ru: '04 · Статус работ' })}</span><h2>{t({ fr: 'Ce qui fonctionne, ce qui reste à corriger', en: 'What works, what remains to be fixed', tr: 'Çalışanlar ve düzeltilmesi gerekenler', zh: '已实现的功能与待修正的问题', ru: 'Что работает и что ещё предстоит исправить' })}</h2></div>
                <div className="ppg-state-grid">
                    <article className="ppg-state ppg-state--ok">
                        <h3><FontAwesomeIcon icon={faCircleCheck} /> {t({ fr: 'Fonctionnalités opérationnelles', en: 'Operational features', tr: 'Çalışan özellikler', zh: '已可运行的功能', ru: 'Работающие функции' })}</h3>
                        <ul>{operational.map((item) => <li key={item.fr}>{t(item)}</li>)}</ul>
                    </article>
                    <article className="ppg-state ppg-state--wip">
                        <h3><FontAwesomeIcon icon={faTriangleExclamation} /> {t({ fr: 'En cours de développement', en: 'In development', tr: 'Geliştirme aşamasında', zh: '开发中', ru: 'В разработке' })}</h3>
                        <ul>{inDevelopment.map((item) => <li key={item.title.fr}><strong>{t(item.title)}.</strong> {t(item.text)}</li>)}</ul>
                    </article>
                </div>
            </section>

            <section id="ppg-captures" className="ppg-section">
                <div className="ppg-section-heading"><span className="ppg-section-kicker">{t({ fr: '05 · Captures', en: '05 · Screenshots', tr: '05 · Ekran görüntüleri', zh: '05 · 截图', ru: '05 · Снимки экрана' })}</span><h2>{t({ fr: 'Le prototype en fonctionnement', en: 'The prototype in operation', tr: 'Çalışan prototip', zh: '运行中的原型', ru: 'Прототип в работе' })}</h2></div>
                <div className="ppg-media-grid">{captures.map((item) => (
                    <figure key={item.src} className="ppg-media-card">
                        <button type="button" className="ppg-zoom" onClick={() => setSelectedImage(item)} aria-label={`${t(enlargeLabel)}${t(item.title)}`}>
                            <img src={item.src} alt={t(item.alt)} />
                            <span className="ppg-zoom-hint"><FontAwesomeIcon icon={faImages} /> {t({ fr: 'Agrandir', en: 'Enlarge', tr: 'Büyüt', zh: '放大', ru: 'Увеличить' })}</span>
                        </button>
                        <figcaption><strong>{t(item.title)}</strong><small>{t(item.caption)}</small></figcaption>
                    </figure>
                ))}</div>
            </section>

            <section className="ppg-section">
                <div className="ppg-section-heading"><span className="ppg-section-kicker">{t({ fr: '06 · Limites expérimentales', en: '06 · Experimental limitations', tr: '06 · Deneysel sınırlamalar', zh: '06 · 实验局限', ru: '06 · Экспериментальные ограничения' })}</span><h2>{t({ fr: 'Ce qui influence la mesure', en: 'What influences the measurement', tr: 'Ölçümü etkileyen etkenler', zh: '影响测量的因素', ru: 'Что влияет на измерение' })}</h2></div>
                <div className="ppg-limits">{limits.map(([title, text]) => <article key={title.fr}><h3>{t(title)}</h3><p>{t(text)}</p></article>)}</div>
            </section>

            <section className="ppg-section">
                <div className="ppg-section-heading"><span className="ppg-section-kicker">{t({ fr: '07 · Perspectives', en: '07 · Outlook', tr: '07 · Perspektifler', zh: '07 · 展望', ru: '07 · Перспективы' })}</span><h2>{t({ fr: 'Prochaines étapes', en: 'Next steps', tr: 'Sonraki adımlar', zh: '后续步骤', ru: 'Следующие шаги' })}</h2></div>
                <ol className="ppg-roadmap">{perspectives.map(([title, text], index) => <li key={title.fr}><span>{index + 1}</span><div><h3>{t(title)}</h3><p>{t(text)}</p></div></li>)}</ol>
            </section>

            <section className="ppg-footer-card">
                <div><span>{t({ fr: 'Projet personnel', en: 'Personal project', tr: 'Kişisel proje', zh: '个人项目', ru: 'Личный проект' })}</span><h2>{t({ fr: 'Photopléthysmographie à distance : une chaîne fonctionnelle, à fiabiliser.', en: 'Remote photoplethysmography: a working chain, still to be made reliable.', tr: 'Uzaktan fotopletismografi: çalışan bir zincir, güvenilirliği henüz sağlanacak.', zh: '远程光电容积描记：一条可运行的处理链，仍有待提高可靠性。', ru: 'Дистанционная фотоплетизмография: рабочая цепочка, надёжность которой ещё предстоит повысить.' })}</h2></div>
                <div className="ppg-footer-links">
                    <button type="button" onClick={() => scrollToSection('top')}><FontAwesomeIcon icon={faArrowLeft} /> {t({ fr: 'Retour en haut', en: 'Back to top', tr: 'Başa dön', zh: '回到顶部', ru: 'Наверх' })}</button>
                </div>
            </section>

            {selectedImage && (
                <div className="ppg-lightbox" role="dialog" aria-modal="true" aria-label={t(selectedImage.title)} onClick={() => setSelectedImage(null)}>
                    <button type="button" className="ppg-lightbox-close" onClick={() => setSelectedImage(null)} aria-label={t({ fr: 'Fermer l’image agrandie', en: 'Close enlarged image', tr: 'Büyütülmüş görseli kapat', zh: '关闭放大图片', ru: 'Закрыть увеличенное изображение' })}>
                        <FontAwesomeIcon icon={faXmark} />
                    </button>
                    <div className="ppg-lightbox-content" onClick={(event) => event.stopPropagation()}>
                        <img src={selectedImage.src} alt={t(selectedImage.alt)} />
                        <div>{t(selectedImage.title)}</div>
                    </div>
                </div>
            )}
        </main>
    );
}
