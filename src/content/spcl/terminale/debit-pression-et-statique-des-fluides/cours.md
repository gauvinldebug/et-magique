---
titre: "Comment connaître le niveau d'une cuve sans l'ouvrir ?"
court: "Débit, pression et statique des fluides"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : débit volumique et débit massique, relation q_m = ρ·q_v, vitesse moyenne d'écoulement q_v = v·S, conservation du débit en écoulement permanent incompressible, pression et force pressante F = p·S, pression atmosphérique, pression absolue et relative, unités (Pa, bar), manomètre et capteur de pression, principe fondamental de la statique des fluides incompressibles p_B − p_A = ρ·g·(z_A − z_B), mesure de la hauteur de liquide dans un réservoir. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 26
publie: 2026-11-28T19:26:00
video:
  youtube: ""
piege: "**Un rétrécissement de tuyau ne réduit pas le débit, il augmente la vitesse.** En écoulement permanent, le même volume d'eau passe chaque seconde dans toutes les sections : si la section est divisée par 4, la vitesse est multipliée par 4. C'est le principe du doigt sur le tuyau d'arrosage."
pdf:
  cours: /pdf/spcl/terminale/debit-pression-et-statique-des-fluides-cours.pdf
  fiche: /pdf/spcl/terminale/debit-pression-et-statique-des-fluides-fiche.pdf
  exercices: /pdf/spcl/terminale/debit-pression-et-statique-des-fluides-exercices.pdf
suivant: theoreme-de-bernoulli-pertes-de-charge-et-pompes
---

## Ce que tu vas comprendre

Dans une usine, une station d'épuration ou un laboratoire, des fluides circulent dans des tuyaux et sont stockés dans des cuves. Pour les piloter, on mesure deux grandeurs : le **débit** et la **pression**. Ce chapitre les définit, établit la **conservation du débit**, relie **force** et **pression**, et énonce le **principe fondamental de la statique des fluides**, qui permet de mesurer la hauteur d'un liquide dans un réservoir avec un simple capteur de pression.

## L'idée : la foule dans un couloir

Une foule qui avance dans un couloir qui se rétrécit accélère au goulet : il passe autant de personnes par minute partout, sinon elles s'entasseraient. Et au fond d'une piscine, on sent ses oreilles appuyées : c'est le poids de l'eau au-dessus de soi, d'autant plus fort qu'on descend.

## Les mots du sujet

<div class="encadre">

- **Débit volumique** $q_v$ (m³/s) : volume de fluide qui traverse une section par seconde.
- **Débit massique** $q_m$ (kg/s) : masse qui traverse une section par seconde ; $q_m = \rho \times q_v$.
- **Pression** $p$ (Pa) : force pressante exercée par unité de surface ; 1 bar = $10^5$ Pa.
- **Pression atmosphérique** : environ $1{,}013 \times 10^5$ Pa au niveau de la mer.
- **Fluide incompressible** : fluide dont la masse volumique reste constante (les liquides, en bonne approximation).

</div>

## 1. Débit et vitesse

Dans une conduite de section $S$, si le fluide avance à la vitesse moyenne $v$, il traverse chaque seconde un volume $v \times S$ :

$$
q_v = v \times S
$$

Pour un tuyau de 2,0 cm de diamètre ($S \approx 3{,}1 \times 10^{-4}$ m²) où l'eau va à 1,0 m/s, $q_v \approx 3{,}1 \times 10^{-4}$ m³/s, soit 0,31 L/s ou 1,1 m³/h.

## 2. La conservation du débit

En **écoulement permanent** d'un fluide incompressible, rien ne s'accumule dans la conduite : le débit est le **même dans toutes les sections** :

$$
v_1 \times S_1 = v_2 \times S_2
$$

Là où la section diminue, la vitesse augmente. Pour une conduite qui se divise en plusieurs branches, le débit entrant est égal à la somme des débits sortants.

## 3. Pression et force pressante

Un fluide exerce sur une paroi de surface $S$ une force perpendiculaire à celle-ci, la **force pressante** :

$$
F = p \times S
$$

On distingue la **pression absolue** (mesurée par rapport au vide) et la **pression relative** (mesurée par rapport à la pression atmosphérique), donnée par la plupart des manomètres. Un pneu « gonflé à 2 bars » a une pression relative de 2 bars, soit environ 3 bars absolus.

On mesure une pression avec un manomètre à aiguille, un tube en U, ou un **capteur de pression** électronique dont la tension de sortie est proportionnelle à la pression.

## 4. Le principe fondamental de la statique des fluides

Dans un fluide incompressible **au repos**, de masse volumique $\rho$, la pression augmente avec la profondeur. Entre deux points A et B d'altitudes $z_A$ et $z_B$ :

$$
p_B - p_A = \rho\,g\,(z_A - z_B)
$$

Si B est plus bas que A, $p_B > p_A$. Dans l'eau, la pression augmente d'environ 1 bar tous les **10 m**. Conséquences :

- tous les points d'un même liquide à la **même altitude** ont la **même pression** (principe des vases communicants) ;
- la pression ne dépend que de la profondeur, pas de la forme du récipient.

## 5. Mesurer le niveau d'une cuve

Un capteur de pression placé au **fond** d'une cuve ouverte mesure la pression relative $p = \rho\,g\,h$, où $h$ est la hauteur de liquide au-dessus du capteur. On en déduit :

$$
h = \frac{p}{\rho\,g}
$$

C'est une méthode courante pour surveiller le remplissage d'une cuve sans ouverture ni flotteur. Il faut connaître la masse volumique du liquide, qui varie avec sa composition et sa température.

## Exemple guidé

Un capteur au fond d'une cuve d'eau ($\rho = 1\,000$ kg/m³) indique une pression relative de 0,245 bar.

1. **En pascals** : $p = 2{,}45 \times 10^4$ Pa.
2. **Hauteur** : $h = 2{,}45 \times 10^4/(1\,000 \times 9{,}81) \approx 2{,}50$ m.
3. **Si la cuve contenait de l'huile** ($\rho = 900$ kg/m³) : la même pression correspondrait à 2,78 m.

## Les pièges

- Confondre débit volumique et vitesse.
- Oublier de convertir les bars en pascals.
- Confondre pression absolue et relative.
- Croire que la pression au fond dépend de la largeur de la cuve.
