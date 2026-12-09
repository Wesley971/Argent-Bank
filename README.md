# Argent Bank

Application bancaire en React et Redux : page d'accueil, connexion, espace client et modification du nom d'utilisateur, branchés sur une API Node.js. Réalisée dans le cadre de la formation Développeur Intégrateur Web d'OpenClassrooms.

**[Voir le site en ligne](https://wesley971.github.io/Argent-Bank/)**

![Page d'accueil d'Argent Bank](docs/screenshots/home.jpg)

## Ce que j'ai fait

- Intégration des maquettes HTML/CSS fournies en composants React (en-tête, bannière, cartes de comptes, formulaires).
- Gestion de l'état avec Redux Toolkit : un slice pour la session (jeton, profil, mode édition) et des thunks asynchrones pour les appels à l'API.
- Authentification par jeton JWT : connexion, option « Remember me » (localStorage ou sessionStorage), déconnexion et redirection si l'utilisateur n'est pas connecté.
- Récupération du profil et modification du nom d'utilisateur via l'API (`POST` et `PUT /user/profile`).

| Espace client | Accueil (mobile) |
| --- | --- |
| ![Espace client avec les trois comptes et le bouton Edit Name](docs/screenshots/compte.jpg) | ![Page d'accueil sur mobile](docs/screenshots/mobile.jpg) |

### À propos de la démo en ligne

GitHub Pages ne sert que des fichiers statiques, donc la démo en ligne n'a pas de serveur : elle simule l'API avec les deux comptes de test du projet. Pour essayer : `tony@stark.com` / `password123` ou `steve@rogers.com` / `password456`. En local, le front appelle la vraie API.

## Stack

React 18, Redux Toolkit, React Router 6, SASS, Vite. API : Node.js, Express, MongoDB (Mongoose), JWT, documentation Swagger.

## Lancer le projet

Prérequis : Node.js et MongoDB en local.

```bash
# API (dossier racine), sur http://localhost:3001
npm install
npm run dev:server
npm run populate-db   # crée les deux comptes de test

# Front (dossier Frontends), dans un autre terminal
cd Frontends
npm install
npm run dev
```

La documentation de l'API est disponible sur http://localhost:3001/api-docs une fois le serveur lancé.
