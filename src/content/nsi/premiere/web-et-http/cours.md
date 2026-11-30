---
titre: "Le Web : client, serveur et HTTP"
court: "Web et HTTP"
description: "Modèle client-serveur, URL, requêtes et réponses HTTP, méthodes GET et POST, codes de statut, pages HTML et formulaires, événements JavaScript côté client et traitement côté serveur, HTTPS, expliqués avec un client au restaurant qui commande au serveur. Exercices corrigés. Spécialité NSI de première."
ordre: 7
publie: 2026-11-28T14:07:00
video:
  youtube: ""
piege: "**Avec la méthode GET, les données du formulaire apparaissent dans l'URL.** On n'envoie jamais un mot de passe en GET : on utilise POST, et HTTPS pour chiffrer."
pdf:
  cours: /pdf/nsi/premiere/web-et-http-cours.pdf
  fiche: /pdf/nsi/premiere/web-et-http-fiche.pdf
  exercices: /pdf/nsi/premiere/web-et-http-exercices.pdf
suivant: architecture-d-un-ordinateur
---

## Le problème

Quand tu tapes une adresse et appuies sur Entrée, une page apparaît en moins d'une seconde, avec du texte, des images, un formulaire. Qui fabrique cette page, et comment arrive-t-elle jusqu'à ton écran ?

## L'idée : le client et le serveur du restaurant

Au restaurant, le client passe commande, le serveur va en cuisine et rapporte le plat. Sur le Web, ton navigateur est le **client**, l'ordinateur qui héberge le site est le **serveur**. Le client demande, le serveur répond. La langue qu'ils parlent, c'est **HTTP**.

## Requête et réponse

<div class="encadre">

1. Le client envoie une **requête HTTP** : une méthode (GET, POST), une ressource (`/index.html`), des en-têtes.
2. Le serveur renvoie une **réponse** : un **code de statut**, des en-têtes, et le contenu (HTML, image…).

</div>

| Code | Sens |
|---|---|
| 200 | OK |
| 301 | page déplacée |
| 404 | page introuvable |
| 500 | erreur du serveur |

Une **URL** comme `https://exemple.fr/cours/index.html?niveau=1re` donne le protocole, le nom du serveur, le chemin de la ressource et des paramètres.

## La page HTML

Le serveur envoie du **HTML**, qui décrit la structure : titres, paragraphes, liens, images. Le **CSS** gère l'apparence, le **JavaScript** l'interactivité.

```html
<form action="/inscription" method="post">
  <input type="text" name="pseudo">
  <button type="submit">Envoyer</button>
</form>
```

## GET et POST

- **GET** : les paramètres sont ajoutés à l'URL (`?pseudo=lea`). Pratique pour une recherche, qu'on peut mettre en favori.
- **POST** : les données voyagent dans le corps de la requête, invisibles dans l'URL. <mark>Pour un mot de passe ou un formulaire qui modifie des données, on utilise POST.</mark>

## Côté client, côté serveur

Un script JavaScript s'exécute **dans le navigateur** (côté client) : il réagit à un clic sans recharger la page. Un programme PHP ou Python s'exécute **sur le serveur** : il lit la base de données et fabrique la page. Le client ne voit jamais le code du serveur.

## HTTPS

HTTPS, c'est HTTP chiffré : un espion sur le réseau voit qu'un échange a lieu, mais pas son contenu.



## Lire une URL

Une adresse web se découpe en morceaux :

`https://www.exemple.fr:443/recherche?q=chat&page=2`

- `https` : le **protocole** ;
- `www.exemple.fr` : le **nom de domaine** du serveur, traduit en adresse IP par le DNS ;
- `443` : le **port**, souvent omis ;
- `/recherche` : le **chemin** de la ressource sur le serveur ;
- `?q=chat&page=2` : les **paramètres**, des couples nom-valeur séparés par `&`.

## Les formulaires

Un formulaire HTML envoie les données saisies au serveur :

```html
<form action="/inscription" method="post">
  <input type="text" name="pseudo">
  <input type="password" name="mdp">
  <button>Envoyer</button>
</form>
```

- Avec `method="get"`, les données sont ajoutées à l'URL : visibles, enregistrées dans l'historique, pratiques pour une recherche.
- Avec `method="post"`, elles voyagent dans le **corps** de la requête : on l'utilise pour un mot de passe ou un envoi volumineux. Sans HTTPS, elles restent tout de même lisibles sur le réseau.

## Les codes de réponse

Le serveur répond toujours avec un **code** :

<div class="encadre">

| Code | Sens |
|---|---|
| 200 | tout va bien |
| 301 | la page a déménagé |
| 404 | ressource introuvable |
| 500 | erreur du serveur |

</div>

## JavaScript et les événements

Le code **JavaScript** s'exécute dans le navigateur. Il réagit à des **événements** (clic, saisie, survol) sans recharger la page : vérifier qu'un champ est rempli avant l'envoi, afficher un menu. Le serveur ne voit rien de ce qui se passe avant l'envoi de la requête.

## Exemple guidé

Une page contient ce formulaire. L'élève tape « tri fusion » et clique sur Rechercher. Que se passe-t-il ?

```html
<form action="/recherche" method="get">
  <input type="text" name="q">
  <button type="submit">Rechercher</button>
</form>
```

1. **Méthode** : `get`, donc les données vont dans l'URL.
2. **Requête** : le navigateur demande `/recherche?q=tri+fusion` (l'espace devient `+`).
3. **Côté serveur** : un programme lit le paramètre `q`, cherche dans sa base et fabrique une page HTML de résultats.
4. **Réponse** : code `200` et la page de résultats. Si `/recherche` n'existait pas, le code serait `404`.
5. **Conclusion** : <mark>la recherche est visible dans l'URL, on peut la copier ou la mettre en favori</mark>. Pour un mot de passe, on aurait choisi `post`, et HTTPS pour chiffrer.

## Les pièges

- POST n'est pas chiffré pour autant : seul HTTPS chiffre.
- Le JavaScript de la page est visible par tous ; les vérifications de sécurité doivent aussi être faites sur le serveur.
- 404 est une erreur du client (mauvaise adresse), 500 une erreur du serveur.
