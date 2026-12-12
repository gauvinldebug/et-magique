---
titre: "Comment trouver une fonction quand on connaît sa vitesse de variation ?"
court: "Équations différentielles"
description: "Physique-chimie et mathématiques terminale STI2D, mathématiques : notion d'équation différentielle et de solution, vérification qu'une fonction est solution, équation y' = ay et ses solutions C e^(ax), équation y' = ay + b, solution constante et solution générale, condition initiale et unicité, notations y' et dy/dx, décroissance radioactive, charge d'un condensateur, refroidissement, méthode d'Euler pour approcher l'exponentielle. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 17
publie: 2026-11-28T18:17:00
video:
  youtube: ""
piege: "**La solution générale de y' = ay + b contient une constante, et c'est la condition initiale qui la fixe.** On n'écrit pas directement la réponse finale : on écrit d'abord y = C e^(ax) − b/a, puis on utilise y(0) (ou une autre valeur connue) pour trouver C."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/equations-differentielles-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/equations-differentielles-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/equations-differentielles-exercices.pdf
suivant: composition-de-fonctions-derivees-et-primitives
---

## Ce que tu vas comprendre

Beaucoup de lois physiques disent comment une grandeur **varie**, pas ce qu'elle vaut : « la quantité de noyaux qui disparaissent par seconde est proportionnelle au nombre de noyaux », « la vitesse de refroidissement est proportionnelle à l'écart de température ». Ce sont des **équations différentielles**. Ce chapitre apprend à **vérifier** une solution, puis à **résoudre** complètement les équations $y' = ay$ et $y' = ay + b$.

## L'idée : le GPS qui ne donne que la direction

Imagine un GPS qui, à chaque instant, te dit seulement dans quelle direction aller et à quelle vitesse, mais jamais où tu es. Si tu connais ton point de départ, tu peux reconstruire tout ton trajet. L'équation différentielle, c'est le GPS ; la condition initiale, c'est le point de départ.

## Les mots du sujet

<div class="encadre">

- **Équation différentielle** : équation dont l'inconnue est une **fonction** $y$, et qui relie $y$ à ses dérivées.
- **Solution** sur un intervalle : fonction dérivable qui vérifie l'équation en tout point.
- **Condition initiale** : valeur imposée $y(x_0) = y_0$.
- Notations : $y'$ (point de vue fonction) ou $\dfrac{dy}{dx}$, $\dfrac{dN}{dt}$ (point de vue physique, qui met en avant les grandeurs et les variations infinitésimales).

</div>

## 1. Vérifier qu'une fonction est solution

On calcule la dérivée et on remplace dans l'équation. Exemple : $y = x^2$ est-elle solution de $2y - xy' = 0$ ? $y' = 2x$ ; $2x^2 - x \times 2x = 0$ : oui. Des équations très variées existent ($y' + y^2 = 0$, $y'' + \omega^2 y = 0$ pour les oscillations…) ; au programme, on résout seulement les deux suivantes.

## 2. L'équation $y' = ay$

Ses solutions sur $\mathbb{R}$ sont les fonctions :

$$
y(x) = C\,e^{ax} \qquad C \text{ réel quelconque}
$$

Vérification : $(Ce^{ax})' = aCe^{ax} = a\,y$. La somme de deux solutions et le produit d'une solution par une constante sont encore des solutions. Avec la condition $y(0) = y_0$, on trouve $C = y_0$ : la solution est **unique** (admis).

**Décroissance radioactive** : $\dfrac{dN}{dt} = -\lambda N$ donne $N(t) = N(0)e^{-\lambda t}$.

## 3. L'équation $y' = ay + b$ ($a \neq 0$)

1. **Solution constante** : si $y$ est constante, $y' = 0$, donc $y = -\dfrac{b}{a}$.
2. **Solution générale** : on ajoute les solutions de $y' = ay$ :

$$
y(x) = C\,e^{ax} - \frac{b}{a}
$$

3. **Condition initiale** : elle fixe $C$.

