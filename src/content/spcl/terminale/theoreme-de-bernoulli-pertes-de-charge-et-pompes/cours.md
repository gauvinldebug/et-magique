---
titre: "Quelle pompe faut-il pour monter l'eau au dernier étage ?"
court: "Bernoulli et pompes"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : théorème de Bernoulli pour un fluide parfait incompressible en écoulement permanent, forme énergétique, termes de pression, d'énergie cinétique et de pesanteur, effet Venturi et applications, pertes de charge régulières et singulières, influence de la vitesse, de la longueur, de la section et des singularités, rôle d'une pompe, théorème de Bernoulli avec pompe, puissance utile (hydraulique) P_u = q_v·Δp, puissance absorbée et rendement d'une pompe. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 27
publie: 2026-11-28T19:27:00
video:
  youtube: ""
piege: "**Dans un rétrécissement horizontal, la pression baisse alors que la vitesse augmente.** C'est contre-intuitif mais c'est l'effet Venturi : l'énergie cinétique gagnée est prise sur l'énergie de pression. Un jet rapide n'est pas un jet à haute pression."
pdf:
  cours: /pdf/spcl/terminale/theoreme-de-bernoulli-pertes-de-charge-et-pompes-cours.pdf
  fiche: /pdf/spcl/terminale/theoreme-de-bernoulli-pertes-de-charge-et-pompes-fiche.pdf
  exercices: /pdf/spcl/terminale/theoreme-de-bernoulli-pertes-de-charge-et-pompes-exercices.pdf
suivant: diagrammes-binaires-distillation-et-cristallisation
---

## Ce que tu vas comprendre

Le chapitre précédent étudiait les fluides au repos et le débit. Ici, le fluide **s'écoule** : sa pression, sa vitesse et son altitude changent le long de la conduite. Le **théorème de Bernoulli** relie ces trois grandeurs par un bilan d'énergie. Il explique l'**effet Venturi**, permet de chiffrer les **pertes de charge** dans un circuit réel, et de dimensionner une **pompe** à partir de sa **puissance utile** et de son **rendement**.

## L'idée : le budget d'un voyageur

Un fluide qui voyage dans une conduite a un budget d'énergie réparti en trois poches : la pression, la vitesse et l'altitude. Il peut faire passer de l'énergie d'une poche à l'autre, mais le total reste constant s'il n'y a pas de frottements. Les frottements sont des frais de voyage (pertes de charge), et une pompe est un salaire qui remplit les poches.

## Les mots du sujet

<div class="encadre">

- **Fluide parfait** : fluide dont on néglige les frottements internes (viscosité).
- **Écoulement permanent** : en chaque point, la vitesse et la pression ne varient pas dans le temps.
- **Perte de charge** $\Delta p_{\text{pertes}}$ (Pa) : énergie par unité de volume perdue par frottements ; **régulière** le long d'une conduite droite, **singulière** au passage d'un coude, d'une vanne, d'un rétrécissement.
- **Puissance utile** d'une pompe : énergie fournie au fluide par seconde. **Puissance absorbée** : énergie électrique consommée par seconde.

</div>

## 1. Le théorème de Bernoulli

Pour un fluide parfait incompressible en écoulement permanent, entre deux points A et B d'une même ligne de courant :

$$
p_A + \frac{1}{2}\rho\,v_A^2 + \rho\,g\,z_A = p_B + \frac{1}{2}\rho\,v_B^2 + \rho\,g\,z_B
$$

Chaque terme est une énergie par unité de volume (en J/m³, c'est-à-dire en Pa) :

- $p$ : énergie de pression ;
- $\frac{1}{2}\rho v^2$ : énergie cinétique ;
- $\rho g z$ : énergie potentielle de pesanteur.

Si le fluide est au repos ($v = 0$), on retrouve le principe fondamental de la statique.

## 2. L'effet Venturi

Dans une conduite horizontale ($z_A = z_B$) qui se rétrécit, la vitesse augmente (conservation du débit), donc la pression **diminue** :

$$
p_A - p_B = \frac{1}{2}\rho\,(v_B^2 - v_A^2)
$$

Applications : **débitmètre** de Venturi (on mesure la différence de pression pour en déduire le débit), trompe à eau du laboratoire (le jet rapide crée une dépression qui aspire l'air, utile pour les filtrations sous vide), pulvérisateur, carburateur.

## 3. Écoulement par un orifice

Une cuve ouverte de hauteur de liquide $h$ se vide par un orifice au fond. Entre la surface libre (pression atmosphérique, vitesse presque nulle) et l'orifice (pression atmosphérique), Bernoulli donne :

$$
v = \sqrt{2\,g\,h}
$$

C'est la vitesse d'un objet qui tomberait de la hauteur $h$ (formule de Torricelli).

## 4. Les pertes de charge

Dans un fluide réel, les frottements dissipent de l'énergie. On ajoute un terme de pertes :

$$
p_A + \frac{1}{2}\rho\,v_A^2 + \rho\,g\,z_A = p_B + \frac{1}{2}\rho\,v_B^2 + \rho\,g\,z_B + \Delta p_{\text{pertes}}
$$

Les pertes **augmentent** avec :

- la **vitesse** d'écoulement (à peu près comme son carré) ;
- la **longueur** de la conduite ;
- quand la **section** diminue (petit diamètre) ;
- le nombre de **singularités** (coudes, vannes, raccords) ;
- la **rugosité** des parois.

Pour réduire les pertes, on choisit des conduites plus larges, plus courtes, avec peu de coudes.

## 5. La pompe

Une pompe fournit de l'énergie au fluide pour le faire monter, accélérer ou vaincre les pertes. Elle crée une augmentation de pression $\Delta p_{\text{pompe}}$ entre son entrée et sa sortie. Le bilan devient :

$$
p_A + \frac{1}{2}\rho\,v_A^2 + \rho\,g\,z_A + \Delta p_{\text{pompe}} = p_B + \frac{1}{2}\rho\,v_B^2 + \rho\,g\,z_B + \Delta p_{\text{pertes}}
$$

La **puissance utile** (hydraulique) de la pompe vaut :

$$
P_u = q_v \times \Delta p_{\text{pompe}}
$$

Son **rendement** compare cette puissance à la puissance électrique absorbée :

$$
\eta = \frac{P_u}{P_a}
$$

Les pompes centrifuges courantes ont des rendements de 50 à 80 %.

## Exemple guidé

On doit monter de l'eau de 15 m (d'une cuve ouverte vers une autre cuve ouverte) avec un débit de 2,0 L/s ; les pertes de charge valent $0{,}30 \times 10^5$ Pa. Vitesses négligeables aux surfaces libres.

1. **Bernoulli avec pompe** : $\Delta p_{\text{pompe}} = \rho g \Delta z + \Delta p_{\text{pertes}} = 1\,000 \times 9{,}81 \times 15 + 0{,}30 \times 10^5 \approx 1{,}77 \times 10^5$ Pa.
2. **Puissance utile** : $P_u = 2{,}0 \times 10^{-3} \times 1{,}77 \times 10^5 \approx 354$ W.
3. **Puissance absorbée** avec un rendement de 65 % : $354/0{,}65 \approx 545$ W.

## Les pièges

- Croire que la pression augmente là où le fluide va plus vite.
- Oublier les pertes de charge dans un circuit réel.
- Confondre puissance utile et puissance absorbée.
- Exprimer le débit en L/s dans $P_u = q_v \Delta p$ : il faut des m³/s.
