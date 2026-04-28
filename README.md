# BeMyBaby

PWA React (Vite) pour accompagner la grossesse : profil, listes, rendez-vous, Firestore + Firebase Auth.

## Démarrage

1. Copie `.env.example` vers `.env` et renseigne les clés Firebase (`VITE_*`).
2. `npm install` puis `npm run dev`.
3. Build : `npm run build` — sortie dans `dist/`.
4. Après toute modification de `.env`, **redémarre** `npm run dev` (Vite ne recharge pas les secrets à chaud).

### Erreur `auth/api-key-not-valid`

- Vérifie dans la console Firebase (**Paramètres du projet** → **Tes applications** → appli Web) que **toute** la config est recopiée dans `.env`.
- Dans **Google Cloud Console** → **APIs et services** → **Identifiants** → ta clé API : pour tester en local, mets les restrictions d’application sur **Aucune**, ou **Référents HTTP** avec `http://localhost:5173/*` (et ton domaine de prod). Assure-toi que l’**API Identity Toolkit** est activée pour le projet.

## Déploiement Firebase

Après toute modification des chemins ou types de documents Firestore, déploie les règles : `firebase deploy --only firestore:rules`, puis hébergement si besoin : `firebase deploy --only hosting`.
