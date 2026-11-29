---
titre: "Comment compter les succès quand on répète la même épreuve ?"
---

<div class="encadre">

**L'image.** Un sentier à embranchements : la probabilité de k succès, c'est le nombre de sentiers fois la probabilité d'un sentier.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Espérance | E(X) = Σ xᵢ pᵢ, valeur moyenne |
| Bernoulli | deux issues, succès de probabilité p |
| Schéma | n épreuves identiques et indépendantes |
| (n k) | nombre de chemins à k succès |
| Pascal | (n+1 k+1) = (n k) + (n k+1) |
| Loi B(n ; p) | P(X = k) = (n k) pᵏ (1 − p)ⁿ⁻ᵏ |
| Espérance | E(X) = np |
| Au moins un | 1 − P(X = 0) = 1 − (1 − p)ⁿ |

<div class="etape o">

Le nombre de succès dans n épreuves identiques et indépendantes suit la loi binomiale : nombre de chemins fois probabilité d'un chemin.

</div>

## Les pièges

- <span class="p">Justifier le schéma de Bernoulli avant d'écrire B(n ; p).</span>
- « Au moins un » : passer par le contraire.
