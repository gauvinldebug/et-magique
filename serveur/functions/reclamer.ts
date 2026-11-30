// Les matières fermées (« Bientôt ») que les élèves réclament.
// GET  /api/reclamer          -> { ok, compteurs: { slug: nombre } }
// POST /api/reclamer { m }            -> « Je le veux » (une fois par visiteur et par matière)
// POST /api/reclamer { m, retirer: true } -> annule sa demande (clic par erreur)
// La matière la plus réclamée est ouverte en premier (compteurs visibles aussi dans /admin).
import type { Config, Context } from '../lib/outils';
import { store, json, erreur, empreinte, limiter } from '../lib/outils';
import { reclamables, candidats } from '../../src/data/site';

const FERMEES = new Set(Object.keys(reclamables()));
const CANDIDATS = new Set(Object.keys(candidats())); // compteurs gardés aussi pour ce qui a été ouvert
const CLE = 'reclamer/compteurs';
const DATES = 'reclamer/dates'; // date de la dernière demande, par matière

export default async (req: Request, ctx: Context) => {
  const s = store('demandes');
  const lire = async () => ((await s.get(CLE, { type: 'json' })) ?? {}) as Record<string, number>;
  if (req.method === 'GET') {
    const tous = await lire();
    const compteurs = Object.fromEntries(Object.entries(tous).filter(([k]) => CANDIDATS.has(k)));
    const dates = ((await s.get(DATES, { type: 'json' })) ?? {}) as Record<string, string>;
    return json({ ok: true, compteurs, dates });
  }
  if (req.method !== 'POST') return erreur('Méthode non autorisée', 405);
  let m = '';
  let retirer = false;
  try { const b = await req.json(); m = String(b.m ?? ''); retirer = b.retirer === true; } catch { return erreur('Requête illisible'); }
  if (!FERMEES.has(m)) return erreur('Matière introuvable', 404);
  const qui = empreinte(req, ctx);
  if (!(await limiter(`reclamer/${qui}`, 40, 60))) return erreur('Trop de clics, réessaie plus tard.', 429);
  const k = `reclamer/v/${m}/${qui}`;
  const compteurs = await lire();
  const deja = !!(await s.get(k));
  if (retirer) {
    if (!deja) return json({ ok: true, n: compteurs[m] ?? 0 });
    await s.delete(k);
    compteurs[m] = Math.max(0, (compteurs[m] ?? 0) - 1);
    await s.setJSON(CLE, compteurs);
    return json({ ok: true, n: compteurs[m] });
  }
  if (deja) return json({ ok: true, n: compteurs[m] ?? 0, deja: true });
  await s.set(k, '1');
  compteurs[m] = (compteurs[m] ?? 0) + 1;
  await s.setJSON(CLE, compteurs);
  const dates = ((await s.get(DATES, { type: 'json' })) ?? {}) as Record<string, string>;
  dates[m] = new Date().toISOString();
  await s.setJSON(DATES, dates);
  return json({ ok: true, n: compteurs[m] });
};

export const config: Config = { path: '/api/reclamer' };
