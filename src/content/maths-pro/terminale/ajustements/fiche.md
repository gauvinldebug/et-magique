---
titre: "Statistique à deux variables : choisir un modèle d'ajustement"
---

<div class="encadre">

**L'image.** Plusieurs gabarits posés sur un nuage de points.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Différences constantes | modèle affine y = ax + b |
| Rapports constants | modèle exponentiel y = k × q^x |
| Parabole | polynôme de degré 2 |
| Outil numérique | régressions et courbes de tendance |
| Changement de variable | z = log(y) rend affine un modèle exponentiel |
| Retour | q = 10^a, k = 10^b |
| R² | qualité de l'ajustement affine des nouvelles variables |
| Choix | forme du nuage + sens de la situation + R² |

<div class="etape o">

Pour ajuster un nuage de points, on choisit un modèle d'après sa forme et la situation : affine si les différences sont constantes, exponentiel si les rapports le sont, polynomial ou autre sinon. L'outil numérique donne l'équation et le R². Un changement de variable indiqué, comme z = log(y), permet de se ramener à un ajustement affine, puis de revenir aux variables de départ.

</div>

## Les pièges

- <span class="p">R² seul ne suffit pas.</span>
- Revenir aux variables initiales.
