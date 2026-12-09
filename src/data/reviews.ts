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

export const reviews: Review[] = [];
