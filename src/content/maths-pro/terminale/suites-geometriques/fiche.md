---
titre: "Suites géométriques et évolutions à taux fixe"
---

<div class="encadre">

**L'image.** Une boule de neige qui grossit d'un pourcentage de sa taille.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Définition | u(n+1) = u(n) × q |
| Reconnaître | quotients successifs constants |
| Terme de rang n | un = u0 × qⁿ |
| Taux | hausse t % : q = 1 + t/100 ; baisse : 1 − t/100 |
| Variation | q > 1 croissante ; 0 < q < 1 décroissante (u0 > 0) |
| Somme | u0 × (1 − qⁿ) / (1 − q) |
| Seuil | tableur, boucle while ou logarithme |
| Lien | fonction exponentielle x ↦ u0 × q^x |

<div class="etape o">

Une suite géométrique multiplie chaque terme par la même raison q : un = u0 × qⁿ. Elle modélise une évolution à taux fixe, avec q = 1 + t/100 pour une hausse et 1 − t/100 pour une baisse. Si u0 > 0, elle est croissante pour q > 1 et décroissante pour 0 < q < 1. La somme de n termes vaut u0 × (1 − qⁿ)/(1 − q). On trouve un seuil au tableur ou avec une boucle.

</div>

## Les pièges

- <span class="p">+5 % pendant 10 ans = ×1,05¹⁰, pas +50 %.</span>
- Baisse de 6 % : q = 0,94.
