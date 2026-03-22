# Maison Noir Barber

Application vitrine premium de réservation pour un barber shop moderne, construite avec Next.js App Router, TypeScript et Tailwind CSS.

## Stack

- Next.js 16
- TypeScript
- Tailwind CSS 4
- composants UI locaux inspirés de `shadcn/ui`
- stockage local navigateur pour la démo des réservations

## Lancement

```bash
npm install
npm run dev
```

## Fonctionnement

- `/` : landing page premium
- `/prestations` : catalogue des services
- `/reservation` : formulaire de réservation en mode démo locale
- `/admin` : lecture et gestion locale des réservations enregistrées dans le navigateur

## Note démo

Les réservations sont stockées dans le `localStorage` du navigateur.
Elles restent visibles tant que le stockage local n’est pas vidé.
