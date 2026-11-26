# Copilot instructions

## Project layout

- This is a two-package learning project, not a monorepo-managed build: `fronend/` contains Vite/React and `server/` contains the planned Express/PostgreSQL API.
- Run package commands from the directory of the package you are changing; there is no root `package.json` or workspace script.
- The server has dependencies but no source entry point or run script yet (`server/package.json` only defines the failing placeholder `npm test`).

## Frontend architecture

- `fronend/src/main.jsx` bootstraps React 19 and wraps `App` in `BrowserRouter`.
- `fronend/src/App.jsx` owns top-level routes; `/` currently renders `fronend/pages/PostIndex.jsx`.
- Page components live in `fronend/pages/`; React application/bootstrap code lives in `fronend/src/`.
- `PostIndex` is currently a static CRUD table mock with no state, API calls, or create/edit/delete handlers. Preserve or extend this route rather than inventing routing until the server contract exists.

## Styling and tooling

- Tailwind CSS v4 is enabled by `@tailwindcss/vite` in `fronend/vite.config.js`.
- The Tailwind entry stylesheet is `fronend/styles.css` (`@import "tailwindcss"`); do not assume a conventional Tailwind config file.
- `fronend/index.html` currently references `/src/styles.css`, but that file does not exist; the real stylesheet is `/styles.css`. The React entry itself does not import a stylesheet.
- Use `className`, not the current `class` attributes in `PostIndex.jsx`, when modifying JSX.
- The Vite config also enables the React Compiler via the React plugin/Babel presets. Keep components straightforward and compatible with hook lint rules.

## Dependencies and integration state

- Declared frontend HTTP support is Axios, but no API client or endpoint configuration exists in source yet.
- Declared server stack is Express 5, `cors`, and `pg`; no Express app, PostgreSQL pool, migration, or route source exists yet.
- If server routes are added, make the cross-package API contract explicit (base URL, HTTP methods, response shape, and CORS/origin assumptions) instead of scattering hard-coded URLs.
- `fronend/package.json` spells the folder/product name as `fronend`; retain that package name and directory unless the user explicitly asks for the typo to be fixed.

## Developer commands

- Frontend: `cd fronend && npm install`, `npm run dev`, `npm run build`, `npm run lint`, and `npm run preview`.
- Server: dependencies are installed, but there is currently no valid `npm run` process; add an entrypoint and script before documenting or launching `node`/Express.
- No automated test suite exists: frontend has no test script and server `npm test` is a placeholder. Do not claim test coverage or add a framework casually.

## Change validation

- For frontend edits, run `npm run lint` and `npm run build` from `fronend/`.
- Inspect `fronend/vite.config.js` and `fronend/package.json` together when changing build plugins or dependencies; this project uses Vite 8 and the React Compiler preset.
