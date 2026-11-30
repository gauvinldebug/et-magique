---
titre: "Chaîne de puissance et chaîne d'information"
court: "Les deux chaînes"
description: "La structure d'un système automatisé en SI première : chaîne d'information (acquérir, traiter, communiquer) et chaîne de puissance (alimenter, distribuer, convertir, transmettre), capteurs, microcontrôleur, préactionneur, actionneur, avec l'image du cerveau et des muscles. Exercices corrigés. Sciences de l'ingénieur première."
ordre: 2
publie: 2026-11-28T05:02:00
video:
  youtube: ""
piege: "**Le préactionneur ne crée pas d'énergie.** Il distribue l'énergie de l'alimentation à l'actionneur sur ordre de la chaîne d'information. C'est l'actionneur qui convertit l'énergie."
pdf:
  cours: /pdf/si/premiere/chaines-puissance-information-cours.pdf
  fiche: /pdf/si/premiere/chaines-puissance-information-fiche.pdf
  exercices: /pdf/si/premiere/chaines-puissance-information-exercices.pdf
suivant: energie-puissance-rendement
---

## Le problème

Un portail automatique détecte une voiture, décide de s'ouvrir, puis pousse ses vantaux. Deux choses différentes circulent : de l'**information** (il y a une voiture, il faut ouvrir) et de l'**énergie** (celle qui fait bouger le portail). Comment l'ingénieur décrit-il ces deux flux ?

## L'idée : le cerveau et les muscles

La **chaîne d'information** est le **cerveau** avec ses sens : elle perçoit, décide, transmet des ordres. La **chaîne de puissance** est le **muscle** : elle reçoit l'ordre et fournit l'effort. Les deux communiquent par les ordres envoyés au préactionneur.

## Les mots du sujet

<div class="encadre">

- **Capteur** : transforme une grandeur physique en signal (température, position, présence).
- **Microcontrôleur** : traite les informations selon un programme.
- **Préactionneur** : distribue l'énergie (relais, variateur, carte de commande moteur).
- **Actionneur** : convertit l'énergie en action (moteur, vérin, lampe).
- **Transmetteur** : adapte le mouvement (réducteur, poulies, engrenages, vis-écrou).

</div>

## 1. La chaîne d'information

<div class="etape o">

- **Acquérir** : les capteurs mesurent (bouton, capteur de fin de course, détecteur infrarouge).
- **Traiter** : le microcontrôleur applique le programme.
- **Communiquer** : il envoie des ordres au préactionneur et des informations à l'utilisateur (voyant, écran, application).

</div>

## 2. La chaîne de puissance

| Fonction | Composant typique |
|---|---|
| Alimenter | batterie, secteur |
| Distribuer | relais, variateur |
| Convertir | moteur électrique |
| Transmettre | réducteur, poulies |

L'énergie change de forme : électrique dans la batterie, mécanique de rotation à la sortie du moteur, mécanique de translation au bout d'une vis ou d'une crémaillère.

## 3. Lire une chaîne

Pour chaque flèche, on se demande ce qui circule : une information (signal faible, logique ou analogique) ou une énergie (puissance). On précise la **nature** de l'énergie et ses grandeurs : tension et courant pour l'électrique, couple et vitesse de rotation pour la rotation, force et vitesse pour la translation.

## 4. Choisir un capteur

Les capteurs se classent selon le signal qu'ils fournissent :

- **logique** (tout ou rien) : deux états seulement. Un bouton-poussoir, un capteur de fin de course, un détecteur de présence infrarouge, un interrupteur à lame souple (ILS) déclenché par un aimant ;
- **analogique** : une tension qui varie de façon continue avec la grandeur mesurée. Une thermistance, un potentiomètre qui mesure une position angulaire, une photorésistance ;
- **numérique** : le capteur envoie directement une valeur codée par une liaison (I2C, série). Un capteur de température et d'humidité intégré, un accéléromètre de téléphone.

Pour choisir, on se demande : quelle grandeur ? quelle plage de mesure ? quelle précision ? quel type d'entrée offre le microcontrôleur ? Pour savoir si une porte est fermée, un capteur logique suffit. Pour connaître la position exacte d'un vantail, il faut un capteur analogique ou un codeur.

## 5. Les actionneurs courants

| Actionneur | Énergie reçue | Action produite |
|---|---|---|
| Moteur à courant continu | électrique | rotation, vitesse réglable par la tension |
| Moteur pas à pas | électrique (impulsions) | rotation par petits angles précis |
| Servomoteur | électrique + consigne | position angulaire asservie |
| Vérin pneumatique | air comprimé | translation rapide |
| Vérin hydraulique | huile sous pression | translation avec de très grands efforts |
| Résistance chauffante | électrique | chaleur |

Le choix dépend de l'effort, de la vitesse, de la précision et de l'énergie disponible. Une imprimante 3D utilise des moteurs pas à pas pour la précision ; une pelleteuse, des vérins hydrauliques pour la force.

## Exemple guidé

Décrire un store banne motorisé avec capteur de vent.

1. **Acquérir** : anémomètre (vitesse du vent), télécommande.
2. **Traiter** : carte de commande, qui décide de replier le store si le vent dépasse un seuil.
3. **Distribuer** : relais qui alimente le moteur dans un sens ou dans l'autre.
4. **Convertir** : moteur électrique tubulaire.
5. **Transmettre** : réducteur intégré, puis bras articulés.

## Les pièges

- Placer le capteur dans la chaîne de puissance.
- Dire que le préactionneur convertit l'énergie.
- Oublier le transmetteur entre le moteur et la charge.
- Ne pas préciser la nature de l'énergie à chaque étape.
