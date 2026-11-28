// Mélange l'ordre des réponses d'un QCM à l'affichage, pour que la bonne ne soit pas toujours la première.
// Chaque bouton garde son numéro d'origine (data-c) : la correction ne change pas. Les lettres A, B, C… sont réécrites.
// Avec une graine, l'ordre est toujours le même (défi du jour : même ordre si on revient dans la journée).
const LETTRES = 'ABCDEFGH';

const hasard = (graine?: number) => {
  if (graine === undefined) return Math.random;
  let s = (graine >>> 0) || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 1e6) / 1e6; };
};

export function melangerChoix(conteneur: HTMLElement, graine?: number) {
  const btns = [...conteneur.querySelectorAll<HTMLButtonElement>(':scope > [data-c]')];
  if (btns.length < 2) return;
  const r = hasard(graine);
  const ordre = [...btns];
  for (let i = ordre.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ordre[i], ordre[j]] = [ordre[j], ordre[i]]; }
  ordre.forEach((b, i) => {
    conteneur.append(b);
    const lt = b.querySelector<HTMLElement>('.lt');
    if (lt) lt.textContent = LETTRES[i];
  });
}

/** Le bouton dont le numéro d'origine est `n`. */
export const bouton = (btns: HTMLButtonElement[], n: number) => btns.find((b) => Number(b.dataset.c) === n);
