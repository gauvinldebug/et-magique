// Les flashcards d'un chapitre, tirées de son contenu au moment de construire le site :
//   1. les définitions encadrées du cours (« **Définition.** … »)
//   2. les listes « **Mot** : explication » du cours
//   3. les tableaux de la fiche (première colonne au recto, le reste au verso)
//   4. les questions du QCM qui tiennent sans les choix proposés
// Un fichier cartes.yaml dans le dossier du chapitre ajoute des cartes écrites à la main, placées en tête.
// Rien à maintenir : quand le cours change, les cartes suivent.

export interface Carte {
  recto: string; // Markdown + LaTeX
  verso: string;
  type: string; // « Définition », « Fiche », « QCM »… (petite étiquette au recto)
}
interface Question { question: string; choix: string[]; bonne: number; explication: string }

const MAX = 24;

/** Coupe un texte Markdown en sections h2 : [{ titre, texte }]. Les blocs de code sont retirés. */
function sections(md: string) {
  const propre = md.replace(/```[\s\S]*?```/g, '').replace(/<!--[\s\S]*?-->/g, '');
  const out: { titre: string; texte: string }[] = [];
  let cur = { titre: '', texte: '' };
  for (const l of propre.split('\n')) {
    const m = l.match(/^##\s+(.+)/);
    if (m) { out.push(cur); cur = { titre: m[1].trim(), texte: '' }; } else cur.texte += l + '\n';
  }
  out.push(cur);
  return out;
}

// Sections sans intérêt pour une carte : l'introduction, les pièges, l'image du chapitre.
const ignorer = /^(ce que tu vas|l'idée|l’idée|les pièges|piège|pour aller plus loin|à retenir en une phrase|en résumé|la méthode en|méthode|document|exemple|exercice|application|entraîne|à toi)/i;

const nettoie = (t: string) =>
  t.replace(/<\/?div[^>]*>/g, '').replace(/<\/?span[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const sansGras = (t: string) => t.replace(/\*\*/g, '').trim();
const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
// Un texte avec un $ ou un ** non refermé ferait une carte cassée.
const equilibre = (t: string) => (t.match(/\$/g) ?? []).length % 2 === 0 && (t.match(/\*\*/g) ?? []).length % 2 === 0;

/** 1. Définitions encadrées. */
function definitions(cours: string): Carte[] {
  const out: Carte[] = [];
  for (const bloc of cours.matchAll(/<div class="encadre">([\s\S]*?)<\/div>/g)) {
    const texte = nettoie(bloc[1]);
    const m = texte.match(/^\*\*(Définitions?|Propriété|Théorème|Formule|Loi|Règle|À retenir)\.\*\*\s*([\s\S]+)$/i);
    if (!m) continue;
    const corps = m[2].trim();
    if (corps.length > 420 || !equilibre(corps)) continue;
    const label = majuscule(m[1].toLowerCase().replace(/s$/, ''));
    if (label === 'Définition') {
      const terme = corps.match(/\*\*([^*]{2,60})\*\*/)?.[1];
      if (!terme) continue;
      out.push({ type: 'Définition', recto: majuscule(terme.trim()), verso: corps });
    } else {
      const titre = corps.match(/\*\*([^*]{2,60})\*\*/)?.[1];
      if (!titre) continue;
      out.push({ type: label, recto: majuscule(titre.trim()), verso: corps });
    }
  }
  return out;
}

/** 2. Listes « **Mot** : explication » (et « **Mot** (1789) : … »). */
function listes(cours: string): Carte[] {
  const out: Carte[] = [];
  for (const s of sections(cours)) {
    if (ignorer.test(s.titre)) continue;
    for (const l of s.texte.split('\n')) {
      const m = l.match(/^\s*(?:[-*]|\d+\.)\s+\*\*([^*]{2,70})\*\*\s*(\([^)]{1,40}\))?\s*[:：—–]\s*(.+)$/);
      if (!m) continue;
      const terme = m[1].trim().replace(/[.:]$/, '');
      const expl = nettoie(m[3]).replace(/^./, (c) => c.toUpperCase());
      if (expl.length < 18 || expl.length > 360 || !equilibre(expl) || !equilibre(terme)) continue;
      out.push({ type: s.titre ? sansGras(s.titre).replace(/\$/g, '') : 'Cours', recto: majuscule(terme) + (m[2] ? ` ${m[2]}` : ''), verso: expl });
    }
  }
  return out;
}

/** 3. Tableaux de la fiche. */
function tableaux(fiche: string): Carte[] {
  const out: Carte[] = [];
  const cellules = (l: string) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());
  for (const s of sections(fiche)) {
    if (ignorer.test(s.titre)) continue;
    const lignes = s.texte.split('\n');
    for (let i = 0; i < lignes.length - 2; i++) {
      if (!lignes[i].trim().startsWith('|') || !/^\s*\|?\s*:?-{2,}/.test(lignes[i + 1])) continue;
      const tete = cellules(lignes[i]);
      let j = i + 2;
      for (; j < lignes.length && lignes[j].trim().startsWith('|'); j++) {
        const c = cellules(lignes[j]);
        if (c.length < 2 || !c[0] || c.slice(1).every((x) => !x)) continue;
        const verso = tete.length === 2 || c.length === 2
          ? c[1]
          : c.slice(1).map((x, k) => (x ? (tete[k + 1] ? `**${sansGras(tete[k + 1])}** : ${x}` : x) : '')).filter(Boolean).join('\n\n');
        if (!equilibre(c[0]) || !equilibre(verso) || verso.length > 360) continue;
        // « $x$ → $\lambda$ » : trop court pour tenir seul sur une carte.
        if ((lettres(c[0]) + lettres(verso)).length < 10) continue;
        // L'étiquette dit ce qu'on cherche : « Exemple », « Formule », « Date »…
        const quoi = tete[1] && tete.length === 2 ? sansGras(tete[1]) : sansGras(s.titre || 'Fiche');
        out.push({ type: quoi.replace(/\$/g, '') || 'Fiche', recto: c[0], verso });
      }
      i = j;
    }
  }
  return out;
}

/** 4. Questions du QCM qui ont un sens sans les choix. */
const aBesoinDesChoix = /lequel|laquelle|lesquel|parmi|ci-dessous|suivant|suivante|affirmation|vrai|faux|intrus|correct|juste|exact|bonne réponse|propos|phrase|forme|expression .* (équivaut|égale)|on peut dire|qui est|que vaut-? ?il|choisi/i;
function questions(qcm: Question[]): Carte[] {
  return qcm
    .filter((q) => !aBesoinDesChoix.test(q.question) && q.choix[q.bonne] && !/^(oui|non|les deux|aucun)/i.test(q.choix[q.bonne]))
    .map((q) => {
      const rep = q.choix[q.bonne].trim(), expl = q.explication.trim();
      return { type: 'Question', recto: q.question.trim(), verso: cle(expl) === cle(rep) ? `**${rep}**` : `**${rep}**\n\n${expl}` };
    });
}

const lettres = (t: string) => t.replace(/\$[^$]*\$/g, '').replace(/[^\p{L}\p{N}]/gu, '');
const cle = (t: string) => t.toLowerCase().replace(/[*$\\{}()«»"'’.,:;!? ]/g, '');

export function cartesDuChapitre(o: { cours?: string; fiche?: string; qcm?: Question[]; main?: Carte[] }): Carte[] {
  const toutes = [
    ...(o.main ?? []),
    ...definitions(o.cours ?? ''),
    ...listes(o.cours ?? ''),
    ...tableaux(o.fiche ?? ''),
    ...questions(o.qcm ?? []),
  ];
  const vus = new Set<string>();
  const out: Carte[] = [];
  for (const c of toutes) {
    const k = cle(c.recto);
    if (!k || vus.has(k) || cle(c.verso) === k) continue;
    vus.add(k);
    out.push(c);
    if (out.length >= MAX) break;
  }
  return out;
}
