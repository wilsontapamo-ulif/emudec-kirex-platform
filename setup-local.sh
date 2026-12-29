#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Node.js 20.9+ est requis"; exit 1; }
command -v npm >/dev/null || { echo "npm est requis"; exit 1; }
if [ ! -f .env ]; then cp .env.example .env; echo "Configure DATABASE_URL dans .env puis relance ce script."; exit 1; fi
npm install
npm run db:generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev
