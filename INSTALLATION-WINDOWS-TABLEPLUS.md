# Installation Windows — EMUDEC × KIREX

## Important : TablePlus et PostgreSQL
TablePlus est un client graphique pour gérer une base de données. Il ne remplace pas le serveur PostgreSQL. Il faut donc avoir un serveur PostgreSQL installé et démarré sur le PC (ou accessible sur le réseau). TablePlus sert à s'y connecter et à exécuter le SQL.

## 1. Créer la base dans TablePlus
1. Ouvre TablePlus et connecte-toi à ton serveur PostgreSQL (souvent `localhost`, port `5432`).
2. Ouvre une requête SQL et exécute :

```sql
CREATE DATABASE emudec_kirex;
```

Si la base existe déjà, ne relance pas cette commande.

## 2. Configurer le projet
1. Ouvre le fichier `.env` dans le dossier du projet (copie `.env.example` en `.env` s'il n'existe pas).
2. Remplace `CHANGE_ME` par le mot de passe réel de ton utilisateur PostgreSQL. Si ton utilisateur n'est pas `postgres`, remplace aussi ce nom.
3. Exemple :

```env
DATABASE_URL="postgresql://postgres:TON_MOT_DE_PASSE@localhost:5432/emudec_kirex?schema=public"
AUTH_SECRET="remplace-par-une-cle-aleatoire-longue-de-32-caracteres-minimum"
ADMIN_EMAIL="admin@emudec.local"
ADMIN_PASSWORD="EmudecTest2026!"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Si le mot de passe contient des caractères spéciaux (`@`, `#`, `/`, `:`...), encode-les dans l'URL ou choisis un mot de passe de développement sans ces caractères.

## 3. Installer et lancer
- Installe Node.js 20.9 ou supérieur.
- Double-clique sur `setup-local.bat`.
- Le script installe les paquets npm, génère Prisma, crée les tables, insère les données de démonstration et lance Next.js.
- Ouvre `http://localhost:3000`.

Compte administrateur de démonstration :
- Email : `admin@emudec.local`
- Mot de passe : `EmudecTest2026!`

## 4. Vérifier la base dans TablePlus
Rafraîchis la connexion `emudec_kirex`. Les tables Prisma apparaîtront dans le schéma `public` après les migrations.

## Dépannage
- `P1001`: PostgreSQL n'est pas démarré ou le port/adresse sont incorrects.
- `P1000`: identifiants PostgreSQL incorrects.
- `database does not exist`: crée `emudec_kirex` dans TablePlus.
- `npm install` échoue : vérifie la connexion Internet et le registre npm (`npm config get registry`).

Les paiements sont en mode démonstration : aucun débit réel n'est effectué.
