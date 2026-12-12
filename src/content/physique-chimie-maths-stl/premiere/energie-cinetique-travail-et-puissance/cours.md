---
titre: "Combien d'énergie faut-il pour accélérer ou avancer ?"
court: "Énergie cinétique, travail, puissance"
description: "Physique-chimie et mathématiques, première STL : énergie cinétique Ec = ½mv², travail d'une force constante lors d'un mouvement rectiligne W = F·AB·cos α (produit scalaire), travail moteur, résistant ou nul, théorème de l'énergie cinétique (variation de Ec égale à la somme des travaux), puissance moyenne P = W/Δt, puissance pour accélérer un objet ou le maintenir à vitesse constante malgré des frottements. Exercices corrigés. Physique-chimie et mathématiques, première STL."
ordre: 14
publie: 2026-11-28T18:14:00
video:
  youtube: ""
piege: "**Doubler la vitesse ne double pas l'énergie cinétique, cela la multiplie par quatre.** Ec = ½mv² dépend du carré de la vitesse. Une voiture à 100 km/h a presque deux fois plus d'énergie qu'à 70 km/h, et sa distance de freinage augmente d'autant."
pdf:
  cours: /pdf/physique-chimie-maths-stl/premiere/energie-cinetique-travail-et-puissance-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/premiere/energie-cinetique-travail-et-puissance-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/premiere/energie-cinetique-travail-et-puissance-exercices.pdf
suivant: ondes-mecaniques-son-et-audition
---

## Ce que tu vas comprendre

Un cycliste qui démarre, une voiture qui roule sur autoroute, une centrifugeuse de laboratoire qui monte en régime : tous ont besoin d'énergie. Ce chapitre définit l'**énergie cinétique**, le **travail** d'une force, relie les deux par le **théorème de l'énergie cinétique**, et apprend à estimer la **puissance** nécessaire pour accélérer ou pour garder une vitesse constante malgré les frottements.

## L'idée : la tirelire

L'énergie cinétique est une tirelire de mouvement. Une force qui pousse dans le sens du déplacement **remplit** la tirelire (travail moteur) ; une force qui freine la **vide** (travail résistant) ; une force perpendiculaire au déplacement n'y touche pas. La vitesse finale dit combien il reste dans la tirelire.

## Les mots du sujet

<div class="encadre">

- **Énergie cinétique** : $E_c = \dfrac{1}{2}\,m\,v^2$, en joules (J), avec $m$ en kg et $v$ en m/s.
- **Travail** d'une force constante $\vec F$ sur un déplacement rectiligne $\overrightarrow{AB}$ : $W = \vec F \cdot \overrightarrow{AB} = F \times AB \times \cos\alpha$, en joules.
- **Travail moteur** ($W > 0$), **résistant** ($W < 0$), **nul** ($W = 0$ si la force est perpendiculaire au déplacement).
- **Puissance moyenne** : $P = \dfrac{W}{\Delta t}$, en watts (W).

</div>

## 1. Le travail, un produit scalaire

Le travail ne compte que la **composante de la force le long du déplacement**. C'est exactement la définition du **produit scalaire** : $W = F \times AB \times \cos\alpha$, où $\alpha$ est l'angle entre la force et le déplacement.

- $\alpha = 0$ : $W = F \times AB$, maximal et moteur.
- $\alpha = 90°$ : $W = 0$. Le poids ne travaille pas sur un déplacement horizontal ; la réaction d'un support sans frottement non plus.
- $\alpha = 180°$ : $W = -F \times AB$, résistant (frottement).

Par bilinéarité du produit scalaire, le travail de la somme des forces est la **somme des travaux** de chaque force.

## 2. Le théorème de l'énergie cinétique

Entre deux positions A et B :

$$
E_c(B) - E_c(A) = \sum W_{A \to B}(\vec F)
$$

La variation d'énergie cinétique est égale à la somme des travaux de toutes les forces. On l'utilise pour trouver une vitesse, une distance ou une force sans passer par les lois horaires.

## 3. La puissance

La puissance mesure la **rapidité** du transfert d'énergie :

$$
P = \frac{W}{\Delta t}
$$

**Pour accélérer** : la puissance moyenne minimale est $P = \dfrac{\Delta E_c}{\Delta t}$.

**Pour maintenir une vitesse constante** malgré un frottement $f$ : l'énergie cinétique ne change pas, le travail moteur compense exactement le travail du frottement. Sur une distance $d$ parcourue en $\Delta t$ : $P = \dfrac{f \times d}{\Delta t} = f \times v$.

Comme les frottements de l'air augmentent fortement avec la vitesse, la puissance nécessaire grimpe très vite : c'est pourquoi rouler plus vite consomme beaucoup plus.

## Exemple guidé

Une cycliste et son vélo (70 kg au total) passent de 0 à 8,0 m/s en 10 s sur une route plate. Ensuite, elle roule à 8,0 m/s avec une force de frottement totale de 15 N.

1. **Énergie cinétique finale** : $E_c = \dfrac{1}{2} \times 70 \times 8{,}0^2 = 2\,240$ J.
2. **Puissance pour accélérer** : $\dfrac{2\,240}{10} = 224$ W en moyenne (plus les frottements pendant la phase de démarrage).
3. **Puissance à vitesse constante** : $P = 15 \times 8{,}0 = 120$ W.
4. **Comparaison** : un cycliste amateur fournit 100 à 200 W en continu : les ordres de grandeur sont cohérents.

## Deuxième exemple guidé, commenté

**a) La distance de freinage.** Une voiture de 1 200 kg roule à 90 km/h. Ses freins exercent une force constante de 6 000 N. Sur quelle distance s'arrête-t-elle ? Et à 50 km/h ?

1. **À 90 km/h** ($v = 25$ m/s) : $E_c = \dfrac{1}{2} \times 1\,200 \times 25^2 = 375\,000$ J. À l'arrêt, $E_c = 0$. Le théorème donne $0 - 375\,000 = -6\,000 \times d$, donc $d = 62{,}5$ m.
2. **À 50 km/h** ($v \approx 13{,}9$ m/s) : $E_c \approx 115\,700$ J, donc $d \approx 19{,}3$ m.

*Commentaire* : la vitesse est multipliée par 1,8, mais la distance de freinage par plus de 3. C'est le carré de $\dfrac{1}{2}mv^2$ : l'énergie à dissiper, et donc la distance, augmente comme le carré de la vitesse. C'est la raison physique des limitations de vitesse près des écoles.

**b) La puissance d'une accélération.** La même voiture passe de 0 à 100 km/h en 10 s. Son énergie cinétique finale vaut environ $463\,000$ J, donc la puissance moyenne minimale est $\dfrac{463\,000}{10} \approx 46$ kW. *Commentaire* : en pratique, le moteur doit fournir davantage, car une partie de l'énergie part en frottements et en chaleur dans le moteur lui-même.

## Les pièges

- Oublier le carré dans $E_c$.
- Garder des km/h dans les formules.
- Oublier le cos α : seule la composante parallèle au déplacement travaille.
- Croire qu'il ne faut aucune puissance à vitesse constante : il faut compenser les frottements.
