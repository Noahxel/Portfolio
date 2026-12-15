# Portfolio — Noah Le Veve

Mon portfolio de développeur full stack web & mobile, en français et en anglais.

**En ligne :** https://noahxel.github.io/Portfolio/

## Stack

- React 19 + TypeScript, bundlé avec Vite
- Tailwind CSS 4
- Formulaire de contact via EmailJS (facultatif)
- Déploiement sur GitHub Pages (`gh-pages`), image Docker + Nginx en option

## Lancer en local

```bash
npm install
npm run dev
```

Le formulaire de contact n'apparaît que si les variables EmailJS sont définies. Copier `.env.example` en `.env` et le remplir ; sans elles, le site affiche seulement les liens directs (e-mail, Malt, LinkedIn).

## Déployer

```bash
npm run deploy   # build puis publication de dist/ sur la branche gh-pages
```

Avec Docker (site servi à la racine) :

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio
```

## Structure

```
src/
├── content.ts        # tous les textes FR / EN, projets, expériences, compétences
├── lib/i18n.tsx      # langue courante (navigateur, puis choix mémorisé)
└── components/       # une section par fichier : Hero, Projects, Experience…
public/
├── images/           # photo et visuels des projets
└── cv/               # CV en PDF (FR / EN)
```

Pour modifier un texte ou ajouter un projet, tout se passe dans `src/content.ts`.

## Licence

MIT
