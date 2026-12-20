# EventHub — Catalogue d’événements

EventHub est une application Angular standalone destinée à découvrir les activités étudiantes,
filtrer le catalogue par catégorie et conserver des événements en favoris. Les données sont
définies côté client dans TypeScript : aucune API ni authentification n’est nécessaire.

## Versions et prérequis

- Angular 21.2
- Angular CLI 21.2
- TypeScript 5.9
- Node.js 20.19+ (ou version LTS compatible avec Angular CLI)
- npm

## Installation et lancement

```bash
npm install
npm start
```

Ouvrir ensuite [http://localhost:4200](http://localhost:4200). La compilation de production se
vérifie avec `npm run build`, et les tests unitaires avec `npm test`.

## Fonctionnalités

- Catalogue de six événements dans au moins quatre catégories, avec tarifs gratuits et payants.
- Filtre de catégorie réactif et affichage alternatif si aucun événement ne correspond.
- Favoris ajoutables/retirables depuis une carte ou la page de détail, avec compteur.
- Détail d’un événement accessible depuis sa carte, avec message adapté si l’identifiant est inconnu.
- Navigation vers la page À propos (chargée à la demande) et page 404 pour les URL inconnues.
- Interface responsive, navigation active et présentation en français.

## Structure des composants

- **Header** (`src/app/header/`) : affiche la marque EventHub et les liens de navigation avec un état actif.
- **EventList** (`src/app/event-list/`) : présente le catalogue, les filtres par catégorie et le compteur de favoris.
- **EventCard** (`src/app/event-card/`) : affiche les informations synthétiques d’un événement et émet les actions de favoris.
- **EventDetails** (`src/app/event-details/`) : retrouve un événement à partir de son identifiant de route et affiche ses informations complètes.
- **About** (`src/app/about/`) : présente le projet et est chargée de façon différée par le routeur.
- **NotFound** (`src/app/not-found/`) : propose une page de retour pour les URL qui ne correspondent à aucune route.
- **EventFavorites** (`src/app/event-favorites.ts`) : centralise l’état réactif des favoris partagé entre les pages.
- **Données** (`src/app/events.ts`) : contient les types et les six événements d’exemple.

## Captures d’écran

### Catalogue

![Catalogue des événements](docs/screenshots/catalogue.png)
<img width="1905" height="950" alt="image" src="https://github.com/user-attachments/assets/e89b00d8-404e-4eae-b098-a238a00431b9" />


### Détail d’un événement

![Détail d’un événement](docs/screenshots/detail.png)
<img width="1905" height="962" alt="image" src="https://github.com/user-attachments/assets/265f49b1-ff8d-401c-ad6c-a4d22e8927cc" />


### Présentation EventHub

![Page À propos](docs/screenshots/about.png)
<img width="1901" height="910" alt="image" src="https://github.com/user-attachments/assets/00dc900c-61c1-4880-902c-fb50a5293fb2" />


## Dépôt Git personnel

Créer un dépôt personnel (par exemple `eventhub-angular21-nom-prenom`), puis le relier et publier
le projet :

```bash
git init
git add .
git commit -m "Initialisation du mini-projet EventHub"
git branch -M main
git remote add origin URL_DU_DEPOT
git push -u origin main
```

Prévoir au moins trois commits significatifs au cours du développement.
