// Envoi des e-mails par Brevo (gratuit jusqu'à 300 e-mails par jour).
// Réglages (secrets Cloudflare) : BREVO_API_KEY, BREVO_EXPEDITEUR (adresse validée dans Brevo), BREVO_LIST_ID (facultatif).
// Les textes des e-mails (bienvenue, annonces, planning) sont dans ./newsletters.ts.
import { createHmac } from 'node:crypto';

const secret = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || 'a-changer';
export const signer = (cle: string) => createHmac('sha256', secret()).update(`confirmer:${cle}`).digest('base64url').slice(0, 32);
const signerDesinscription = (cle: string) => createHmac('sha256', secret()).update(`desinscrire:${cle}`).digest('base64url').slice(0, 32);
export const desinscriptionValide = (cle: string, s: string) => !!cle && s === signerDesinscription(cle);
export const lienDesinscription = (origine: string, cle: string) => `${origine}/api/desinscription?c=${cle}&s=${signerDesinscription(cle)}`;

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export const RESEAUX = {
  youtube: 'https://www.youtube.com/channel/UChNsi3Kbyr6fey6cAJy6I5A',
  // Ouvre directement la fenêtre « S'abonner » sur YouTube.
  abonnement: 'https://www.youtube.com/channel/UChNsi3Kbyr6fey6cAJy6I5A?sub_confirmation=1',
  instagram: 'https://www.instagram.com/astrolab_cours/',
  tiktok: 'https://www.tiktok.com/@astrolab.cours',
};

export async function brevo(chemin: string, corps: unknown, method = 'POST') {
  const key = process.env.BREVO_API_KEY;
  if (!key) return { ok: false, status: 0, texte: 'BREVO_API_KEY manquante' };
  const r = await fetch(`https://api.brevo.com/v3/${chemin}`, {
    method,
    headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(corps),
  });
  return { ok: r.ok, status: r.status, texte: r.ok ? '' : await r.text() };
}

/* ---------- Gabarit commun : DA Affiche d'Astrolab Cours (bleu, nuit, jaune, rose) ---------- */

export const C = { encre: '#1A1A40', gris: '#55557A', bleu: '#2B2BD9', marge: '#2B2BD9', rose: '#FF7AA8', trait: '#D9D9E6', jaune: '#F2E94E', fond: '#F1F1F7', piege: '#BF3434', vert: '#127C59' };

/** Mot surligné en jaune, comme sur le site. */
export const surligne = (t: string) => `<span style="background:${C.jaune};padding:0 3px;border-radius:3px">${t}</span>`;
export const bouton = (texte: string, href: string, jaune = true) =>
  `<a href="${href}" style="display:inline-block;background:${jaune ? C.jaune : '#fff'};color:${C.encre};font-weight:700;text-decoration:none;padding:12px 22px;border-radius:999px;border:2px solid ${jaune ? C.jaune : C.encre}">${texte}</a>`;
export const p = (html: string, style = '') => `<p style="margin:0 0 16px;line-height:1.55;${style}">${html}</p>`;
export const titre = (html: string) => `<p style="margin:26px 0 10px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.marge}">${html}</p>`;
export const liste = (items: string[]) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px">${items
    .map((i) => `<tr><td valign="top" style="padding:0 10px 8px 0;color:${C.marge};font-weight:700">&ndash;</td><td style="padding:0 0 8px;line-height:1.5">${i}</td></tr>`)
    .join('')}</table>`;
/** Encadré « séance » : numéro dans la marge, comme les étapes du cahier. */
export const etape = (n: string, titreHtml: string, corps: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 14px"><tr>
    <td valign="top" width="34" style="font-size:22px;font-weight:800;color:${C.bleu};line-height:1.2">${n}</td>
    <td style="border:1px solid ${C.trait};border-radius:4px;padding:12px 14px;line-height:1.5"><b>${titreHtml}</b><br>${corps}</td></tr></table>`;
