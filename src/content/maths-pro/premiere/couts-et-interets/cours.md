---
titre: "Calculs commerciaux : intérêts simples, coût marginal, coût moyen"
court: "Coûts et intérêts"
description: "Mathématiques première bac pro (spécialités sans physique-chimie) : intérêts simples sur n périodes et suites arithmétiques, taux annuel, mensuel, par quinzaine et journalier, taux proportionnels, détermination d'un taux, coût total de production, recette et résultat, coût marginal C(x + 1) − C(x) et approximation par la dérivée, coût moyen unitaire et fonction inverse. Exercices corrigés. Mathématiques, première bac pro."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**Le coût moyen et le coût marginal ne disent pas la même chose.** Le coût **moyen** est ce que coûte en moyenne chaque unité déjà produite ($\\dfrac{C(x)}{x}$). Le coût **marginal** est ce que coûte **la suivante** ($C(x + 1) - C(x)$). Une usine peut avoir un coût moyen de 30 € et un coût marginal de 12 € : produire une pièce de plus coûte bien moins cher que la moyenne, parce que les charges fixes sont déjà payées."
pdf:
  cours: /pdf/maths-pro/premiere/couts-et-interets-cours.pdf
  fiche: /pdf/maths-pro/premiere/couts-et-interets-fiche.pdf
  exercices: /pdf/maths-pro/premiere/couts-et-interets-exercices.pdf
suivant: geometrie-dans-l-espace
---

## Ce que tu vas comprendre

Faut-il produire une pièce de plus ? À quel prix minimal vendre ? Combien rapportera un placement mois après mois ? Ce chapitre réinvestit les **suites arithmétiques**, la **dérivée** et la **fonction inverse** dans des situations professionnelles : les **intérêts simples** et les **taux proportionnels**, le **coût total**, le **résultat**, le **coût marginal** et le **coût moyen**.

## L'idée : regarder la dernière pièce, pas seulement la moyenne

Un boulanger a payé son four, son loyer et son électricien. La première baguette lui « coûte » tout cela, la millième presque rien de plus que la farine. Pour décider s'il faut produire plus, ce qui compte n'est pas la moyenne, c'est le coût de la **baguette suivante**.

## Les mots du sujet

<div class="encadre">

