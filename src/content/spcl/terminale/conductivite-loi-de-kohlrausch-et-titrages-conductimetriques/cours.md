---
titre: "Comment suivre un dosage sans indicateur coloré ?"
court: "Conductimétrie"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : conductance G et conductivité σ d'une solution, cellule conductimétrique et constante de cellule, conductivités ioniques molaires λ, loi de Kohlrausch σ = Σ λi [Xi], conductimètre et étalonnage, dosage par étalonnage conductimétrique, titrage conductimétrique par précipitation et titrage acide-base, interprétation de l'allure de la courbe à partir des ions présents, détermination du volume équivalent par intersection de droites, effet de la dilution. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 3
publie: 2026-11-28T19:03:00
video:
  youtube: ""
piege: "**Dans un titrage conductimétrique, la conductivité peut diminuer même quand on ajoute des ions.** Pendant le dosage de HCl par la soude, chaque H₃O⁺ (λ = 35 mS·m²/mol) est remplacé par un Na⁺ (λ = 5,0) : on ajoute des ions, mais des ions beaucoup moins conducteurs. La pente est négative jusqu'à l'équivalence."
pdf:
  cours: /pdf/spcl/terminale/conductivite-loi-de-kohlrausch-et-titrages-conductimetriques-cours.pdf
  fiche: /pdf/spcl/terminale/conductivite-loi-de-kohlrausch-et-titrages-conductimetriques-fiche.pdf
  exercices: /pdf/spcl/terminale/conductivite-loi-de-kohlrausch-et-titrages-conductimetriques-exercices.pdf
suivant: oxydoreduction-potentiel-nernst-et-titrages-redox
---

## Ce que tu vas comprendre

Une solution qui contient des ions conduit le courant électrique, d'autant mieux qu'elle contient d'ions et que ces ions sont mobiles. La **conductimétrie** exploite cette propriété : elle permet de doser une espèce ionique par étalonnage, ou de suivre un titrage même quand aucun changement de couleur n'est visible. Ce chapitre définit **conductance** et **conductivité**, énonce la **loi de Kohlrausch**, et t'apprend à prévoir et à exploiter l'allure d'une **courbe de titrage conductimétrique**.

## L'idée : le couloir du métro

Un couloir de métro laisse passer d'autant plus de monde qu'il y a de voyageurs et qu'ils marchent vite. Les ions sont les voyageurs, et chaque espèce a sa vitesse propre : les ions H₃O⁺ et HO⁻ courent, les autres marchent. La conductivité mesure le débit du couloir.

## Les mots du sujet

<div class="encadre">

- **Conductance** $G$ (en siemens, S) : inverse de la résistance d'une portion de solution, $G = \dfrac{I}{U} = \dfrac{1}{R}$.
- **Cellule conductimétrique** : deux plaques parallèles de surface $S$ séparées d'une distance $L$, plongées dans la solution.
- **Conductivité** $\sigma$ (en S/m) : grandeur qui caractérise la solution, indépendamment de la cellule : $G = \sigma \times \dfrac{S}{L}$. Le rapport $k = L/S$ est la constante de cellule.
- **Conductivité ionique molaire** $\lambda$ (en S·m²/mol) : contribution d'un ion par unité de concentration ; elle dépend de l'ion, de la température et du solvant.

</div>

## 1. Mesurer une conductivité

Un **conductimètre** applique une tension alternative entre les plaques et mesure le courant. Il affiche directement la conductivité, à condition d'avoir été **étalonné** avec une solution de conductivité connue (souvent KCl à 0,100 mol/L) à la même température. La conductivité varie d'environ 2 % par degré : on travaille à température constante.

## 2. La loi de Kohlrausch

Pour une solution diluée :

$$
\sigma = \sum_i \lambda_i \, [X_i]
$$

Attention aux **unités** : avec $\lambda$ en S·m²/mol, les concentrations doivent être en **mol/m³** ($1$ mol/L $= 1\,000$ mol/m³).