**Charge d'un condensateur** : $\tau \dfrac{du}{dt} + u = E$, soit $u' = -\dfrac{1}{\tau}u + \dfrac{E}{\tau}$. Solution constante $u = E$ ; solution générale $u = Ce^{-t/\tau} + E$ ; avec $u(0) = 0$, $C = -E$ et $u(t) = E\left(1 - e^{-t/\tau}\right)$.

**Refroidissement** (loi de Newton) : $\theta' = -k(\theta - \theta_{\text{ext}})$ donne $\theta(t) = \theta_{\text{ext}} + (\theta_0 - \theta_{\text{ext}})e^{-kt}$.

## 4. Approcher une solution : la méthode d'Euler

Pour $y' = y$ et $y(0) = 1$ (dont la solution est $e^x$), on avance par pas $h$ :

$$
y_{k+1} = y_k + h \times y_k = (1 + h)\,y_k
$$

```python
def euler_exp(h, n):
    x, y = 0, 1
    for k in range(n):
        y = y + h * y
        x = x + h
    return y

print(euler_exp(0.001, 1000))  # environ 2,7169, proche de e
```

## Exemple guidé

Résous $y' = -2y + 6$ avec $y(0) = 1$.

1. **Solution constante** : $-2y + 6 = 0$ donne $y = 3$.
2. **Solution générale** : $y(x) = Ce^{-2x} + 3$.
3. **Condition initiale** : $C + 3 = 1$, donc $C = -2$. **Solution** : $y(x) = 3 - 2e^{-2x}$, qui tend vers 3.

## Lire une solution : régime transitoire et régime permanent

Pour $a < 0$, la solution $y(x) = C\,e^{ax} - \dfrac{b}{a}$ a deux morceaux qui jouent des rôles différents.

- Le terme $C\,e^{ax}$ tend vers 0 : c'est le **régime transitoire**, qui dépend du point de départ et finit par disparaître.
- La constante $-\dfrac{b}{a}$ reste : c'est le **régime permanent**, la valeur vers laquelle le système se stabilise, quel que soit son départ.

La **constante de temps** $\tau = \dfrac{1}{|a|}$ donne l'échelle de durée. Au bout de $\tau$, le transitoire est divisé par $e$ (il reste 37 % de l'écart initial) ; au bout de $5\tau$, il reste moins de 1 %. Les physiciens considèrent alors que le régime permanent est atteint.

## Deuxième exemple guidé, commenté

Un café à 80 °C refroidit dans une pièce à 20 °C. Sa température suit $\theta' = -0{,}1(\theta - 20)$, avec $t$ en minutes.

1. **Mise en forme** : $\theta' = -0{,}1\theta + 2$, du type $y' = ay + b$ avec $a = -0{,}1$ et $b = 2$.
2. **Solution constante** : $-0{,}1\theta + 2 = 0$ donne $\theta = 20$ °C. C'est la température de la pièce, ce qui est rassurant : un café à 20 °C ne bouge plus.
3. **Solution générale** : $\theta(t) = C\,e^{-0{,}1t} + 20$.
4. **Condition initiale** : $\theta(0) = 80$ donne $C = 60$, donc $\theta(t) = 20 + 60\,e^{-0{,}1t}$.
5. **Quand est-il à 50 °C ?** $60\,e^{-0{,}1t} = 30$, soit $e^{-0{,}1t} = 0{,}5$ et $t = 10\ln 2 \approx 6{,}9$ minutes.

*Commentaire* : à chaque étape, on vérifie que le résultat a un sens physique. La solution constante est la température extérieure, la constante $C = 60$ est l'écart de départ, et $\tau = 10$ minutes fixe la durée du refroidissement. Si l'un de ces nombres paraît absurde, c'est qu'une erreur de signe s'est glissée.

## Les pièges

- Oublier la constante $C$ ou la fixer trop tôt.
- Se tromper de signe dans la solution constante $-\dfrac{b}{a}$.
- Croire que l'inconnue est un nombre : c'est une fonction.
