---
titre: "À quoi sert la simulation d'un produit avant de le fabriquer ?"
---

<div class="encadre">

**L'image.** Le simulateur de vol : un modèle fidèle sur l'essentiel, qu'on peut tester sans risque avant le vrai produit.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Modèles | volumique, multiphysique, schéma-bloc, états, régression |
| Paramètre | caractéristique d'un constituant |
| Variable externe | signal venu de l'extérieur |
| Effort × flux | = puissance (U·I, F·v, C·ω, p·qv) |
| Pas fixe | simple, peut rater les variations rapides |
| Pas variable | s'adapte au signal |
| Compromis | précision contre temps de calcul |
| Validation | comparer à une mesure |

<div class="etape o">

Un modèle bien paramétré et un solveur bien réglé prévoient le comportement du produit ; on valide toujours le résultat par une mesure.

</div>

## Les pièges

- <span class="p">Effort × flux = puissance.</span>
- Simulation ≠ preuve sans validation.
