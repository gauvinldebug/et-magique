// API de l'espace admin (/admin). Protégée par ADMIN_PASSWORD.
//   POST  /api/admin/connexion   { motDePasse } -> { jeton }
//   GET   /api/admin/progression     les compteurs anonymes du suivi de progression, 30 derniers jours
//   GET   /api/admin/demandes
//   PATCH /api/admin/demandes    { id, statut?, titrePublic?, notePublique? }
//   DELETE /api/admin/demandes?id=…
//   GET   /api/admin/inscriptions        (résumé)   ?format=csv (export)
//   GET   /api/admin/emails              liste des e-mails prêts (annonces, plannings) et combien sont partis
//   POST  /api/admin/emails  { id, test } test = envoi à BREVO_EXPEDITEUR seulement ; sinon envoi aux inscrits
//   GET   /api/admin/ouvertures         ce qui est ouvert depuis l'admin (lu sur GitHub, branche main)
//   POST  /api/admin/ouvertures { id, ouvrir } met en ligne ou referme une matière fermée (commit GitHub -> redéploiement)
//   GET   /api/admin/transfert           toutes les données (demandes, inscrits, envois) pour changer d'hébergeur
//   POST  /api/admin/transfert { source } recopie ici les données de l'ancien site (même ADMIN_SECRET des deux côtés)
import type { Config, Context } from '../lib/outils';
import {
  store, json, erreur, type NomStore, empreinte, limiter, nettoyer, estAdmin, creerJeton, motDePasseOk,
  toutesLesDemandes, cleDemande, reconstruireTableau, type Demande, type Statut,
} from '../lib/outils';
import { envoyer, lienDesinscription, emailConfirmation, expediteur as adresseExpediteur } from '../lib/emails';
import { candidats } from '../../src/data/site';
import { NEWSLETTERS, newsletter, bienvenue, type Inscrit, type Email } from '../lib/newsletters';

const STATUTS: Statut[] = ['nouvelle', 'prevu', 'en-cours', 'fait', 'refusee'];

