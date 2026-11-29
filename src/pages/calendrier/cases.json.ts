// Le contenu des 24 cases du calendrier des révisions, chargé par la page au moment d'ouvrir une case.
import type { APIRoute } from 'astro';
import { PIEGES } from '../../data/calendrier';
import { chapitresPublies } from '../../lib/contenu';
import { md } from '../../lib/markdown';

export const GET: APIRoute = async () => {
  const publies = new Set((await chapitresPublies()).map((c) => `${c.matiere}/${c.niveau}/${c.slug}`));
  const cases = PIEGES.map((p) => ({
    m: p.matiere, n: p.niveau, t: md(p.titre, true), x: md(p.texte),
    // Un lien seulement si le chapitre est en ligne.
    h: publies.has(p.lien) ? `/${p.lien}/` : '',
  }));
  return new Response(JSON.stringify({ cases }), { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
