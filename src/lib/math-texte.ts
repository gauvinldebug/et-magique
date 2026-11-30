// Rend les passages $…$ d'un texte court avec KaTeX ; le reste est échappé (texte simple).
import katex from 'katex';
import { katexOptions } from './katex-options.mjs';

const echapper = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function mathTexte(s: string): string {
  return s.split(/(\$[^$]+\$)/g).map((p) =>
    p.length > 1 && p.startsWith('$') && p.endsWith('$')
      ? katex.renderToString(p.slice(1, -1), { ...katexOptions, throwOnError: false })
      : echapper(p)).join('');
}
