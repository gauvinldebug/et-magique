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

Quand tu tapes une adresse et appuies sur Entrée, une page apparaît en moins d'une seconde, avec du texte, des images, un formulaire. Qui fabrique cette page, comment arrive-t-elle jusqu'à ton écran, et que devient ce que tu tapes dans un formulaire ?

## L'idée : le client et le serveur du restaurant

Au restaurant, le client passe commande, le serveur va en cuisine et rapporte le plat. Le client ne voit pas la cuisine : il reçoit seulement le résultat. Sur le Web, ton navigateur est le **client**, l'ordinateur qui héberge le site est le **serveur**. Le client demande, le serveur répond. La langue qu'ils parlent, c'est **HTTP**.

## Lire une URL

Une adresse web, ou **URL**, se découpe en morceaux :

`https://www.exemple.fr:443/recherche?q=chat&page=2`

- `https` : le **protocole** ;
- `www.exemple.fr` : le **nom de domaine** du serveur, traduit en adresse IP par le DNS ;
- `443` : le **port**, souvent omis car c'est la valeur par défaut de HTTPS ;
- `/recherche` : le **chemin** de la ressource sur le serveur ;
- `?q=chat&page=2` : les **paramètres**, des couples nom-valeur séparés par `&`.

## Requête et réponse

<div class="encadre">

1. Le client envoie une **requête HTTP** : une méthode (GET, POST), une ressource (`/index.html`), des en-têtes.
2. Le serveur renvoie une **réponse** : un **code de statut**, des en-têtes, et le contenu (HTML, image…).

</div>

Les en-têtes sont des informations complémentaires : la langue préférée du navigateur, le type du contenu renvoyé (page HTML, image PNG), sa taille. Une page contient souvent des images et des feuilles de style : le navigateur envoie une nouvelle requête pour chacune.

## Les codes de réponse

Le serveur répond toujours avec un **code** de trois chiffres. Le premier chiffre donne la famille : 2 pour un succès, 3 pour une redirection, 4 pour une erreur du client, 5 pour une erreur du serveur.

<div class="encadre">

| Code | Sens |
|---|---|
| 200 | tout va bien |
| 301 | la page a déménagé |
| 404 | ressource introuvable |
| 500 | erreur du serveur |

</div>

## La page HTML

Le contenu renvoyé est le plus souvent du **HTML**, qui décrit la structure de la page : titres, paragraphes, liens, images, formulaires. Le **CSS** gère l'apparence (couleurs, tailles, mise en page) et le **JavaScript** l'interactivité. Le navigateur lit ces trois langages et dessine la page à l'écran.

## Les formulaires, GET et POST

Un formulaire HTML envoie les données saisies au serveur :

```html
<form action="/inscription" method="post">
  <input type="text" name="pseudo">
  <input type="password" name="mdp">
  <button>Envoyer</button>
</form>
```

L'attribut `action` indique la ressource qui recevra les données, `method` la méthode HTTP, et l'attribut `name` de chaque champ devient le nom du paramètre.

- Avec **GET**, les données sont ajoutées à l'URL (`?pseudo=lea`) : visibles, enregistrées dans l'historique, mais pratiques pour une recherche qu'on veut mettre en favori ou partager.
- Avec **POST**, elles voyagent dans le **corps** de la requête, invisibles dans l'URL. <mark>Pour un mot de passe ou un formulaire qui modifie des données, on utilise POST.</mark>

Attention : POST cache les données de la barre d'adresse, pas du réseau. Sans HTTPS, elles restent lisibles par quelqu'un qui espionne la connexion.

## Côté client, côté serveur

Un script **JavaScript** s'exécute **dans le navigateur** (côté client). Il réagit à des **événements** (clic, saisie, survol) sans recharger la page : vérifier qu'un champ est rempli avant l'envoi, ouvrir un menu. Un programme PHP ou Python s'exécute **sur le serveur** : il lit les paramètres reçus, interroge la base de données et fabrique la page HTML.

Le client ne voit jamais le code du serveur, mais tout le monde peut lire le JavaScript d'une page. Une vérification faite seulement en JavaScript peut donc être contournée : les contrôles importants doivent être refaits sur le serveur.

## HTTPS

**HTTPS**, c'est HTTP chiffré. Un espion sur le réseau voit qu'un échange a lieu avec tel serveur, mais pas son contenu : ni les pages, ni les mots de passe. Le cadenas dans la barre d'adresse indique aussi que le serveur a prouvé son identité avec un certificat.

## Exemple guidé

Une page contient ce formulaire. L'élève tape « tri fusion » et clique sur Rechercher. Que se passe-t-il ?

```html
<form action="/recherche" method="get">
  <input type="text" name="q">
  <button type="submit">Rechercher</button>
</form>
```

1. **Méthode** : `get`, donc les données vont dans l'URL.
2. **Requête** : le navigateur demande `/recherche?q=tri+fusion` (l'espace devient `+`) ; le nom du paramètre, `q`, vient de l'attribut `name`.
3. **Côté serveur** : un programme lit le paramètre `q`, cherche dans sa base et fabrique une page HTML de résultats.
4. **Réponse** : code `200` et la page de résultats. Si `/recherche` n'existait pas, le code serait `404`.
5. **Conclusion** : <mark>la recherche est visible dans l'URL, on peut la copier ou la mettre en favori</mark>. Pour un mot de passe, on aurait choisi `post`, et HTTPS pour chiffrer.

## Retour au problème

Ton navigateur envoie une requête HTTP au serveur désigné par l'URL. Le serveur, parfois après avoir interrogé une base de données, renvoie une réponse avec un code et du HTML. <mark>Le navigateur dessine la page à partir du HTML, du CSS et du JavaScript</mark>, et ce que tu tapes dans un formulaire repart vers le serveur, dans l'URL ou dans le corps de la requête.

## Les pièges

- POST n'est pas chiffré pour autant : seul HTTPS chiffre.
- Le JavaScript de la page est visible par tous ; les vérifications de sécurité doivent aussi être faites sur le serveur.
- 404 est une erreur du client (mauvaise adresse), 500 une erreur du serveur.
