# Local Admin Server Client

[**English**](README.md) | [**简体中文**](README.zh-CN.md) | [**日本語**](README.ja-JP.md) | [**한국어**](README.ko-KR.md) | [**Español**](README.es-ES.md) | [**Deutsch**](README.de-DE.md) | [**Back to Home**](README.md)

---

## 📋 Présentation du Projet

Ceci est un projet frontend de système de gestion backend moderne basé sur React + TypeScript + Vite, fournissant un support complet de fonctionnalités backend pour LocalAI Studio, y compris la gestion des utilisateurs, la gestion des œuvres, la gestion des points, la gestion des tâches et bien plus encore.

## 🛠️ Stack Technologique

- **Framework**: React 19 + TypeScript
- **Outil de Construction**: Vite
- **Bibliothèque de Composants UI**: Ant Design 6
- **Stylisme**: Tailwind CSS
- **Routage**: React Router DOM 7
- **Client HTTP**: Axios
- **Qualité du Code**: ESLint

## ✨ Fonctionnalités

### 🔐 Système d'Authentification des Utilisateurs
- Connexion Sécurisée: Chiffrement de mot de passe RSA-OAEP
- Protection Captcha: Empêcher les attaques par force brute
- Gestion des Tokens: Mécanisme de rafraîchissement automatique
- Contrôle des Permissions: Protection des routes privées
- Inscription des Utilisateurs

### 📊 Gestion du Backend
- **Tableau de Bord**: Aperçu des données
- **Gestion des Utilisateurs**: Opérations CRUD complètes
- **Gestion des Œuvres**: Prévisualisation d'images/vidéo, téléchargement de fichiers
- **Gestion des Points**: Gestion des points utilisateur
- **Gestion des Tâches**: Suivi de l'état des tâches
- **Configuration des Modèles AI**: Gestion des paramètres de modèle
- **Paramètres**: Configuration du système

### 🎨 Fonctionnalités UI
- Design Réactif: S'adapter à différentes tailles d'écran
- UI Moderne: Basée sur Ant Design
- Mappage d'État: Codes d'état en anglais à affichage en chinois
- Troncature Intelligente: Troncature automatique des IDs et UUIDs longs
- Copie en Un Clic: Cliquer pour copier le contenu complet

## 📁 Structure du Projet

```
user-admin-server-clint/
├── public/                # Actifs statiques
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/              # Lié à l'API
│   │   ├── axios.ts      # Configuration de l'instance Axios
│   │   └── openapi.json  # Documentation API
│   ├── components/       # Composants communs
│   │   ├── Header.tsx    # Navigation d'en-tête
│   │   ├── Layout.tsx    # Composant de mise en page
│   │   └── Sidebar.tsx   # Barre latérale
│   ├── pages/            # Composants de page
│   │   ├── Dashboard.tsx # Page d'accueil
│   │   ├── Login.tsx     # Page de connexion
│   │   ├── Register.tsx  # Page d'inscription
│   │   ├── Users.tsx     # Gestion des utilisateurs
│   │   ├── Works.tsx     # Gestion des œuvres
│   │   ├── Points.tsx    # Gestion des points
│   │   ├── Tasks.tsx     # Gestion des tâches
│   │   ├── AIModels.tsx  # Configuration des modèles AI
│   │   └── Settings.tsx  # Paramètres
│   ├── routes/           # Configuration des routes
│   │   └── index.tsx
│   ├── utils/            # Fonctions utilitaires
│   │   └── passwordEncryptor.ts # Utilitaire de chiffrement de mot de passe
│   ├── App.tsx           # Composant racine
│   └── main.tsx          # Fichier d'entrée
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Démarrage Rapide

### Exigences
- Node.js >= 18
- pnpm >= 8

### Installer les Dépendances
```bash
pnpm install
```

### Mode Développement
```bash
pnpm dev
```

### Compiler pour la Production
```bash
pnpm build
```

### Aperçu du Résultat de Compilation
```bash
pnpm preview
```

### Linter le Code
```bash
pnpm lint
```

## 📡 Configuration API

Le projet utilise `/api` comme chemin de base, configuré dans `src/api/axios.ts`:

```typescript
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  withCredentials: true,
});
```

Pour modifier l'adresse du backend, mettez à jour la configuration `baseURL`.

## 🔧 Configuration

### Configuration Vite
- Port du serveur de développement: Par défaut 5173
- Proxy: Configurer le proxy API dans `vite.config.ts`

### Variables d'Environnement
Créez des fichiers `.env`, `.env.development`, `.env.production` pour configurer les variables d'environnement.

## 📝 Guide de Développement

### Ajouter de Nouvelles Pages
1. Créez un nouveau composant de page dans `src/pages/`
2. Ajoutez la configuration de route dans `src/routes/index.tsx`
3. (Si nécessaire) Ajoutez le menu de navigation dans `src/components/Sidebar.tsx`

### Faire des Appels API
Utilisez l'instance `api` exportée depuis `src/api/axios.ts` pour les requêtes HTTP:

```typescript
import api from '../api/axios';

const response = await api.get('/your-endpoint');
```

## 📄 Licence

[MIT License](LICENSE)

## 🤝 Contribuer

Les Issues et Pull Requests sont les bienvenus!

## 📮 Contact

Si vous avez des questions, contactez-nous par:
- Envoyant un Issue
- Envoyant un e-mail

---

## 🌍 Autres Langues

- [English](README.md)
- [简体中文](README.zh-CN.md)
- [日本語](README.ja-JP.md)
- [한국어](README.ko-KR.md)
- [Español](README.es-ES.md)
- [Deutsch](README.de-DE.md)

---

[**Back to Top ↑**](#local-admin-server-client)
