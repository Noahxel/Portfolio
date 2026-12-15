# « Ce que j'écoute » : branchement Spotify

Le site affiche ton titre en cours et tes dernières écoutes Spotify. Il ne parle pas directement à Spotify : il passe par ce petit Worker Cloudflare (gratuit), qui garde tes clés secrètes. Tant que le Worker n'est pas branché, le bouton n'apparaît pas.

## Avant de commencer

- **Spotify Premium** sur ton compte : une app Spotify de niveau « Personal » ne fonctionne que si son propriétaire est Premium. Sinon, toutes les requêtes sont refusées (403).
- Un compte **Cloudflare** (gratuit).
- Compte environ 15 minutes.

## 1. Créer l'app Spotify

1. Va sur https://developer.spotify.com/dashboard et clique sur **Create app**.
2. **Nom** : sans le mot « Spotify » (règle de Spotify), par exemple « Portfolio de Noah ». Description au choix.
3. **Redirect URI** : `http://127.0.0.1:8888/callback`, exactement, puis **Add**.
4. Coche **Web API**, accepte les conditions et enregistre.
5. Sur la page de l'app, vérifie que **Web API tier** indique **Personal**.

## 2. Renseigner les clés

Ouvre `now-playing/.env` et remplis `SPOTIFY_CLIENT_ID` et `SPOTIFY_CLIENT_SECRET`, que tu trouves dans **Settings**. Ce fichier n'est jamais commité. Ne colle jamais le secret ailleurs, ni dans une conversation, ni dans le code.

## 3. Autoriser l'accès et mettre en ligne

Dans le dossier `now-playing/` :

```sh
npm install
npm run authorize        # Spotify s'ouvre : accepte. Le jeton est écrit dans .env.
npx wrangler login
npx wrangler kv namespace create TOKENS
```

La dernière commande affiche un `id` : colle-le dans `wrangler.toml` à la place de `REPLACE_WITH_THE_KV_NAMESPACE_ID`. Puis :

```sh
npm run secrets          # envoie les 3 clés au Worker, sans copier-coller
npm run deploy
```

`deploy` affiche une adresse du type `https://noah-now-playing.<ton-compte>.workers.dev`.

L'accès demandé est en lecture seule : le titre en cours et les écoutes récentes, rien d'autre.

## 4. Brancher le site

Dans `Portfolio/.env`, ajoute `VITE_NOW_PLAYING_URL=` suivi de l'adresse du Worker, puis reconstruis le site (`npm run build`, ou `npm run deploy` pour le mettre en ligne).

## Tous les 6 mois

Spotify fait expirer l'autorisation au bout de 6 mois. Le panneau affiche alors « momentanément indisponibles ». Relance `npm run authorize`, puis `npm run secrets`. Pas besoin de redéployer.

## En cas de problème

`npm run logs` affiche les erreurs du Worker en direct. Le visiteur ne voit qu'un message générique ; la vraie cause est dans ces logs :

- `forbidden` (403) : compte sans Premium, scope manquant (refais `npm run authorize`), ou compte qui n'est pas celui du propriétaire de l'app.
- `reauthorize` : autorisation expirée ou retirée. Relance `npm run authorize` puis `npm run secrets`.
- `config` : Client ID ou secret erronés dans `.env`. Corrige-les puis `npm run secrets`.
- `quota` : quota de ton compte développeur dépassé. Le Worker cesse d'appeler Spotify jusqu'à la fin du délai indiqué par Spotify.
- `rate_limited` : trop de requêtes en peu de temps. Le Worker attend le délai demandé, puis reprend seul.

## Bon à savoir

- Tes écoutes deviennent publiques : n'importe quel visiteur voit ton titre en cours et tes 10 derniers morceaux. Pour couper, retire la ligne `VITE_NOW_PLAYING_URL` du `.env` et redéploie le site.
- Le Worker interroge Spotify au plus une fois toutes les 30 secondes, et ne stocke que ton jeton, jamais tes écoutes.
- Une app « Personal » est réservée à un usage personnel et non commercial, ce qui correspond à afficher tes propres écoutes sur ton site.
- La lecture sur le site passe par le lecteur officiel de Spotify : un extrait de 30 secondes, ou le titre complet si le visiteur est connecté à Spotify dans son navigateur.
