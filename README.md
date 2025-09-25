#  Projet Gestion de Tâches

Application web complète de gestion de tâches avec authentification, permissions et suivi en temps réel.  
Le projet regroupe **Backend (Node.js/Express + Prisma + MySQL)** et **Frontend (React + Vite + Tailwind CSS)** dans un seul repo.

---

## Description

Cette application permet de :
- Créer, modifier et supprimer des tâches.  
- Gérer des utilisateurs avec authentification par JWT.  
- Attribuer des tâches à un utilisateur.  
- Définir des permissions (édition, suppression, partage).  
- Suivre le statut d’une tâche : `À faire`, `En cours`, `Terminé`.  
- Consulter et gérer la base de données avec Prisma.  

---

## Structure du projet

Projet-Gestion-Tache/
├── backend/ # Code serveur Node.js/Express/Prisma/MySQL
├── frontend/ # Code client React + Vite + Tailwind CSS
└── README.md # Documentation du projet



---


---

## Configuration

### Backend : fichier `.env` à créer dans `/backend`
```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/todo_db"
JWT_SECRET="votre_secret_jwt"
PORT=3000


git clone https://github.com/Alou66/Projet-Gestion-Tache.git
cd Projet-Gestion-Tache



cd backend
npm install
npx prisma migrate dev   # applique les migrations
npm run dev              # démarre le serveur (http://localhost:3000)



cd frontend
npm install
npm run dev              # démarre l’app React (http://localhost:5173)


Technologies utilisées
Backend

Node.js

Express.js

Prisma ORM

MySQL

JWT (authentification)

Frontend

React

Vite

Tailwind CSS
    

    Scripts utiles
Backend

npm run dev → démarre le serveur en développement

npx prisma migrate dev → applique les migrations Prisma

npx prisma studio → interface graphique pour la BDD

Frontend

npm run dev → lance le serveur React

npm run build → construit l’app pour la production