export default async (req: Request, ctx: Context) => {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/admin\/?/, '');

  if (route === 'connexion' && req.method === 'POST') {
    if (!(await limiter(`login/${empreinte(req, ctx)}`, 10, 60))) return erreur('Trop de tentatives.', 429);
    let mdp = '';
    try { mdp = String((await req.json()).motDePasse ?? ''); } catch { /* vide */ }
    if (!process.env.ADMIN_PASSWORD) return erreur("ADMIN_PASSWORD n'est pas configuré sur Cloudflare.", 500);
    if (!motDePasseOk(mdp)) return erreur('Mot de passe incorrect.', 401);
    return json({ ok: true, jeton: creerJeton() });
  }

  if (!estAdmin(req)) return erreur('Non connecté.', 401);

  if (route === 'progression' && req.method === 'GET') {
    const s = store('stats');
    const jours: { j: string; d: unknown }[] = [];
    for (let i = 0; i < 30; i++) {
      const j = new Date(Date.now() - i * 86_400_000).toISOString().slice(0, 10);
      const d = await s.get(`jour:${j}`, { type: 'json' });
      if (d) jours.push({ j, d });
    }
    return json({ ok: true, jours });
  }

  if (route === 'demandes') {
    const s = store('demandes');
    if (req.method === 'GET') {
      const items = (await toutesLesDemandes()).sort((a, b) => b.id - a.id);
      return json({ ok: true, demandes: items });
    }
    if (req.method === 'PATCH') {
      const b = await req.json();
      const d = (await s.get(cleDemande(Number(b.id)), { type: 'json' })) as Demande | null;
      if (!d) return erreur('Introuvable', 404);
      if (b.statut && STATUTS.includes(b.statut)) d.statut = b.statut;
      if (typeof b.titrePublic === 'string') d.titrePublic = nettoyer(b.titrePublic, 80) || undefined;
      if (typeof b.notePublique === 'string') d.notePublique = nettoyer(b.notePublique, 60) || undefined;
      await s.setJSON(cleDemande(d.id), d);
      await reconstruireTableau();
      return json({ ok: true, demande: d });
    }
    if (req.method === 'DELETE') {
      await s.delete(cleDemande(Number(url.searchParams.get('id'))));
      await reconstruireTableau();
      return json({ ok: true });
    }
  }

  if (route === 'inscriptions' && req.method === 'GET') {
    const s = store('inscriptions');
    const { blobs } = await s.list();
    const items = (await Promise.all(blobs.map((b) => s.get(b.key, { type: 'json' })))).filter(Boolean) as Record<string, string>[];
    if (url.searchParams.get('format') === 'csv') {
      const lignes = [['email', 'prenom', 'niveau', 'age', 'date', 'statut'], ...items.map((i) => [i.email, i.prenom, i.niveau, i.age, i.date, i.statut])];
      const csv = lignes.map((l) => l.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
      return new Response('﻿' + csv, { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="inscriptions.csv"' } });
    }
    const parNiveau: Record<string, number> = {};
    items.forEach((i) => { parNiveau[i.niveau] = (parNiveau[i.niveau] ?? 0) + 1; });
    const brevo = await store('limites').get('brevo/derniere-erreur', { type: 'json' });
    return json({ ok: true, total: items.length, confirmes: items.filter((i) => i.statut === 'confirme').length, desinscrits: items.filter((i) => i.statut === 'desinscrit').length, moins15: items.filter((i) => i.age === 'moins15').length, parNiveau, brevo });
  }

  if (route === 'emails') {
    const origine = url.origin;
    const inscrits = await confirmes();
    const lim = store('limites');
    if (req.method === 'GET') {
      const items = await Promise.all(NEWSLETTERS.map(async (n) => {
        const { blobs } = await lim.list({ prefix: `envois/${n.id}/` });
        const cible = inscrits.filter((i) => n.niveaux.includes(i.niveau)).length;
        return { id: n.id, type: n.type, nom: n.nom, niveaux: n.niveaux, pret: n.pret, attente: n.attente, envoyes: blobs.length, cible };
      }));
      return json({ ok: true, emails: [...TESTS.map((t) => ({ id: t.id, type: 'test', nom: t.nom, niveaux: [], pret: true, envoyes: 0, cible: 0 })), ...items] });
    }
    if (req.method === 'POST') {
      const b = await req.json();
      const expediteur = adresseExpediteur();
      if (!process.env.BREVO_API_KEY) return erreur("BREVO_API_KEY n'est pas lue par le site : vérifie qu'elle est dans Variables and Secrets du Worker (pas dans les variables de build).", 500);
      const t = TESTS.find((x) => x.id === b.id);
      const n = newsletter(String(b.id));
      if (!t && !n) return erreur('E-mail inconnu.', 404);

      if (b.test || t) {
        const faux: Inscrit = { cle: 'test', email: expediteur, prenom: 'Louison', niveau: t?.niveau ?? n!.niveaux[0], age: t?.age ?? '15plus' };
        const m: Email = t ? t.rendu(origine, faux) : n!.rendu(origine, faux);
        const r = await envoyer({ email: expediteur, sujet: `[Test] ${m.sujet}`, html: m.html, tag: 'test' });
        return r.ok ? json({ ok: true, test: expediteur }) : erreur(`${r.detail} ${r.message}`, 502);
      }

      if (!n!.pret) return erreur(n!.attente ?? "Cet e-mail n'est pas prêt.");
      // Par paquets de 40 (la page relance jusqu'au bout) ; Brevo gratuit : 300 e-mails par jour.
      const deja = new Set((await lim.list({ prefix: `envois/${n!.id}/` })).blobs.map((x) => x.key.split('/').pop()));
      const reste = inscrits.filter((i) => n!.niveaux.includes(i.niveau) && !deja.has(i.cle));
      let envoyes = 0;
      for (const i of reste.slice(0, 40)) {
        const m = n!.rendu(origine, i);
        const r = await envoyer({ email: i.email, sujet: m.sujet, html: m.html, tag: n!.id, desinscription: lienDesinscription(origine, i.cle) });
        if (!r.ok) {
          await lim.setJSON('brevo/derniere-erreur', { date: new Date().toISOString(), detail: r.detail, message: r.message });
          return json({ ok: false, erreur: `Arrêt après ${envoyes} envois : ${r.detail}. Relance demain si c'est la limite de 300 par jour.`, envoyes, reste: reste.length - envoyes });
        }
        await lim.set(`envois/${n!.id}/${i.cle}`, new Date().toISOString());
        envoyes++;
      }
      return json({ ok: true, envoyes, reste: reste.length - envoyes });
    }
  }

  // Changement d'hébergeur : on recopie les données une fois (déjà fait de Netlify vers Cloudflare le 28/11/2026).
  if (route === 'ouvertures') {
    // Le fichier src/data/ouvertures.json du dépôt, modifié par un commit (clé GITHUB_TOKEN, droit « Contents » en écriture
    // sur ce seul dépôt). Cloudflare reconstruit le site à chaque commit sur main : la matière apparaît en quelques minutes.
    const jeton = process.env.GITHUB_TOKEN;
    const depot = process.env.GITHUB_DEPOT || 'gauvinldebug/et-magique';
    const url = `https://api.github.com/repos/${depot}/contents/src/data/ouvertures.json`;
    const entetes = { authorization: `Bearer ${jeton}`, accept: 'application/vnd.github+json', 'user-agent': 'astrolabcours-admin', 'x-github-api-version': '2022-11-28' };
    if (!jeton) return erreur("GITHUB_TOKEN n'est pas configuré sur Cloudflare.", 500);
    const lire = async () => {
      const r = await fetch(`${url}?ref=main`, { headers: entetes });
      if (!r.ok) throw new Error(`GitHub ${r.status}`);
      const f = (await r.json()) as { sha: string; content: string };
      const texte = new TextDecoder().decode(Uint8Array.from(atob(f.content.replace(/\n/g, '')), (c) => c.charCodeAt(0)));
      return { sha: f.sha, ouvertes: ((JSON.parse(texte).ouvertes ?? []) as string[]).filter((x) => typeof x === 'string') };
    };
    try {
      if (req.method === 'GET') return json({ ok: true, ouvertes: (await lire()).ouvertes });
      if (req.method === 'POST') {
        const b = await req.json();
        const id = String(b.id ?? '');
        const noms = candidats();
        if (!noms[id]) return erreur('Matière inconnue', 404);
        const { sha, ouvertes } = await lire();
        const suivantes = b.ouvrir ? [...new Set([...ouvertes, id])] : ouvertes.filter((x) => x !== id);
        if (suivantes.length === ouvertes.length && suivantes.every((x) => ouvertes.includes(x))) return json({ ok: true, ouvertes, inchange: true });
        const contenu = JSON.stringify({ ouvertes: suivantes.sort() }, null, 2) + '\n';
        const octets = new TextEncoder().encode(contenu);
        const r = await fetch(url, {
          method: 'PUT', headers: { ...entetes, 'content-type': 'application/json' },
          body: JSON.stringify({ message: `Admin : ${b.ouvrir ? 'mettre en ligne' : 'refermer'} ${noms[id]}`, content: btoa(String.fromCharCode(...octets)), sha, branch: 'main' }),
        });
        if (!r.ok) return erreur(`GitHub a refusé la modification (${r.status}).`, 502);
        return json({ ok: true, ouvertes: suivantes });
      }
    } catch (e) {
      return erreur(`Lecture GitHub impossible : ${(e as Error).message}`, 502);
    }
  }

  if (route === 'transfert') {
    const NOMS: NomStore[] = ['demandes', 'inscriptions', 'limites'];
    const ephemere = /^(login|dem|ins|vote)\//; // compteurs anti-spam : inutile de les recopier
    if (req.method === 'GET') {
      const donnees: Record<string, Record<string, string>> = {};
      for (const nom of NOMS) {
        const s = store(nom);
        const { blobs } = await s.list();
        const cles = blobs.map((b) => b.key).filter((k) => nom !== 'limites' || !ephemere.test(k));
        donnees[nom] = Object.fromEntries(await Promise.all(cles.map(async (k) => [k, (await s.get(k)) ?? ''])));
      }
      return json({ ok: true, donnees });
    }
    if (req.method === 'POST') {
      let source = '';
      try { source = String((await req.json()).source ?? ''); } catch { /* vide */ }
      if (!/^https:\/\/[\w.-]+$/.test(source) || source === url.origin) return erreur('Adresse source invalide.');
      const r = await fetch(`${source}/api/admin/transfert`, { headers: { authorization: req.headers.get('authorization') ?? '' } });
      const j = (await r.json().catch(() => null)) as { ok?: boolean; erreur?: string; donnees?: Record<string, Record<string, string>> } | null;
      if (!j?.ok || !j.donnees) return erreur(`L'ancien site a refusé : ${j?.erreur ?? r.status}. Vérifie que ADMIN_SECRET est identique des deux côtés.`, 502);
      const compte: Record<string, number> = {};
      for (const nom of NOMS) {
        const s = store(nom);
        const entrees = Object.entries(j.donnees[nom] ?? {});
        for (const [k, v] of entrees) await s.set(k, v);
        compte[nom] = entrees.length;
      }
      return json({ ok: true, compte });
    }
  }

  return erreur('Route inconnue', 404);
};

// Inscrits qui ont confirmé et ne se sont pas désinscrits.
async function confirmes(): Promise<Inscrit[]> {
  const s = store('inscriptions');
  const { blobs } = await s.list();
  const items = await Promise.all(blobs.map(async (b) => ({ ...((await s.get(b.key, { type: 'json' })) as Record<string, string>), cle: b.key }) as Record<string, string>));
  return items.filter((i) => i.statut === 'confirme').map((i) => ({ cle: i.cle, email: i.email, prenom: i.prenom ?? '', niveau: i.niveau, age: i.age }));
}

// Aperçus des e-mails automatiques (confirmation, bienvenue), envoyés seulement à l'adresse d'envoi.
const TESTS: { id: string; nom: string; niveau: string; age: string; rendu: (o: string, i: Inscrit) => Email }[] = [
  { id: 'test-confirmation', nom: 'Automatique : confirmation de l\'adresse', niveau: 'terminale', age: '15plus', rendu: (o, i) => emailConfirmation(o, { cle: i.cle, prenom: i.prenom, moins15: false }) },
  { id: 'test-bienvenue-terminale', nom: 'Automatique : bienvenue (terminale)', niveau: 'terminale', age: '15plus', rendu: bienvenue },
  { id: 'test-bienvenue-premiere', nom: 'Automatique : bienvenue (niveau sans chapitre en ligne)', niveau: 'premiere', age: '15plus', rendu: bienvenue },
  { id: 'test-bienvenue-parent', nom: 'Automatique : bienvenue (parent, moins de 15 ans)', niveau: '3e', age: 'moins15', rendu: bienvenue },
];

export const config: Config = { path: ['/api/admin/connexion', '/api/admin/progression', '/api/admin/demandes', '/api/admin/inscriptions', '/api/admin/emails', '/api/admin/transfert'] };
