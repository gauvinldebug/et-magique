// Statistiques anonymes du suivi de progression (affichées dans /admin, onglet Progression).
// POST /api/bilan : un petit résumé envoyé par le navigateur, au plus 3 fois par jour et par appareil.
// Aucun identifiant : pas d'IP, pas d'empreinte, pas de cookie. On ne garde que des compteurs par jour.
import type { Config } from '../lib/outils';
import { store, json, erreur } from '../lib/outils';

export type Jour = {
  w: number; // écritures ce jour (plafond pour ne pas épuiser le quota gratuit de Cloudflare KV)
  n: number; nouveaux: number; retours: number;
  serie: Record<string, number>; classes: Record<string, number>; matieres: Record<string, number>;
  lus: Record<string, number>; qcm: Record<string, [number, number]>; videos: Record<string, number>;
};
export const jourVide = (): Jour => ({ w: 0, n: 0, nouveaux: 0, retours: 0, serie: {}, classes: {}, matieres: {}, lus: {}, qcm: {}, videos: {} });

const PLAFOND = 500;
const SLUG = /^[a-z0-9-]{1,60}$/;
const CHAP = /^[a-z0-9-]{1,40}\/[a-z0-9-]{1,40}\/[a-z0-9-]{1,80}$/;
const liste = (v: unknown, re: RegExp, max = 20) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string' && re.test(x)).slice(0, max) as string[] : []);
const plus = (o: Record<string, number>, k: string, max = 400) => { if (k in o || Object.keys(o).length < max) o[k] = (o[k] ?? 0) + 1; };
const tranche = (n: number) => (n >= 7 ? '7+' : n >= 2 ? '2-6' : '1');

export default async (req: Request) => {
  if (req.method !== 'POST') return erreur('Méthode non autorisée', 405);
  let b: any;
  try { b = JSON.parse(await req.text()); } catch { return erreur('Requête illisible'); }
  const s = store('stats');
  const cle = `jour:${new Date().toISOString().slice(0, 10)}`;
  const j: Jour = { ...jourVide(), ...((await s.get(cle, { type: 'json' })) ?? {}) };
  if (j.w >= PLAFOND) return json({ ok: true, plein: true });
  j.w++;
  if (b.compte === true) {
    j.n++;
    if (b.nouveau === true) j.nouveaux++;
    if (b.retour === true) j.retours++;
    plus(j.serie, tranche(Math.max(1, Math.min(999, Number(b.serie) || 1))));
    if (typeof b.classe === 'string' && SLUG.test(b.classe)) plus(j.classes, b.classe);
    liste(b.matieres, SLUG, 6).forEach((m) => plus(j.matieres, m));
  }
  liste(b.lus, CHAP).forEach((k) => plus(j.lus, k));
  liste(b.videos, CHAP).forEach((k) => plus(j.videos, k));
  if (Array.isArray(b.qcm)) for (const q of b.qcm.slice(0, 20)) {
    const [k, sc, t] = Array.isArray(q) ? q : [];
    if (typeof k !== 'string' || !CHAP.test(k) || !(t > 0 && t <= 100) || !(sc >= 0 && sc <= t)) continue;
    if (!(k in j.qcm) && Object.keys(j.qcm).length >= 400) continue;
    const [n, p] = j.qcm[k] ?? [0, 0];
    j.qcm[k] = [n + 1, p + Math.round((100 * sc) / t)];
  }
  await s.setJSON(cle, j);
  return json({ ok: true });
};

export const config: Config = { path: '/api/bilan' };
