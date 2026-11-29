---
titre: "Comment décrire et prévoir le mouvement d'un mécanisme ?"
court: "Mouvement des mécanismes"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : structures mobiles (mécanismes) et structures fixes (ossatures), mouvements de rotation autour d'un axe fixe et de translation rectiligne, mouvement plan, trajectoire d'un point, vitesse et accélération, relation v = R·ω, loi d'entrée-sortie d'un système (rapport de transmission, système bielle-manivelle, pignon-crémaillère, vis-écrou), lien entre liaisons et mouvements. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 11
publie: 2026-11-28T18:11:00
video:
  youtube: ""
piege: "**La vitesse angulaire se calcule en radians par seconde, pas en tours par minute.** Avant d'écrire v = R·ω, on convertit : ω = N × 2π / 60. Un moteur à 3 000 tr/min tourne à environ 314 rad/s, pas à 3 000."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/mouvement-des-mecanismes-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/mouvement-des-mecanismes-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/mouvement-des-mecanismes-exercices.pdf
suivant: statique-et-equilibre-des-solides
---

## Ce que tu vas comprendre

Un essuie-glace balaie, une porte de garage monte, une imprimante 3D déplace sa buse au dixième de millimètre. Pour concevoir ces produits, il faut savoir **décrire** les mouvements (trajectoire, vitesse, accélération) et **prévoir** comment le mouvement d'entrée (un moteur qui tourne) devient le mouvement de sortie voulu : c'est la **loi d'entrée-sortie**.

## L'idée : le vélo

Tu pédales : le pédalier tourne. La chaîne transmet ce mouvement à la roue arrière, qui tourne plus vite grâce au rapport des pignons. La roue qui roule fait avancer le vélo en ligne droite. En trois étapes, une rotation lente est devenue une translation rapide. Tout mécanisme fait ce genre de transformation.

## Les mots du sujet

<div class="encadre">

- **Mécanisme** : ensemble de pièces conçu pour **produire ou permettre des mouvements**. **Structure fixe** (ossature, châssis) : conçue pour **rester immobile** et porter des charges.
- **Classe d'équivalence** : groupe de pièces sans mouvement entre elles, considéré comme un seul solide.
- **Trajectoire** d'un point : courbe qu'il décrit par rapport à un repère.
- **Vitesse** (m/s ou rad/s) et **accélération** (m/s² ou rad/s²).
- **Loi d'entrée-sortie** : relation entre le mouvement d'entrée et le mouvement de sortie.

</div>

## 1. Mobile ou immobile

On distingue d'abord la finalité de la structure. Un **pont** ou un **châssis** doit rester immobile : on cherche à éviter tout mouvement. Un **bras robotisé** ou une **barrière de parking** doit bouger : c'est un mécanisme. Les mouvements possibles entre pièces dépendent des **liaisons** (pivot, glissière, rotule…) vues dans le chapitre sur les liaisons mécaniques.

## 2. Les mouvements de base

- **Translation rectiligne** : tous les points du solide se déplacent en ligne droite, parallèlement. Exemple : le chariot d'une imprimante.
- **Rotation autour d'un axe fixe** : chaque point décrit un **cercle** centré sur l'axe. Exemple : une roue, un rotor de moteur.
- **Mouvement plan** : combinaison de translations et de rotations dans un même plan. Exemple : la bielle d'un moteur.

## 3. Vitesses et accélérations

**Translation à vitesse constante** : $v = \dfrac{d}{t}$. Si la vitesse varie régulièrement, l'accélération vaut $a = \dfrac{\Delta v}{\Delta t}$.

**Rotation** : la vitesse angulaire $\omega$ (rad/s) se déduit de la fréquence de rotation $N$ (tr/min) :

$$
\omega = \frac{2\pi N}{60}
$$

Un point situé à la distance $R$ de l'axe a une vitesse linéaire (tangente au cercle) :

$$
v = R\,\omega
$$

Plus le point est loin de l'axe, plus il va vite : le bout d'une pale d'éolienne dépasse souvent 250 km/h.

Les logiciels de simulation tracent ces grandeurs au cours du temps. La vitesse est la **dérivée** de la position, l'accélération la dérivée de la vitesse.

## 4. Lois d'entrée-sortie

| Système | Transformation | Loi |
|---|---|---|
| Engrenages, poulies-courroie | rotation → rotation | $\dfrac{\omega_s}{\omega_e} = \dfrac{Z_e}{Z_s}$ ou $\dfrac{d_e}{d_s}$ |
| Pignon-crémaillère | rotation → translation | $v = R\,\omega$ ($R$ rayon primitif du pignon) |
| Vis-écrou | rotation → translation | avance par tour = **pas** $p$ ; $v = p \times \dfrac{N}{60}$ |
| Bielle-manivelle | rotation ↔ translation alternative | course = 2 × longueur de la manivelle |

Le rapport $k = \dfrac{\omega_s}{\omega_e}$ s'appelle **rapport de transmission**. Un réducteur a $k < 1$ : il diminue la vitesse et augmente le couple disponible.

## Exemple guidé

Un portail coulissant est entraîné par un moteur à 1 500 tr/min, suivi d'un réducteur de rapport $k = \dfrac{1}{50}$, puis d'un pignon de rayon 3 cm qui engrène sur une crémaillère fixée au portail. Quelle est la vitesse du portail ?

1. **Vitesse du moteur** : $\omega_e = \dfrac{2\pi \times 1\,500}{60} \approx 157$ rad/s.
2. **Après réduction** : $\omega_s = \dfrac{157}{50} \approx 3{,}14$ rad/s.
3. **Translation** : $v = R\,\omega_s = 0{,}03 \times 3{,}14 \approx 0{,}094$ m/s, soit environ 9 cm/s.
4. **Contrôle** : pour une ouverture de 4 m, il faut $\dfrac{4}{0{,}094} \approx 43$ s, durée réaliste pour un portail.

## Les pièges

- Garder des tr/min dans $v = R\omega$.
- Utiliser le diamètre au lieu du rayon.
- Inverser le rapport des nombres de dents : la roue menée la plus grande tourne le plus lentement.
- Oublier que la vitesse d'un point en rotation est tangente au cercle, pas dirigée vers l'axe.
