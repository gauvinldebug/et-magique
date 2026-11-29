---
titre: "Comment être sûr qu'un résultat de dosage est juste ?"
court: "Étalonnage et résultat de mesure"
description: "Biotechnologies, première STL : modèle de mesure, grandeurs d'entrée et de sortie, équation aux grandeurs, équation aux unités et homogénéité, équation aux valeurs numériques, écriture scientifique et arrondi, valeur mesurée et résultat de mesure avec incertitude, étalonnage par étalon unique et par gamme d'étalonnage, étalon de contrôle, exactitude, erreurs systématique, aléatoire et grossière, erreur maximale tolérée, intervalle d'acceptabilité. Exercices corrigés. Biotechnologies, première STL."
ordre: 4
publie: 2026-11-28T21:04:00
video:
  youtube: ""
piege: "**L'étalon de contrôle ne sert pas à calculer le résultat.** L'étalon de dosage (ou la gamme) sert à construire la relation entre le signal et la concentration. L'étalon de contrôle, de concentration connue, est traité comme un échantillon : on vérifie que la méthode retrouve bien sa valeur. Si ce n'est pas le cas, les résultats de la série ne sont pas acceptables."
pdf:
  cours: /pdf/biotechnologies/premiere/modele-de-mesure-etalonnage-et-acceptabilite-des-resultats-cours.pdf
  fiche: /pdf/biotechnologies/premiere/modele-de-mesure-etalonnage-et-acceptabilite-des-resultats-fiche.pdf
  exercices: /pdf/biotechnologies/premiere/modele-de-mesure-etalonnage-et-acceptabilite-des-resultats-exercices.pdf
suivant: microscope-optique-etat-frais-et-dessin-d-observation
---

## Ce que tu vas comprendre

Un appareil ne mesure presque jamais directement une concentration : il donne une absorbance, un volume, un nombre de colonies. Pour en déduire le résultat, on utilise un **modèle de mesure** et un **étalonnage**. Ce chapitre t'apprend à écrire les équations qui mènent au résultat, à vérifier qu'elles sont cohérentes, à exprimer le résultat avec son incertitude, et à décider si une série de mesures est **acceptable** grâce à un **étalon de contrôle**.

## L'idée : la balance de cuisine

Avant de peser la farine, tu poses un paquet de sucre d'un kilo pour vérifier que la balance indique bien 1 000 g. Si elle affiche 1 080 g, toutes tes pesées seront fausses. L'étalon de contrôle joue ce rôle : un échantillon dont on connaît la réponse, pour vérifier que l'ensemble de la méthode fonctionne.

## Les mots du sujet

<div class="encadre">

- **Modèle de mesure** : relation qui permet de calculer la grandeur de sortie (le résultat) à partir des grandeurs d'entrée (les mesures).
- **Équation aux grandeurs** : relation écrite avec des symboles.
- **Équation aux unités** : la même relation avec les unités, pour vérifier l'homogénéité.
- **Équation aux valeurs numériques** : la même relation avec les nombres.
- **Étalon** : solution ou matériau de valeur connue, utilisé pour étalonner.
- **Exactitude** : proximité entre la valeur mesurée et la valeur vraie (ou de référence).
- **Erreur maximale tolérée** (EMT) : écart maximal accepté par rapport à la valeur de référence.

</div>

## 1. Du modèle de mesure au résultat

Exemple : on dose une protéine par spectrophotométrie avec un **étalon unique**. Si l'absorbance est proportionnelle à la concentration :

$$
\frac{A_{\text{essai}}}{\rho_{\text{essai}}} = \frac{A_{\text{étalon}}}{\rho_{\text{étalon}}}
\quad \Rightarrow \quad
\rho_{\text{essai}} = \rho_{\text{étalon}} \times \frac{A_{\text{essai}}}{A_{\text{étalon}}}
$$

