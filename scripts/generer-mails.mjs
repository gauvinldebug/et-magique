// Images des e-mails (public/mails/) : affiches d'en-tête, tuiles des matières, vignettes des vidéos.
//   node scripts/generer-mails.mjs [dossier des miniatures YouTube]
// (CHROMIUM=/chemin/vers/chromium si celui de Playwright n’est pas installé)
// Les messageries ne savent afficher ni le SVG ni (pour la plupart) notre police : on les dessine donc en PNG/JPG,
// au double de leur taille d'affichage. Sans dossier de miniatures, seules les affiches et les tuiles sont refaites.
import { chromium } from 'playwright';
import { readFileSync, copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const SORTIE = resolve('public/mails');
mkdirSync(SORTIE, { recursive: true });
const police = resolve('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2');
copyFileSync(police, `${SORTIE}/bricolage.woff2`);
const B = '#2B2BD9', J = '#F2E94E', R = '#FF7AA8', E = '#1A1A40', O = '#FF8A3D', V = '#127C59';

// Les formes et couleurs des matières viennent de la charte du site (src/data/affiches.ts).
const source = readFileSync('src/data/affiches.ts', 'utf8');
const VARS = { bleu: B, jaune: J, rose: R, ink: E, orange: O, vert: V, brique: '#B8442A', violet: '#7B3FB8' };
const vars = (s) => s.replace(/var\(--(\w+)\)/g, (_, n) => VARS[n]);
const matiere = (slug) => {
  const m = source.match(new RegExp(`^\\s*'?${slug}'?: \\{ fond: '([^']+)', txt: '([^']+)', forme: '(.*)' \\}`, 'm'));
  return { fond: vars(m[1]), txt: vars(m[2]), forme: m[3] };
};

const CSS = `@font-face{font-family:Brico;src:url(data:font/woff2;base64,${readFileSync(police).toString('base64')});font-weight:200 800;font-stretch:75% 100%}
*{box-sizing:border-box;margin:0}body{font-family:Brico;font-weight:800;font-stretch:75%}
#z{position:relative;overflow:hidden}h1{position:absolute;left:32px;bottom:30px;font-size:92px;line-height:.88;letter-spacing:-.025em}
.x{position:absolute}`;

const nav = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const page = await nav.newPage({ viewport: { width: 700, height: 800 }, deviceScaleFactor: 2 });
async function dessine(nom, l, h, fond, html, opts = {}) {
  await page.setContent(`<style>${CSS}</style><div id="z" style="width:${l}px;height:${h}px;background:${fond}">${html}</div>`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
  await page.locator('#z').screenshot({ path: `${SORTIE}/${nom}`, ...opts });
}

/* ---------- Affiches d'en-tête (600 px de large) ---------- */
const svg = (l, h, corps) => `<svg class="x" style="left:0;top:0" width="${l}" height="${h}" viewBox="0 0 ${l} ${h}">${corps}</svg>`;

// Les jours de la quinzaine ou de la semaine, les séances en jaune.
const jours = (lignes, seances, x, y, c) => {
  let s = '', n = 0;
  for (let r = 0; r < lignes; r++) for (let j = 0; j < 7; j++) {
    const pris = seances.includes(r * 7 + j);
    if (pris) n++;
    const X = x + j * (c + 8), Y = y + r * (c + 8);
    s += `<rect x="${X}" y="${Y}" width="${c}" height="${c}" fill="${pris ? J : '#4A4AE3'}"/>`;
    if (pris) s += `<text x="${X + c / 2}" y="${Y + c * 0.72}" text-anchor="middle" font-family="Brico" font-weight="800" font-stretch="75%" font-size="${c * 0.66}" fill="${E}">${n}</text>`;
  }
  return s;
};

await dessine('affiche-confirmation.png', 600, 290, J,
  svg(600, 290, `<circle cx="478" cy="130" r="112" fill="${B}"/><path d="M424 132 L464 174 L560 62" fill="none" stroke="${R}" stroke-width="30"/>`) +
  `<h1 style="color:${E}">Plus qu’un<br>clic.</h1>`);

const collage = (slugs, x0, y0, c, cols) => slugs.map((s, i) => {
  const m = matiere(s);
  return `<div class="x" style="left:${x0 + (i % cols) * c}px;top:${y0 + Math.floor(i / cols) * c}px;width:${c}px;height:${c}px;background:${m.fond};padding:${c * 0.16}px">${m.forme.replace('<svg ', '<svg width="100%" height="100%" ').replace(/preserveAspectRatio="\w+ \w+"/, 'preserveAspectRatio="xMidYMid meet"')}</div>`;
}).join('');

await dessine('affiche-bienvenue.png', 600, 330, B,
  collage(['physique', 'svt', 'francais', 'philosophie', 'nsi', 'histoire'], 0, 0, 100, 6) +
  `<h1 style="color:#fff;font-size:142px;bottom:36px">Bienvenue.</h1>`);

await dessine('affiche-terminale.png', 600, 320, R,
  `<div class="x" style="left:378px;top:0;width:222px;height:320px;overflow:hidden">${collage(['maths', 'physique', 'svt', 'philosophie', 'ses', 'hggsp'], 8, 0, 107, 2)}</div>` +
  `<h1 style="color:${E};font-size:78px">Toute la<br>terminale,<br>au même<br>endroit.</h1>`);

await dessine('affiche-planning-noel.png', 600, 330, B,
  svg(600, 330, jours(2, [0, 2, 4, 7, 9, 11], 32, 8, 69)) +
  `<h1 style="color:#fff;font-size:72px">Six séances pour<br>ton bac blanc.</h1>`);

await dessine('affiche-planning-semaine.png', 600, 260, B,
  svg(600, 260, jours(1, [0, 2, 4], 32, 8, 69)) +
  `<h1 style="color:#fff;font-size:76px">Cette semaine,<br>les suites.</h1>`);

// Feux d'artifice en rayons : les couleurs de la charte sur fond de nuit.
const feu = (cx, cy, r0, r1, n, coul, ep) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), r = i % 2 ? r1 * 0.72 : r1;
  return `<line x1="${cx + c * r0}" y1="${cy + s * r0}" x2="${cx + c * r}" y2="${cy + s * r}" stroke="${coul}" stroke-width="${ep}"/>`;
}).join('');
await dessine('affiche-fetes.png', 600, 360, E,
  svg(600, 360, feu(455, 118, 30, 118, 20, J, 9) + `<circle cx="455" cy="118" r="17" fill="${R}"/>` + feu(262, 62, 14, 54, 14, R, 6) + feu(560, 296, 16, 62, 14, '#6A6AFF', 7) + feu(70, 40, 9, 34, 12, '#6A6AFF', 5)) +
  `<h1 style="color:#fff;font-size:86px">Belles fêtes<br>de fin d’année.</h1>`);

