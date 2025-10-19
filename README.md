# Job Board Application

Une application web complète de gestion d'offres d'emploi développée avec React et Node.js.

## Table des matières

- [Aperçu](#aperçu)
- [Technologies utilisées](#technologies-utilisées)
- [Fonctionnalités](#fonctionnalités)
- [Architecture](#architecture)
- [Installation](#installation) - _comptes utilisateurs ici_
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [API Endpoints](#api-endpoints)
- [Base de données](#base-de-données)
- [Structure du projet](#structure-du-projet)
- [Workflow Git](#workflow-git)
- [Contribution](#contribution)

## Aperçu

Job Board est une plateforme permettant aux entreprises de publier des offres d'emploi et aux candidats de postuler. L'application offre une interface moderne et intuitive pour la gestion complète du processus de recrutement.

## 🛠 Technologies utilisées

### Frontend

- **React 19** - Bibliothèque JavaScript pour l'interface utilisateur
- **Vite** - Outil de build rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **Axios** - Client HTTP pour les appels API
- **ESLint** - Linter pour la qualité du code

### Backend

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Sequelize** - ORM pour MySQL
- **MySQL** - Base de données relationnelle
- **CORS** - Gestion des requêtes cross-origin
- **bcrypt** - Hachage des mots de passe
- **jsonwebtoken** - Authentification JWT
- **cookie-parser** - Gestion des cookies
- **multer** - Upload de fichiers

## Fonctionnalités

### Pour les entreprises

- Créer et publier des offres d'emploi
- Gérer les informations de l'entreprise (profil complet avec description, SIRET, localisation)
- Consulter les candidatures reçues
- Modifier/supprimer les offres
- Interface de profil entreprise moderne et professionnelle
- Système d'entreprise partenaire

### Pour les candidats

- Parcourir les offres d'emploi
- Rechercher par critères (titre, localisation, entreprise)
- Postuler aux offres avec un message personnalisé
- Gérer son profil utilisateur

### Fonctionnalités générales

- Interface responsive avec Tailwind CSS
- API RESTful avec messages d'erreur professionnels
- Système d'authentification avec JWT et cookies
- Relations entre entités (entreprises, emplois, utilisateurs, candidatures)
- Gestion d'erreurs robuste et standardisée
- Upload d'images de profil
- Système d'approbation des entreprises

## Architecture

L'application suit une architecture client-serveur avec une séparation claire entre le frontend et le backend :

```
jobboard/
├── frontend/    # Application React
├── backend/     # API Node.js/Express
└── database/    # Scripts SQL et schémas
```

## Installation

### Prérequis

- Node.js (v16 ou supérieur)
- MySQL (v8 ou supérieur)
- npm ou yarn

### 1. Cloner le repository

```bash
git clone https://github.com/EpitechMscProPromo2028/T-WEB-501-NAN_1.git
cd T-WEB-501-NAN_1
```

### 2. Installation du backend

```bash
cd backend
npm install
```

### 3. Installation du frontend

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### Base de données

1. Créer une base de données MySQL nommée `jobboard`
2. Importer le schéma depuis `database/Untitled.sql`
3. Configurer les paramètres de connexion dans `backend/app/config/db.config.js`

### Variables d'environnement

Fichier `.env` dans le dossier backend :

```env
MYSQL_USER=<user>
MYSQL_PASSWORD=<password>
MYSQL_TABLE=<table>
JWT_TOKEN=<une clé bien forte>
```

-> à toi de choisir les noms mathis

## Comptes Utilisateurs / Candidats / Admin

Tous les mots de passe sont : 225566 (pour que tu puisses tester)
Email admin : admin@joboard.com
Email candidat (au hasard) : emily.johnson@email.com
Email entreprise (au hasard) : jobs@greentech.fr

Il y a déjà différents jobs ect... de postés pour que tu puisses tester

## Utilisation

### Démarrer le backend

```bash
cd backend
node server.js
```

### Démarrer le frontend

```bash
cd frontend
npm run dev
```

Accessible sur `http://localhost:5173`

## API Endpoints

### Jobs

- `GET /api/jobs` - Récupérer tous les emplois
- `GET /api/jobs/:id` - Récupérer un emploi par ID
- `POST /api/jobs` - Créer un nouvel emploi
- `PUT /api/jobs/:id` - Mettre à jour un emploi
- `DELETE /api/jobs/:id` - Supprimer un emploi

### Companies

- `GET /api/compagnies` - Récupérer toutes les entreprises
- `GET /api/compagnies/:id` - Récupérer une entreprise par ID avec ses jobs
- `POST /api/compagnies` - Créer une nouvelle entreprise
- `POST /api/compagnies/login` - Connexion entreprise
- `PUT /api/compagnies/:id` - Mettre à jour une entreprise
- `DELETE /api/compagnies/:id` - Supprimer une entreprise et ses données liées

### Users

- `GET /api/users` - Récupérer tous les utilisateurs (protégé)
- `GET /api/users/:id` - Récupérer un utilisateur par ID (protégé, admin uniquement)
- `POST /api/users` - Créer un nouvel utilisateur
- `POST /api/users/login` - Connexion utilisateur (plus utilisée, ne comporte pas de faille bien sûr)
- `POST /api/users/unified-login` - Connexion unifiée (user ou company)
- `POST /api/users/logout` - Déconnexion
- `GET /api/users/checkAuth` - Vérifier la validité du token (protégé)
- `GET /api/users/getInfos` - Récupérer les infos de l'utilisateur connecté (protégé)
- `PUT /api/users/:id` - Mettre à jour un utilisateur (protégé)
- `DELETE /api/users/:id` - Supprimer un utilisateur (protégé, admin uniquement)
- `POST /api/users/upload-profile-image` - Upload d'image de profil (protégé)

### Applications

- `GET /api/applications` - Récupérer toutes les candidatures avec informations associées
- `GET /api/applications/:id` - Récupérer une candidature par ID avec user et job
- `GET /api/applications/user/:userId` - Récupérer les candidatures d'un utilisateur
- `POST /api/applications` - Créer une nouvelle candidature
- `PUT /api/applications/:id` - Mettre à jour une candidature
- `DELETE /api/applications/:id` - Supprimer une candidature

## Base de données

### Modèle de données

Le schéma de la base de données comprend 4 tables principales :

- **companies** - Informations des entreprises
- **jobs** - Offres d'emploi
- **users** - Utilisateurs de la plateforme
- **applications** - Candidatures aux offres

### Relations

- Une entreprise peut avoir plusieurs emplois (1:N)
- Un utilisateur peut avoir plusieurs candidatures (1:N)
- Un emploi peut avoir plusieurs candidatures (1:N)

## Structure du projet

```
jobboard/
├── README.md
├── GIT_WORKFLOW.md
├── backend/
│   ├── server.js
│   └── app/
│       ├── config/
│       │   └── db.config.js
│       ├── controllers/
│       │   ├── applications.controller.js
│       │   ├── companies.controller.js
│       │   ├── jobs.controller.js
│       │   └── users.controller.js
│       ├── middleware/
│       │   ├── auth.middleware.js
│       │   └── role.middleware.js
│       ├── models/
│       │   ├── index.js
│       │   ├── applications.models.js
│       │   ├── companies.models.js
│       │   ├── jobs.models.js
│       │   └── users.models.js
│       └── routes/
│           ├── applications.routes.js
│           ├── companies.routes.js
│           ├── jobs.routes.js
│           └── users.routes.js
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── index.html
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── assets/
│       └── components/
│           ├── BigCard.jsx
│           ├── Card.jsx
│           ├── CardCompanies.jsx
│           ├── Footer.jsx
│           ├── FormApply.jsx
│           ├── Navbar.jsx
│           ├── Photo_profil.jsx
│           ├── Register.jsx
│           ├── RegisterApply.jsx
│           ├── Searchbar.jsx
│           ├── SignIn.jsx
│           ├── TutoJob.jsx
│           ├── User.jsx
│           ├── admin_components/
│           │   ├── CreateUser.jsx
│           │   ├── ListCompanies.jsx
│           │   └── ListUser.jsx
│           └── companies_components/
│               ├── Company.jsx
│               ├── CompanyJobs.jsx
│               └── CompanyProfil.jsx
└── database/
    ├── Untitled.sql
    └── Untitled.png
```

---

**Équipe de développement**: EpitechMscProPromo2028
**Repository**: T-WEB-501-NAN_1
