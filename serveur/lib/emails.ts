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

/* ---------- Gabarit commun : DA Affiche d'Astrolab Cours ----------
 * Chaque e-mail s'ouvre sur une affiche (image de public/mails/, faite par scripts/generer-mails.mjs), puis du vrai texte.
 * Les messageries n'acceptent que des tableaux et des styles en ligne : pas de flex, pas de SVG.
 * Notre police ne s'affiche que dans Apple Mail ; ailleurs, Arial gras prend le relais. */

export const C = { encre: '#1A1A40', gris: '#55557A', bleu: '#2B2BD9', rose: '#FF7AA8', trait: '#D9D9E6', jaune: '#F2E94E', fond: '#E6E6F2' };
const F_TITRE = "font-family:Bricolage,'Arial Narrow',Arial,Helvetica,sans-serif;font-stretch:75%;font-weight:800;letter-spacing:-.01em";
const table = (style = '') => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;${style}">`;

/** Mot surligné en jaune, comme sur le site. */
export const surligne = (t: string) => `<span style="background:${C.jaune};color:${C.encre};padding:0 3px">${t}</span>`;
export const lien = (href: string, t: string) => `<a href="${href}" style="color:${C.bleu};font-weight:700">${t}</a>`;
/** Bouton principal (jaune cerné d'encre) ou secondaire (blanc). */
export const bouton = (texte: string, href: string, principal = true) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 26px"><tr><td style="background:${principal ? C.jaune : '#ffffff'};border:3px solid ${C.encre};border-radius:999px"><a href="${href}" style="display:block;padding:14px 28px;font-size:18px;line-height:1.2;font-weight:700;color:${C.encre};text-decoration:none">${texte}</a></td></tr></table>`;
export const p = (html: string, style = '') => `<p style="margin:0 0 18px;line-height:1.55;${style}">${html}</p>`;
export const titre = (html: string) => `<h2 style="margin:34px 0 12px;font-size:28px;line-height:1.08;color:${C.encre};${F_TITRE}">${html}</h2>`;
export const liste = (items: string[]) =>
  `${table('margin:0 0 20px')}${items
    .map((i) => `<tr><td valign="top" width="24" style="padding:8px 0 0"><div style="width:10px;height:10px;background:${C.bleu};font-size:0;line-height:0">&nbsp;</div></td><td style="padding:0 0 10px;line-height:1.5">${i}</td></tr>`)
    .join('')}</table>`;
/** Une séance du planning : son numéro sur un carré jaune, comme sur l'affiche. */
export const etape = (n: string, titreHtml: string, corps: string) =>
  `${table('margin:0 0 22px')}<tr>
    <td valign="top" width="60"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="44" height="44" align="center" style="background:${C.jaune};color:${C.encre};font-size:28px;line-height:44px;${F_TITRE}">${n}</td></tr></table></td>
    <td valign="top" style="line-height:1.5"><b style="display:block;font-size:18px;line-height:1.3;padding:2px 0 4px">${titreHtml}</b>${corps}</td></tr></table>`;
/** Le piège ou le point méthode : un aplat rose, avec son titre. */
export const piege = (titreHtml: string, html: string) =>
  `${table('margin:30px 0 28px')}<tr><td style="background:${C.rose};color:${C.encre};padding:24px 24px 26px;line-height:1.5"><p style="margin:0 0 8px;font-size:28px;line-height:1.08;${F_TITRE}">${titreHtml}</p>${html}</td></tr></table>`;

/** Grille de cellules de même largeur, qui reste en colonnes sur téléphone. */
const grille = (cellules: string[], cols: number) => {
  let lignes = '';
  for (let i = 0; i < cellules.length; i += cols) {
    const rang = cellules.slice(i, i + cols);
    while (rang.length < cols) rang.push('');
    lignes += `<tr>${rang.map((c) => `<td valign="top" width="${(100 / cols).toFixed(2)}%" style="padding:4px">${c}</td>`).join('')}</tr>`;
  }
  // Les 4 px de marge des cellules sont rattrapés par un tableau un peu plus large que le texte.
  return `<div style="margin:0 -4px 22px">${table()}${lignes}</table></div>`;
};
/** Les matières en petites affiches, aux couleurs du site. */
export const matieres = (origine: string, items: { titre: string; chemin: string }[]) =>
  grille(items.map((m) => `<a href="${origine}${m.chemin}" style="color:${C.bleu};font-weight:700"><img src="${origine}/mails/matiere-${m.chemin.split('/')[1]}.png" width="176" alt="${esc(m.titre)}" style="display:block;width:100%;height:auto;border:0"></a>`), 3);
/** Les vidéos avec leur miniature YouTube. */
export const videos = (origine: string, items: { slug: string; titre: string; href: string; duree: string; qcm: string }[]) =>
  grille(items.map((v) => `<a href="${v.href}" style="color:${C.encre};text-decoration:none;font-weight:700"><img src="${origine}/mails/video-${v.slug}.jpg" width="268" alt="" style="display:block;width:100%;height:auto;border:0;margin:0 0 8px">${v.titre}</a><p style="margin:2px 0 14px;font-size:15px;color:${C.gris}">${v.duree}, puis ${lien(v.qcm, 'le QCM')}</p>`), 2);

