---
titre: "Intérêts composés, emprunts et taux équivalents"
court: "Intérêts et emprunts"
description: "Mathématiques terminale bac pro, spécialités sans physique-chimie : placement à intérêts composés Cn = C0(1 + t)^n, durée de placement, emprunt remboursé par annuités constantes ou par amortissement constant, tableau d'amortissement, coût d'un emprunt, taux mensuel équivalent et taux moyen. Cours complet, fiche, exercices corrigés et QCM. Exercices corrigés. Mathématiques, terminale bac pro."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**Le taux mensuel équivalent à 5 % par an n'est pas 5 ÷ 12.** Avec les intérêts composés, les intérêts de chaque mois rapportent à leur tour. Le bon taux mensuel vérifie $(1 + t_m)^{12} = 1{,}05$, soit $t_m = 1{,}05^{1/12} - 1 \\approx 0{,}407\\ \\%$, un peu moins que $5 \\div 12 \\approx 0{,}417\\ \\%$."
pdf:
  cours: /pdf/maths-pro/terminale/interets-composes-et-emprunts-cours.pdf
  fiche: /pdf/maths-pro/terminale/interets-composes-et-emprunts-fiche.pdf
  exercices: /pdf/maths-pro/terminale/interets-composes-et-emprunts-exercices.pdf
suivant: vecteurs-de-l-espace
---

## Ce que tu vas comprendre

En première, tu as calculé des intérêts **simples**, proportionnels à la durée. Dans la réalité, la plupart des placements et des crédits fonctionnent en intérêts **composés** : les intérêts gagnés produisent eux-mêmes des intérêts. Ce chapitre t'apprend à calculer un capital placé, une durée de placement, à lire et compléter un **tableau d'amortissement** d'emprunt, à calculer le **coût** d'un crédit et à passer d'un taux annuel à un taux mensuel.

## L'idée : la tirelire qui grossit d'elle-même

Avec des intérêts simples, la banque te verse chaque année les mêmes intérêts. Avec des intérêts composés, les intérêts sont **ajoutés au capital** à la fin de chaque période, et l'année suivante, ils rapportent à leur tour. C'est exactement une suite géométrique de raison $1 + t$.

## Les mots du sujet

<div class="encadre">

- **Capital** $C_0$ : somme placée ou empruntée au départ.
- **Taux** $t$ : pourcentage d'intérêt par période, écrit en décimal (3 % donne $t = 0{,}03$).
- **Valeur acquise** $C_n$ : capital disponible après $n$ périodes.
- **Annuité** (ou **mensualité**) : somme versée à chaque échéance pour rembourser un emprunt. Elle se compose d'**intérêts** et d'**amortissement**.
- **Amortissement** : part de l'échéance qui rembourse réellement le capital.
- **Capital restant dû** : ce qu'il reste à rembourser au début d'une période.
- **Coût d'un emprunt** : total des intérêts versés.

</div>

## 1. Placement à intérêts composés

Chaque période, le capital est multiplié par $1 + t$ :

$$C_n = C_0 \times (1 + t)^n$$

Exemple : 5 000 € placés à 3 % par an pendant 8 ans donnent $5\,000 \times 1{,}03^8 \approx 6\,333{,}85$ €. Les intérêts s'élèvent à 1 333,85 €, contre $5\,000 \times 0{,}03 \times 8 = 1\,200$ € en intérêts simples.

**Trouver la durée** : en combien d'années 8 000 € placés à 3,5 % deviennent-ils 12 000 € ?

$$8\,000 \times 1{,}035^n = 12\,000 \iff 1{,}035^n = 1{,}5 \iff n = \frac{\log(1{,}5)}{\log(1{,}035)} \approx 11{,}8$$

