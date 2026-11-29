---
titre: "Musique et numérique : créer, enregistrer, transformer"
court: "Musique et numérique"
description: "Culture et sciences de la musique, première S2TMD : musique et numérique, son analogique et son numérique, échantillonnage, fréquence d'échantillonnage, 44,1 kHz, quantification, bits, formats WAV, FLAC, MP3, compression avec perte, norme MIDI (1983), MAO, station audionumérique, séquenceur, piste, boucle, échantillonneur, synthèse, effets, égaliseur, compression, réverbération, Auto-Tune, éditeur de partition, musique concrète de Pierre Schaeffer, GRM, IRCAM, temps réel, Max, streaming. Exercices corrigés. Culture et sciences de la musique, première S2TMD."
ordre: 13
publie: 2026-11-28T23:13:00
video:
  youtube: ""
piege: "**Un fichier MIDI ne contient pas de son.** Il contient des instructions (quelle note, quand, avec quelle force, sur quel instrument). C'est l'instrument ou le logiciel qui fabrique le son. Le même fichier MIDI peut donc sonner piano, orgue ou flûte."
pdf:
  cours: /pdf/culture-sciences-musique/premiere/musique-et-numerique-cours.pdf
  fiche: /pdf/culture-sciences-musique/premiere/musique-et-numerique-fiche.pdf
  exercices: /pdf/culture-sciences-musique/premiere/musique-et-numerique-exercices.pdf
suivant: critique-d-enregistrement
---

## Ce que tu vas comprendre

Aujourd'hui presque toute la musique passe par un ordinateur, même quand elle est jouée sur des instruments acoustiques. Ce chapitre explique comment un son devient des nombres, ce que sont le **MIDI**, la **MAO** et les principaux **effets**, et comment les studios de recherche ont fait du numérique un outil de création.

## L'idée : transformer le son en nombres

Un son analogique est une variation continue (de pression de l'air, puis de tension électrique dans un micro). Le numérique **mesure** cette variation à intervalles réguliers et note chaque mesure par un nombre. Une fois en nombres, le son peut être copié sans perte, coupé, collé, transformé à l'infini.

## Les mots du sujet

<div class="encadre">

- **Échantillonnage** : mesure du signal à intervalles réguliers.
- **Fréquence d'échantillonnage** : nombre de mesures par seconde, en hertz (44 100 Hz pour le CD).
- **Quantification** : précision de chaque mesure, en bits (16 bits pour le CD).
- **MIDI** : norme de communication entre instruments et ordinateurs (1983) qui transmet des événements, pas du son.
- **MAO** : musique assistée par ordinateur.
- **Station audionumérique** (DAW en anglais) : logiciel d'enregistrement, d'édition et de mixage multipiste.
- **Échantillonneur** (sampler) : appareil qui rejoue des sons enregistrés.
- **Temps réel** : traitement du son pendant que le musicien joue.

</div>

## 1. Du son analogique au son numérique

La chaîne est toujours la même : **micro** → **convertisseur analogique-numérique** → stockage et traitement → **convertisseur numérique-analogique** → **haut-parleur**.

- Pour bien reproduire une fréquence, il faut l'échantillonner au moins **deux fois plus vite** (théorème de Nyquist-Shannon). L'oreille entendant jusqu'à 20 000 Hz, le CD utilise **44 100 Hz**.
- Plus le nombre de **bits** est grand, plus la mesure est fine : 16 bits offrent 65 536 valeurs possibles ; les studios travaillent souvent en 24 bits.

Les fichiers se distinguent par leur compression :

| Format | Type | Usage |
|---|---|---|
| **WAV**, AIFF | non compressé | studio, qualité maximale, fichiers lourds |
| **FLAC** | compressé **sans perte** | archivage, écoute haute qualité |
| **MP3**, AAC | compressé **avec perte** | écoute courante, streaming ; supprime ce que l'oreille perçoit mal |

## 2. Le MIDI

La norme **MIDI** (1983) permet à des claviers, des boîtes à rythmes et des ordinateurs de marques différentes de communiquer. Un message MIDI dit : note jouée, **vélocité** (force de la frappe), durée, numéro d'instrument, mouvements de pédale. On peut donc corriger une fausse note ou changer de timbre après coup, ce qui est impossible avec un enregistrement audio.

## 3. Composer et produire avec la MAO

Une **station audionumérique** (Logic, Ableton Live, Pro Tools, ou le logiciel gratuit Audacity) organise le travail en **pistes** sur une ligne de temps. On y trouve :

- le **séquenceur**, qui enregistre et rejoue les données MIDI ;
- des **instruments virtuels** : synthétiseurs et échantillonneurs ;
- les **boucles** (loops) : courts motifs répétés, base de nombreuses musiques actuelles ;
- les **effets**.

Les **éditeurs de partition** (MuseScore, gratuit, ou Sibelius) produisent une partition propre et la font entendre.

## 4. Les effets principaux

| Effet | Ce qu'il fait |
|---|---|
| **Égaliseur** (EQ) | renforce ou atténue certaines bandes de fréquences |
| **Compresseur** | réduit les écarts entre sons faibles et forts |
| **Réverbération** | simule l'espace d'une salle |
| **Délai** (delay) | répète le son comme un écho |
| **Correction de hauteur** (Auto-Tune) | ajuste la justesse de la voix ; utilisée à l'extrême comme effet depuis *Believe* de Cher (1998) |

## 5. Le numérique comme outil de création

- **Musique concrète** : en **1948**, **Pierre Schaeffer** compose l'*Étude aux chemins de fer* à partir de bruits enregistrés, transformés et assemblés. Il fonde ce qui deviendra le **GRM** (Groupe de recherches musicales). On compose directement avec des sons, sans partition.
- **Musique électronique** : au même moment, le studio de Cologne (Stockhausen) fabrique des sons avec des générateurs.
- **IRCAM** : fondé à Paris par **Pierre Boulez**, ouvert en **1977**, il associe compositeurs et chercheurs. On y développe le logiciel **Max**, qui permet de transformer le son d'un instrumentiste **en temps réel** pendant le concert.

## 6. Ce que le numérique change

Enregistrer coûtait cher et demandait un studio ; aujourd'hui un ordinateur suffit (**home studio**). La diffusion passe par le **streaming**, la musique se partage instantanément et les frontières entre compositeur, interprète, producteur et ingénieur du son s'effacent. La question des droits d'auteur et de la rémunération des artistes devient centrale.

## Exemple guidé

Un élève enregistre une mélodie au clavier MIDI, puis un chant au micro.

1. **Clavier** : il produit des données MIDI. Il peut changer le timbre (piano → cordes) et corriger une note sans rejouer.
2. **Chant** : c'est de l'audio, échantillonné par exemple à 44 100 Hz en 24 bits. Une fausse note ne se corrige qu'avec un traitement (correction de hauteur).
3. **Mixage** : égaliseur pour clarifier la voix, compresseur pour égaliser son niveau, réverbération pour la placer dans un espace.
4. **Export** : WAV pour le mastering, MP3 pour le partager.

## Les pièges

- Croire qu'un fichier MIDI contient un enregistrement sonore.
- Confondre compression de fichier (MP3) et compresseur audio (effet de dynamique).
- Penser que la musique concrète est née avec l'ordinateur : Schaeffer travaillait en 1948 sur disques.
- Oublier que le MP3 supprime de l'information : il est dit « avec perte ».
