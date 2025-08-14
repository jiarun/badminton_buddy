# Badminton Kids — Cross‑platform (iOS, Android, Web)

Kid‑friendly app for registering players, scoring badminton matches (singles/doubles), tracking stats, and picking **Best Player of the Week** by number of wins.

## Features
- Player registration (name, age, avatar), clubs/teams
- Live scoring: start/pause/end; rally scoring to 21, win by 2 (cap 30)
- Data storage in Firebase (players, clubs, matches)
- Leaderboard + weekly best (Monday–Sunday)
- History of finished matches
- Parent portal notes and safety checklist

## Tech Stack
- Expo (React Native) for iOS/Android/Web
- Firebase (Auth: anonymous, Firestore, Storage)
- TypeScript

## Quick Start
1. Install tools: `npm i -g expo-cli` (or use `npx expo` commands).
2. Create `.env` from example and fill your Firebase web config.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run:
   ```bash
   npm run start     # open Dev Tools
   npm run web       # run in browser
   npm run ios       # run on iOS simulator/device
   npm run android   # run on Android emulator/device
   ```

## Firebase Setup
- Create a Firebase project, enable **Authentication → Anonymous**.
- Create **Cloud Firestore** in test mode (tighten rules before production).
- Copy project config to `.env` (see `.env.example`).
- Deploy `firestore.rules` once ready.

## Notes
- This is a functional starter. Replace temporary inputs (e.g., comma‑separated player IDs in Match Setup) with a nicer picker and avatars.
- For COPPA/GDPR‑K compliance, consult counsel. Keep data minimal and add parental consent flows before launch.
