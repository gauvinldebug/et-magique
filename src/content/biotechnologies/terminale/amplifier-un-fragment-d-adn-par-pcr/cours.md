---
titre: "Copier un gène un milliard de fois"
court: "PCR"
description: "Biochimie-biologie-biotechnologies, terminale STL : PCR analytique et préparative, gène d'intérêt, séquence cible, amorces et spécificité, rôle de chaque composant du réactif en lien avec la réplication, cycle de PCR (dénaturation, hybridation, élongation), ADN polymérase thermostable, amplification exponentielle, nombre théorique d'amplicons, marche en avant, points critiques, contrôle par électrophorèse avec marqueur de taille et témoins. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 36
publie: 2026-11-28T21:36:00
video:
  youtube: ""
piege: "**Ce sont les amorces qui décident de ce qui est amplifié, pas l'ADN polymérase.** La polymérase copie n'importe quel ADN à partir d'une amorce fixée. Si les amorces s'hybrident ailleurs que sur la cible (température d'hybridation trop basse), on amplifie aussi d'autres fragments et on voit plusieurs bandes. La spécificité d'une PCR vient de la séquence des amorces et de la température d'hybridation."
pdf:
  cours: /pdf/biotechnologies/terminale/amplifier-un-fragment-d-adn-par-pcr-cours.pdf
  fiche: /pdf/biotechnologies/terminale/amplifier-un-fragment-d-adn-par-pcr-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/amplifier-un-fragment-d-adn-par-pcr-exercices.pdf
suivant: enzymes-de-restriction-et-clonage-d-un-gene
---

## Ce que tu vas comprendre

La **PCR** (polymerase chain reaction, amplification en chaîne par polymérase) permet de fabriquer des milliards de copies d'un fragment d'ADN précis à partir de quelques molécules. Elle sert à diagnostiquer une infection, identifier une espèce, analyser une empreinte génétique ou préparer un gène à cloner. Ce chapitre explique son principe à partir de ce que tu sais de la réplication, le déroulement d'un cycle, le calcul du nombre de copies et le contrôle du résultat.

## L'idée : la photocopieuse qui double

Tu photocopies une page, puis les deux pages, puis les quatre : à chaque tour, le nombre double. Après 30 tours, tu as plus d'un milliard de pages. La PCR fait la même chose avec un morceau d'ADN, et les amorces jouent le rôle des marque-pages qui indiquent quel passage du livre copier.

## Les mots du sujet

<div class="encadre">

- **Séquence cible** : fragment d'ADN que l'on veut amplifier.
- **Amorces** : courts fragments d'ADN simple brin (une vingtaine de nucléotides), complémentaires des deux extrémités de la cible, qui servent de point de départ à la polymérase.
- **Amplicon** : copie du fragment amplifié.
- **Dénaturation** : séparation des deux brins par la chaleur.
- **Hybridation** : fixation des amorces sur les brins par complémentarité.
- **Élongation** : synthèse du brin complémentaire par l'ADN polymérase.
- **Marche en avant** : organisation du travail sans retour en arrière, de la zone pré-PCR vers la zone post-PCR.

</div>

## 1. PCR analytique et PCR préparative

| | PCR analytique | PCR préparative |
|---|---|---|
| But | **savoir si** une séquence est présente (ou combien) | **produire** de l'ADN pour l'utiliser ensuite |
| Exemples | diagnostic du SARS-CoV-2, identification d'une bactérie, recherche d'OGM, test de paternité | obtenir un gène d'intérêt à cloner, préparer de l'ADN à séquencer |
| Résultat | présence ou absence d'une bande de la taille attendue | amplicons purifiés |

## 2. Le rôle de chaque composant

On retrouve tous les acteurs de la réplication :

| Composant | Rôle |
|---|---|
| ADN matrice | contient la séquence cible à copier |
| Deux amorces (sens et antisens) | délimitent la cible et fournissent l'extrémité 3'-OH où la polymérase démarre |
| **ADN polymérase thermostable** (Taq, issue de Thermus aquaticus, bactérie des sources chaudes) | synthétise les brins en 5'→3' ; résiste aux 95 °C de la dénaturation |
| dNTP (dATP, dTTP, dCTP, dGTP) | briques des nouveaux brins |
| Mg²⁺ | cofacteur indispensable de la polymérase |
| Tampon | maintient le pH et la force ionique |
| Eau | complète au volume |

## 3. Un cycle de PCR

Dans un **thermocycleur**, qui change rapidement de température :

1. **Dénaturation** à **94-95 °C** (30 s) : les liaisons hydrogène se rompent, les deux brins se séparent.
2. **Hybridation** à **50-65 °C** (30 s) : les amorces se fixent sur leurs séquences complémentaires. La température est choisie un peu en dessous de la $T_m$ des amorces : trop basse, elles se fixent aussi sur des séquences imparfaitement complémentaires (perte de **spécificité**) ; trop haute, elles ne se fixent pas.
3. **Élongation** à **72 °C** (30 s à 1 min) : température optimale de la Taq, qui allonge chaque amorce.

On répète ce cycle **25 à 35 fois**. Une étape de dénaturation initiale plus longue précède les cycles, et une élongation finale termine les derniers brins.

## 4. Le nombre de copies

À chaque cycle, le nombre de copies de la cible **double** (en théorie) :

$$
N = N_0 \times 2^n
$$

avec $N_0$ le nombre de molécules cibles au départ et $n$ le nombre de cycles. Avec une seule molécule et 30 cycles : $2^{30} \approx 10^9$ copies.

Les amplicons qui ont **exactement** la longueur délimitée par les deux amorces n'apparaissent qu'à partir du troisième cycle, puis deviennent très vite largement majoritaires. En pratique, l'efficacité diminue après de nombreux cycles (réactifs épuisés) : on atteint un plateau.

## 5. Les points critiques

- **Contamination** : la PCR amplifie aussi la moindre trace d'ADN étranger ou d'amplicons d'une PCR précédente. On applique la **marche en avant** (préparation du mix, ajout de l'ADN, amplification, analyse, dans des zones séparées, sans retour), avec des cônes à filtre et des gants.
- **Mix** préparé sur glace, enzyme ajoutée en dernier.
- **Programme** du thermocycleur adapté aux amorces et à la longueur de la cible.
- **Témoins** systématiques.

## 6. Vérifier le résultat par électrophorèse

On dépose les produits de PCR, avec un tampon de **charge**, sur un gel d'agarose, à côté d'un **marqueur de taille**.

| Puits | Résultat attendu | Interprétation |
|---|---|---|
| Marqueur de taille | échelle de bandes connues | sert à lire la taille |
| Témoin positif (ADN contenant la cible) | une bande à la taille attendue | la PCR a fonctionné |
| Témoin négatif (eau) | aucune bande | pas de contamination |
| Échantillon | bande à la taille attendue ou absence | cible présente ou absente |

On prévoit avant l'expérience le **résultat attendu** : une bande de la taille calculée à partir des positions des amorces.

## Exemple guidé

On recherche un gène de résistance de 450 pb. Marqueur : 100 à 1 000 pb. Témoin positif : bande à 450 pb. Témoin négatif : aucune bande. Échantillon A : bande à 450 pb. Échantillon B : aucune bande.

1. **Validation** : témoin positif correct, témoin négatif sans bande : la série est valide.
2. **A** : porte le gène de résistance.
3. **B** : ne le porte pas (ou en quantité inférieure au seuil de détection).

## Les pièges

- Penser que la polymérase choisit la séquence copiée.
- Oublier que la Taq doit être thermostable.
- Interpréter un échantillon positif alors que le témoin négatif présente une bande.