// Le zéro de 2027 est le disque de l'astrolabe.
await dessine('affiche-bonne-annee.png', 600, 380, J,
  `<div class="x" style="left:32px;top:0;font-size:74px;line-height:1;letter-spacing:-.025em;color:${E}">Bonne année</div>
   <svg class="x" style="left:0;top:84px" width="600" height="296" viewBox="0 0 600 296"><g font-family="Brico" font-weight="800" font-stretch="75%" font-size="330" fill="${B}"><text x="22" y="266">2</text><text x="338" y="266">2</text><text x="470" y="266">7</text></g>
   <circle cx="249" cy="150" r="88" fill="${R}"/><circle cx="249" cy="150" r="30" fill="${J}"/></svg>`);

/* ---------- Tuiles des matières (3 par ligne) ---------- */
const TUILES = { maths: 'Maths', physique: 'Physique-chimie', svt: 'SVT', nsi: 'NSI', ses: 'SES', hggsp: 'HGGSP', philosophie: 'Philo', histoire: 'Histoire-géo', anglais: 'Anglais' };
for (const [slug, nom] of Object.entries(TUILES)) {
  const m = matiere(slug);
  await dessine(`matiere-${slug}.png`, 176, 150, m.fond,
    `<div class="x" style="right:12px;top:12px;width:120px;height:82px">${m.forme.replace('<svg ', '<svg width="100%" height="100%" ').replace(/preserveAspectRatio="\w+ \w+"/, 'preserveAspectRatio="xMaxYMin meet"')}</div>
     <div class="x" style="left:12px;bottom:10px;font-size:25px;line-height:1;letter-spacing:-.015em;color:${m.txt};white-space:nowrap">${nom}</div>`);
}

/* ---------- Vignettes des vidéos ---------- */
const VIDEOS = {
  'suites-et-recurrence': 'recurrence', 'limites-de-suites': 'suites', 'limites-de-fonctions': 'fonctions', 'derivation-et-convexite': 't05-convexite',
  'logarithme-neperien': 't06-logarithme', 'fonctions-trigonometriques': 't07-trigo', 'primitives-et-equations-differentielles': 't08-equa-diff',
  integration: 't09-integration', 'geometrie-dans-l-espace': 't10-espace', denombrement: 't11-denombrement', 'loi-binomiale': 't12-binomiale', 'loi-des-grands-nombres': 't13-grands-nombres',
};
const dossier = process.argv[2];
if (dossier) for (const [slug, f] of Object.entries(VIDEOS)) {
  const src = `${dossier}/miniature-${f}.png`;
  if (!existsSync(src)) { console.warn('miniature absente :', src); continue; }
  const img = `<img src="data:image/png;base64,${readFileSync(src).toString('base64')}" style="display:block;width:100%">`;
  await dessine(`video-${slug}.jpg`, 600, 337, B, img, { type: 'jpeg', quality: 82 });
}
await nav.close();
