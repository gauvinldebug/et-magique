---
titre: "Comment l'énergie est-elle amenée jusqu'à l'action ?"
court: "Chaîne de puissance"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : notion de chaîne de puissance, fonctions alimenter, captation, stockage, transport, distribution, conversion, modulation, adaptation et transmission, caractérisation des fonctions, représentation graphique, types d'énergie stockée (chimique, mécanique, électrostatique, thermique), types de conversion (électromécanique, électrothermique, photovoltaïque), modulation électrique (hacheur, onduleur, gradateur), adaptation (transformateur, redresseur). Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Moduler n'est pas convertir.** Un variateur (hacheur, onduleur) dose l'énergie électrique envoyée au moteur, elle reste électrique ; c'est le moteur qui la convertit en énergie mécanique. Dans une chaîne de puissance, on range chaque constituant selon la fonction qu'il remplit, pas selon son nom."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/chaine-de-puissance-conversion-et-stockage-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/chaine-de-puissance-conversion-et-stockage-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/chaine-de-puissance-conversion-et-stockage-exercices.pdf
suivant: liaisons-mecaniques-et-schema-cinematique
---

## Ce que tu vas comprendre

Un portail motorisé, une pompe à chaleur, une trottinette, un ascenseur : dans chacun, l'énergie part d'une source et suit un chemin jusqu'à l'action. Ce chemin est la **chaîne de puissance**. Ce chapitre décrit ses **fonctions** (alimenter, stocker, distribuer, moduler, convertir, adapter, transmettre), les principaux **constituants** qui les réalisent, et la façon de la **représenter**.

## L'idée : la cuisine d'un restaurant

L'énergie suit le chemin des ingrédients dans une cuisine : on les reçoit (captation), on les range au frigo (stockage), on les distribue aux postes (distribution), on dose la quantité (modulation), on les cuit (conversion), on les dresse à la bonne taille (adaptation), et le serveur les porte en salle (transmission). À chaque étape, un peu se perd.

## Les mots du sujet

<div class="encadre">

- **Alimenter / capter** : prélever l'énergie (réseau, panneau solaire, éolienne).
- **Stocker** : garder l'énergie pour plus tard (batterie, réservoir, volant d'inertie).
- **Distribuer** : l'acheminer vers les constituants (câbles, tableau électrique, contacteurs).
- **Moduler** : doser la quantité d'énergie envoyée selon les ordres (variateur, hacheur, onduleur, gradateur).
- **Convertir** : changer la forme de l'énergie (moteur, résistance chauffante, panneau photovoltaïque).
- **Adapter** : modifier les grandeurs sans changer la forme (transformateur, réducteur, redresseur).
- **Transmettre** : amener l'énergie mécanique à l'effecteur (arbre, courroie, engrenages, vis).

</div>

## 1. Représenter une chaîne de puissance

On aligne des **blocs fonctionnels** reliés par des flèches qui portent la **forme d'énergie** et, si possible, les **grandeurs** (tension, intensité, couple, vitesse). La chaîne de puissance reçoit des **ordres** de la chaîne d'information (souvent au niveau de la modulation).

Exemple, un tapis roulant : réseau 230 V → (distribuer) disjoncteur et contacteur → (moduler) variateur de fréquence → (convertir) moteur asynchrone → (adapter) réducteur → (transmettre) rouleau et bande → colis déplacé.

## 2. Stocker l'énergie

| Type | Exemples | Atout |
|---|---|---|
| Chimique | batteries, piles, hydrogène | grande énergie massique |
| Mécanique | volant d'inertie, barrage, air comprimé, ressort | puissance élevée, longue durée de vie |
| Électrostatique | condensateur, supercondensateur | charge et décharge très rapides |
| Thermique | ballon d'eau chaude, matériau à changement de phase | simple, peu coûteux |

On compare l'énergie stockée, la puissance disponible, le nombre de cycles, la masse et le coût.

## 3. Convertir

- **Électromécanique** : moteur (électrique → mécanique) ou génératrice (inverse).
- **Électrothermique** : résistance chauffante (électrique → thermique), pompe à chaleur.
- **Photovoltaïque** : rayonnement → électrique.
- **Électrochimique** : batterie, pile à combustible.
- **Thermomécanique** : moteur thermique, turbine.

Chaque conversion a un **rendement** ; certaines sont **réversibles** (moteur et génératrice, batterie en charge et décharge).

## 4. Moduler et adapter l'énergie électrique

Quatre conversions électriques de base :

- **AC/DC** : **redresseur** (chargeur, alimentation d'ordinateur) ;
- **DC/AC** : **onduleur** (panneaux solaires vers le réseau, variateur de moteur) ;
- **DC/DC** : **hacheur** (régler la vitesse d'un moteur à courant continu, adapter une tension de batterie) ;
- **AC/AC** : **gradateur** (variateur de lumière) ou **transformateur** (changer la tension, sans électronique).

L'électronique de puissance commute très vite des interrupteurs (transistors) : elle dose l'énergie avec peu de pertes, ce que ferait mal une simple résistance.

## 5. Transmettre et adapter la puissance mécanique

Un moteur tourne vite avec un couple modeste ; une roue ou un treuil a besoin d'un couple fort à faible vitesse. Le **réducteur** (engrenages, poulies-courroie) adapte : il divise la vitesse et multiplie le couple, en conservant la puissance aux pertes près. Une **vis-écrou** ou un **pignon-crémaillère** transforme une rotation en translation.

## Exemple guidé

Décris la chaîne de puissance d'une trottinette électrique.

1. **Alimenter et stocker** : batterie lithium 36 V.
2. **Distribuer et moduler** : contrôleur électronique (hacheur ou onduleur selon le moteur), piloté par la gâchette d'accélérateur.
3. **Convertir et transmettre** : moteur intégré à la roue (moteur-roue), qui transmet directement le couple à la roue ; au freinage, le moteur devient génératrice et recharge un peu la batterie.

## Les pièges

- Ranger un variateur dans « convertir ».
- Oublier la fonction stocker dans un système autonome.
- Croire qu'un réducteur augmente la puissance : il augmente le couple et réduit la vitesse.