Quelques valeurs à 25 °C, en mS·m²/mol : H₃O⁺ 35,0 ; HO⁻ 19,9 ; Na⁺ 5,0 ; K⁺ 7,4 ; Cl⁻ 7,6 ; Ag⁺ 6,2 ; NO₃⁻ 7,1 ; CH₃COO⁻ 4,1. Les ions H₃O⁺ et HO⁻ conduisent beaucoup mieux que les autres.

## 3. Dosage par étalonnage

Pour une solution d'un seul soluté ionique, $\sigma$ est **proportionnelle** à la concentration $c$. On mesure la conductivité de solutions étalons, on trace $\sigma = f(c)$, on modélise par une droite passant par l'origine, puis on lit la concentration de l'échantillon, à condition qu'elle soit dans la gamme. C'est la méthode utilisée pour contrôler la salinité d'une eau ou la teneur en sel d'un sérum physiologique.

## 4. Titrage conductimétrique : la méthode

On place la solution titrée dans un bécher, avec la cellule et un agitateur, et l'on verse la solution titrante. On relève $\sigma$ après chaque ajout. Pour prévoir l'allure de la courbe, on fait **l'inventaire des ions** avant et après l'équivalence :

1. écrire la réaction support ;
2. avant l'équivalence : quel ion **disparaît**, quel ion **apparaît** à sa place ; comparer leurs $\lambda$ ;
3. après l'équivalence : quels ions **s'accumulent** ;
4. en déduire le signe de la pente de chaque portion.

Le **volume équivalent** est l'abscisse du point d'intersection des deux droites.

Pour que les portions soient bien rectilignes, on limite la dilution : on ajoute un grand volume d'eau dans le bécher au départ, ou on utilise un titrant beaucoup plus concentré que le titré. On néglige alors la variation du volume.

## 5. Exemple : titrage de l'acide chlorhydrique par la soude

Réaction : $\text{H}_3\text{O}^+ + \text{HO}^- \rightarrow 2\,\text{H}_2\text{O}$. Ions spectateurs : Cl⁻ et Na⁺.

- **Avant** : chaque HO⁻ ajouté consomme un H₃O⁺, et un Na⁺ arrive. On remplace H₃O⁺ (35,0) par Na⁺ (5,0) : $\sigma$ **diminue** fortement.
- **Après** : on ajoute Na⁺ et HO⁻ qui ne réagissent plus : $\sigma$ **augmente**.
- La courbe a la forme d'un **V**, dont la pointe est l'équivalence.

## 6. Exemple : titrage par précipitation

Dosage des ions chlorure par le nitrate d'argent : $\text{Ag}^+ + \text{Cl}^- \rightarrow \text{AgCl(s)}$. Ions spectateurs : Na⁺ (si on dose NaCl) et NO₃⁻.

- **Avant** : Cl⁻ (7,6) est remplacé par NO₃⁻ (7,1) : $\sigma$ **diminue légèrement**.
- **Après** : Ag⁺ et NO₃⁻ s'accumulent : $\sigma$ **augmente** nettement.

## Exemple guidé

On titre $V_A = 20{,}0$ mL d'acide chlorhydrique (plus 200 mL d'eau) par la soude à $c_B = 0{,}100$ mol/L. Les deux droites se coupent à $V_E = 12{,}6$ mL.

1. **Équivalence** : $c_A \times V_A = c_B \times V_E$.
2. **Concentration** : $c_A = 0{,}100 \times 12{,}6 / 20{,}0 = 0{,}063$ mol/L.

## Les pièges

- Oublier de convertir les mol/L en mol/m³ dans la loi de Kohlrausch.
- Confondre conductance (dépend de la cellule) et conductivité (caractéristique de la solution).
- Oublier les ions spectateurs dans l'inventaire.
- Ne pas diluer le milieu : les portions deviennent courbes.