1. **Équation aux grandeurs** : celle ci-dessus.
2. **Équation aux unités** : g·L⁻¹ = g·L⁻¹ × (sans unité / sans unité). L'absorbance est sans unité, l'équation est **homogène**.
3. **Équation aux valeurs numériques** : avec $\rho_{\text{étalon}}$ = 2,00 g/L, $A_{\text{étalon}}$ = 0,400 et $A_{\text{essai}}$ = 0,310 : $\rho_{\text{essai}}$ = 2,00 × 0,310 / 0,400 = 1,55 g/L.
4. **Validation** : l'absorbance de l'essai est plus faible que celle de l'étalon, la concentration doit donc être plus faible : c'est cohérent.

Si l'échantillon a été **dilué** avant le dosage, on multiplie par le facteur de dilution pour obtenir la concentration dans l'échantillon d'origine.

## 2. Étalon unique ou gamme d'étalonnage

- Avec un **étalon unique**, on suppose la proportionnalité vérifiée ; c'est rapide, mais on ne contrôle pas la linéarité.
- Avec une **gamme d'étalonnage**, on prépare plusieurs étalons de concentrations croissantes, on trace le signal en fonction de la concentration, on vérifie que les points sont alignés et on lit (ou on calcule) la concentration de l'essai sur la droite. L'essai doit se trouver **dans le domaine de la gamme** : on n'extrapole pas au-delà du dernier étalon.

## 3. Écrire le résultat de mesure

La **valeur mesurée** est le nombre calculé. Le **résultat de mesure** associe cette valeur à son **incertitude** et à son unité :

$$
\rho_{\text{protéines, sérum}} = (1{,}55 \pm 0{,}08)\ \text{g·L}^{-1}
$$

L'incertitude est arrondie à un ou deux chiffres significatifs, et la valeur est arrondie à la même décimale. On utilise l'écriture scientifique pour les très grandes ou très petites valeurs : $3{,}2 \times 10^{7}$ UFC/mL.

## 4. Les trois types d'erreurs

- **Erreur aléatoire** : varie d'une mesure à l'autre (lecture du ménisque, petites fluctuations). Elle **disperse** les résultats ; on la réduit en répétant les mesures.
- **Erreur systématique** : décale toutes les mesures dans le même sens (étalon mal préparé, pipette mal étalonnée, appareil mal réglé). Elle **fausse la justesse** ; répéter ne la révèle pas, seul un étalon de contrôle le fait.
- **Erreur grossière** : faute de manipulation (mauvaise pipette, oubli d'un réactif, inversion de tubes, erreur de calcul). Elle donne un résultat aberrant, qu'il faut repérer et refaire.

## 5. L'étalon de contrôle et l'acceptabilité

On traite un **étalon de contrôle**, de valeur de référence connue, **exactement comme un échantillon**. Un document de métrologie (fiche du fabricant, norme) donne l'**erreur maximale tolérée** ou directement l'**intervalle d'acceptabilité** :

$$
\text{valeur de référence} - \text{EMT} \leq \text{valeur mesurée du contrôle} \leq \text{valeur de référence} + \text{EMT}
$$

- Si la valeur mesurée du contrôle est **dans l'intervalle**, l'exactitude est jugée satisfaisante : on **accepte** les résultats des échantillons de la même série.
- Si elle est **en dehors**, on les **rejette** et on recherche l'origine du défaut : étalon de dosage mal préparé, réactif périmé, température incorrecte, erreur de calcul.

## Exemple guidé

Un étalon de contrôle de glucose a une valeur de référence de 1,00 g/L, avec une EMT de 0,05 g/L. On mesure 1,12 g/L.

1. **Intervalle** : de 0,95 à 1,05 g/L.
2. **Comparaison** : 1,12 g/L est hors de l'intervalle.
3. **Décision** : la série est rejetée.
4. **Recherche de cause** : toutes les valeurs semblent trop élevées, ce qui oriente vers une erreur systématique, par exemple un étalon de dosage trop dilué (concentration réelle plus faible que prévu, donc tous les résultats surévalués).

## Les pièges

- Utiliser l'étalon de contrôle pour calculer les résultats.
- Extrapoler au-delà de la gamme d'étalonnage.
- Oublier le facteur de dilution de l'échantillon.
