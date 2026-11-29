---
titre: "Structures et ouvrages : charges et frottement"
court: "Charges et frottement"
description: "Analyser une structure en SI terminale : charges permanentes et charges d'exploitation, modélisation des actions (charge ponctuelle, charge répartie, poids), principe fondamental de la statique appliqué à une poutre ou un ouvrage, actions aux appuis, frottement sec et loi de Coulomb (coefficient de frottement, cône de frottement, condition d'adhérence), frottement visqueux. Exercices corrigés. Sciences de l'ingénieur terminale."
ordre: 6
publie: 2026-11-28T23:02:00
video:
  youtube: ""
piege: "**Une charge répartie se remplace par une force unique placée en son milieu.** Pour écrire les moments, on remplace une charge uniforme de $q$ N/m sur une longueur $L$ par une force $qL$ appliquée au centre de la zone chargée, jamais à son extrémité."
pdf:
  cours: /pdf/si/terminale/structures-charges-et-frottement-cours.pdf
  fiche: /pdf/si/terminale/structures-charges-et-frottement-fiche.pdf
  exercices: /pdf/si/terminale/structures-charges-et-frottement-exercices.pdf
suivant: reversibilite-et-stockage-energie
---

## Ce que tu vas comprendre

Une passerelle piétonne doit supporter son propre poids, celui de la foule, la neige. Un tapis roulant d'aéroport ne doit pas laisser glisser les valises en pente. Dans les deux cas, l'ingénieur doit **chiffrer les efforts** : ce que supportent les appuis, et jusqu'où un contact tient sans glisser.

## L'idée : la planche sur deux tréteaux

Pose une planche sur deux tréteaux et monte dessus. Si tu te places au milieu, chaque tréteau te porte à moitié. Si tu t'approches d'un tréteau, il porte presque tout. Les appuis **se partagent la charge** selon les distances : c'est ce que dit la statique.

## Les charges sur un ouvrage

<div class="encadre">

| Type | Définition | Exemples |
|---|---|---|
| **charge permanente** | toujours présente, de valeur fixe | poids propre de la structure, du revêtement, des équipements fixes |
| **charge d'exploitation** | liée à l'usage, variable | piétons, véhicules, mobilier, stock |
| **charges climatiques** | dues à l'environnement | neige, vent |

</div>

Les normes imposent des valeurs de charges d'exploitation selon l'usage (habitation, bureau, salle de spectacle) et des **coefficients de sécurité** : on dimensionne pour une charge plus grande que celle qu'on attend.

## Modéliser les actions

- Une **charge ponctuelle** est une force appliquée en un point : une roue de voiture, un poteau.
- Une **charge répartie** s'étale sur une longueur : le poids d'une dalle, une foule. Elle s'exprime en N/m. Une charge uniforme $q$ sur une longueur $L$ équivaut à une force $F = q \times L$ placée **au milieu** de la zone.
- Le **poids** d'un élément s'applique en son **centre de gravité** : $P = m \times g$ avec $g \approx 9{,}81$ N/kg.

## Le principe fondamental de la statique

Un solide est en équilibre si :

<div class="encadre">

- la **somme des forces** extérieures est nulle : $\sum \vec{F} = \vec{0}$ ;
- la **somme des moments** des forces par rapport à n'importe quel point est nulle : $\sum M_A = 0$.

</div>

Le **moment** d'une force par rapport à un point vaut $M = F \times d$, où $d$ est le **bras de levier**, la distance perpendiculaire entre le point et la droite d'action de la force. On compte positivement les moments dans un sens de rotation, négativement dans l'autre.

Méthode : on **isole** l'ouvrage, on fait le **bilan** des actions extérieures (charges et actions des appuis inconnues), on écrit les moments par rapport à un appui pour éliminer une inconnue, puis la somme des forces.

## Le frottement sec : la loi de Coulomb

Quand deux solides sont en contact, l'action de l'un sur l'autre a deux composantes : une **composante normale** $N$, perpendiculaire au contact, et une **composante tangentielle** $T$, le long du contact, qui s'oppose au glissement.

<div class="encadre">

**Loi de Coulomb**, avec $f$ le **coefficient de frottement** :

- tant qu'il n'y a **pas de glissement** (adhérence) : $T \leq f \times N$ ;
- quand il y a **glissement** : $T = f \times N$, et $T$ s'oppose au mouvement.

</div>

Le coefficient $f$ dépend des matériaux et de leur état (environ 0,7 pour un pneu sur route sèche, 0,1 sur glace, 0,05 pour de l'acier lubrifié). Il ne dépend presque pas de la surface de contact.

Géométriquement, l'action de contact reste dans un **cône de frottement** de demi-angle $\varphi$ tel que $\tan \varphi = f$. Conséquence : un objet posé sur un plan incliné d'angle $\alpha$ reste immobile tant que $\tan \alpha \leq f$.

## Le frottement visqueux

Dans un fluide (huile d'un amortisseur, air), l'effort résistant est proportionnel à la vitesse : $F = k \times v$. Il est nul à l'arrêt et augmente avec la vitesse. C'est ce qui freine les amortisseurs.

## Exemple guidé

Une passerelle de 10 m, de poids 20 kN, repose sur deux appuis A (à gauche) et B (à droite). Un groupe de piétons équivalant à 6 kN se tient à 2 m de A. Calcule les actions des appuis.

1. **Bilan** : poids 20 kN au milieu (à 5 m de A), piétons 6 kN à 2 m de A, actions verticales $A$ et $B$ inconnues.
2. **Moments en A** (sens horaire négatif) : $B \times 10 - 20 \times 5 - 6 \times 2 = 0$.
3. **Calcul** : $B = \dfrac{100 + 12}{10} = 11{,}2$ kN.
4. **Forces** : $A + B = 20 + 6$, donc $A = 26 - 11{,}2 = 14{,}8$ kN.
5. **Conclusion** : <mark>l'appui A porte 14,8 kN et l'appui B 11,2 kN : A est plus chargé car les piétons en sont proches</mark>.

## Les pièges

- **Placer une charge répartie à son extrémité** : elle se ramène à son milieu.
- **Oublier le poids propre** : c'est souvent la charge la plus importante d'un ouvrage.
- **Prendre la distance oblique** comme bras de levier au lieu de la distance perpendiculaire.
- **Écrire $T = fN$ quand il n'y a pas glissement** : à l'adhérence, $T$ est seulement inférieur ou égal à $fN$.
- **Croire qu'une plus grande surface de contact frotte plus** : le coefficient dépend surtout des matériaux.
