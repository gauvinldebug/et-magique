---
titre: "Comment décrire un gain aléatoire et la fluctuation d'un échantillon ?"
---

<div class="encadre">

**L'image.** La moyenne des parties : sur un très grand nombre de parties, le gain moyen se rapproche de l'espérance.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Loi | valeurs xᵢ et P(X = xᵢ) ; somme = 1 |
| Espérance | E(X) = Σ xᵢ P(X = xᵢ) ; moyenne à long terme |
| Jeu équitable | E(X) = 0 |
| Bernoulli | 1 avec p, 0 avec 1 − p ; E(X) = p |
| Simulation | random() < p ; fréquence = succès ÷ n |
| Fluctuation | p ± s : 68 % ; p ± 2s : 95 % ; p ± 3s : presque tout |
| Taille | s ≈ 1/√n ; dispersion ÷ k ⇒ taille × k² |

<div class="etape o">

L'espérance est la moyenne à long terme d'une variable aléatoire ; la fréquence d'un échantillon fluctue autour de p, d'autant moins que l'échantillon est grand.

</div>

## Les pièges

- <span class="p">Gain net = gain − mise.</span>
- Au-delà de 3s : situation rare.
