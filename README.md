# Portfolio de Noah Le Veve

Mon portfolio de développeur, en français et en anglais, présenté comme une application de streaming musical : mes expériences sont des albums, mes projets des titres et mes compétences des playlists. Chaque terme musical est expliqué à côté, pour qu'un recruteur s'y retrouve sans connaître le concept.

**En ligne :** https://noahxel.github.io/Portfolio/

## Stack

- React 19 et TypeScript, avec Vite
- Tailwind CSS 4, mise en page par container queries (la page s'adapte à la place réelle, que la bibliothèque soit repliée ou le panneau ouvert)
- Formulaire de contact avec EmailJS
- Panneau « Ce que j'écoute » : mon écoute Spotify en direct, servie par un Cloudflare Worker ([now-playing/](now-playing/))
- Déploiement sur GitHub Pages

## Lancer en local

```bash
npm install
npm run dev
```

Les variables sont dans `.env.example`. Sans les clés EmailJS, le formulaire de contact est masqué et le site garde les liens directs. Sans l'adresse du Worker, le panneau d'écoute est masqué.

## Déployer

```bash
npm run deploy   # build, puis publication de dist/ sur la branche gh-pages
```

Une image Docker avec Nginx est aussi fournie (`docker build -t portfolio .`).

## Structure

```
src/
├── content.ts         # tous les textes FR / EN : expériences, projets, compétences
├── lib/               # catalogue, routes, langue, lecteur, écoute Spotify
└── components/
    ├── views/         # une page par fichier : accueil, album, titre, playlist, recherche, contact
    └── …              # barre latérale, barre de lecture, panneau d'écoute
now-playing/           # Worker Cloudflare qui lit mon écoute sur l'API Spotify
public/                # photo, visuels des projets, CV en PDF
```

Pour modifier un texte ou ajouter un projet, tout se passe dans `src/content.ts`.

## Licence

MIT
