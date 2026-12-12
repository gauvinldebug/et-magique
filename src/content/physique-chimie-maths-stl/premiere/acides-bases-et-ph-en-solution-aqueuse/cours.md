---
titre: "Qu'est-ce qui rend une solution acide ou basique ?"
court: "Acides, bases et pH"
description: "Physique-chimie et mathématiques, première STL : modèle de Brönsted, acide donneur et base accepteur de proton, couple acide/base, acides et bases usuels (forts et faibles), pH = −log[H₃O⁺], réaction totale d'un acide fort ou d'une base forte avec l'eau, réaction non totale d'un acide faible ou d'une base faible, espèces spectatrices, évolution du pH par dilution, autoprotolyse de l'eau, produit ionique Ke, pH de l'eau pure. Exercices corrigés. Physique-chimie et mathématiques, première STL."
ordre: 8
publie: 2026-11-28T18:08:00
video:
  youtube: ""
piege: "**Un acide fort et un acide concentré, ce n'est pas la même chose.** « Fort » signifie que l'acide réagit totalement avec l'eau ; « concentré » signifie qu'il y en a beaucoup. Un acide fort très dilué peut avoir un pH proche de 6, et un acide faible concentré, comme le vinaigre, un pH de 2,5."
pdf:
  cours: /pdf/physique-chimie-maths-stl/premiere/acides-bases-et-ph-en-solution-aqueuse-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/premiere/acides-bases-et-ph-en-solution-aqueuse-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/premiere/acides-bases-et-ph-en-solution-aqueuse-exercices.pdf
suivant: pka-predominance-et-solutions-tampons
---

## Ce que tu vas comprendre

Le vinaigre, le jus de citron et le suc gastrique sont acides ; l'eau de Javel, la soude et l'ammoniaque sont basiques. Ce chapitre explique ce qui se passe à l'échelle des molécules avec le **modèle de Brönsted**, définit le **pH**, distingue les acides et bases **forts** et **faibles**, et explique pourquoi l'eau pure a un pH de 7 à 25 °C.

## L'idée : le ballon qu'on se passe

Un acide est un joueur qui **lance** un ballon (un proton H⁺) ; une base est un joueur qui l'**attrape**. Le ballon ne reste jamais seul en l'air : dès qu'un acide le lâche, une base le récupère. Une réaction acido-basique est un échange de ballon.

## Les mots du sujet

<div class="encadre">

- **Acide** (Brönsted) : espèce capable de **céder** un proton H⁺. **Base** : espèce capable de **capter** un proton.
- **Couple acide/base** noté AH/A⁻ : deux espèces qui diffèrent d'un proton, AH ⇌ A⁻ + H⁺.
- **Ion oxonium** H₃O⁺ : forme du proton dans l'eau. **Ion hydroxyde** HO⁻.
- **pH** : $\text{pH} = -\log[\text{H}_3\text{O}^+]$, la concentration étant exprimée en mol/L.
- **Acide fort** : réagit totalement avec l'eau. **Acide faible** : réagit partiellement.

</div>

## 1. Couples et réactions

Une réaction acido-basique met en jeu deux couples : l'acide de l'un donne son proton à la base de l'autre. L'eau est **amphotère** : elle est la base du couple H₃O⁺/H₂O et l'acide du couple H₂O/HO⁻.

Au schéma de Lewis, l'acide possède un H lié à un atome électronégatif ; la base possède un **doublet non liant** capable de capter le proton (l'ammoniac NH₃ capte H⁺ sur son doublet pour devenir NH₄⁺).

## 2. Acides et bases à connaître

| | Forts | Faibles |
|---|---|---|
| Acides | chlorhydrique (H₃O⁺ + Cl⁻), nitrique HNO₃, sulfurique H₂SO₄ | éthanoïque CH₃COOH, phosphorique H₃PO₄, CO₂ dissous (CO₂,H₂O), ion ammonium NH₄⁺ |
| Bases | soude (Na⁺ + HO⁻), potasse (K⁺ + HO⁻) | ammoniac NH₃, ion carbonate CO₃²⁻, ion phosphate PO₄³⁻ |

## 3. Fort ou faible : la flèche

**Acide fort** : réaction **totale**, simple flèche.

$$
\text{HNO}_3 + \text{H}_2\text{O} \longrightarrow \text{NO}_3^- + \text{H}_3\text{O}^+
$$

