---
titre: "Comment calculer l'énergie qu'un dipôle reçoit ou fournit ?"
court: "Puissance électrique, loi d'Ohm, effet Joule"
description: "Physique-chimie et mathématiques première STI2D, énergie électrique : puissance instantanée et puissance moyenne, énergie électrique sur une durée, comportement énergétique d'un dipôle, résistor et loi d'Ohm, effet Joule, domaine de validité d'un modèle, ligne électrique et pertes en ligne. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 4
publie: 2026-11-28T18:04:00
video:
  youtube: ""
piege: "**La loi d'Ohm U = R × I ne vaut que pour un résistor, et dans son domaine de validité.** Une lampe à filament, une diode ou un moteur ne la suivent pas. Même un résistor s'en écarte s'il chauffe trop. Avant de l'appliquer, on vérifie que la caractéristique est une droite passant par l'origine."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/puissance-electrique-loi-d-ohm-et-effet-joule-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/puissance-electrique-loi-d-ohm-et-effet-joule-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/puissance-electrique-loi-d-ohm-et-effet-joule-exercices.pdf
suivant: energie-interne-et-transferts-thermiques
---

## Ce que tu vas comprendre

Un chargeur, un radiateur, un câble de recharge de voiture : tous transfèrent de l'énergie électrique, et une partie se perd toujours en chaleur. Ce chapitre calcule la **puissance** et l'**énergie** électriques, présente le **résistor** et sa **loi d'Ohm**, explique l'**effet Joule**, et montre pourquoi on transporte l'électricité sous **haute tension**.

## L'idée : le frottement dans le tuyau

Quand l'eau circule dans un tuyau étroit, elle frotte contre les parois et chauffe un peu. Pour un fil électrique, c'est pareil : les charges en mouvement « frottent » sur la matière, et de l'énergie électrique devient de la chaleur. C'est utile dans un radiateur ou une bouilloire, gênant dans un câble ou un processeur.

## Les mots du sujet

<div class="encadre">

- **Puissance instantanée** $p(t) = u(t) \times i(t)$ en watts.
- **Puissance moyenne** $P$ : moyenne de $p(t)$ sur une période. En continu, $P = U \times I$.
- **Résistor** : dipôle caractérisé par sa **résistance** $R$ en ohms ($\Omega$).
- **Caractéristique** d'un dipôle : courbe $u$ en fonction de $i$ (ou l'inverse).
- **Effet Joule** : conversion d'énergie électrique en énergie thermique dans un conducteur.

</div>

## 1. Puissance et énergie électriques

$$
p(t) = u(t) \times i(t) \qquad E = P \times \Delta t
$$

En régime continu, $u$ et $i$ sont constantes : $P = U \times I$. Pour des signaux variables, on calcule $p(t)$ à chaque instant puis sa moyenne : quand les chronogrammes sont faits de segments de droite, on lit la puissance par morceaux et on fait la moyenne pondérée par les durées.

**Comportement** : en convention récepteur, $P > 0$ le dipôle reçoit de l'énergie (moteur, lampe, batterie en charge) ; $P < 0$ il en fournit (générateur, batterie qui se décharge).

## 2. Le résistor et la loi d'Ohm

Pour un résistor, en convention récepteur, la tension est proportionnelle à l'intensité :

$$
u = R \times i
$$

La caractéristique est une **droite passant par l'origine**, de coefficient directeur $R$. C'est un **modèle** : on vérifie sa validité par une série de mesures. Si le résistor chauffe beaucoup, $R$ change et les points s'écartent de la droite : on sort du **domaine de validité**.

Chaque résistor a une **puissance maximale** admissible $P_{max}$. Comme $P = U I = R I^2 = \dfrac{U^2}{R}$, les points de fonctionnement autorisés sont sous l'**hyperbole de dissipation** $U \times I = P_{max}$.

## 3. L'effet Joule

Un résistor parcouru par un courant d'intensité efficace $I$ reçoit la puissance :

$$
P_J = R \times I^2
$$

entièrement convertie en chaleur. C'est le principe des radiateurs électriques, grille-pain, fusibles. C'est aussi une **perte** dans les câbles, les moteurs et les composants électroniques, qu'il faut refroidir.

## 4. Pourquoi transporter en haute tension

Une ligne de résistance $R_L$ doit transporter une puissance $P = U \times I$. Les pertes valent $R_L I^2$. Pour une même puissance, **multiplier la tension par 10 divise l'intensité par 10 et les pertes par 100**. D'où les lignes à 400 000 V entre les centrales et les villes, puis des **transformateurs** qui abaissent la tension jusqu'à 230 V.

## Exemple guidé

Une rallonge de résistance totale 0,4 Ω alimente un radiateur de 2 300 W sous 230 V pendant 5 heures.

1. **Intensité** : $I = \dfrac{2\,300}{230} = 10$ A.
2. **Pertes dans la rallonge** : $P_J = 0{,}4 \times 10^2 = 40$ W.
3. **Énergie perdue** en 5 h : $40 \times 5 = 200$ Wh, soit $0{,}2$ kWh, qui chauffent le câble : il ne faut jamais enrouler une rallonge très chargée.

## Deuxième exemple guidé, commenté

**a) Ne pas griller un résistor.** Un résistor de 100 Ω supporte au plus 0,25 W. Quelle intensité et quelle tension maximales peut-on lui appliquer ?

De $P = RI^2$ : $I_{max} = \sqrt{\dfrac{0{,}25}{100}} = 0{,}05$ A, soit 50 mA. Puis $U_{max} = R \times I_{max} = 100 \times 0{,}05 = 5$ V. *Vérification* : $U \times I = 5 \times 0{,}05 = 0{,}25$ W.

*Commentaire* : sous 12 V, ce résistor recevrait $\dfrac{12^2}{100} = 1{,}44$ W, presque six fois trop. Il chaufferait jusqu'à se détériorer. Lire la puissance admissible fait partie du choix d'un composant, au même titre que sa résistance.

**b) Le transport en haute tension, chiffré.** On transporte 1 MW sur une ligne de résistance 5 Ω.

- **Sous 20 000 V** : $I = \dfrac{10^6}{20\,000} = 50$ A ; pertes $5 \times 50^2 = 12\,500$ W, soit 1,25 % de la puissance.
- **Sous 400 000 V** : $I = 2{,}5$ A ; pertes $5 \times 2{,}5^2 \approx 31$ W.

*Commentaire* : la tension est multipliée par 20, les pertes sont divisées par $20^2 = 400$. Le carré dans $RI^2$ explique tout : c'est l'intensité qui chauffe les câbles, et à puissance égale, une tension élevée permet une intensité faible.

## Les pièges

- Appliquer $u = Ri$ à une diode ou une lampe.
- Écrire $P_J = R \times I$ en oubliant le carré.
- Croire qu'augmenter la tension augmente les pertes en ligne : c'est l'inverse, à puissance égale.
