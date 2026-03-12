# Contentieux SIDO – CXS

POC d'application de consultation des dossiers contentieux, développé avec Nuxt 3 et le design system Lucie (thème Klesia).

## 📋 Description

Cette application permet de consulter (read-only) les données métier des dossiers en contentieux depuis une base MySQL existante :

- **Dossiers contentieux** : Liste paginée avec recherche par SIREN
- **Échéanciers** : Associés à chaque dossier
- **Historique des échéances** : Détail de chaque échéance en modal

## 🚀 Stack technique

- **Frontend** : Nuxt 3 (Vue 3)
- **Package Manager** : pnpm
- **Design System** : Lucie (thème Klesia)
  - `@projetlucie/lc-front-theme`
  - `@projetlucie/lc-front-components`
- **Base de données** : MySQL (lecture seule)

## 📦 Installation

```bash
# Cloner le projet
git clone <repository-url>
cd contentieux-sido-cxs

# Installer les dépendances
pnpm install

# Copier le fichier d'environnement
cp .env.example .env

# Configurer les variables d'environnement dans .env
```

## ⚙️ Configuration

Créer un fichier `.env` à la racine du projet avec les variables suivantes :

```env
# Serveur de base de données
DB_HOST=SLRE7BDD160
DB_PORT=3306

# Identifiants de connexion
DB_USER=CXSRE701
DB_PASSWORD=votre_mot_de_passe

# Nom de la base de données
DB_NAME=CXSRE701
```

## 🏃 Développement

```bash
# Lancer le serveur de développement
pnpm dev

# L'application est accessible sur http://localhost:3000
```

## 🏗️ Build de production

```bash
# Construire l'application
pnpm build

# Prévisualiser le build
pnpm preview
```

## 📁 Structure du projet

```
contentieux-sido-cxs/
├── assets/
│   └── css/
│       └── main.css          # Styles globaux
├── components/
│   ├── AppHeader.vue         # Header avec nom app + environnement
│   ├── AppBreadcrumbs.vue    # Fil d'Ariane
│   └── EcheanceDetailModal.vue # Modal détail échéance
├── layouts/
│   └── default.vue           # Layout principal
├── pages/
│   ├── index.vue             # Liste des dossiers
│   └── dossiers/
│       └── [siren]/
│           └── [numeroProcedure].vue # Détail dossier
├── server/
│   ├── api/
│   │   ├── dossiers/
│   │   │   ├── index.get.ts  # GET /api/dossiers
│   │   │   └── [siren]/
│   │   │       └── [numeroProcedure]/
│   │   │           ├── index.get.ts      # Détail dossier
│   │   │           └── echeanciers.get.ts # Échéanciers
│   │   └── echeanciers/
│   │       └── [siren]/
│   │           └── [numeroProcedure]/
│   │               └── [noEchr]/
│   │                   └── echeances.get.ts # Échéances
│   └── utils/
│       └── db.ts             # Pool de connexions MySQL
├── types/
│   ├── database.ts           # Types TypeScript des entités
│   └── table-headers.ts      # Configuration des colonnes
├── utils/
│   └── formatters.ts         # Fonctions de formatage
├── nuxt.config.ts            # Configuration Nuxt
├── package.json
└── README.md
```

## 📊 Modèle de données

### CXS_DOSSIERS_CONTENTIEUX

Table principale des dossiers en contentieux.

- Clé primaire : `SIREN` + `NUMERO_PROCEDURE`

### CXS_ECHEANCIER

Échéanciers associés aux dossiers.

- Clé primaire : `SIREN` + `NUMERO_PROCEDURE` + `NO_ECHR_PCTX`

### CXS_HISTORIQUE_ECHEANCES

Historique détaillé des échéances.

- Clé primaire : `SIREN` + `NUMERO_PROCEDURE` + `NO_ECHR_PCTX` + `NO_ECHC_PCTX`

## 🔗 API Endpoints

| Méthode | Endpoint                                                     | Description                |
| ------- | ------------------------------------------------------------ | -------------------------- |
| GET     | `/api/dossiers`                                              | Liste paginée des dossiers |
| GET     | `/api/dossiers/:siren/:numeroProcedure`                      | Détail d'un dossier        |
| GET     | `/api/dossiers/:siren/:numeroProcedure/echeanciers`          | Échéanciers d'un dossier   |
| GET     | `/api/echeanciers/:siren/:numeroProcedure/:noEchr/echeances` | Échéances d'un échéancier  |

### Paramètres de pagination (GET /api/dossiers)

| Paramètre  | Type     | Défaut | Description       |
| ---------- | -------- | ------ | ----------------- |
| `page`     | number   | 1      | Numéro de page    |
| `limit`    | number   | 20     | Éléments par page |
| `sortBy`   | string   | SIREN  | Colonne de tri    |
| `sortType` | asc/desc | asc    | Direction du tri  |
| `siren`    | string   | -      | Filtre par SIREN  |

## 🎨 Design System Lucie

L'application utilise les composants du design system Lucie :

- `LcTable` : Tableaux avec pagination serveur
- `LcModal` : Modales pour le détail

Le thème Klesia est appliqué via les CSS de `@projetlucie/lc-front-theme`.

## 🔒 Sécurité

- Application 100% read-only
- Pas d'authentification (POC)
- Les credentials MySQL sont stockés côté serveur uniquement

## 📝 Licence

Projet interne Klesia - POC Vibe Coding SIDO
