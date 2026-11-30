// Le suivi de progression de l'élève. Tout reste dans ce navigateur (localStorage) :
// pas de compte, pas de cookie, rien n'est envoyé avec un identifiant.
// On garde : les chapitres ouverts (pour « Reprendre »), les chapitres lus, les jours de travail (la série).

// m, n, ch : matière, classe, chapitre (slugs). mn, nn : leurs noms. t : titre. o : onglet ouvert. u : adresse.
export type Visite = { m: string; n: string; ch: string; mn: string; nn: string; t: string; o: string; u: string; v?: string; at: number };
export type ResultatQcm = { s: number; t: number; best: number; at: number };
export type EtatCartes = { sues: number; t: number; at: number };
type Etat = { visites: Visite[]; lus: Record<string, number>; jours: string[]; qcm: Record<string, ResultatQcm>; cartes: Record<string, EtatCartes>; videos: Record<string, number> };

const CLE = 'progression';
const vide = (): Etat => ({ visites: [], lus: {}, jours: [], qcm: {}, cartes: {}, videos: {} });

export function lire(): Etat {
  try {
    const e = JSON.parse(localStorage.getItem(CLE) || 'null');
    if (!e || !Array.isArray(e.visites)) return vide();
    // Ignore les entrées incomplètes (une première version notait mal les pages QCM et flashcards).
    return { ...vide(), ...e, visites: e.visites.filter((v: Visite) => v && v.m && v.n && v.ch && v.t) };
  } catch { return vide(); }
}

function ecrire(e: Etat) {
  try { localStorage.setItem(CLE, JSON.stringify(e)); } catch { /* navigation privée */ }
}

/** Le jour local, au format AAAA-MM-JJ. */
export const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Note l'ouverture d'un chapitre (une entrée par chapitre, la plus récente en tête) et le jour de travail. */
export function noterVisite(v: Omit<Visite, 'at'>) {
  const e = lire();
  e.visites = [{ ...v, at: Date.now() }, ...e.visites.filter((x) => !(x.m === v.m && x.n === v.n && x.ch === v.ch))].slice(0, 40);
  const j = jour();
  if (!e.jours.includes(j)) e.jours = [...e.jours, j].slice(-120);
  ecrire(e);
  dispatchEvent(new Event('progression-change'));
}

export const cleChapitre = (m: string, n: string, ch: string) => `${m}/${n}/${ch}`;

/** Marque un chapitre comme lu (cours parcouru ou vidéo regardée un moment). */
export function marquerLu(m: string, n: string, ch: string) {
  const e = lire();
  const k = cleChapitre(m, n, ch);
  if (e.lus[k]) return false;
  e.lus[k] = Date.now();
  ecrire(e);
  dispatchEvent(new Event('progression-change'));
  return true;
}

export const estLu = (m: string, n: string, ch: string, e = lire()) => !!e.lus[cleChapitre(m, n, ch)];

/** La série : nombre de jours d'affilée avec au moins un chapitre ouvert, jusqu'à aujourd'hui (ou hier). */
export function serie(e = lire()): { jours: number; aujourdhui: boolean } {
  const set = new Set(e.jours);
  const d = new Date();
  const aujourdhui = set.has(jour(d));
  if (!aujourdhui) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(jour(d))) { n++; d.setDate(d.getDate() - 1); }
  return { jours: n, aujourdhui };
}

/** La dernière classe ouverte dans une matière (ou toutes matières confondues). */
export function derniereClasse(m?: string, e = lire()): string | undefined {
  return e.visites.find((v) => !m || v.m === m)?.n;
}

export const derniere = (m?: string, e = lire()) => e.visites.find((v) => !m || v.m === m);

/** Le dernier score d'un QCM de chapitre (clé « matière/classe/chapitre ») et le meilleur. */
export function noterQcm(k: string, s: number, t: number) {
  if (k.split('/').length !== 3 || k.startsWith('hasard/')) return;
  const e = lire();
  e.qcm[k] = { s, t, best: Math.max(s, e.qcm[k]?.best ?? 0), at: Date.now() };
  ecrire(e);
}

/** Où en sont les flashcards d'un chapitre : combien de cartes sues sur combien. */
export function noterCartes(k: string, sues: number, t: number) {
  const e = lire();
  e.cartes[k] = { sues, t, at: Date.now() };
  ecrire(e);
}

/** Tout effacer (bouton de la page « Ma progression »). */
export function effacer() {
  try {
    localStorage.removeItem(CLE);
    Object.keys(localStorage).filter((k) => /^(faits|qcm|cartes):/.test(k)).forEach((k) => localStorage.removeItem(k));
  } catch { /* rien */ }
  dispatchEvent(new Event('progression-change'));
}

/** La vidéo YouTube du chapitre a été ouverte (clic vers YouTube depuis le site). */
export function noterVideo(k: string) {
  const e = lire();
  e.videos[k] = Date.now();
  ecrire(e);
}
