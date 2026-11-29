---
titre: "Comment mesurer une longueur d'onde ou une vitesse avec des ondes ?"
court: "Interférences, réseaux et effet Doppler"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : mesure de la taille d'un objet par diffraction, ondes synchrones et cohérentes, superposition et interférences, retard de propagation et différence de marche, interférences constructives et destructives, fentes d'Young et interfrange i = λD/b, réseau, pas, formule des réseaux, spectrophotomètre à réseau, effet Doppler, décalage de fréquence Δf, mesure de vitesse par effet Doppler (radar, échographie Doppler). Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 15
publie: 2026-11-28T19:15:00
video:
  youtube: ""
piege: "**Des interférences ne s'observent qu'avec des ondes synchrones.** Deux lampes ou deux lasers indépendants ne produisent pas de franges. On obtient deux sources synchrones en divisant un même faisceau, avec deux fentes par exemple."
pdf:
  cours: /pdf/spcl/terminale/interferences-reseaux-et-effet-doppler-cours.pdf
  fiche: /pdf/spcl/terminale/interferences-reseaux-et-effet-doppler-fiche.pdf
  exercices: /pdf/spcl/terminale/interferences-reseaux-et-effet-doppler-exercices.pdf
suivant: echographie-et-ondes-ultrasonores
---

## Ce que tu vas comprendre

Quand deux ondes se superposent, elles peuvent se renforcer ou s'annuler : ce sont les **interférences**. Ce phénomène, qui demande peu de matériel, permet de mesurer des longueurs d'onde, des distances microscopiques ou le pas d'un **réseau**. Quand la source ou le récepteur bouge, la fréquence reçue change : c'est l'**effet Doppler**, utilisé pour mesurer des vitesses. Ce chapitre traite ces trois « ondes pour mesurer », en complément de la diffraction.

## L'idée : deux bouchons sur l'eau

Deux bouchons qui montent et descendent en même temps sur une mare créent deux séries de vagues. Là où une crête rencontre une crête, l'eau monte deux fois plus haut ; là où une crête rencontre un creux, l'eau reste calme. On voit des lignes calmes et des lignes agitées : c'est une figure d'interférences.

## Les mots du sujet

<div class="encadre">

- **Ondes synchrones** : ondes de même fréquence, dont le décalage reste constant dans le temps.
- **Retard** $\tau$ : décalage temporel entre les deux ondes en un point, dû à la différence des distances parcourues.
- **Différence de marche** $\delta = d_2 - d_1$ : différence entre les distances parcourues ; $\tau = \delta/v$.
- **Interfrange** $i$ : distance entre deux franges brillantes (ou sombres) consécutives.
- **Réseau** : plaque portant un très grand nombre de fentes parallèles, équidistantes du **pas** $a$.

</div>

## 1. Mesurer une taille par diffraction

On éclaire un fil, une fente ou une ouverture circulaire avec un laser, on mesure la largeur $L$ de la tache centrale sur un écran à la distance $D$. Avec l'expression fournie de l'angle (par exemple $\theta = \lambda/a$ pour une fente ou un fil, $\theta = 1{,}22\,\lambda/a$ pour un trou), et $\tan\theta \approx \theta = L/(2D)$, on calcule la taille $a$. C'est une méthode de contrôle de diamètre de fils fins ou de cheveux.

## 2. Les conditions d'interférences

On superpose en un point deux ondes synchrones. Selon leur retard :

- **interférences constructives** si $\tau = k\,T$, soit $\delta = k\,\lambda$ ($k$ entier) : les ondes arrivent en phase, l'amplitude est maximale ;
- **interférences destructives** si $\tau = (k + \frac{1}{2})\,T$, soit $\delta = (k + \frac{1}{2})\,\lambda$ : opposition de phase, l'amplitude est minimale (nulle si les deux ondes ont la même amplitude).

## 3. Les fentes d'Young

Deux fentes fines séparées de $b$, éclairées par un même laser, se comportent comme deux sources synchrones. Sur un écran à la distance $D$, on observe des **franges** alternativement brillantes et sombres, régulièrement espacées. L'interfrange vaut :

$$
i = \frac{\lambda\,D}{b}
$$

Mesurer $i$ sur plusieurs franges (pour réduire l'incertitude) donne $\lambda$ si l'on connaît $b$, ou $b$ si l'on connaît $\lambda$. Le même montage existe avec des ultrasons et deux émetteurs reliés au même générateur.

## 4. Le réseau

Avec un très grand nombre de fentes, les franges brillantes deviennent **très fines et très lumineuses** : on les repère beaucoup plus précisément qu'avec deux fentes. Pour une lumière monochromatique arrivant perpendiculairement au réseau de pas $a$, les maxima sont dans les directions $\theta_k$ telles que :

$$
\sin\theta_k = \frac{k\,\lambda}{a}
$$

Un réseau « 600 traits/mm » a un pas $a = 1/600$ mm $\approx 1{,}67$ µm. En lumière blanche, chaque longueur d'onde est déviée différemment : on obtient un **spectre**. C'est le cœur du **spectrophotomètre à réseau**, où une fente de sortie sélectionne une étroite bande de longueurs d'onde ; en tournant le réseau, on balaie le spectre.

## 5. L'effet Doppler

Quand une source sonore s'approche, les fronts d'onde se resserrent devant elle : la fréquence reçue est **plus élevée** que la fréquence émise. Quand elle s'éloigne, la fréquence reçue est **plus faible**. C'est le son d'une sirène qui passe.

Pour une source qui se déplace à la vitesse $v_s$ petite devant la célérité $v$ de l'onde, le décalage Doppler vaut approximativement :

$$
\Delta f = f_R - f_E \approx \pm\,f_E \times \frac{v_s}{v}
$$

Dans un **radar** ou une **échographie Doppler**, l'onde fait un aller-retour sur la cible mobile : le décalage est doublé, $\Delta f \approx 2\,f_E\,\dfrac{v_s}{v}$ (expression fournie). En mesurant $\Delta f$, on en déduit la vitesse : vitesse d'une voiture, du sang dans une artère, des vents.

## Exemple guidé

Un laser éclaire des fentes d'Young séparées de $b = 0{,}20$ mm. Sur un écran à 1,50 m, on mesure 10 interfranges sur 4,8 cm.

1. **Interfrange** : $i = 4{,}8/10 = 0{,}48$ cm.
2. **Longueur d'onde** : $\lambda = i\,b/D = 4{,}8 \times 10^{-3} \times 2{,}0 \times 10^{-4}/1{,}50 = 6{,}4 \times 10^{-7}$ m.
3. **Conclusion** : $\lambda \approx 640$ nm, un laser rouge.

## Les pièges

- Croire que deux sources indépendantes peuvent interférer.
- Mesurer un seul interfrange au lieu de plusieurs.
- Oublier le facteur 2 de l'aller-retour en radar.
- Inverser le sens du décalage Doppler : la fréquence augmente quand la source s'approche.