- **Intérêt simple** : intérêt calculé uniquement sur le capital de départ, le même à chaque période.
- **Taux proportionnels** : taux qui donnent le même intérêt sur la même durée totale (taux mensuel = taux annuel ÷ 12).
- **Coût total** $C(x)$ : coût de production de $x$ unités, somme des **coûts fixes** et des **coûts variables**.
- **Recette** $R(x)$ : montant des ventes de $x$ unités, $R(x) = p \times x$ si le prix unitaire $p$ est fixe.
- **Résultat** : $B(x) = R(x) - C(x)$ (bénéfice s'il est positif, perte sinon).
- **Coût marginal** : coût de production d'une unité supplémentaire : $C_m(x) = C(x + 1) - C(x)$.
- **Coût moyen unitaire** : $C_M(x) = \dfrac{C(x)}{x}$.

</div>

## 1. Intérêts simples et suites arithmétiques

Un capital $C_0$ placé à intérêt simple au taux $t$ par période rapporte à chaque période le **même** intérêt $C_0 \times t$. Le capital disponible après $n$ périodes est :

$$C_n = C_0 + n \times C_0 \times t$$

C'est une **suite arithmétique** de premier terme $C_0$ et de raison $C_0 \times t$.

**Taux proportionnels** : si le taux annuel est $t_a$,

| Période | Taux proportionnel |
|---|---|
| mois | $t_a \div 12$ |
| quinzaine | $t_a \div 24$ |
| jour (année commerciale) | $t_a \div 360$ |

Exemple : 6 000 € placés à 3 % par an, à intérêt simple. Taux mensuel : $0{,}25\ \%$. Intérêt par mois : $6\,000 \times 0{,}0025 = 15$ €. Après 10 mois : $C_{10} = 6\,000 + 10 \times 15 = 6\,150$ €.

**Déterminer un taux** : si 8 000 € rapportent 20 € par mois, $t = \dfrac{20}{8\,000} = 0{,}0025$ par mois, soit 3 % par an.

## 2. Coût total, recette, résultat

Le coût total se décompose en :

- **coûts fixes** : indépendants de la quantité (loyer, assurance, machines) ;
- **coûts variables** : qui dépendent de la quantité (matières, énergie, main-d'œuvre directe).

Exemple : $C(x) = 0{,}02x^2 + 8x + 2\,000$ (en €) pour $x$ pièces. Les 2 000 € sont fixes ; $0{,}02x^2 + 8x$ est variable (le terme en $x^2$ traduit par exemple des heures supplémentaires quand la production augmente).

Si chaque pièce est vendue 40 € : $R(x) = 40x$ et $B(x) = 40x - (0{,}02x^2 + 8x + 2\,000) = -0{,}02x^2 + 32x - 2\,000$.

## 3. Le coût marginal

$$C_m(x) = C(x + 1) - C(x)$$

Avec l'exemple : $C_m(100) = C(101) - C(100) = 0{,}02 \times (101^2 - 100^2) + 8 = 0{,}02 \times 201 + 8 = 12{,}02$ €.

Pour des productions importantes, on approche le coût marginal par la **dérivée** :

$$C_m(x) \approx C'(x)$$

Ici $C'(x) = 0{,}04x + 8$, et $C'(100) = 12$ €, très proche de 12,02 €.

**Utilité** : tant que le coût marginal est **inférieur au prix de vente**, produire une unité de plus **augmente** le bénéfice.

## 4. Le coût moyen unitaire

$$C_M(x) = \frac{C(x)}{x}$$

Avec l'exemple : $C_M(100) = \dfrac{200 + 800 + 2\,000}{100} = 30$ €.

Quand le coût total est affine, $C(x) = ax + b$, le coût moyen vaut $C_M(x) = a + \dfrac{b}{x}$ : on retrouve la **fonction inverse**. Comme $\dfrac{b}{x}$ est décroissante, le coût moyen **diminue** quand on produit plus : les coûts fixes sont répartis sur davantage de pièces. C'est l'**économie d'échelle**.

Avec un coût total de degré 2, le coût moyen baisse d'abord puis remonte : il existe une quantité qui le rend **minimal**.

## Exemple guidé

Un atelier fabrique des étagères. Coûts fixes mensuels : 1 800 € ; coût variable : 45 € par étagère. Prix de vente : 75 €.

1. **Coût total** : $C(x) = 45x + 1\,800$.
2. **Résultat** : $B(x) = 75x - 45x - 1\,800 = 30x - 1\,800$, positif pour $x > 60$ : rentable à partir de 61 étagères.
3. **Coût marginal** : $C(x + 1) - C(x) = 45$ € : chaque étagère supplémentaire coûte 45 €, moins que son prix de vente.
4. **Coût moyen** : $C_M(x) = 45 + \dfrac{1\,800}{x}$. Pour 60 étagères : $45 + 30 = 75$ € (égal au prix : résultat nul). Pour 120 : $45 + 15 = 60$ €.
5. **Placement** : le bénéfice de 900 € réalisé pour 90 étagères est placé à 2,4 % par an à intérêt simple. Intérêt mensuel : $900 \times 0{,}002 = 1{,}80$ € ; après 12 mois, $900 + 12 \times 1{,}80 = 921{,}60$ €.

## Les pièges

- Confondre **coût moyen** et **coût marginal**.
- Utiliser un taux **annuel** pour un nombre de **mois**.
- Oublier les **coûts fixes** dans le coût total.
- Croire que le coût moyen reste constant quand la production augmente.
- Confondre **recette** (chiffre d'affaires) et **résultat** (bénéfice).
