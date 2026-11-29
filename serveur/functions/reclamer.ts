// Les matières fermées (« Bientôt ») que les élèves réclament.
// GET  /api/reclamer          -> { ok, compteurs: { slug: nombre } }
// POST /api/reclamer { m }    -> « Je le veux » (une fois par visiteur et par matière)
// La matière la plus réclamée est ouverte en premier (compteurs visibles aussi dans /admin).
import type { Config, Context } from '../lib/outils';
import { store, json, erreur, empreinte, limiter } from '../lib/outils';
import { MATIERES } from '../../src/data/site';

const FERMEES = new Set(MATIERES.filter((m) => m.ferme).map((m) => m.slug));
const CLE = 'reclamer/compteurs';

export default async (req: Request, ctx: Context) => {
  const s = store('demandes');
  const lire = async () => ((await s.get(CLE, { type: 'json' })) ?? {}) as Record<string, number>;
  if (req.method === 'GET') {
    const tous = await lire();
    const compteurs = Object.fromEntries(Object.entries(tous).filter(([k]) => FERMEES.has(k)));
    return json({ ok: true, compteurs });
  }
  if (req.method !== 'POST') return erreur('Méthode non autorisée', 405);
  let m = '';
  try { m = String((await req.json()).m ?? ''); } catch { return erreur('Requête illisible'); }
  if (!FERMEES.has(m)) return erreur('Matière introuvable', 404);
  const qui = empreinte(req, ctx);
  if (!(await limiter(`reclamer/${qui}`, 40, 60))) return erreur('Trop de clics, réessaie plus tard.', 429);
  const k = `reclamer/v/${m}/${qui}`;
  const compteurs = await lire();
  if (await s.get(k)) return json({ ok: true, n: compteurs[m] ?? 0, deja: true });
  await s.set(k, '1');
  compteurs[m] = (compteurs[m] ?? 0) + 1;
  await s.setJSON(CLE, compteurs);
  return json({ ok: true, n: compteurs[m] });
};

export const config: Config = { path: '/api/reclamer' };