Il faut donc **12 ans** (les intérêts sont versés en fin d'année). On peut aussi chercher au tableur ou avec une boucle.

## 2. Emprunt par amortissement constant

On rembourse **la même part de capital** à chaque échéance. Les intérêts, calculés sur le capital restant dû, diminuent : l'échéance **baisse** chaque année.

Exemple : 12 000 € empruntés à 4 % sur 5 ans. Amortissement $= 12\,000 \div 5 = 2\,400$ € par an.

| Année | Capital restant dû | Intérêts | Amortissement | Annuité |
|---|---|---|---|---|
| 1 | 12 000 | 480 | 2 400 | 2 880 |
| 2 | 9 600 | 384 | 2 400 | 2 784 |
| 3 | 7 200 | 288 | 2 400 | 2 688 |
| 4 | 4 800 | 192 | 2 400 | 2 592 |
| 5 | 2 400 | 96 | 2 400 | 2 496 |

**Coût** : $480 + 384 + 288 + 192 + 96 = 1\,440$ €.

## 3. Emprunt par annuités constantes

C'est le cas le plus courant (prêt immobilier, crédit auto) : on paie **la même somme** à chaque échéance. Au début, elle contient beaucoup d'intérêts et peu d'amortissement ; à la fin, c'est l'inverse.

L'annuité $a$ d'un emprunt $C$ au taux $t$ sur $n$ périodes vaut :

$$a = C \times \frac{t}{1 - (1 + t)^{-n}}$$

Même emprunt : $a = 12\,000 \times \dfrac{0{,}04}{1 - 1{,}04^{-5}} \approx 2\,695{,}53$ €.

**Compléter le tableau**, ligne par ligne :

1. **Intérêts** = capital restant dû × $t$.
2. **Amortissement** = annuité − intérêts.
3. **Capital restant dû suivant** = capital restant dû − amortissement.

| Année | Capital restant dû | Intérêts | Amortissement | Annuité |
|---|---|---|---|---|
| 1 | 12 000,00 | 480,00 | 2 215,53 | 2 695,53 |
| 2 | 9 784,47 | 391,38 | 2 304,15 | 2 695,53 |
| 3 | 7 480,32 | 299,21 | 2 396,32 | 2 695,53 |
| 4 | 5 084,00 | 203,36 | 2 492,17 | 2 695,53 |
| 5 | 2 591,83 | 103,67 | 2 591,86 | 2 695,53 |

(Les arrondis peuvent décaler le dernier centime.) **Coût** : $5 \times 2\,695{,}53 - 12\,000 = 1\,477{,}65$ €, un peu plus qu'avec l'amortissement constant, parce qu'on rembourse le capital plus lentement au début.

Le **sujet du bac** fournit la première ligne entière et la deuxième en partie : il suffit d'appliquer les trois règles.

## 4. Taux mensuel équivalent et taux moyen

**Taux équivalents** : un taux mensuel $t_m$ est équivalent au taux annuel $t_a$ s'il donne le même capital au bout d'un an :

$$(1 + t_m)^{12} = 1 + t_a \iff t_m = (1 + t_a)^{1/12} - 1$$

Exemple : $t_a = 3{,}6\ \%$ donne $t_m = 1{,}036^{1/12} - 1 \approx 0{,}295\ \%$.

**Mensualité** : la formule de l'annuité s'applique avec le taux et le nombre de **mois**. 15 000 € sur 48 mois au taux mensuel de 0,4 % : $15\,000 \times \dfrac{0{,}004}{1 - 1{,}004^{-48}} \approx 344{,}08$ € par mois, soit un coût de $48 \times 344{,}08 - 15\,000 \approx 1\,516$ €.

**Taux moyen** : un placement rapporte 2 %, puis 4 %, puis 6 %. Le taux annuel moyen $t$ vérifie $(1 + t)^3 = 1{,}02 \times 1{,}04 \times 1{,}06$, d'où $t = (1{,}02 \times 1{,}04 \times 1{,}06)^{1/3} - 1 \approx 3{,}99\ \%$, et non la moyenne simple de 4 %.

## Exemple guidé

Léa emprunte 8 000 € pour une voiture, au taux annuel de 5 %, remboursables en 4 annuités constantes.

1. **Annuité** : $a = 8\,000 \times \dfrac{0{,}05}{1 - 1{,}05^{-4}} \approx 2\,256{,}09$ €.
2. **Année 1** : intérêts $8\,000 \times 0{,}05 = 400$ € ; amortissement $2\,256{,}09 - 400 = 1\,856{,}09$ €.
3. **Année 2** : capital restant dû $8\,000 - 1\,856{,}09 = 6\,143{,}91$ € ; intérêts $\approx 307{,}20$ € ; amortissement $\approx 1\,948{,}89$ €.
4. **Coût total** : $4 \times 2\,256{,}09 - 8\,000 = 1\,024{,}36$ €.
5. **Comparaison** : en amortissement constant (2 000 € par an), les intérêts seraient $400 + 300 + 200 + 100 = 1\,000$ €, mais la première échéance serait de 2 400 €.

## Les pièges

- Utiliser $C_0(1 + nt)$ (intérêts simples) au lieu de $C_0(1 + t)^n$.
- Écrire le taux en pourcentage dans la formule : 3 % donne $t = 0{,}03$, pas 3.
- Calculer les intérêts sur le capital **emprunté** au lieu du capital **restant dû**.
- Diviser le taux annuel par 12 pour obtenir le taux mensuel équivalent.
- Arrondir la durée à l'entier inférieur alors qu'il faut l'année complète suivante.
