---
titre: "Comment un réfrigérateur peut-il refroidir en consommant de l'électricité ?"
court: "Pompes à chaleur et thermodynamique"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : principe de fonctionnement d'une pompe à chaleur et d'une machine frigorifique, fluide frigorigène, évaporateur, compresseur, condenseur, détendeur, transferts d'énergie par travail et par échange thermique, premier principe (conservation de l'énergie) appliqué à une machine thermique, second principe (pas de transfert thermique spontané du froid vers le chaud), compression et détente adiabatiques, coefficient de performance d'une pompe à chaleur et d'un réfrigérateur, bilan énergétique, limites d'utilisation d'une pompe à chaleur. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 25
publie: 2026-11-28T19:25:00
video:
  youtube: ""
piege: "**Un coefficient de performance supérieur à 1 ne viole pas la conservation de l'énergie.** Une pompe à chaleur de COP 4 fournit 4 kJ de chaleur pour 1 kJ électrique, parce qu'elle puise 3 kJ dans l'air extérieur. Elle ne crée pas d'énergie, elle la déplace."
pdf:
  cours: /pdf/spcl/terminale/pompes-a-chaleur-et-principes-de-la-thermodynamique-cours.pdf
  fiche: /pdf/spcl/terminale/pompes-a-chaleur-et-principes-de-la-thermodynamique-fiche.pdf
  exercices: /pdf/spcl/terminale/pompes-a-chaleur-et-principes-de-la-thermodynamique-exercices.pdf
suivant: debit-pression-et-statique-des-fluides
---

## Ce que tu vas comprendre

Un réfrigérateur sort la chaleur de ses aliments pour la rejeter dans la cuisine ; une pompe à chaleur prend la chaleur de l'air extérieur froid pour chauffer une maison. Ces deux machines font passer de l'énergie thermique du **froid vers le chaud**, ce qui ne se produit jamais spontanément. Ce chapitre explique leur fonctionnement, introduit les **deux principes de la thermodynamique** sans formalisme, et définit leur **coefficient de performance**.

## L'idée : la pompe à eau

L'eau ne remonte jamais seule une pente, mais une pompe peut la faire monter si on lui fournit de l'énergie. De même, la chaleur ne passe jamais seule du froid au chaud, mais une pompe à chaleur la fait « remonter » grâce au travail de son compresseur. Plus la pente est forte (écart de température), plus il faut d'énergie.

## Les mots du sujet

<div class="encadre">

- **Fluide frigorigène** : fluide qui circule en boucle dans la machine et change d'état à des températures adaptées.
- **Source froide** : milieu dont on prélève de l'énergie thermique $Q_F$ (intérieur du réfrigérateur, air extérieur en hiver).
- **Source chaude** : milieu auquel on cède de l'énergie thermique $Q_C$ (cuisine, intérieur de la maison).
- **Travail** $W$ : énergie reçue sous forme mécanique, ici par le compresseur alimenté électriquement.
- **Transformation adiabatique** : transformation sans échange thermique avec l'extérieur.

</div>

## 1. Le cycle

Le fluide parcourt en boucle quatre éléments :

1. l'**évaporateur**, en contact avec la source froide : le fluide, à basse pression et très froid, s'**évapore** en prélevant l'énergie $Q_F$ ;
2. le **compresseur** : il comprime la vapeur, qui **s'échauffe** fortement ; il reçoit le travail $W$ ;
3. le **condenseur**, en contact avec la source chaude : la vapeur chaude se **condense** et cède l'énergie $Q_C$ ;
4. le **détendeur** : le liquide est détendu, sa pression et sa température **chutent**, et il retourne à l'évaporateur.

Une pompe à chaleur et un réfrigérateur fonctionnent de la même façon ; seul l'usage change. Pour le réfrigérateur, on s'intéresse à la chaleur **retirée** à l'intérieur ; pour la pompe à chaleur, à la chaleur **fournie** à la maison.

## 2. Compression et détente

Une compression rapide d'un gaz, sans échange thermique (adiabatique), **élève** sa température : c'est pour cela qu'une pompe à vélo chauffe. Une détente adiabatique l'**abaisse** : un aérosol refroidit quand on le vide. C'est ce qui permet au fluide d'être plus chaud que la source chaude au condenseur, et plus froid que la source froide à l'évaporateur.

## 3. Deux modes de transfert d'énergie

Une machine thermique échange de l'énergie de deux façons :

- par **travail** $W$ : énergie mécanique (ou électrique convertie en mécanique) ;
- par **échange thermique** $Q$ : transfert dû à une différence de température.

## 4. Le premier principe

L'énergie se conserve. Sur un cycle complet, le fluide revient dans son état initial : l'énergie qu'il reçoit est égale à celle qu'il cède. Pour une pompe à chaleur ou un réfrigérateur, en valeurs absolues :

$$
Q_C = Q_F + W
$$

La source chaude reçoit à la fois l'énergie prélevée à la source froide et le travail du compresseur. C'est pourquoi l'arrière d'un réfrigérateur chauffe plus que l'intérieur ne refroidit.

## 5. Le second principe

**Un transfert thermique ne se fait jamais spontanément d'un corps froid vers un corps chaud.** Pour le réaliser, il faut fournir un travail. Une machine frigorifique ou une pompe à chaleur ne peut pas fonctionner sans énergie extérieure.

## 6. Le coefficient de performance

On compare l'énergie utile à l'énergie payée (le travail électrique) :

- pompe à chaleur : $\text{COP} = \dfrac{Q_C}{W}$ ;
- réfrigérateur : $\text{COP} = \dfrac{Q_F}{W}$ (on parle aussi d'efficacité frigorifique).

Pour une pompe à chaleur, $\text{COP} = 1 + Q_F/W$ est toujours **supérieur à 1** : c'est tout son intérêt par rapport à un radiateur électrique, dont l'« équivalent COP » vaut 1. Les valeurs réelles vont de 2 à 5.

## 7. Les limites

Le COP **diminue** quand l'écart de température entre les sources **augmente**. Une pompe à chaleur air-eau qui a un COP de 4 par 7 °C extérieur peut descendre à 2 par −10 °C ; en dessous d'une certaine température, il faut un chauffage d'appoint. Les documentations des fabricants donnent le COP selon les températures extérieure et de l'eau de chauffage. Le choix du fluide frigorigène pose aussi des questions environnementales (effet de serre en cas de fuite).

## Exemple guidé

Une pompe à chaleur reçoit 2,5 kW·h d'électricité et fournit 10 kW·h de chaleur à une maison.

1. **COP** : $10/2{,}5 = 4{,}0$.
2. **Énergie prélevée à l'extérieur** : $Q_F = Q_C - W = 7{,}5$ kW·h.
3. **Comparaison** : un radiateur électrique aurait consommé 10 kW·h pour la même chaleur.

## Les pièges

- Croire que le COP supérieur à 1 crée de l'énergie.
- Oublier que le condenseur reçoit aussi le travail du compresseur.
- Confondre le COP d'une pompe à chaleur ($Q_C/W$) et celui d'un réfrigérateur ($Q_F/W$).
- Croire que le COP reste constant quand il fait très froid dehors.
