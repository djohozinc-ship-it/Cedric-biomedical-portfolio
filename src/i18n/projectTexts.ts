import type { Lang } from './LanguageContext';
import { en } from './projects/en';
import { tr } from './projects/tr';
import { zh } from './projects/zh';
import { ru } from './projects/ru';

// Textes traduisibles d'une fiche projet. Le français (données de ProjectDetails.tsx) reste la source et le repli :
// seuls les champs présents ici remplacent le texte français. Les tableaux doivent garder la même longueur que l'original.
export type ProjectText = {
    title: string;
    category: string;
    summary: string;
    description: string;
    context: string;
    problem: string;
    solution: string;
    architecture: string; // étapes séparées par « → »
    hardware: string[];
    software: string[];
    results: string[];
    role: string;
    technologies: string[];
    features: string[];
    mediaAlts: string[];   // un texte alternatif par image, dans l'ordre de `media`
    videoTitles: string[]; // un titre par vidéo de `videos`, dans l'ordre
    videoLabels: string[];
    linkLabels: string[];  // un libellé par lien de `links`, dans l'ordre
};

export type ProjectTranslations = Record<string, Partial<ProjectText>>;

export const projectTranslations: Partial<Record<Lang, ProjectTranslations>> = { en, tr, zh, ru };
