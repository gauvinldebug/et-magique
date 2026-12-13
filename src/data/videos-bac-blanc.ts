// Les « Bac blanc » de la chaîne : la méthode (BB01), puis des sujets type bac de spécialité maths corrigés en vidéo.
// `sortie` = date de publication programmée sur YouTube : avant cette date la vidéo est privée,
// avant cette date, la page la garde cachée et sans lien ; un petit script la montre une fois
// l'heure passée (jamais de lien cliquable vers une vidéo privée).
// À chaque nouveau bac blanc envoyé sur YouTube, l'ajouter ici avec son id et sa date.

export type VideoBacBlanc = {
  youtube: string;
  numero: number;
  titre: string; // le thème du sujet
  sortie: string; // ISO, 17:00Z = 18 h à Paris
  chapitres: string[]; // slugs des chapitres de Tle spé maths travaillés
};

export const VIDEOS_BAC_BLANC: VideoBacBlanc[] = [
  { numero: 1, youtube: 'axCOnMdEj2w', titre: 'La méthode pour gagner des points', sortie: '2026-12-01T17:00:00Z', chapitres: [] },
  { numero: 2, youtube: 'E2qxirLsKnU', titre: 'Suites et récurrence', sortie: '2026-12-20T17:00:00Z', chapitres: ['suites-et-recurrence', 'limites-de-suites'] },
  { numero: 3, youtube: 'lLA_R49OJRA', titre: 'Fonction exponentielle', sortie: '2026-12-23T17:00:00Z', chapitres: ['derivation-et-convexite', 'limites-de-fonctions'] },
  { numero: 4, youtube: 'hvxnWJEDOOs', titre: "Géométrie dans l'espace", sortie: '2026-12-16T17:00:00Z', chapitres: ['geometrie-dans-l-espace'] },
];

/** Tous les bacs blancs, du plus récent au plus ancien, avec `prevu` = pas encore public au build. */
export const bacsBlancs = (maintenant = Date.now()) =>
  [...VIDEOS_BAC_BLANC].sort((a, b) => b.numero - a.numero).map((v) => ({ ...v, prevu: new Date(v.sortie).getTime() > maintenant }));

/** À appeler côté client : montre les vidéos dont l'heure de sortie est passée depuis le build. */
export function revelerBacsBlancs() {
  document.querySelectorAll<HTMLElement>('[data-bb-sortie]').forEach((el) => {
    if (new Date(el.dataset.bbSortie!).getTime() > Date.now()) return;
    const id = el.dataset.bbV!;
    el.querySelectorAll<HTMLAnchorElement>('a[data-bb-lien]').forEach((a) => (a.href = `https://www.youtube.com/watch?v=${id}`));
    el.querySelectorAll<HTMLImageElement>('img[data-bb-img]').forEach((i) => (i.src = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`));
    delete el.dataset.bbSortie;
    el.hidden = false;
    el.closest<HTMLElement>('[data-bb-bloc]')?.removeAttribute('hidden');
  });
}