/** Bloc « Abonne-toi à la chaîne » : la chaîne YouTube est la priorité, il est dans chaque e-mail sauf la confirmation. */
const abonneToi = () =>
  `<tr><td class="marge" style="background:${C.bleu};padding:34px 32px 12px;color:#ffffff;line-height:1.5">
    <p style="margin:0 0 10px;font-size:34px;line-height:1;color:${C.jaune};${F_TITRE}">Abonne-toi à la chaîne YouTube</p>
    <p style="margin:0 0 20px;color:#ffffff">C'est là que chaque vidéo sort en premier. Un clic, et tu ne rates plus aucun chapitre. C'est aussi ce qui nous permet de continuer à tout faire gratuitement.</p>
    ${bouton("S'abonner à la chaîne", RESEAUX.abonnement)}
  </td></tr>`;

/** L'affiche en tête d'e-mail. `alt` porte le titre pour ceux qui n'affichent pas les images ; `fond` continue sous le logo. */
export type Affiche = { image: string; alt: string; fond: string; clair?: boolean; href?: string };

export function gabarit(o: { preheader: string; affiche: Affiche; corps: string; origine: string; desinscription?: string; raison?: string; sansAbonnement?: boolean }) {
  const site = o.origine.replace(/^https?:\/\//, '');
  const a = o.affiche;
  const texte = a.clair ? C.encre : '#ffffff';
  const lienPied = (href: string, t: string) => `<a href="${href}" style="color:#ffffff;font-weight:700;white-space:nowrap">${t}</a>`;
  const pied = [lienPied(RESEAUX.youtube, 'YouTube'), lienPied(RESEAUX.instagram, 'Instagram'), lienPied(RESEAUX.tiktok, 'TikTok'), lienPied(`${o.origine}/`, site)].join(' &nbsp; ');
  const image = `<img src="${o.origine}/mails/${a.image}" width="600" alt="${esc(a.alt)}" style="display:block;width:100%;height:auto;border:0;color:${texte};font-size:40px;line-height:1.05;font-weight:800">`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(a.alt)}</title>
<style>@font-face{font-family:Bricolage;src:url(${o.origine}/mails/bricolage.woff2) format("woff2");font-weight:200 800;font-stretch:75% 100%}</style>
<style>@media (max-width:480px){.marge{padding-left:20px!important;padding-right:20px!important}.bord{padding:0!important}}</style></head>
<body style="margin:0;padding:0;background:${C.fond};font-family:Arial,Helvetica,sans-serif;color:${C.encre};font-size:17px;-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(o.preheader)}</div>
${table()}<tr><td align="center" class="bord" style="padding:28px 12px">
${table('max-width:600px;background:#ffffff')}
<tr><td class="marge" style="background:${a.fond};padding:20px 32px 16px">
  <a href="${o.origine}/" style="text-decoration:none"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
    <td style="padding-right:12px"><img src="${o.origine}/logo-512.png" width="44" height="44" alt="" style="display:block;border:0"></td>
    <td style="font-size:25px;line-height:1;color:${texte};${F_TITRE}">Astrolab Cours</td>
  </tr></table></a>
</td></tr>
<tr><td style="background:${a.fond}">${a.href ? `<a href="${a.href}" style="text-decoration:none">${image}</a>` : image}</td></tr>
<tr><td class="marge" style="padding:32px 32px 18px">
  ${o.corps.replace(/ ([?!:;»])/g, '&nbsp;$1')}
</td></tr>
${o.sansAbonnement ? '' : abonneToi()}
<tr><td class="marge" style="background:${C.encre};padding:24px 32px 28px;font-size:14px;color:#C9C9E0;line-height:1.7">
  ${pied}<br>
  Astrolab Cours, gratuit et sans publicité. Tous droits réservés.
  ${o.raison ? `<br>${o.raison}` : ''}
  ${o.desinscription ? `<br><a href="${o.desinscription}" style="color:#C9C9E0">Se désinscrire</a>` : ''}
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
  const url = `${origine}/api/confirmer?c=${p0.cle}&s=${signer(p0.cle)}`;
  const bonjour = p0.prenom ? `Bonjour ${esc(p0.prenom)},` : 'Bonjour,';
  const pour = p0.moins15
    ? `Tu as inscrit ton enfant aux e-mails d'Astrolab Cours (nouvelles vidéos, nouveaux chapitres et planning de révision). Comme il a moins de 15 ans, ${surligne('ton accord est nécessaire')} : clique sur le bouton pour le confirmer.`
    : `Tu viens de t'inscrire aux e-mails d'Astrolab Cours : les nouvelles vidéos, les nouveaux chapitres et le planning de révision. Il reste ${surligne('une seule étape')} : confirmer ton adresse.`;
  const corps =
    p(bonjour) +
    p(pour) +
    bouton('Je confirme mon inscription', url) +
    p("Si tu n'as rien demandé, ignore cet e-mail : tu ne recevras rien d'autre.", `margin:0 0 14px;font-size:15px;color:${C.gris}`);
  return {
    sujet: "Confirme ton inscription aux e-mails d'Astrolab Cours",
    html: gabarit({ preheader: 'Un clic pour confirmer ton adresse, et c’est bon.', affiche: { image: 'affiche-confirmation.png', alt: 'Plus qu’un clic.', fond: C.jaune, clair: true }, corps, origine, sansAbonnement: true }),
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
