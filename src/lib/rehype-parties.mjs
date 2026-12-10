// Dans les cours (cours.md), regroupe le contenu de chaque grande partie (ce qui suit un titre ##)
// dans un <div class="partie">. Les titres ## restent à leur place, juste avant leur bloc.
// Le navigateur peut alors sauter le dessin des parties encore loin de l'écran
// (content-visibility, voir .partie dans global.css) : les longs cours pleins de formules
// s'affichent et défilent plus vite sur les petits téléphones.
export function rehypeParties() {
  return (arbre, fichier) => {
    const chemin = String(fichier?.path ?? fichier?.history?.[0] ?? '');
    if (!chemin.endsWith('cours.md')) return;
    const sortie = [];
    let bloc = null;
    for (const noeud of arbre.children) {
      if (noeud.type === 'element' && noeud.tagName === 'h2') {
        bloc = { type: 'element', tagName: 'div', properties: { className: ['partie'] }, children: [] };
        sortie.push(noeud, bloc);
      } else if (bloc) {
        bloc.children.push(noeud);
      } else {
        sortie.push(noeud);
      }
    }
    arbre.children = sortie.filter((n) => !(n.tagName === 'div' && n.properties?.className?.[0] === 'partie' && !n.children.some((c) => c.type === 'element')));
  };
}
