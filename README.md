# Training App

> Application Angular de suivi des sessions de formation : liste des sessions, nombre de participants et espace d'administration.

![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Vitest](https://img.shields.io/badge/tests-Vitest-6E9F18?logo=vitest&logoColor=white)
![npm audit](https://img.shields.io/badge/npm%20audit-0%20vuln%C3%A9rabilit%C3%A9-brightgreen)

---

## Sommaire

- [Aperçu](#aperçu)
- [Stack technique](#stack-technique)
- [Prérequis](#prérequis)
- [Démarrage rapide](#démarrage-rapide)
- [Scripts disponibles](#scripts-disponibles)
- [Structure du projet](#structure-du-projet)
- [Tests](#tests)
- [Build et déploiement](#build-et-déploiement)
- [Pistes d'amélioration](#pistes-damélioration)
- [Historique de la mise à jour](#historique-de-la-mise-à-jour)

## Aperçu

Projet d'entraînement autour d'Angular, construit pendant une formation « MEAN Stack ». L'application affiche :

- la **liste des sessions de formation** sous forme de cartes (nom, filière, date, durée, lieu, places restantes) ;
- l'**inscription** à une session, avec un bouton désactivé automatiquement quand la session est complète ;
- le **nombre total de participants** ;
- un **espace d'administration** chargé à la demande (lazy loading) pour ajouter ou supprimer des sessions ;
- une **page 404** pour les routes inconnues.

Les données sont des exemples en mémoire (`SessionService`) : elles reviennent à leur état initial à chaque rechargement de la page.

## Stack technique

| Domaine | Outil |
|---|---|
| Framework | [Angular 22](https://angular.dev) (NgModules, `FormsModule`, `RouterModule`) |
| Langage | TypeScript 6.0 |
| Programmation réactive | RxJS 7.8 |
| Build | `@angular/build` (esbuild + Vite) |
| Tests unitaires | [Vitest](https://vitest.dev) + jsdom (sans navigateur) |
| Couverture | `@vitest/coverage-v8` |

## Prérequis

- **Node.js** `^20.19`, `^22.12` ou `>= 24` (versions acceptées par Angular 22)
- **npm** 10 ou plus

```bash
node -v
npm -v
```

## Démarrage rapide

```bash
git clone https://github.com/Abderrahman90/training-app-Angular.git
cd training-app-Angular
npm install
npm start
```

Ouvre ensuite <http://localhost:4200/>. L'application se recharge automatiquement à chaque modification d'un fichier source.

## Scripts disponibles

| Commande | Rôle |
|---|---|
| `npm start` | Serveur de développement (`ng serve`) sur le port 4200 |
| `npm run build` | Build de développement dans `dist/training-app/` |
| `npx ng build --configuration production` | Build optimisé pour la production |
| `npm test` | Tests unitaires Vitest (mode watch) |
| `npm test -- --watch=false` | Tests en une seule passe (CI) |
| `npm test -- --coverage` | Tests + rapport de couverture dans `coverage/` |

Générer du code avec Angular CLI :

```bash
npx ng generate component nom-du-composant
npx ng generate service nom-du-service
```

## Structure du projet

```text
src/
├── app/
│   ├── admin/                         # Module d'administration (lazy loading)
│   │   ├── admin.component.*          # Formulaire d'ajout + tableau des sessions
│   │   ├── admin-routing.module.ts
│   │   └── admin.module.ts
│   ├── models/session.ts              # Interface Session
│   ├── services/session.service.ts    # Données et règles métier (inscription, ajout…)
│   ├── page-not-found/                # Page 404
│   ├── session-item/                  # Carte d'une session + bouton d'inscription
│   ├── session-item-list/             # Liste des sessions et total des participants
│   ├── inscriptiondisabled.directive.ts  # Désactive le bouton quand c'est complet
│   ├── app.component.*                # En-tête, navigation et <router-outlet>
│   └── app.module.ts                  # Module principal et routes
├── environments/              # Configuration dev / prod
├── index.html
├── main.ts                    # Point d'entrée (bootstrap)
├── polyfills.ts
└── styles.css                 # Styles globaux
```

Routes (déclarées dans `app.module.ts`) :

| Chemin | Contenu |
|---|---|
| `/` | Redirige vers `/list` |
| `/list` | Liste des sessions |
| `/admin` | Module d'administration (chargé à la demande) |
| `**` | Page 404 |

## Tests

Les tests unitaires tournent avec **Vitest** via le builder officiel `@angular/build:unit-test`. Le DOM est simulé par **jsdom** : aucun navigateur n'est nécessaire.

```bash
npm test -- --watch=false
```

Les specs (service, carte de session, composant racine) se trouvent à côté du code (`*.spec.ts`) et utilisent l'API `describe` / `it` / `expect` ainsi que `TestBed` d'Angular.

## Build et déploiement

```bash
npx ng build --configuration production
```

Les fichiers à publier sont générés dans **`dist/training-app/browser/`**. C'est ce dossier qu'il faut indiquer comme *publish directory* sur un hébergeur statique (Netlify, Vercel, GitHub Pages…).

L'application utilise le routage Angular : configure une redirection de toutes les routes vers `index.html`. Sur Netlify, par exemple, avec un fichier `_redirects` :

```text
/*  /index.html  200
```

## Pistes d'amélioration

- [ ] Brancher `SessionService` sur une vraie API (`HttpClient`) pour conserver les données
- [ ] Passer aux composants *standalone* et aux signals
- [ ] Activer le mode `strict` de TypeScript

## Historique de la mise à jour

En décembre 2026, le projet est passé d'**Angular 9.1** à **Angular 22**, une version majeure à la fois avec `ng update`, pour corriger les failles signalées par Dependabot :

- Webpack remplacé par le builder `@angular/build` (esbuild)
- TSLint / codelyzer et Protractor (e2e) supprimés, car dépréciés
- Karma / Jasmine remplacés par Vitest
- `npm audit` : **197 vulnérabilités → 0**

Le détail de chaque étape se trouve dans l'historique Git et les PR [#52](https://github.com/Abderrahman90/training-app-Angular/pull/52) et [#53](https://github.com/Abderrahman90/training-app-Angular/pull/53).