Pour un acide fort de concentration $c$ : $[\text{H}_3\text{O}^+] = c$ et $\text{pH} = -\log c$.

**Acide faible** : réaction **non totale**, double flèche ; l'acide, sa base conjuguée et H₃O⁺ coexistent.

$$
\text{CH}_3\text{COOH} + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}_3\text{O}^+
$$

Pour un acide faible, $[\text{H}_3\text{O}^+] < c$ donc $\text{pH} > -\log c$. Mesurer le pH et le comparer à $-\log c$ permet de savoir si un acide est fort ou faible.

Les ions qui ne participent pas (Na⁺, Cl⁻, K⁺, NO₃⁻ en général) sont des **espèces spectatrices**.

## 4. Le pH et la dilution

$\text{pH} = -\log[\text{H}_3\text{O}^+]$ et inversement $[\text{H}_3\text{O}^+] = 10^{-\text{pH}}$. Diviser la concentration en H₃O⁺ par 10 augmente le pH de 1.

Quand on **dilue** une solution acide, son pH **augmente** et se rapproche de 7 ; quand on dilue une solution basique, son pH **diminue** et se rapproche de 7. Il ne franchit jamais 7 par dilution.

## 5. L'autoprotolyse de l'eau

Même pure, l'eau réagit très légèrement sur elle-même :

$$
2\,\text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + \text{HO}^-
$$

Le **produit ionique de l'eau** vaut, à 25 °C :

$$
K_e = [\text{H}_3\text{O}^+][\text{HO}^-] = 1{,}0 \times 10^{-14}
$$

Dans l'eau pure, $[\text{H}_3\text{O}^+] = [\text{HO}^-] = 10^{-7}$ mol/L, d'où pH = 7. Une solution est acide si pH < 7, basique si pH > 7. Pour une base forte de concentration $c$ : $[\text{HO}^-] = c$, $[\text{H}_3\text{O}^+] = \dfrac{K_e}{c}$.

## Exemple guidé

On mesure le pH de deux solutions à $c = 1{,}0 \times 10^{-2}$ mol/L : acide chlorhydrique, pH = 2,0 ; acide éthanoïque, pH = 3,4.

1. **Valeur attendue pour un acide fort** : $-\log(10^{-2}) = 2{,}0$.
2. **Acide chlorhydrique** : pH = 2,0 : **fort**, réaction totale.
3. **Acide éthanoïque** : $[\text{H}_3\text{O}^+] = 10^{-3{,}4} \approx 4 \times 10^{-4}$ mol/L, bien moins que $10^{-2}$ : **faible**, seulement 4 % des molécules ont réagi.

## Deuxième exemple guidé, commenté

**a) Le pH d'une base.** Quel est le pH d'une solution d'hydroxyde de sodium (soude) à $1{,}0 \times 10^{-2}$ mol/L, base forte, à 25 °C ?

1. **Ions hydroxyde** : la base est forte, donc $[\text{HO}^-] = 1{,}0 \times 10^{-2}$ mol/L.
2. **Autoprotolyse** : $[\text{H}_3\text{O}^+] \times [\text{HO}^-] = 1{,}0 \times 10^{-14}$, donc $[\text{H}_3\text{O}^+] = 1{,}0 \times 10^{-12}$ mol/L.
3. **pH** : $-\log(10^{-12}) = 12{,}0$.

*Commentaire* : on ne calcule jamais directement un pH à partir de $[\text{HO}^-]$. On passe par le produit ionique de l'eau, qui relie toujours les deux concentrations. Plus il y a d'ions hydroxyde, moins il reste d'ions oxonium, et plus le pH est élevé.

**b) Diluer un acide fort ou un acide faible.** On dilue 10 fois l'acide chlorhydrique de l'exemple précédent : son pH passe de 2,0 à 3,0, exactement une unité. Pour l'acide éthanoïque, le pH n'augmente que d'environ 0,5.

*Commentaire* : l'acide faible « se défend » contre la dilution, car en solution plus diluée une plus grande proportion de ses molécules réagit avec l'eau. Mesurer le pH avant et après une dilution par 10 est donc un moyen simple de savoir si un acide est fort ou faible.

## Les pièges

- Confondre fort et concentré.
- Oublier le signe moins dans $-\log$.
- Utiliser la simple flèche pour un acide faible.
- Croire qu'une dilution peut rendre basique une solution acide.
