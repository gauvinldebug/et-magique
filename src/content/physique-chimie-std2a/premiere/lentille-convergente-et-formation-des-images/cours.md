---
titre: "Comment un objectif forme une image nette"
court: "Lentille et image"
description: "Physique-chimie, première STD2A : lentille mince convergente, centre optique, axe optique, foyers objet et image, distance focale et vergence, construction graphique de l'image d'un objet plan, rayons particuliers, position, taille et sens de l'image réelle, grandissement, relation de conjugaison, mise au point et qualité de l'image, simulation par logiciel. Exercices corrigés. Physique-chimie, première STD2A."
ordre: 14
publie: 2026-11-28T21:14:00
video:
  youtube: ""
piege: "**Une image réelle est renversée.** Avec une lentille convergente, l'image d'un objet situé au-delà du foyer se forme de l'autre côté de la lentille, la tête en bas. C'est le cas sur le capteur d'un appareil photo et sur la rétine : le cerveau, ou l'électronique, remet l'image à l'endroit."
pdf:
  cours: /pdf/physique-chimie-std2a/premiere/lentille-convergente-et-formation-des-images-cours.pdf
  fiche: /pdf/physique-chimie-std2a/premiere/lentille-convergente-et-formation-des-images-fiche.pdf
  exercices: /pdf/physique-chimie-std2a/premiere/lentille-convergente-et-formation-des-images-exercices.pdf
suivant: appareil-photographique-et-reglages
---

## Ce que tu vas comprendre

L'objectif d'un appareil photo, d'un vidéoprojecteur ou d'un agrandisseur se modélise par une **lentille mince convergente**. Ce chapitre t'apprend à décrire une telle lentille, à construire l'image d'un objet sur un schéma, à prévoir sa position, sa taille et son sens, et à comprendre ce qu'est la mise au point.

## L'idée : l'entonnoir de lumière

Chaque point d'un objet envoie de la lumière dans toutes les directions. Une lentille convergente fonctionne comme un entonnoir : elle rassemble tous les rayons venus d'un même point de l'objet en un seul point de l'autre côté. L'ensemble de ces points de rendez-vous forme l'**image**.

## Les mots du sujet

<div class="encadre">

- **Lentille convergente** : lentille plus épaisse au centre qu'au bord, qui fait converger un faisceau de rayons parallèles.
- **Centre optique** O : centre de la lentille ; un rayon qui y passe n'est pas dévié.
- **Axe optique** : droite perpendiculaire à la lentille passant par O.
- **Foyer image** F' : point où convergent les rayons arrivant parallèles à l'axe ; le **foyer objet** F est son symétrique par rapport à O.
- **Distance focale** $f' = OF'$ : distance entre le centre optique et le foyer image, en mètres.
- **Vergence** $C = 1/f'$ : en dioptries ($\delta$), avec $f'$ en mètres.

</div>

## 1. Les trois rayons particuliers

Pour construire l'image d'un point B d'un objet AB (A sur l'axe), on trace deux des trois rayons suivants issus de B :

1. le rayon qui passe par le **centre optique** O n'est **pas dévié** ;
2. le rayon qui arrive **parallèle à l'axe** ressort en passant par le **foyer image** F' ;
3. le rayon qui passe par le **foyer objet** F ressort **parallèle à l'axe**.

Le point d'intersection des rayons émergents est l'image B'. L'image A' de A se trouve sur l'axe, à la verticale de B'. Une construction soignée se fait à l'échelle, sur papier ou avec un logiciel de simulation.

## 2. Position, taille et sens de l'image

Pour un objet réel situé **avant le foyer objet** (plus loin de la lentille que F), l'image est **réelle** : elle se forme de l'autre côté de la lentille et peut être recueillie sur un écran ou un capteur. Elle est **renversée**.

| Position de l'objet | Image |
|---|---|
| très loin (paysage, étoile) | presque dans le plan focal image, très petite |
| loin, à plus de deux fois la focale | entre F' et 2F', plus petite que l'objet |
| à deux fois la focale | à deux fois la focale, de même taille |
| entre F et 2F | au-delà de 2F', plus grande que l'objet (projecteur) |
| entre F et la lentille | pas d'image réelle : la lentille sert de loupe |

Le **grandissement** compare la taille de l'image à celle de l'objet :

$$
\gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}
$$

Il est négatif pour une image renversée. Sa valeur absolue indique si l'image est plus grande ($|\gamma| > 1$) ou plus petite ($|\gamma| < 1$) que l'objet.

## 3. Calculer la position de l'image

Les distances sont **algébriques** : on les compte positivement dans le sens de la lumière (de gauche à droite), à partir de O. Un objet réel placé avant la lentille a donc $\overline{OA} < 0$. La **relation de conjugaison** donne la position de l'image :

$$
\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'}
$$

Elle confirme et précise la construction graphique ; un logiciel de simulation fait ce calcul en direct quand on déplace l'objet.

## 4. La mise au point et la qualité de l'image

Pour un appareil photo, la distance entre l'objectif et le capteur s'appelle le **tirage**. L'image n'est nette que si elle se forme exactement sur le capteur.

- Pour un objet à l'infini, l'image se forme dans le plan focal : le tirage vaut $f'$.
- Pour un objet plus proche, l'image se forme plus loin : il faut **augmenter le tirage**. C'est ce que fait la bague de mise au point, qui avance l'objectif.

Au banc optique, on optimise la qualité de l'image en déplaçant l'écran jusqu'à la netteté, en éclairant bien l'objet, et en utilisant la partie centrale de la lentille (un **diaphragme** limite les rayons trop inclinés, qui donnent une image floue sur les bords).

## Exemple guidé

Un objectif de distance focale $f' = 5{,}0$ cm photographie un objet de 4,0 cm de haut placé à 15 cm devant lui.

1. **Données algébriques** : $\overline{OA} = -15$ cm, $f' = 5{,}0$ cm.
2. **Conjugaison** : $1/\overline{OA'} = 1/5{,}0 + 1/(-15) = 3/15 - 1/15 = 2/15$, donc $\overline{OA'} = 7{,}5$ cm.
3. **Grandissement** : $\gamma = 7{,}5 / (-15) = -0{,}50$ : image renversée, deux fois plus petite.
4. **Taille** : $|\overline{A'B'}| = 0{,}50 \times 4{,}0 = 2{,}0$ cm.
5. **Vergence** : $C = 1 / 0{,}050 = 20$ $\delta$.

## Les pièges

- Oublier que les distances sont algébriques : un objet réel a $\overline{OA} < 0$.
- Utiliser des centimètres dans le calcul de la vergence au lieu de mètres.
- Tracer le rayon parallèle à l'axe émergeant par F au lieu de F'.
- Croire que l'image réelle est à l'endroit.
