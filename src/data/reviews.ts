import { Tr } from '../i18n/LanguageContext';

// Avis publiés sur le site. Chaque avis envoyé par un visiteur arrive par e-mail ; seuls ceux validés
// sont recopiés ici (modération : aucun contenu non relu n'est affiché publiquement).
export type Review = {
  id: string;
  name: string;      // prénom ou pseudo, tel que donné par le visiteur
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;   // texte tel qu'envoyé (ou légèrement corrigé)
  date: Tr;
};

export const reviews: Review[] = [
  {
    id: 'emmanuel-2026-12',
    name: 'Emmanuel',
    rating: 5,
    comment: 'Très beau portfolio, clair et pro. Bravo Cédric ! 👏',
    date: { fr: 'Décembre 2026', en: 'December 2026', tr: 'Aralık 2026', zh: '2026年12月', ru: 'Декабрь 2026' },
  },
  {
    id: 'firmin-2026-12',
    name: 'Firmin',
    rating: 4,
    comment: 'Excellent portfolio professionnel, moderne et bien structuré qui met efficacement en valeur les compétences et les réalisations dans le domaine du génie biomédical.',
    date: { fr: 'Décembre 2026', en: 'December 2026', tr: 'Aralık 2026', zh: '2026年12月', ru: 'Декабрь 2026' },
  },
  {
    id: 'enock-2026-12',
    name: 'Enock',
    rating: 5,
    comment: 'Super. Du courage frère 👊',
    date: { fr: 'Décembre 2026', en: 'December 2026', tr: 'Aralık 2026', zh: '2026年12月', ru: 'Декабрь 2026' },
  },
  {
    id: 'joel-hounmenou-2026-12',
    name: 'Joël HOUNMENOU',
    rating: 4,
    comment:
      'Excellent portfolio, c’est vraiment impeccable. La présentation est claire, les projets sont bien expliqués et le design est très soigné. On sent un vrai travail de qualité. Un profil à suivre de près. Je recommande à 100 %.',
    date: { fr: 'Décembre 2026', en: 'December 2026', tr: 'Aralık 2026', zh: '2026年12月', ru: 'Декабрь 2026' },
  },
  {
    id: 'romiche-2026-12',
    name: 'Romiche',
    rating: 5,
    comment: 'Excellent portfolio, bien organisé et riche en compétences. Je recommande fortement.',
    date: { fr: 'Décembre 2026', en: 'December 2026', tr: 'Aralık 2026', zh: '2026年12月', ru: 'Декабрь 2026' },
  },
  {
    id: 'caleb-hounyo-2026-12',
    name: 'Caleb HOUNYO',
    rating: 5,
    comment: 'Portfolio qui met véritablement en valeur l’ingénieur ! L’ingénieur biomédical qu’il vous faut pour donner vie à vos projets.',
    date: { fr: 'Décembre 2026', en: 'December 2026', tr: 'Aralık 2026', zh: '2026年12月', ru: 'Декабрь 2026' },
  },
  {
    id: 'marielle-2026-12',
    name: 'Marielle',
    rating: 5,
    comment: 'Portfolio bien structuré et clair. Profil très intéressant. Je vous le recommande à coup sûr.',
    date: { fr: 'Décembre 2026', en: 'December 2026', tr: 'Aralık 2026', zh: '2026年12月', ru: 'Декабрь 2026' },
  },
];
