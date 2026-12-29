@echo off
setlocal
cd /d "%~dp0"
echo ==========================================
echo EMUDEC KIREX - Installation locale Windows
echo ==========================================
where node >nul 2>nul || (echo ERREUR: Node.js 20.9+ est requis. & pause & exit /b 1)
where npm >nul 2>nul || (echo ERREUR: npm est introuvable. & pause & exit /b 1)
if not exist .env (
  copy .env.example .env >nul
  echo Fichier .env cree. Ouvre-le et renseigne le mot de passe PostgreSQL.
  notepad .env
  echo Appuie sur une touche apres avoir enregistre .env.
  pause >nul
)
echo.
echo Installation des dependances npm...
npm install || (echo Echec npm install. Verifie ta connexion Internet. & pause & exit /b 1)
echo.
echo Generation du client Prisma...
npm run db:generate || (pause & exit /b 1)
echo.
echo Creation / mise a jour du schema PostgreSQL...
npx prisma migrate dev --name init || (echo Verifie que PostgreSQL est demarre et que DATABASE_URL est correcte dans .env. & pause & exit /b 1)
echo.
echo Creation du compte administrateur et des donnees de demonstration...
npm run db:seed || (pause & exit /b 1)
echo.
echo Demarrage de EMUDEC KIREX...
npm run dev
