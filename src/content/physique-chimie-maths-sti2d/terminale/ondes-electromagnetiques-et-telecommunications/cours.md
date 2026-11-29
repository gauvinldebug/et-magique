---
titre: "Comment transmettre beaucoup d'informations par les ondes en même temps ?"
court: "Ondes électromagnétiques et télécommunications"
description: "Physique-chimie et mathématiques terminale STI2D, ondes et signaux : domaines de fréquences des télécommunications (radio, TNT, téléphonie mobile, Wi-Fi, Bluetooth, satellite, infrarouge, fibre optique), relation λ = c/f, transposition en fréquence et modulation, partage d'un même milieu, dimension des antennes, transmission par infrarouge, onde radio et fibre optique, courant porteur en ligne. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 13
publie: 2026-11-28T18:13:00
video:
  youtube: ""
piege: "**Une antenne est d'autant plus petite que la fréquence est élevée.** Sa taille est de l'ordre d'une fraction de la longueur d'onde (souvent un quart ou une demi). C'est pour cela qu'un téléphone (fréquences de l'ordre du GHz) a une antenne de quelques centimètres, alors qu'une antenne de radio grandes ondes mesure des centaines de mètres."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/ondes-electromagnetiques-et-telecommunications-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/ondes-electromagnetiques-et-telecommunications-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/ondes-electromagnetiques-et-telecommunications-exercices.pdf
suivant: integrales-et-aires
---

## Ce que tu vas comprendre

Ton téléphone échange en même temps avec l'antenne-relais, la box Wi-Fi, des écouteurs Bluetooth et un satellite GPS, sans que les messages se mélangent. Ce chapitre situe les **fréquences** utilisées en télécommunications, explique la **transposition en fréquence** qui permet de partager l'espace, relie la fréquence à la **taille des antennes**, et compare la radio, l'infrarouge et la **fibre optique**.

## L'idée : les voies d'une autoroute

L'air est une autoroute partagée par toutes les communications. Pour éviter les accidents, chaque service reçoit sa propre **voie** : une bande de fréquences. On « charge » le message sur un véhicule (l'onde porteuse) qui roule sur la bonne voie. À l'arrivée, le récepteur ne regarde que sa voie et décharge le message.

## Les mots du sujet

<div class="encadre">

- **Onde porteuse** : onde de haute fréquence qui transporte l'information.
- **Modulation** : modification d'une caractéristique de la porteuse (amplitude, fréquence, phase) au rythme du message.
- **Transposition en fréquence** : déplacement du spectre du message autour de la fréquence de la porteuse.
- **Bande de fréquences** : intervalle de fréquences attribué à un service.
- **Antenne** : conducteur qui émet ou capte une onde électromagnétique.

</div>

## 1. Les fréquences des télécommunications

Avec $\lambda = \dfrac{c}{f}$ et $c = 3{,}00 \times 10^8$ m/s :

| Service | Fréquence | Longueur d'onde |
|---|---|---|
| Radio FM | ≈ 100 MHz | ≈ 3 m |
| TNT | 470 à 700 MHz | ≈ 0,5 m |
| Téléphonie mobile 4G/5G | 0,7 à 3,5 GHz | 10 à 40 cm |
| Wi-Fi, Bluetooth | 2,4 et 5 GHz | 12 cm et 6 cm |
| Satellite | 10 à 30 GHz | 1 à 3 cm |
| Infrarouge (télécommande, fibre) | ≈ 200 à 350 THz | ≈ 1 µm |

Plus la fréquence est élevée, plus on peut transmettre de données par seconde, mais moins l'onde traverse les obstacles.

## 2. Transposition en fréquence

Un message sonore occupe environ 0 à 20 kHz. Si tous les émetteurs l'envoyaient tel quel, ils se brouilleraient. La **modulation** déplace le spectre du message autour de la fréquence porteuse $f_p$ : il occupe alors une bande étroite autour de $f_p$. Chaque émetteur ayant sa propre porteuse, plusieurs informations différentes coexistent dans le **même milieu**. Le récepteur filtre la bande voulue puis **démodule** pour retrouver le message.

Le **courant porteur en ligne** utilise le même principe sur les fils électriques de la maison : des données à haute fréquence voyagent avec le courant à 50 Hz sans le perturber.

## 3. La taille des antennes

Une antenne fonctionne bien quand sa longueur est de l'ordre d'une fraction de la longueur d'onde, typiquement $\dfrac{\lambda}{4}$ ou $\dfrac{\lambda}{2}$. Une antenne quart d'onde pour le Wi-Fi à 2,4 GHz mesure environ 3 cm ; pour la radio FM, 75 cm. C'est aussi une raison de la modulation : transmettre directement un son à 1 kHz demanderait une antenne de 75 km.

## 4. Trois supports de transmission

- **Ondes radio** : pas de fil, grande portée, mais milieu partagé et atténuation par les murs.
- **Infrarouge** : télécommandes, capteurs ; nécessite une vue directe, courte portée.
- **Fibre optique** : la lumière infrarouge est guidée dans un fil de verre ; débit énorme, très faibles pertes, insensible aux perturbations électromagnétiques. Un émetteur (DEL ou laser) convertit le signal électrique en lumière, un récepteur (photodiode) fait l'inverse.

## Exemple guidé

Un réseau 5G utilise une porteuse à 3,5 GHz. Quelle est la longueur d'onde et la taille d'une antenne quart d'onde ?

1. **Longueur d'onde** : $\lambda = \dfrac{3{,}00 \times 10^8}{3{,}5 \times 10^9} \approx 0{,}086$ m, soit 8,6 cm.
2. **Antenne** : $\dfrac{\lambda}{4} \approx 2{,}1$ cm, de quoi l'intégrer dans un téléphone.

## Les pièges

- Oublier de convertir MHz et GHz en Hz.
- Croire que l'information voyage à la fréquence du message : elle voyage sur la porteuse.
- Penser que la fibre transmet de l'électricité : elle transmet de la lumière.
