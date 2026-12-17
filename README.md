# Gor Karapetyan — UX/UI Designer Portfolio (React)

A React + Vite version of the portfolio designed in Claude Design.

## Run it

```bash
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
```

Needs Node.js 18 or newer.

## Structure

```
index.html            Page shell, fonts (Inter, Syne) and meta tags
src/main.jsx          Mounts the app
src/Portfolio.jsx     The whole page: layout, content, data and animations
src/index.css         Small global reset
public/assets/        Images (work covers, case study images, game thumbnails)
public/assets/games/  The 38 "Games I helped build" thumbnails
```

## Editing content

Everything lives in `src/Portfolio.jsx`:

- **Texts, projects, experience and education:** in the data arrays inside `renderVals()`
  (search for a project title, a job title or a sentence you want to change).
- **Games list:** `gamesData()` (tab, title, studio, link, description, thumbnail).
- **Colors and theme:** the `themes` object at the top of `renderVals()`; `Cinematic Ruby`
  is the active one (accent `#FF355F`). You can also pass `accent="#..."` to `<Portfolio />` in `main.jsx`.
- **Layout and styles:** the JSX in `render()`; styles are inline, values that change by
  screen size come from `renderVals()` (phone under 720px, tablet under 1024px).

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). In the repository, Settings → Pages → Source must be
set to "GitHub Actions".

For any other static host, run `npm run build` and upload `dist/`. Asset paths are
relative (`base: "./"` in `vite.config.js`), so write image paths as `assets/...`,
without a leading slash.
