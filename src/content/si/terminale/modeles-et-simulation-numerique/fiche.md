---
titre: "Modèles de connaissance et simulation numérique"
---

<div class="encadre">

**L'image.** La maquette de soufflerie : un modèle garde l'essentiel pour la question posée et n'est valable que dans un domaine.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Gain pur | $s = K\,e$ |
| Intégrateur | la sortie cumule l'entrée |
| Dérivateur | la sortie suit la variation de l'entrée |
| Premier ordre | 63 % à $\tau$, 95 % à $3\tau$ |
| Pas de calcul | petit devant $\tau$ |
| Euler | $s(t+\Delta t) \approx s(t) + \Delta t\,f$ |
| Validation | écart simulé / mesuré acceptable |

<div class="etape o">

Pour simuler : construire le modèle par blocs, régler durée, pas et affichages, comparer à la mesure, recaler, préciser le domaine de validité.

</div>

## Les pièges

- <span class="p">Pas de calcul petit devant la constante de temps.</span>
- Un modèle n'est valable que dans son domaine.
