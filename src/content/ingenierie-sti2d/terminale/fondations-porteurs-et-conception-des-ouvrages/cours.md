---
titre: "Comment concevoir la structure d'un bâtiment, des fondations au toit ?"
court: "Fondations et structure des ouvrages"
description: "Ingénierie, innovation et développement durable, terminale STI2D : conception de la structure porteuse d'un bâtiment ou d'un ouvrage, porteurs verticaux (poteaux, voiles, murs) et horizontaux (poutres, planchers, dalles), charpentes en béton, bois et métal, préfabrication et réalisation sur site, contreventement, descente de charges, fondations superficielles (semelles isolées et filantes) et profondes (pieux), portance du sol, ouvrages de soutènement (mur, paroi moulée, terre armée), enveloppe multicontrainte, façade mur-rideau, prédimensionnement par ratios. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 11
publie: 2026-11-28T18:11:00
video:
  youtube: ""
piege: "**Une fondation ne se dimensionne pas seulement avec la charge, mais aussi avec le sol.** La même maison peut tenir sur de simples semelles sur un sol rocheux et demander des pieux sur une argile molle. Sans étude de sol, on ne choisit pas une fondation."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/fondations-porteurs-et-conception-des-ouvrages-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/fondations-porteurs-et-conception-des-ouvrages-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/fondations-porteurs-et-conception-des-ouvrages-exercices.pdf
---

## Ce que tu vas comprendre

Un bâtiment doit porter son propre poids, ses occupants, la neige et le vent, et transmettre tout cela au **sol** sans s'enfoncer ni se fissurer. Ce chapitre suit le **chemin des charges** de la toiture jusqu'aux **fondations**, présente les **porteurs**, les **charpentes**, le **contreventement**, les **fondations** et les **soutènements**, et montre comment on fait un **prédimensionnement** rapide avant le calcul détaillé.

## L'idée : la pile d'assiettes

Pose une pile d'assiettes sur une table en bois : rien ne bouge. Pose-la sur un coussin : elle penche et s'enfonce. Mets une planche entre la pile et le coussin : la charge se répartit, la pile tient. Une fondation, c'est cette planche : elle **répartit** la charge sur une surface assez grande pour que le sol la supporte.

## Les mots du sujet

<div class="encadre">

- **Porteurs verticaux** : poteaux, voiles (murs porteurs en béton), murs. **Porteurs horizontaux** : poutres, planchers, dalles.
- **Descente de charges** : calcul des efforts transmis de haut en bas jusqu'au sol.
- **Contreventement** : dispositifs qui stabilisent la structure contre les efforts horizontaux (vent, séisme).
- **Portance du sol** : pression maximale que le sol supporte sans tassement excessif, en kPa ou en MPa.
- **Soutènement** : ouvrage qui retient des terres (mur de soutènement, paroi moulée, terre armée).

</div>

## 1. Les charges

- **Charges permanentes** : poids propre de la structure, des cloisons, des revêtements.
- **Charges d'exploitation** : personnes, mobilier, véhicules, selon l'usage (environ 1,5 kN/m² dans un logement, davantage dans une salle de classe ou un parking).
- **Charges climatiques** : neige sur la toiture, vent sur les façades.
- **Actions accidentelles** : séisme, choc.

## 2. Porteurs et charpentes

| Matériau | Points forts | Usage |
|---|---|---|
| **Béton armé** | résiste bien en compression, l'acier reprend la traction, moulable | voiles, dalles, poteaux, fondations |
| **Bois** | léger, renouvelable, stocke du carbone, facile à préfabriquer | ossatures de maisons, charpentes, immeubles en bois |
| **Acier** | grande résistance, grandes portées, montage rapide | hangars, halls, charpentes métalliques |

Les éléments peuvent être **préfabriqués** en usine (qualité, rapidité, moins de déchets sur chantier) ou **coulés sur site** (adaptation à des formes particulières). La **portée** (distance entre appuis) conditionne la hauteur des poutres : plus elle est grande, plus la poutre doit être haute.

## 3. Le contreventement

Une structure faite de poteaux et de poutres articulés se déforme en parallélogramme sous le vent. On la rend stable dans les **trois directions** :

- **palées** de contreventement (croix ou diagonales métalliques) ;
- **voiles** en béton ou panneaux de bois rigides ;
- **planchers rigides** (diaphragmes) qui répartissent les efforts horizontaux entre les murs ;
- **portiques** à nœuds rigides.

## 4. Les fondations

**Fondations superficielles**, quand un bon sol est proche de la surface :

- **semelle isolée** sous un poteau ;
- **semelle filante** continue sous un mur ;
- **radier** : dalle générale sous tout le bâtiment, si le sol est médiocre mais homogène.

**Fondations profondes**, quand le bon sol est loin : des **pieux** traversent les couches molles jusqu'à une couche résistante, ou portent par frottement le long de leur surface.

La largeur d'une semelle se prédimensionne en écrivant que la pression transmise ne dépasse pas la portance du sol :

$$
\frac{N}{S} \le q_{\text{sol}}
$$

avec $N$ la charge transmise et $S$ la surface de la semelle. On doit aussi placer la semelle **hors gel** (souvent 50 à 80 cm de profondeur selon la région).

## 5. Les soutènements

- **Mur de soutènement** en béton armé, souvent en forme de L ou de T renversé : le poids des terres sur la semelle l'empêche de basculer.
- **Paroi moulée** : mur en béton coulé dans une tranchée profonde avant de creuser, pour les parkings souterrains en ville.
- **Terre armée** : remblai renforcé par des bandes métalliques ou synthétiques, avec un parement de plaques, pour les talus routiers.

## 6. L'enveloppe, objet multicontraint

L'enveloppe d'un bâtiment doit à la fois être esthétique, étanche à l'eau et à l'air, isolante, résistante au vent et aux chocs, sûre en cas d'incendie, et laisser entrer la lumière. Une **façade mur-rideau** (ossature légère en aluminium et grands vitrages, accrochée devant la structure) en est un exemple : elle ne porte pas les planchers, mais doit résister au vent et limiter les apports solaires d'été.

## 7. Prédimensionner

Avant le calcul complet sur logiciel, l'ingénieur utilise des **ratios** issus de l'expérience. Exemple : une dalle en béton armé reposant sur deux appuis a une épaisseur d'environ $\dfrac{1}{25}$ à $\dfrac{1}{30}$ de sa portée ; une poutre en béton une hauteur d'environ $\dfrac{1}{10}$ à $\dfrac{1}{12}$. Ces valeurs donnent un ordre de grandeur, ensuite vérifié par le calcul.

## Exemple guidé

Un poteau transmet 300 kN à une semelle carrée. Le sol a une portance de 0,20 MPa (200 kPa).

1. **Surface minimale** : $S = \dfrac{N}{q_{\text{sol}}} = \dfrac{300\,000}{200\,000} = 1{,}5$ m².
2. **Côté** : $a = \sqrt{1{,}5} \approx 1{,}22$ m ; on retient 1,25 m.
3. **Contrôle** : $\dfrac{300}{1{,}25^2} \approx 192$ kPa < 200 kPa : la semelle convient.
4. **Si le sol ne portait que 50 kPa**, il faudrait 6 m² par poteau : on passerait plutôt à un radier ou à des pieux.

## Les pièges

- Oublier le poids propre de la structure dans la descente de charges.
- Mélanger kN, kPa et MPa (1 MPa = 1 000 kPa = 1 N/mm²).
- Croire qu'une façade vitrée porte les planchers.
- Oublier la profondeur hors gel.
