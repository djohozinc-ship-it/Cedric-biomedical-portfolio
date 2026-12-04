/*
  Données de la galerie.

  Pour ajouter une photo :
    1. copier le fichier dans  public/images/gallery/
    2. ajouter un objet à la liste ci-dessous (width et height sont facultatifs mais
       évitent que la page « saute » pendant le chargement).

  Les catégories sont libres : le filtre se construit tout seul à partir de ce que vous écrivez.
  L’ordre de la liste est l’ordre d’affichage.
*/

export type GalleryItem = {
    file: string;       // nom du fichier dans public/images/gallery/
    title: string;      // légende affichée sur la photo et dans l’agrandissement
    category: string;   // sert au filtre (ex. « Terrain », « Électronique »)
    alt?: string;       // description pour les lecteurs d’écran (par défaut : le titre)
    width?: number;
    height?: number;
};

export const galleryItems: GalleryItem[] = [
    { file: 'arduino-capteur.jpg', title: 'Collecte de données physiologique avec le MAX30100', category: 'Électronique', width: 809, height: 1080 },
    { file: 'maintenance-appareil-ophtalmique.jpg', title: 'Intervention sur une lampe à fente', category: 'Maintenance biomédicale', width: 1200, height: 1600 },
    { file: 'mor-eyes-prototype.jpg', title: 'MOR-EYES devant son interface', category: 'Logiciel', alt: 'Prototype MOR-EYES devant l’interface du logiciel de communication', width: 1080, height: 789 },
    { file: 'arduino-travaux-labo.jpg', title: 'Travaux sur Arduino au laboratoire', category: 'Électronique', width: 1600, height: 1200 },
    { file: 'fusion-manometre.jpg', title: 'Manomètre modélisé sous Fusion', category: 'Modélisation 3D', alt: 'Modèle 3D d’un manomètre sur raccord, réalisé sous Autodesk Fusion', width: 1600, height: 859 },
    { file: 'maintenance-carte-electronique.jpg', title: 'Intervention sur une centrifugeuse à hématocrite', category: 'Maintenance biomédicale', width: 1200, height: 1600 },
    { file: 'prototype-electronique.jpg', title: 'Prototype électronique sur platine d’essai', category: 'Électronique', alt: 'Montage sur platine d’essai avec afficheur LCD, LED et application mobile', width: 1200, height: 1600 },
    { file: 'oxymetre-pouls.jpg', title: 'Maintenance préventive d’un oxymètre de pouls', category: 'Maintenance biomédicale', alt: 'Oxymètre de pouls au doigt affichant une saturation de 96 % et une fréquence de 98 battements par minute', width: 1200, height: 1600 },
    { file: 'respirateur-carescape.jpg', title: 'Formation sur le respirateur CARESCAPE R860', category: 'Terrain', alt: 'Respirateur de réanimation CARESCAPE R860 de GE Healthcare avec son circuit patient et son humidificateur', width: 1200, height: 1600 },
    { file: 'ppg-signal-brut.jpg', title: 'Signal PPG issu de la vidéo du visage', category: 'Logiciel', alt: 'Capture de l’expérimentation PPG : zone du visage analysée et signal brut', width: 1600, height: 900 },
    { file: 'concentrateur-oxygene-ouvert.jpg', title: 'Intervention sur un concentrateur d’oxygène', category: 'Maintenance biomédicale', alt: 'Concentrateur d’oxygène ouvert avec ses deux ventilateurs, son compresseur et son alimentation', width: 1200, height: 1600 },
    { file: 'mor-eyes-banc-de-test.jpg', title: 'Banc de test MOR-EYES', category: 'Électronique', alt: 'Maquette de test du système MOR-EYES avec servomoteurs', width: 1080, height: 785 },
    { file: 'dicom-coupe-ct.jpg', title: 'DICOM Anonymizer : coupe CT anonymisée', category: 'Logiciel', alt: 'Coupe de scanner CT affichée après anonymisation par DICOM Anonymizer', width: 640, height: 477 },
    { file: 'fusion-pose-reservoir.jpg', title: 'Support de pose du réservoir (Fusion)', category: 'Modélisation 3D', alt: 'Modèle 3D d’une plateforme avec échelle et garde-corps pour pose de réservoir', width: 1600, height: 900 },
    { file: 'concentrateur-oxygene-ventilateurs.jpg', title: 'Concentrateur d’oxygène : ventilateurs et compresseur', category: 'Maintenance biomédicale', alt: 'Vue de dessus d’un concentrateur d’oxygène démonté, avec ses ventilateurs et son compresseur', width: 1200, height: 1600 },
    { file: 'mor-eyes-servomoteurs.jpg', title: 'Servomoteurs du banc de test', category: 'Électronique', alt: 'Gros plan sur les servomoteurs du banc de test MOR-EYES', width: 1080, height: 1331 },
    { file: 'dicom-verification-serie.jpg', title: 'DICOM Anonymizer : vérification de la série', category: 'Logiciel', alt: 'Résultat de la vérification d’une série DICOM anonymisée', width: 940, height: 380 },
    { file: 'dht11-lcd.jpg', title: 'Station température et humidité (DHT11)', category: 'Électronique', alt: 'Montage Arduino avec capteur DHT11 et afficheur LCD indiquant humidité et température', width: 1600, height: 1200 },
    { file: 'concentrateur-oxygene-carte.jpg', title: 'Concentrateur d’oxygène : carte électronique', category: 'Maintenance biomédicale', alt: 'Carte électronique, câbles et tuyaux à l’intérieur d’un concentrateur d’oxygène', width: 1200, height: 1600 },
    { file: 'fusion-bras.jpg', title: 'Pièce « bras » modélisée sous Fusion', category: 'Modélisation 3D', alt: 'Modèle 3D d’une embase cylindrique avec nervures, sous Fusion', width: 1600, height: 858 },
    { file: 'dht11-code-arduino.jpg', title: 'Programmation du capteur DHT11 sous Arduino IDE', category: 'Électronique', alt: 'Montage DHT11 et LCD devant le code Arduino IDE', width: 1600, height: 1200 },
    { file: 'detection-main-mediapipe.jpg', title: 'Détection de la main avec OpenCV et MediaPipe', category: 'Logiciel', alt: 'Suivi des points de la main en temps réel avec Python, OpenCV et MediaPipe dans Spyder', width: 1600, height: 858 },
    { file: 'aspirateur-chirurgical.jpg', title: 'Intervention sur un aspirateur chirurgical', category: 'Maintenance biomédicale', alt: 'Aspirateur chirurgical ouvert avec sa carte électronique, son compresseur et ses câbles', width: 1200, height: 1600 },
    { file: 'ultrason-lcd.jpg', title: 'Mesure de distance par ultrason', category: 'Électronique', alt: 'Montage Arduino avec capteur à ultrasons et LCD affichant temps et distance', width: 1200, height: 1600 },
    { file: 'osmoseur-chd-zou.jpg', title: 'Unité de traitement d’eau du CHD-Zou', category: 'Terrain', alt: 'Osmoseur et cuves de traitement d’eau de l’unité de dialyse du CHD-Zou', width: 1600, height: 1200 },
    { file: 'matlab-emg.jpg', title: 'Filtrage et spectre d’un signal EMG (MATLAB)', category: 'Logiciel', alt: 'Signal EMG filtré en passe-bande et spectres en fréquence sous MATLAB', width: 1600, height: 859 },
    { file: 'pousse-seringue-test.jpg', title: 'Test de bon fonctionnement d’une pousse-seringue', category: 'Maintenance biomédicale', alt: 'Pousse-seringue double voie en fonctionnement, débit affiché de 20 ml/h', width: 1600, height: 1200 },
    { file: 'radar-ultrason.jpg', title: 'Radar à ultrasons sur servomoteur', category: 'Électronique', alt: 'Capteur ultrasons monté sur servomoteur avec affichage angle et distance et radar sur l’écran', width: 1600, height: 1200 },
    { file: 'blender-phare.jpg', title: 'Phare modélisé sous Blender', category: 'Modélisation 3D', alt: 'Rendu Blender d’un phare à rayures rouges et blanches', width: 1600, height: 900 },
    { file: 'fauteuil-dentaire.jpg', title: 'Intervention sur un fauteuil dentaire', category: 'Maintenance biomédicale', alt: 'Boîtier rouge d’un fauteuil dentaire ouvert, avec électrovannes, tuyaux et câblage', width: 1200, height: 1600 },
    { file: 'regression-fonction-cout.jpg', title: 'Régression linéaire : fonction de coût J(w, b)', category: 'Logiciel', alt: 'Droite de prédiction des prix de logements, courbes de niveau et surface 3D de la fonction de coût en fonction de w et b', width: 979, height: 810 },
    { file: 'mor-eyes-pro-banc.jpg', title: 'MOR-EYES PRO : interface et maquette', category: 'Électronique', alt: 'Interface MOR-EYES PRO devant la maquette avec servomoteurs', width: 1600, height: 1205 },
    { file: 'generateur-rx-carte.jpg', title: 'Carte d’un générateur de rayons X', category: 'Maintenance biomédicale', alt: 'Cartes électroniques empilées, transformateur torique et condensateurs d’un générateur de rayons X ouvert', width: 1200, height: 1600 },
    { file: 'kicad-carte-esp32.jpg', title: 'Carte ESP32 conçue sous KiCad', category: 'Électronique', alt: 'Schéma, placement des composants et vue 3D d’une carte à base d’ESP32 dans KiCad', width: 1600, height: 900 },
    { file: 'webots-epuck-controleur.jpg', title: 'Robot e-puck simulé sous Webots', category: 'Logiciel', alt: 'Simulation Webots d’un robot e-puck entre deux caisses avec son contrôleur en C', width: 1600, height: 858 },
    { file: 'medora-solidworks.jpg', title: 'MEDORA : assistant médical vocal (SolidWorks)', category: 'Modélisation 3D', alt: 'Modèle 3D du boîtier de l’assistant médical vocal MEDORA avec écran, haut-parleur et micro', width: 1404, height: 735 },
    { file: 'bras-servomoteurs.jpg', title: 'Bras articulé à servomoteurs', category: 'Électronique', alt: 'Maquette de bras articulé réalisée avec deux servomoteurs commandés par Arduino', width: 1205, height: 1600 },
    { file: 'pousse-seringue-interieur.jpg', title: 'Intervention sur une pousse-seringue', category: 'Maintenance biomédicale', alt: 'Pousse-seringue ouverte, avec sa carte électronique, son moteur et son mécanisme d’entraînement', width: 1200, height: 1600 },
    { file: 'webots-epuck-simulation.jpg', title: 'Simulation de robot mobile (Webots)', category: 'Logiciel', alt: 'Robot e-puck dans un monde en damier sous Webots, avec le code du contrôleur', width: 1600, height: 900 },
    { file: 'proteus-table-chauffante.jpg', title: 'Table chauffante simulée sous Proteus', category: 'Électronique', alt: 'Schéma Proteus d’une régulation de température : Arduino Uno, capteur LM35, transistor, relais et résistance chauffante', width: 1600, height: 900 },
    { file: 'mesure-tds.jpg', title: 'Mesure du TDS de l’eau', category: 'Terrain', alt: 'Mesure de la conductivité de l’eau avec un testeur TDS', width: 1200, height: 1600 },
    { file: 'centrifugeuse-carte.jpg', title: 'Intervention sur une centrifugeuse', category: 'Maintenance biomédicale', alt: 'Carte électronique d’alimentation et de commande à côté du moteur d’un appareil ouvert', width: 1200, height: 1600 },
    { file: 'openscad-modelisation.jpg', title: 'Modélisation paramétrique sous OpenSCAD', category: 'Modélisation 3D', alt: 'Anneaux de sphères et de cubes générés par code dans OpenSCAD', width: 1600, height: 893 },
    { file: 'led-gestuelle-mediapipe.jpg', title: 'Commande de LED par gestes (MediaPipe)', category: 'Logiciel', alt: 'Détection des mains par MediaPipe et OpenCV pour allumer une LED virtuelle, sous Spyder', width: 1600, height: 858 },
    { file: 'kicad-detecteur-presence-3d.jpg', title: 'Détecteur de présence : vue 3D sous KiCad', category: 'Électronique', alt: 'Vue 3D d’une carte de détection de présence avec composants traversants dans KiCad', width: 1600, height: 858 },
    { file: 'aspirateur-tracheal.jpg', title: 'Aspirateur trachéal', category: 'Maintenance biomédicale', alt: 'Aspirateur trachéal Atomisor avec son manomètre, son bocal et ses tuyaux', width: 1600, height: 1200 },
    { file: 'bras-servo-maquette.jpg', title: 'Maquette de bras à servomoteur (Arduino)', category: 'Électronique', alt: 'Maquette en polystyrène avec servomoteur, platine d’essai et Arduino Uno programmé depuis l’IDE', width: 1205, height: 1600 },
    { file: 'mor-eyes-pro-tutoriel.jpg', title: 'MorEyes Pro : tutoriel de clignement', category: 'Logiciel', alt: 'Interface MorEyes Pro pendant le tutoriel du clignement court avec détection du visage', width: 1600, height: 900 },
    { file: 'bistouri-pedales.jpg', title: 'Pédales d’un bistouri électrique', category: 'Maintenance biomédicale', alt: 'Atelier de maintenance avec multimètre, outils et pièces démontées d’un appareil de bloc opératoire', width: 1200, height: 1600 },
    { file: 'fusion-robinet.jpg', title: 'Robinet modélisé sous Fusion', category: 'Modélisation 3D', alt: 'Modèle 3D d’un robinet à volant avec filetage, réalisé sous Autodesk Fusion', width: 1600, height: 900 },
    { file: 'kicad-attiny85-schema.jpg', title: 'Schéma ATtiny85 sous KiCad', category: 'Électronique', alt: 'Schéma KiCad d’un montage à ATtiny85 avec LED, diodes Zener et connecteurs', width: 971, height: 647 },
    { file: 'mor-eyes-pro-phrases.jpg', title: 'MorEyes Pro : phrases rapides', category: 'Logiciel', alt: 'Interface MorEyes Pro avec les catégories de phrases rapides : besoins, réponses, médical, émotions', width: 1600, height: 900 },
    { file: 'bistouri-generateur.jpg', title: 'Intervention sur un générateur de bistouri électrique', category: 'Maintenance biomédicale', alt: 'Générateur de bistouri électrique ERBE ICC 300 ouvert, avec ses cartes électroniques et ses afficheurs de puissance allumés', width: 1600, height: 900 },
    { file: 'kicad-attiny85-3d.jpg', title: 'Carte ATtiny85 : vue 3D (KiCad)', category: 'Électronique', alt: 'Vue 3D d’une petite carte avec connecteurs à broches, pastille USB et LED', width: 1600, height: 900 },
];
