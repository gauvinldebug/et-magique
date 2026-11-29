---
titre: "Modèles de connaissance et simulation numérique"
court: "Modèles et simulation"
description: "Modéliser et simuler en SI terminale : modèle de connaissance d'ordre 0, 1 ou 2 (gain pur, intégrateur, dérivateur, premier ordre avec constante de temps), construction d'un modèle multi-physique par blocs, paramètres de simulation (durée, pas de calcul, grandeurs affichées, échelles), résolution numérique pas à pas, validation d'un modèle et limites de validité. Exercices corrigés. Sciences de l'ingénieur terminale."
ordre: 9
publie: 2026-11-28T23:02:00
video:
  youtube: ""
piege: "**Un pas de calcul trop grand fausse la simulation.** Si l'incrément de temps est plus long que les phénomènes rapides du système, le logiciel les saute, et la courbe peut être fausse, voire diverger. On choisit un pas bien plus petit que la constante de temps."
pdf:
  cours: /pdf/si/terminale/modeles-et-simulation-numerique-cours.pdf
  fiche: /pdf/si/terminale/modeles-et-simulation-numerique-fiche.pdf
  exercices: /pdf/si/terminale/modeles-et-simulation-numerique-exercices.pdf
---

## Ce que tu vas comprendre

Avant de fabriquer un monte-charge, l'ingénieur veut savoir combien de temps il mettra pour atteindre sa vitesse, quel courant appellera le moteur, si la batterie tiendra. Il construit un **modèle**, le fait tourner sur ordinateur, compare avec des mesures. Comment construire ces modèles, régler une simulation et savoir si l'on peut lui faire confiance ?

## L'idée : la maquette de soufflerie

Avant de construire un avion, on teste une **maquette** en soufflerie. Elle n'a ni sièges ni moteurs, mais elle reproduit fidèlement la forme, ce qui compte pour l'écoulement de l'air. Un modèle numérique est une maquette : il garde l'essentiel pour la question posée et néglige le reste. Il est **valable** dans un domaine, pas partout.

## Les modèles de connaissance élémentaires

Un **modèle de connaissance** relie l'entrée $e(t)$ et la sortie $s(t)$ d'un composant à partir des **lois physiques**.

<div class="encadre">

| Modèle | Relation | Exemple |
|---|---|---|
| **gain pur** (ordre 0) | $s = K\,e$ | réducteur : $\omega_s = k\,\omega_e$ ; résistance : $U = R\,I$ |
| **intégrateur** | $s(t) = K \displaystyle\int e\,dt$ | position obtenue à partir de la vitesse ; charge d'un condensateur à courant constant |
| **dérivateur** | $s = K\,\dfrac{de}{dt}$ | vitesse à partir de la position ; tension d'une bobine |
| **premier ordre** | $\tau\,\dfrac{ds}{dt} + s = K\,e$ | moteur à courant continu, chauffage d'une pièce |

</div>

Pour le **premier ordre** soumis à un échelon d'entrée $e_0$, la sortie monte progressivement vers $K\,e_0$ :

- à $t = \tau$, elle atteint **63 %** de sa valeur finale ;
- à $t = 3\tau$, elle atteint **95 %** : c'est le **temps de réponse à 5 %**.

$\tau$, la **constante de temps**, résume la rapidité du système. Un modèle d'ordre 2 peut en plus présenter des **oscillations** et un **dépassement**.

## Construire un modèle multi-physique

Dans un logiciel de simulation, on assemble des **blocs** issus de bibliothèques, en suivant la chaîne de puissance réelle : source (batterie), modulateur (hacheur), convertisseur (moteur), transmetteur (réducteur, poulie), effecteur (câble et charge). Chaque bloc a ses **paramètres** : tension, résistance, rapport de réduction, masse, rendement. Les liens entre blocs transportent des couples **effort et flux** (tension et courant, couple et vitesse, force et vitesse).

On ajoute des **blocs de mesure** (capteurs virtuels) pour afficher les grandeurs voulues.

## Régler les paramètres de simulation

- La **durée** simulée doit couvrir tout le phénomène : au moins le temps de réponse, souvent un cycle complet de fonctionnement.
- Le **pas de calcul** (incrément temporel) doit être **petit devant la constante de temps** la plus courte, typiquement $\tau / 10$ ou moins.
- On choisit les **grandeurs affichées** utiles au cahier des charges (vitesse, courant, position).
- On règle les **échelles** pour voir à la fois l'amplitude et la dynamique : un pic de courant au démarrage disparaît sur une échelle trop large.

## La résolution numérique pas à pas

Le logiciel ne résout pas les équations « à la main » : il avance par petits pas. Pour $\dfrac{ds}{dt} = f(s, t)$, la **méthode d'Euler** calcule :

$$s(t + \Delta t) \approx s(t) + \Delta t \times f(s, t)$$

Chaque nouvelle valeur se déduit de la précédente. Plus le pas $\Delta t$ est petit, plus le résultat est précis, mais plus le calcul est long. Dans les cas simples, une **résolution analytique** donne une formule exacte, utile pour vérifier le logiciel.

## Valider le modèle

On compare la courbe simulée avec une **mesure** sur le produit réel ou une maquette :

- on calcule l'**écart relatif** sur des critères choisis (vitesse finale, temps de réponse, courant maximal) ;
- si l'écart est trop grand, on cherche les causes : frottement négligé, paramètre mal estimé, saturation ignorée ;
- on **recale** les paramètres, puis on revalide.

Un modèle validé ne l'est que dans son **domaine de validité** : un modèle linéaire de moteur ne prévoit pas ce qui se passe quand le courant sature ou que le moteur chauffe.

## Exemple guidé

Le moteur d'un tapis roulant est modélisé par un premier ordre : $K = 10$ (tr/min)/V, $\tau = 0{,}2$ s. On applique 24 V. Prévois la vitesse finale et le temps de réponse, puis propose les réglages de simulation.

1. **Vitesse finale** : $K \times e_0 = 10 \times 24 = 240$ tr/min.
2. **À $t = \tau = 0{,}2$ s** : $0{,}63 \times 240 \approx 151$ tr/min.
3. **Temps de réponse à 5 %** : $3\tau = 0{,}6$ s.
4. **Réglages** : durée de simulation d'au moins 1 s ; pas de calcul de 0,01 s, bien inférieur à $\tau$ ; afficher la vitesse et le courant.
5. **Validation** : si la mesure donne 228 tr/min, l'écart est $\dfrac{|240 - 228|}{228} \approx 5\ \%$.
6. **Conclusion** : <mark>240 tr/min atteints à 5 % près en 0,6 s ; avec 5 % d'écart, le modèle est acceptable, la différence venant sans doute des frottements du tapis</mark>.

## Les pièges

- **Choisir un pas de calcul trop grand** : la simulation saute les phénomènes rapides.
- **Arrêter la simulation trop tôt** : on ne voit pas la valeur finale.
- **Croire qu'une simulation est forcément juste** : elle ne vaut que ce que valent le modèle et ses paramètres.
- **Utiliser un modèle hors de son domaine de validité** : saturation, échauffement, grandes vitesses.
- **Confondre 63 % et 95 %** : $\tau$ donne 63 %, le temps de réponse à 5 % vaut $3\tau$.
