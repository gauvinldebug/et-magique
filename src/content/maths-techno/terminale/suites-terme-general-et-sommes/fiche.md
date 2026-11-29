---
titre: "Comment calculer directement un terme ou une somme de termes d'une suite ?"
---

<div class="encadre">

**L'image.** L'escalier vu de loin : on calcule directement la 20ᵉ marche sans monter les 19 premières.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Arithmétique | u(n) = u(0) + nr ; terme du milieu = moyenne arithmétique |
| Somme arithmétique | nombre de termes × (premier + dernier) ÷ 2 |
| Géométrique | u(n) = u(0) × qⁿ ; terme du milieu = √(ac) |
| Somme géométrique | premier × (1 − q^nb) ÷ (1 − q) |
| Σ | Σ de k = 1 à n ; accumulateur en Python |
| Versements | valeur acquise = somme géométrique |
| Nombre de termes | dernier rang − premier rang + 1 |

<div class="etape o">

Les formules du terme général et des sommes permettent de calculer directement l'état et le cumul d'une évolution linéaire ou exponentielle.

</div>

## Les pièges

- <span class="p">De u(0) à u(n) : n + 1 termes.</span>
- Une somme se programme avec un accumulateur.
