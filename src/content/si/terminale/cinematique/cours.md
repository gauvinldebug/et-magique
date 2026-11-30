---
titre: "La cinématique : décrire les mouvements"
court: "La cinématique"
description: "La cinématique en SI terminale : translation et rotation, vitesse linéaire et angulaire, relation v = R × ω, mouvement uniforme et uniformément accéléré, rapport de transmission d'un réducteur, avec l'image de la course de relais. Exercices corrigés. Sciences de l'ingénieur terminale."
ordre: 1
publie: 2026-11-28T05:01:00
video:
  youtube: ""
piege: "**Un réducteur réduit la vitesse, mais augmente le couple.** Si la vitesse est divisée par 10, le couple est multiplié par environ 10 (au rendement près)."
pdf:
  cours: /pdf/si/terminale/cinematique-cours.pdf
  fiche: /pdf/si/terminale/cinematique-fiche.pdf
  exercices: /pdf/si/terminale/cinematique-exercices.pdf
suivant: dynamique
---

## Le problème

Pour qu'un ascenseur monte à 1 m/s, à quelle vitesse doit tourner son moteur ? Combien de temps lui faut-il pour atteindre cette vitesse ? La cinématique décrit les mouvements sans s'occuper de leurs causes.

## L'idée : la course de relais

Une chaîne de transmission est une **course de relais** : le moteur passe le mouvement au réducteur, qui le passe au tambour, qui le passe au câble. À chaque passage de relais, la vitesse change de forme (rotation, translation) et de valeur, selon des rapports connus.

## Les mots du sujet

<div class="encadre">

- **Translation** : tous les points du solide ont la même vitesse ; v en m/s.
- **Rotation** : les points tournent autour d'un axe ; ω en rad/s.
- **Rapport de transmission** k = ω sortie / ω entrée.

</div>

## 1. Rotation et translation

<div class="etape o">

v = R × ω : la vitesse d'un point situé à la distance R de l'axe.
ω (rad/s) = N (tr/min) × 2π / 60.

</div>

Un tambour de rayon 0,1 m qui tourne à 10 rad/s enroule un câble à 1 m/s.

## 2. Les mouvements simples

| Mouvement | Vitesse | Position |
|---|---|---|
| Uniforme | v constante | x = v × t + x0 |
| Uniformément accéléré | v = a × t + v0 | x = ½ a t² + v0 t + x0 |

Un profil de vitesse courant en automatisme est le **trapèze** : accélération, vitesse constante, décélération. La distance parcourue est l'aire sous la courbe de vitesse.

## 3. Les réducteurs

Pour un train d'engrenages simple : k = Z menant / Z mené, où Z est le nombre de dents. Pour plusieurs étages, on multiplie les rapports. Pour des poulies : k = D menante / D menée.

Au rendement près, la puissance se conserve : si la vitesse est divisée par k, le couple est multiplié par k.

## 4. Transformer une rotation en translation

Beaucoup de systèmes doivent produire un mouvement rectiligne à partir d'un moteur qui tourne. Trois solutions sont courantes :

- **Pignon-crémaillère** : un pignon de rayon R engrène sur une barre dentée. La crémaillère avance de v = R × ω. On le trouve dans les portails coulissants et les directions de voiture.
- **Vis-écrou** : quand la vis fait un tour, l'écrou avance d'un **pas** p. La vitesse vaut v = p × N / 60, avec N en tr/min. Une vis de pas 4 mm tournant à 1 500 tr/min fait avancer l'écrou de 100 mm/s. Ce système est lent mais précis et peut fournir de grands efforts ; il est souvent **irréversible** (la charge ne peut pas faire tourner la vis).
- **Tambour et câble** ou **poulie et courroie** : v = R × ω.

Le choix dépend de la course, de la vitesse, de l'effort et de la précision nécessaires.

## 5. Accélération et durée des phases

Dans un profil trapèze, chaque phase se calcule séparément :

- phase d'accélération : a = v / t ; distance = ½ × v × t (aire d'un triangle) ;
- phase à vitesse constante : distance = v × t ;
- phase de décélération : comme l'accélération, en sens inverse.

Exemple : un chariot accélère de 0 à 1 m/s en 2 s, roule 6 s à 1 m/s, puis freine en 2 s. Distances : 1 m + 6 m + 1 m = 8 m. L'accélération vaut 0,5 m/s².

En rotation, les mêmes formules s'appliquent avec ω (rad/s), α (rad/s²) et l'angle θ (rad). Pour convertir un angle en nombre de tours, on divise par 2π.

## Exemple guidé

Un moteur tourne à 1 500 tr/min. Réducteur de rapport 1/25, puis tambour de rayon 0,08 m. Vitesse du câble ?

1. **ω moteur** : 1 500 × 2π / 60 ≈ 157 rad/s.
2. **ω tambour** : 157 / 25 ≈ 6,28 rad/s.
3. **v câble** : 0,08 × 6,28 ≈ 0,50 m/s.

## Les pièges

- Oublier de convertir les tr/min en rad/s.
- Inverser le rapport des dents (menant et mené).
- Croire qu'un réducteur réduit aussi le couple.
- Calculer la distance d'un trapèze comme vitesse × durée totale.
