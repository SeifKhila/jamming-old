# Jammming — Gemma Ready

This package is prepared to deploy from scratch.

## 1) Install & run locally
```bash
npm install
npm start
```

## 2) Spotify settings (REQUIRED)
- Add these **Redirect URIs** in your Spotify Developer Dashboard → Your App → *Edit Settings*:
  - `http://localhost:3000/`
  - `https://seifkhila.github.io/jamming/`
- Open `src/util/Spotify.js` and paste your **Client ID** in:
```js
const clientId = 'YOUR_SPOTIFY_CLIENT_ID_HERE';
```

## 3) Deploy to GitHub Pages
```bash
npm run deploy
```
Then GitHub → **Settings → Pages**: Source = `gh-pages` / `(root)`.

Visit: https://seifkhila.github.io/jamming/

---

### What I changed
- `package.json`: set `homepage`, added `gh-pages`, added `predeploy`/`deploy` scripts.
- `public/404.html`: SPA fallback to avoid 404 on refresh.
- `src/util/Spotify.js`: normalized `redirectUri`, left a **client ID placeholder** for you.
- CSS theme: subtle brand refresh (navy background, mint accent).


**Note:** Your Spotify `clientId` has been pre-filled in `src/util/Spotify.js`.