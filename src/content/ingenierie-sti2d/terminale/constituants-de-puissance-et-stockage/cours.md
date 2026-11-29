---
titre: "Comment choisir les constituants qui convertissent, adaptent et stockent l'énergie ?"
court: "Constituants de puissance et stockage"
description: "Ingénierie, innovation et développement durable, terminale STI2D : convertisseurs (moteurs, vérins, pompes, ventilateurs, panneaux solaires, modules Peltier, éclairage), modulateurs de puissance (interfaces, variateurs, hacheurs, onduleurs), adaptateurs (réducteurs, transformateurs, échangeurs thermiques), grandeurs effort et flux, lecture de documentation, réversibilité, stockeurs (mécanique, chimique, électrostatique, thermique), énergie massique, puissance massique, état de charge, constante de temps, diagramme de Ragone, transmetteurs (réducteurs, liens flexibles, accouplements), guidages en rotation et en translation, étanchéité. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 9
publie: 2026-11-28T18:09:00
video:
  youtube: ""
piege: "**Un stockeur qui contient beaucoup d'énergie ne la rend pas forcément vite.** Une batterie lithium stocke beaucoup mais se décharge en dizaines de minutes ; un supercondensateur stocke peu mais délivre une énorme puissance en quelques secondes. Le diagramme de Ragone sépare ces deux critères : énergie massique et puissance massique."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/constituants-de-puissance-et-stockage-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/constituants-de-puissance-et-stockage-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/constituants-de-puissance-et-stockage-exercices.pdf
suivant: prototypage-essais-et-validation
---

## Ce que tu vas comprendre

En première, tu as vu les fonctions de la chaîne de puissance. En terminale, on **choisit les constituants réels** : quel moteur, quel variateur, quel réducteur, quelle batterie. Ce chapitre classe ces constituants, montre comment lire leurs caractéristiques avec les grandeurs **effort** et **flux**, et compare les **stockeurs d'énergie** avec le **diagramme de Ragone**.

## L'idée : la boîte de vitesses

Un moteur de voiture tourne bien entre 1 500 et 4 000 tr/min. Les roues, elles, doivent tourner lentement au démarrage et vite sur autoroute. La boîte de vitesses **adapte** le couple et la vitesse, la pédale d'accélérateur **module** la puissance, le moteur **convertit** l'énergie du carburant. Choisir une chaîne, c'est assortir ces trois rôles.

## Les mots du sujet

<div class="encadre">

- **Convertisseur** : change la **nature** de l'énergie (moteur électrique : électrique → mécanique ; panneau solaire : lumineuse → électrique ; module Peltier : électrique → thermique).
- **Modulateur** : dose la puissance transmise sans changer sa nature (variateur de vitesse, gradateur, hacheur, onduleur).
- **Adaptateur** : change le **rapport effort/flux** à puissance presque constante (réducteur, transformateur, échangeur).
- **Stockeur** : accumule l'énergie pour la restituer plus tard.
- **Énergie massique** (Wh/kg) et **puissance massique** (W/kg).

</div>

## 1. Effort, flux et caractéristiques

Chaque constituant se décrit par ses grandeurs d'entrée et de sortie, effort × flux = puissance : tension et courant, couple et vitesse angulaire, force et vitesse, pression et débit. Dans une documentation, on lit :

- les valeurs **nominales** (point de fonctionnement prévu) ;
- les valeurs **maximales** à ne pas dépasser ;
- le **rendement** ;
- les courbes caractéristiques (couple en fonction de la vitesse d'un moteur, courant-tension d'un panneau).

On utilise des **formulaires** et des **abaques** fournis par les fabricants plutôt que de tout recalculer.

## 2. Conversion et modulation ensemble

Un moteur seul tourne à vitesse fixe. Associé à un **variateur**, il s'adapte à la charge. Un panneau solaire associé à un **onduleur** injecte du 230 V alternatif sur le réseau. La modulation permet aussi de gérer le **sens du transfert** : un variateur réversible renvoie l'énergie du freinage vers la batterie ou le réseau.

## 3. Adapter

- **Réducteur** : divise la vitesse et multiplie le couple, $C_s \approx \dfrac{C_e}{k} \times \eta$ avec $k$ le rapport de transmission.
- **Transformateur** : change le rapport tension/courant en alternatif, $\dfrac{U_2}{U_1} = m$ (rapport de transformation) ; un transformateur parfait conserve la puissance.
- **Échangeur thermique** : transfère la chaleur d'un fluide à un autre sans les mélanger (récupérateur de chaleur d'une ventilation double flux).

## 4. Les stockeurs

| Stockage | Exemples | Points forts |
|---|---|---|
| **Mécanique** | volant d'inertie, barrage de pompage, air comprimé | très grande capacité (barrage) ou puissance rapide (volant) |
| **Chimique** | piles, accumulateurs, hydrogène, carburants | forte énergie massique |
| **Électrostatique** | condensateurs, supercondensateurs | très forte puissance, cycles innombrables |
| **Thermique** | ballon d'eau chaude, matériau à changement de phase, mur Trombe | stockage de chaleur bon marché |

Caractéristiques à comparer : énergie massique, puissance massique, **capacité** maximale, puissance maximale, **état de charge** (en %), **constante de temps** (durée typique de charge ou décharge), **rendement** charge-décharge, nombre de cycles.

**Le diagramme de Ragone** place chaque technologie selon son énergie massique (en abscisse) et sa puissance massique (en ordonnée), sur des échelles logarithmiques. Les supercondensateurs sont en haut à gauche (puissance), les batteries lithium au milieu, les piles à combustible à droite (énergie). On les associe souvent : dans un bus électrique, les supercondensateurs absorbent le freinage, la batterie fournit l'autonomie.

## 5. Transmettre et guider

- **Transmetteurs** : engrenages, réducteurs, **liens flexibles** (courroies, chaînes), **accouplements** qui relient deux arbres en tolérant un petit désalignement.
- **Transformateurs de mouvement** : vis-écrou, pignon-crémaillère, bielle-manivelle, came.
- **Guidage en rotation** : coussinets (frottement de glissement) ou **roulements** (frottement de roulement, meilleur rendement).
- **Guidage en translation** : glissières, rails à billes.
- **Étanchéité** : joints toriques, joints à lèvre, soufflets, contre les poussières et les fluides.

## Exemple guidé

On choisit un stockeur pour une trottinette qui demande 500 Wh d'énergie et 1 000 W en pointe. Batterie lithium : 150 Wh/kg et 600 W/kg. Supercondensateur : 5 Wh/kg et 5 000 W/kg.

1. **Batterie, critère énergie** : $\dfrac{500}{150} \approx 3{,}3$ kg ; puissance disponible $3{,}3 \times 600 \approx 2\,000$ W : suffisant.
2. **Supercondensateur, critère énergie** : $\dfrac{500}{5} = 100$ kg : impossible sur une trottinette.
3. **Conclusion** : la batterie lithium convient, environ 3,3 kg. Le supercondensateur servirait seulement à absorber des pics.

## Les pièges

- Confondre convertisseur (change la nature) et adaptateur (change le rapport effort/flux).
- Juger un stockeur sur la seule énergie massique.
- Oublier le rendement d'un réducteur : le couple de sortie est un peu plus faible que le calcul idéal.
- Dépasser les valeurs maximales d'une documentation.
