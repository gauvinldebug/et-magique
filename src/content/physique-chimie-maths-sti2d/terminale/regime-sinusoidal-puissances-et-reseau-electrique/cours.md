---
titre: "Comment l'électricité arrive-t-elle jusqu'à la prise, et en sécurité ?"
court: "Régime sinusoïdal, puissances et réseau"
description: "Physique-chimie et mathématiques terminale STI2D, énergie électrique : régime sinusoïdal, puissance instantanée, puissance active comme puissance moyenne, puissance apparente S = U × I, facteur de puissance k = P/S, mesure au wattmètre, transport et distribution, réseau haute et basse tension, transformateur et rapport de transformation, pertes en ligne, dangers du courant, disjoncteur différentiel, fusible et disjoncteur. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 2
publie: 2026-11-28T18:02:00
video:
  youtube: ""
piege: "**La puissance active n'est pas U × I en alternatif.** Le produit des valeurs efficaces donne la puissance apparente S, en voltampères. La puissance réellement consommée, P en watts, vaut k × S, avec k inférieur ou égal à 1 dès que courant et tension sont décalés, comme dans un moteur."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/regime-sinusoidal-puissances-et-reseau-electrique-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/regime-sinusoidal-puissances-et-reseau-electrique-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/regime-sinusoidal-puissances-et-reseau-electrique-exercices.pdf
suivant: flux-et-resistance-thermiques
---

## Ce que tu vas comprendre

Le réseau électrique fournit une tension **sinusoïdale** de 230 V et 50 Hz. Pour dimensionner une installation ou comprendre une facture, il faut distinguer plusieurs **puissances**. Ce chapitre définit la puissance **active**, la puissance **apparente** et le **facteur de puissance**, décrit l'organisation du **réseau** et le rôle du **transformateur**, et présente les protections des personnes et des matériels.

## L'idée : la chope de bière

Une chope de bière contient du liquide et de la mousse. Tu paies la chope entière (la puissance apparente : c'est elle qui fixe la taille du verre, donc des câbles), mais seule la bière te désaltère (la puissance active : c'est elle qui produit chaleur ou mouvement). Le facteur de puissance, c'est la part de bière dans la chope.

## Les mots du sujet

<div class="encadre">

- **Régime sinusoïdal** : $u(t) = U\sqrt{2}\cos(\omega t)$ et $i(t) = I\sqrt{2}\cos(\omega t - \varphi)$, $U$ et $I$ valeurs efficaces, $\varphi$ déphasage.
- **Puissance active** $P$ en watts (W) : puissance **moyenne** réellement consommée.
- **Puissance apparente** $S = U \times I$ en voltampères (VA) : grandeur de **dimensionnement**.
- **Facteur de puissance** $k = \dfrac{P}{S}$, compris entre 0 et 1.
- **Transformateur** : appareil qui modifie la valeur efficace d'une tension alternative.

</div>

## 1. Les puissances en régime sinusoïdal

La puissance instantanée $p(t) = u(t) \times i(t)$ oscille au cours du temps. Sa **valeur moyenne** sur une période est la puissance active $P$. On peut la calculer avec un tableur à partir des chronogrammes de $u$ et $i$ : on calcule $p$ à chaque instant puis la moyenne.

$$
S = U \times I \qquad P = k \times S \qquad k = \frac{P}{S} \leq 1
$$

En régime sinusoïdal, $k = \cos\varphi$. Pour un **radiateur** (résistance pure), courant et tension sont en phase : $k = 1$ et $P = S$. Pour un **moteur** ou une installation avec bobines, ils sont décalés : $k < 1$.

**Mesures** : un **wattmètre** mesure $P$ ; un voltmètre et un ampèremètre donnent $U$ et $I$, donc $S$.

## 2. Transport et distribution

Organisation simplifiée du réseau : **centrale** (environ 20 kV) → **transformateur élévateur** → **lignes à très haute tension** (225 à 400 kV) → **postes** et transformateurs abaisseurs → **moyenne tension** (20 kV) → **basse tension** (230 V monophasé, 400 V triphasé) chez l'usager.

Pourquoi élever la tension : pour une même puissance, l'intensité est plus faible, donc les pertes par effet Joule $R I^2$ dans les lignes aussi. De même, un **facteur de puissance faible** oblige à faire circuler une intensité plus forte pour la même puissance active : plus de pertes. Les gros consommateurs sont pénalisés s'ils ont un mauvais $k$.

## 3. Le transformateur

Il est formé de deux bobines enroulées sur un noyau de fer : le **primaire** ($N_1$ spires) et le **secondaire** ($N_2$ spires). Le **rapport de transformation** :

$$
m = \frac{U_2}{U_1} = \frac{N_2}{N_1}
$$

$m > 1$ : élévateur ; $m < 1$ : abaisseur. Rôles : élever ou abaisser la tension, et assurer l'**isolation galvanique** (pas de contact électrique direct entre primaire et secondaire, ce qui protège l'utilisateur). Son rendement $\eta = \dfrac{P_2}{P_1}$ dépasse souvent 95 %. Il ne fonctionne **qu'en alternatif**.

## 4. Protections

**Personnes** : le danger dépend de l'intensité qui traverse le corps et de la durée. Vers 10 mA, on ne peut plus lâcher ; vers 30 mA, risque d'arrêt respiratoire ; au-delà de 50 à 100 mA, fibrillation cardiaque. Protections : **isolation** des appareils, **très basse tension** (moins de 50 V) dans les lieux humides, **prise de terre** et **disjoncteur différentiel 30 mA**, qui coupe le courant s'il détecte une fuite.

**Matériels** : en cas de surintensité (court-circuit, surcharge), le **fusible** fond ou le **disjoncteur** déclenche, pour éviter l'échauffement des câbles et l'incendie.

## Exemple guidé

Un atelier alimenté sous 230 V consomme un courant de 40 A avec une puissance active de 7,4 kW.

1. **Puissance apparente** : $S = 230 \times 40 = 9\,200$ VA.
2. **Facteur de puissance** : $k = \dfrac{7\,400}{9\,200} \approx 0{,}80$.
3. **Si $k$ passait à 1** : $I = \dfrac{7\,400}{230} \approx 32$ A ; les pertes en ligne, proportionnelles à $I^2$, baisseraient d'environ 36 %.

## Les pièges

- Écrire $P = U \times I$ pour un moteur en alternatif.
- Confondre VA et W.
- Croire qu'un transformateur fonctionne en continu.
