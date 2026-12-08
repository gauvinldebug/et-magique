// Navigation au clavier sur ordinateur.
// - Dans une liste ou une grille de liens (matières, chapitres, onglets, fiches…), les flèches déplacent
//   le focus : gauche/droite vers le voisin, haut/bas vers la ligne du dessus ou du dessous.
// - Espace ouvre un lien, comme Entrée.
// - La première fois que le site voit quelqu'un naviguer au clavier, un petit rappel des touches s'affiche.
// Les composants qui gèrent déjà leurs flèches (menus, onglets, flashcards, encadrés) ne sont pas touchés.

const FOCUSABLE = 'a[href], button:not([disabled])';
const A_EVITER = 'input, textarea, select, [contenteditable], [role="tablist"], [role="listbox"], [role="slider"], .labo, .fc, .mega, .gbar-panneau, .rq-pop, .ph-menu, dialog';

const conteneur = (el: HTMLElement) => {
  const p = el.parentElement;
  return p?.tagName === 'LI' ? p.parentElement : p;
};

const visible = (el: HTMLElement) => !!el.offsetParent && el.getBoundingClientRect().width > 0;

const groupe = (el: HTMLElement): HTMLElement[] => {
  const c = conteneur(el);
  if (!c) return [];
  return [...c.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((x) => conteneur(x) === c && visible(x));
};

const centre = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height };
};

const voisin = (el: HTMLElement, items: HTMLElement[], touche: string): HTMLElement | undefined => {
  const i = items.indexOf(el);
  if (touche === 'ArrowRight') return items[i + 1];
  if (touche === 'ArrowLeft') return items[i - 1];
  const a = centre(el), bas = touche === 'ArrowDown';
  const cand = items
    .filter((x) => x !== el)
    .map((x) => { const c = centre(x); return { x, dy: c.y - a.y, dx: Math.abs(c.x - a.x) }; })
    .filter((c) => (bas ? c.dy > a.h / 2 : c.dy < -a.h / 2));
  if (!cand.length) return undefined;
  const ligne = Math.min(...cand.map((c) => Math.abs(c.dy)));
  return cand.filter((c) => Math.abs(c.dy) - ligne < 12).sort((p, q) => p.dx - q.dx)[0]?.x;
};

export function brancherClavier() {
  const racine = document.documentElement;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' || e.key.startsWith('Arrow')) { racine.classList.add('clavier'); rappel(); }
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body || el.closest(A_EVITER)) return;

    // Espace ouvre un lien (Entrée le fait déjà).
    if (e.key === ' ' && el.matches('a[href]')) { e.preventDefault(); el.click(); return; }

    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) || e.shiftKey || !el.matches(FOCUSABLE)) return;
    const items = groupe(el);
    if (items.length < 2) return;
    const cible = voisin(el, items, e.key);
    if (!cible) return; // au bord de la liste : la page défile normalement
    e.preventDefault();
    cible.focus();
  });
  document.addEventListener('mousedown', () => racine.classList.remove('clavier'));
}

function rappel() {
  try {
    if (localStorage.getItem('aide-clavier') || innerWidth < 900) return;
    localStorage.setItem('aide-clavier', '1');
  } catch { return; }
  const d = document.createElement('div');
  d.className = 'aide-clavier';
  d.setAttribute('role', 'status');
  d.innerHTML = '<b>Au clavier</b> <span><kbd>Tab</kbd> avance, <kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> se déplacent dans les listes, <kbd>Espace</kbd> ou <kbd>Entrée</kbd> ouvre, <kbd>Échap</kbd> ferme.</span>';
  document.body.append(d);
  setTimeout(() => d.classList.add('part'), 9000);
  setTimeout(() => d.remove(), 9600);
}
