// Annales des matières autres que les maths : liens vers les sujets officiels et des corrigés gratuits.
// Rien n'est copié sur le site : seulement des liens, pour ne pas l'alourdir. Données : src/data/annales-autres.json.
import data from '../data/annales-autres.json';

export type SujetAutre = { annee: number; examen: string; titre: string; sujet: string; corrige?: string | null; media?: string };
export type AnnalesMatiere = { intro: string; sources: { nom: string; page: string }[]; sujets: SujetAutre[] };

const TOUTES = data as unknown as Record<string, AnnalesMatiere>;

/** Les annales d'une matière (hors maths), les plus récentes d'abord, ou undefined si elle n'en a pas. */
export const annalesDe = (slug: string): AnnalesMatiere | undefined => {
  const a = TOUTES[slug];
  if (!a || !a.sujets.length) return undefined;
  return { ...a, sujets: a.sujets.slice().sort((x, y) => y.annee - x.annee) };
};
export const aDesAnnales = (slug: string) => !!annalesDe(slug);
