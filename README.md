# Job Board Application 💼

Une application web complète de gestion d'offres d'emploi développée avec React et Node.js.

## 📋 Table des matières

- [Aperçu](#aperçu)
- [Technologies utilisées](#technologies-utilisées)
- [Fonctionnalités](#fonctionnalités)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [API Endpoints](#api-endpoints)
- [Base de données](#base-de-données)
- [Structure du projet](#structure-du-projet)
- [Workflow Git](#workflow-git)
- [Contribution](#contribution)

## 🎯 Aperçu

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

## Fonctionnalités

### Pour les entreprises
-  Créer et publier des offres d'emploi
-  Gérer les informations de l'entreprise
-  Consulter les candidatures reçues
-  Modifier/supprimer les offres

### Pour les candidats
-  Parcourir les offres d'emploi
-  Rechercher par critères (titre, localisation, entreprise)
-  Postuler aux offres avec un message personnalisé
-  Gérer son profil utilisateur

### Fonctionnalités générales
-  Interface responsive
-  API RESTful
-  Relations entre entités (entreprises, emplois, utilisateurs, candidatures)
-  Gestion d'erreurs robuste

## 🏗 Architecture

L'application suit une architecture client-serveur avec une séparation claire entre le frontend et le backend :

```
jobboard/
├── frontend/    # Application React
├── backend/     # API Node.js/Express
└── database/    # Scripts SQL et schémas
```

## 🚀 Installation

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
1. Créer une base de données MySQL nommée `jobboard4`
2. Importer le schéma depuis `database/Untitled.sql`
3. Configurer les paramètres de connexion dans `backend/app/config/db.config.js`

### Variables d'environnement
Créer un fichier `.env` dans le dossier backend :
```env
DB_HOST=localhost
DB_USER=mysql
DB_PASSWORD=2410
DB_NAME=jobboard4
PORT=4000
```

## 🎮 Utilisation

### Démarrer le backend
```bash
cd backend
node server.js
```
Le serveur sera accessible sur `http://localhost:4000`

### Démarrer le frontend
```bash
cd frontend
npm run dev
```
L'application sera accessible sur `http://localhost:5173`

## 📡 API Endpoints

### Jobs
- `GET /api/jobs` - Récupérer tous les emplois
- `GET /api/jobs/:id` - Récupérer un emploi par ID
- `POST /api/jobs` - Créer un nouvel emploi
- `PUT /api/jobs/:id` - Mettre à jour un emploi
- `DELETE /api/jobs/:id` - Supprimer un emploi

### Companies
- `GET /api/companies` - Récupérer toutes les entreprises
- `GET /api/companies/:id` - Récupérer une entreprise par ID
- `POST /api/companies` - Créer une nouvelle entreprise
- `PUT /api/companies/:id` - Mettre à jour une entreprise
- `DELETE /api/companies/:id` - Supprimer une entreprise

### Users
- `GET /api/users` - Récupérer tous les utilisateurs
- `GET /api/users/:id` - Récupérer un utilisateur par ID
- `POST /api/users` - Créer un nouvel utilisateur
- `PUT /api/users/:id` - Mettre à jour un utilisateur
- `DELETE /api/users/:id` - Supprimer un utilisateur

### Applications
- `GET /api/applications` - Récupérer toutes les candidatures
- `GET /api/applications/:id` - Récupérer une candidature par ID
- `POST /api/applications` - Créer une nouvelle candidature
- `PUT /api/applications/:id` - Mettre à jour une candidature
- `DELETE /api/applications/:id` - Supprimer une candidature

## 🗄️ Base de données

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

## 📁 Structure du projet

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
│           ├── Footer.jsx
│           ├── Navbar.jsx
│           └── Searchbar.jsx
└── database/
    ├── Untitled.sql
    └── Untitled.png
```

## 🔄 Workflow Git

Le projet utilise une branche principale `main` et des branches de fonctionnalités. Consultez `GIT_WORKFLOW.md` pour plus de détails sur le processus de contribution.

### Branches actuelles
- `main` - Branche principale
- `btn-apply` - Fonctionnalité de candidature

## 🤝 Contribution

1. Fork le projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Notes de développement

### Scripts disponibles

#### Frontend
- `npm run dev` - Démarrer le serveur de développement
- `npm run build` - Construire l'application pour la production
- `npm run lint` - Vérifier la qualité du code
- `npm run preview` - Prévisualiser la build de production

#### Backend
- `node server.js` - Démarrer le serveur

### Ports par défaut
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`
- Base de données: `localhost:3306`

## 🐛 Problèmes connus

- Les messages d'erreur contiennent parfois des expressions familières (ex: "mon pote", "lol") qui devraient être standardisées
- La validation des données pourrait être renforcée
- L'authentification n'est pas encore implémentée

## 📄 Licence

Ce projet est développé dans le cadre d'un projet étudiant à Epitech.

---

**Équipe de développement**: EpitechMscProPromo2028
**Repository**: T-WEB-501-NAN_1
