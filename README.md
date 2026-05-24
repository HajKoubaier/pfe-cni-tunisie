# 🇹🇳 Portail de la CNI Tunisie (Version Architecturée)

Ce dépôt contient le code source divisé et architecturé du portail modernisé pour le **Centre National de l'Informatique (CNI)**. Le projet est proprement séparé en trois parties distinctes : **Frontend**, **Backend**, et **Database**.

---

## 🚀 Guide Rapide de Lancement (Toutes les commandes)
Voici toutes les commandes nécessaires pour démarrer et exécuter le projet sur votre machine locale.

---

### 📥 1. Cloner le Projet / تحميل المشروع
Tout d'abord, téléchargez le code source sur votre machine :
```bash
git clone https://github.com/HajKoubaier/pfe-cni-tunisie.git
cd pfe-cni-tunisie
```

---

### 🗄️ 2. Restauration de la Base de Données (Database) / استرجاع قاعدة البيانات
Le projet utilise **MongoDB** pour l'historique et les configurations du portail.

1. Assurez-vous que votre serveur local **MongoDB** est en cours d'exécution (généralement sur `mongodb://127.0.0.1:27017`).
2. Ouvrez un terminal et exécutez ces commandes :
```bash
# Entrer dans le dossier Database
cd Database

# Importer les données initiales du portail (site_data.json) dans MongoDB
node restore.js

# (Optionnel) Importer depuis le dump alternatif
node restore_mongo.cjs
```
*(Après exécution, vous devriez voir un message confirmant l'importation réussie des données).*

---

### ⚙️ 3. Démarrer le Serveur Backend (IA & API) / تشغيل الخادم الخلفي
Le Backend gère les requêtes API, la connexion à la base de données et l'interaction avec le Chatbot Intelligent (Gemini, OpenAI, Groq).

Dans un terminal (après être retourné à la racine du projet ou directement) :
```bash
# Se déplacer dans le dossier Backend
cd ../Backend

# Installer les packages et dépendances nécessaires
npm install

# Créer votre fichier de configuration local (Copier le modèle)
copy .env.example .env.local
# (Sur Mac/Linux utilisez: cp .env.example .env.local)
```

> 💡 **NOTE IMPORTANTE SUR LA SÉCURITÉ :** 
> Ouvrez le fichier `.env.local` nouvellement créé dans `Backend/` et ajoutez vos clés API de l'IA (comme `GEMINI_API_KEY`, `OPENAI_API_KEY`, ou `GROQ_API_KEY`).

Ensuite, lancez le serveur :
```bash
# Lancer le serveur backend
npm start
```
*(Le serveur démarrera sur le port `3005` par défaut).*

---

### 🖥️ 4. Démarrer le Frontend (Interface Utilisateur) / تشغيل واجهة المستخدم
Le Frontend est développé avec React et Vite.

Ouvrez un **NOUVEAU terminal** (tout en laissant le terminal du backend tourner), puis exécutez :
```bash
# Se déplacer dans le dossier Frontend
cd ../Frontend

# Installer les dépendances
npm install

# Lancer l'application web en mode développement
npm run dev
```

Une fois démarré, ouvrez votre navigateur et accédez à l'adresse locale affichée (généralement **`http://localhost:5173`**).

---

## 🛠️ Résumé de toutes les commandes à la suite :

| Dossier | But de la commande | Commande à exécuter |
| :--- | :--- | :--- |
| **Database** | Restauration MongoDB | `cd Database && node restore.js` |
| **Backend** | Installation dépendances | `cd Backend && npm install` |
| **Backend** | Fichier d'environnement | `copy .env.example .env.local` |
| **Backend** | Lancer le serveur | `npm start` (ou `node server.cjs`) |
| **Frontend** | Installation dépendances | `cd Frontend && npm install` |
| **Frontend** | Lancer l'interface | `npm run dev` |

---

### 🌟 Fonctionnalités incluses :
- **Chatbot Intelligent :** Intégration de l'IA pour répondre aux questions des citoyens.
- **Gestion Administrative :** Dashboard complet pour la mise à jour dynamique du portail.
- **Séparation Propre :** Une architecture moderne facilitant la maintenance et le déploiement.
