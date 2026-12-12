---
titre: "Comment un moteur fait-il tourner une charge ?"
court: "Rotation, moment et moteurs"
description: "Physique-chimie et mathématiques terminale STI2D, énergie mécanique : mouvement de rotation, vitesse angulaire en rad/s, relation v = R ω, fréquence de rotation en tr/min, moment d'une force par rapport à un axe, bras de levier, couple de forces et moment d'un couple, puissance mécanique P = C ω, caractéristique mécanique d'un moteur et d'une charge, point de fonctionnement en régime permanent. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Le moment dépend de la distance à l'axe, pas seulement de la force.** Une même force de 50 N appliquée au bout d'une clé de 30 cm produit un moment deux fois plus grand qu'à 15 cm. Et une force dont la droite d'action passe par l'axe ne fait pas tourner du tout : son moment est nul."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/rotation-moment-et-point-de-fonctionnement-d-un-moteur-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/rotation-moment-et-point-de-fonctionnement-d-un-moteur-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/rotation-moment-et-point-de-fonctionnement-d-un-moteur-exercices.pdf
suivant: pression-et-statique-des-fluides
---

## Ce que tu vas comprendre

Les moteurs font tourner des roues, des tambours, des hélices, des tapis. Pour les choisir, on doit décrire la **rotation**, mesurer l'effet tournant d'une force avec son **moment**, et trouver le régime auquel un moteur entraîne une charge : le **point de fonctionnement**. Ce chapitre donne ces outils.

## L'idée : ouvrir une porte

Pour ouvrir une porte, tu pousses loin des gonds, perpendiculairement à la porte. Pousser près des gonds demande beaucoup plus d'effort ; pousser vers les gonds, dans l'axe de la porte, ne sert à rien. L'effet tournant d'une force dépend de sa valeur **et** de sa distance à l'axe.

## Les mots du sujet

<div class="encadre">

- **Rotation autour d'un axe fixe** : chaque point décrit un cercle centré sur l'axe.
- **Vitesse angulaire** $\omega$ en rad/s : angle balayé par seconde. **Fréquence de rotation** $n$ en tours par seconde ou par minute.
- **Bras de levier** $d$ : distance entre l'axe et la droite d'action de la force.
- **Moment d'une force** $M = F \times d$ en newtons-mètres (N·m).
- **Couple** : deux forces opposées de même valeur, sur des droites parallèles ; leur **moment** $C$ fait tourner sans déplacer l'objet.

</div>

## 1. Décrire une rotation

$$
\omega = 2\pi n \quad (n \text{ en tr/s}) \qquad \omega = \frac{2\pi N}{60} \quad (N \text{ en tr/min})
$$

Un point situé à la distance $R$ de l'axe a une **vitesse linéaire** :

$$
v = R \times \omega
$$

Plus le point est loin de l'axe, plus il va vite. Exemple : une roue de vélo de rayon 0,35 m qui tourne à 10 rad/s avance à $v = 3{,}5$ m/s.

## 2. Moment d'une force

Le moment d'une force par rapport à un axe mesure sa capacité à faire tourner :

$$
M = F \times d
$$

où $d$ est le **bras de levier**, distance perpendiculaire entre l'axe et la droite d'action. On lui donne un **signe** selon le sens de rotation qu'il provoque. Si la droite d'action passe par l'axe, $d = 0$ et le moment est nul.

**Couple de forces** : deux forces de même valeur $F$, opposées, de droites d'action parallèles distantes de $d$ (deux mains sur un volant). Leur somme est nulle, mais leur moment total vaut $C = F \times d$ : elles font tourner sans faire avancer. Un moteur exerce un **couple** sur son arbre.

**Équilibre en rotation** : un solide qui ne tourne pas (ou tourne à vitesse constante) a une somme des moments nulle.

## 3. Puissance mécanique en rotation

$$
P = C \times \omega
$$

avec $C$ en N·m et $\omega$ en rad/s, $P$ est en watts. C'est l'analogue de $P = F \times v$ en translation.

## 4. Point de fonctionnement

La **caractéristique mécanique** d'un moteur est la courbe de son couple $C_m$ en fonction de sa fréquence de rotation. Celle de la **charge** donne le couple résistant $C_r$ qu'elle oppose (constant pour un levage, croissant avec la vitesse pour un ventilateur ou une pompe).

En **régime permanent**, la vitesse est constante : $C_m = C_r$. Le **point de fonctionnement** est l'**intersection** des deux courbes. On lit dessus la fréquence de rotation et le couple, et on en déduit la puissance.

## Exemple guidé

La caractéristique d'un moteur est une droite : $C_m = 20$ N·m à l'arrêt et $0$ à 3 000 tr/min. Il entraîne une charge qui oppose un couple constant de 8 N·m.

1. **Équation** : $C_m = 20 - \dfrac{20}{3\,000} N$.
2. **Point de fonctionnement** : $20 - \dfrac{N}{150} = 8$ donne $N = 1\,800$ tr/min.
3. **Puissance** : $\omega = \dfrac{2\pi \times 1\,800}{60} \approx 188{,}5$ rad/s ; $P = 8 \times 188{,}5 \approx 1\,510$ W.

## Deuxième exemple guidé, commenté

Le moteur d'une perceuse fournit 600 W à 3 000 tr/min. Quel couple exerce-t-il ? Et si un réducteur fait tourner le foret à 300 tr/min, avec la même puissance ?

1. **Vitesse angulaire** : $\omega = \dfrac{2\pi \times 3\,000}{60} \approx 314$ rad/s.
2. **Couple** : $C = \dfrac{P}{\omega} = \dfrac{600}{314} \approx 1{,}9$ N·m.
3. **Après réduction** : $\omega' \approx 31{,}4$ rad/s, donc $C' = \dfrac{600}{31{,}4} \approx 19$ N·m, dix fois plus.

*Commentaire* : à puissance égale, un réducteur **échange de la vitesse contre du couple**. C'est le principe des vitesses d'un vélo : en montée, un petit plateau fait tourner la roue moins vite mais avec plus de force. Pour visser ou percer du béton, on veut du couple ; pour percer du bois tendre, de la vitesse.

*En réalité*, le réducteur a des pertes (engrenages, frottements) : la puissance à la sortie est un peu inférieure à 600 W, et le couple un peu inférieur à 19 N·m.

## Les pièges

- Utiliser $N$ en tr/min dans $P = C\omega$ sans convertir.
- Prendre la longueur de la clé au lieu du bras de levier quand la force est inclinée.
- Confondre la somme des forces (nulle pour un couple) et la somme des moments.