export const piege = (html: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px"><tr><td style="background:#FBEEEE;border-left:4px solid ${C.piege};border-radius:4px;padding:12px 14px;line-height:1.5">${html}</td></tr></table>`;

/** Bloc « Abonne-toi à la chaîne » : la chaîne YouTube est la priorité, il est dans chaque e-mail sauf la confirmation. */
export const abonneToi = () =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:10px 0 18px"><tr><td style="background:${C.encre};border-radius:4px;padding:20px 22px;color:#fff;line-height:1.5">
    <p style="margin:0 0 6px;font-size:18px;font-weight:800;color:${C.jaune}">Abonne-toi à la chaîne YouTube</p>
    <p style="margin:0 0 16px;color:#fff">C'est là que chaque vidéo sort en premier. Un clic, et tu ne rates plus aucun chapitre. C'est aussi ce qui nous permet de continuer à tout faire gratuitement.</p>
    <a href="${RESEAUX.abonnement}" style="display:inline-block;background:${C.jaune};color:${C.encre};font-weight:800;text-decoration:none;padding:12px 22px;border-radius:999px">S'abonner à la chaîne</a>
  </td></tr></table>`;

export function gabarit(o: { preheader: string; corps: string; origine: string; desinscription?: string; raison?: string; sansAbonnement?: boolean }) {
  const site = o.origine.replace(/^https?:\/\//, '');
  const pied = [
    `<a href="${RESEAUX.youtube}" style="color:${C.gris}">YouTube</a>`,
    `<a href="${RESEAUX.instagram}" style="color:${C.gris}">Instagram</a>`,
    RESEAUX.tiktok && `<a href="${RESEAUX.tiktok}" style="color:${C.gris}">TikTok</a>`,
    `<a href="${o.origine}/" style="color:${C.gris}">${site}</a>`,
  ].filter(Boolean).join(' &middot; ');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;background:${C.fond};font-family:Arial,Helvetica,sans-serif;color:${C.encre};font-size:16px">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(o.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border:1px solid ${C.trait};border-radius:4px">
<tr><td style="background:${C.bleu};padding:16px 26px;border-radius:4px 4px 0 0">
  <a href="${o.origine}/" style="text-decoration:none"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
    <td style="padding-right:12px"><img src="${o.origine}/logo-512.png" width="44" height="44" alt="" style="display:block;border:0;border-radius:4px"></td>
    <td style="font-size:22px;font-weight:800;color:#fff;letter-spacing:-.01em">Astrolab <span style="color:${C.jaune}">Cours</span></td>
  </tr></table></a>
</td></tr>
<tr><td style="padding:26px 26px 8px">
  ${o.corps}
  ${o.sansAbonnement ? '' : abonneToi()}
</td></tr>
<tr><td style="padding:8px 26px 24px;border-top:1px solid ${C.trait};font-size:13px;color:${C.gris};line-height:1.6">
  ${pied}<br>
  Astrolab Cours, gratuit et sans publicité. Tous droits réservés.
  ${o.raison ? `<br>${o.raison}` : ''}
  ${o.desinscription ? `<br><a href="${o.desinscription}" style="color:${C.gris}">Me désinscrire</a> (un clic suffit)` : ''}
</td></tr></table></td></tr></table></body></html>`;
}

/** Envoie un e-mail. Avec `desinscription`, ajoute l'en-tête de désinscription en un clic (Gmail, Apple Mail…). */
export async function envoyer(m: { email: string; sujet: string; html: string; tag: string; desinscription?: string }) {
  const r = await brevo('smtp/email', {
    sender: { name: 'Astrolab Cours', email: expediteur() },
    to: [{ email: m.email }],
    subject: m.sujet,
    htmlContent: m.html,
    tags: [m.tag],
    ...(m.desinscription ? { headers: { 'List-Unsubscribe': `<${m.desinscription}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } } : {}),
  });
  if (!r.ok) {
    console.error('Brevo', r.status, r.texte);
    let code = '';
    try { code = String(JSON.parse(r.texte).code || ''); } catch {}
    return { ok: false, detail: `Brevo ${r.status}${code ? ' ' + code : ''}`, message: r.texte.slice(0, 300) };
  }
  return { ok: true, detail: '', message: '' };
}

/* ---------- E-mail 1 : confirmation de l'adresse (double opt-in) ---------- */

export function emailConfirmation(origine: string, p0: { cle: string; prenom: string; moins15: boolean }) {
  const lien = `${origine}/api/confirmer?c=${p0.cle}&s=${signer(p0.cle)}`;
  const bonjour = p0.prenom ? `Bonjour ${esc(p0.prenom)},` : 'Bonjour,';
  const pour = p0.moins15
    ? `Tu as inscrit ton enfant aux e-mails d'Astrolab Cours (nouvelles vidéos, nouveaux chapitres et planning de révision). Comme il a moins de 15 ans, ${surligne('ton accord est nécessaire')} : clique sur le bouton pour le confirmer.`
    : `Tu viens de t'inscrire aux e-mails d'Astrolab Cours : les nouvelles vidéos, les nouveaux chapitres et le planning de révision. Il reste ${surligne('une seule étape')} : confirmer ton adresse.`;
  const corps =
    p(bonjour) +
    p(pour) +
    `<p style="margin:6px 0 22px">${bouton('Je confirme mon inscription', lien)}</p>` +
    p("Si tu n'as rien demandé, ignore cet e-mail : tu ne recevras rien d'autre.", `font-size:14px;color:${C.gris}`);
  return {
    sujet: "Confirme ton inscription aux e-mails d'Astrolab Cours",
    html: gabarit({ preheader: 'Un clic pour confirmer ton adresse, et c’est bon.', corps, origine, sansAbonnement: true }),
  };
}

export async function envoyerConfirmation(req: Request, p0: { cle: string; email: string; prenom: string; moins15: boolean }) {
  if (!process.env.BREVO_API_KEY) {
    console.error('Brevo non configuré : BREVO_API_KEY manque');
    return { ok: false, detail: 'Brevo non configuré', message: '' };
  }
  const m = emailConfirmation(new URL(req.url).origin, p0);
  return envoyer({ email: p0.email, sujet: m.sujet, html: m.html, tag: 'confirmation' });
}

/** L'adresse d'envoi validée dans Brevo. BREVO_EXPEDITEUR (Cloudflare) peut la remplacer. */
export const expediteur = () => process.env.BREVO_EXPEDITEUR || 'gauvinl@icloud.com';
