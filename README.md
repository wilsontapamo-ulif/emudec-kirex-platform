# EMUDEC × KIREX — nouvelle plateforme Next.js + PostgreSQL

Projet reconstruit sur une architecture moderne : **Next.js App Router + TypeScript + React + Prisma ORM + PostgreSQL**.

## Modules inclus
- Site public responsive, navigation et bouton de don persistant.
- Présentation des quatre axes : Éducation, Nutrition, Santé et Protection ; page détaillée Éducation.
- Dons : formulaire, génération d'une référence unique et reçu imprimable avec le numéro de récépissé fourni dans le projet de référence.
- Ateliers de lecture à Yaoundé et Douala : consultation, inscriptions publiques, capacité et pointage des présences dans l'administration.
- Boutique : produits physiques et PDF, prix FCFA, panier, livraison ou retrait.
- Administration protégée : connexion, tableaux des dons, ateliers/présences, commandes et catalogue.
- API REST pour authentification, dons, ateliers, inscriptions, commandes et administration.

## Prérequis
- Node.js 20.9 ou supérieur
- npm 10+
- Un serveur PostgreSQL 16 installé et démarré. TablePlus est un client graphique : il ne fournit pas le serveur PostgreSQL.

## Installation locale
- Windows : double-cliquer `setup-local.bat`.
- macOS/Linux : lancer `./setup-local.sh`.
- Ou exécuter manuellement les commandes ci-dessous :
```bash
cp .env.example .env
# Créer la base emudec_kirex dans TablePlus et configurer DATABASE_URL dans .env
npm install
npm run db:generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```
Ouvrir ensuite http://localhost:3000.

## Compte administrateur de test
- Email : `admin@emudec.local`
- Mot de passe : `EmudecTest2026!`

Changer le mot de passe et `AUTH_SECRET` avant toute exposition publique.

## PostgreSQL
Configuration PostgreSQL locale recommandée :
- base : `emudec_kirex`
- hôte : `localhost`
- port : `5432`
- utilisateur et mot de passe : ceux définis lors de l’installation de PostgreSQL.

Voir `INSTALLATION-WINDOWS-TABLEPLUS.md` pour les étapes détaillées.

## Paiements — mode démonstration
Les formulaires enregistrent des dons/commandes avec statut `PENDING`. Aucun débit n'est réalisé. Les connexions MTN MoMo, Orange Money, carte bancaire et virement doivent être activées avec un prestataire autorisé, des identifiants marchands, webhooks et HTTPS. Ne pas présenter les transactions de démonstration comme des paiements reçus.

## À finaliser avant production
- Ajouter les identifiants de paiement et les webhooks vérifiés.
- Configurer SMTP/SMS, stockage privé des PDF et livraison.
- Ajouter les écrans d'administration de création/édition d'ateliers et de produits, exports, rôles détaillés, récupération de mot de passe, journal d'audit, rate limiting et protection CSRF renforcée.
- Valider les contenus, dates, tarifs, points de retrait, politique de confidentialité et consentement parental.
- Déployer avec PostgreSQL managé, HTTPS, sauvegardes et secrets de production.

## Limite d'environnement de construction
Le projet source est prêt, mais l'environnement de cette session ne dispose ni de Docker/PostgreSQL, ni d'un cache npm ; l'accès au registre npm est bloqué par DNS. Les dépendances Next.js/Prisma ne peuvent donc pas être installées ni démarrées ici. Après installation dans un environnement disposant d'Internet et d'un serveur PostgreSQL, les commandes ci-dessus lancent l'application.
