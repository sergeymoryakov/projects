# CLAUDE.md: projects (portfolio)

- GitHub: https://github.com/sergeymoryakov/projects (public)
- Live: https://sergeymoryakov.github.io/projects/
- Stack: React 18, TypeScript, Material UI 5, Vite 5

## Run and check
- `npm install`, then `npm run dev`
- Before a commit: `npm run build` and `npm run lint`; check at 375 px and desktop width.

## Deploy
- GitHub Pages serves the `gh-pages` branch. `npm run deploy` builds `dist/` and pushes it there, so it publishes immediately: **ask first**.
- `main` holds the source only. Vite `base` is `/projects/`.

## Structure
- `src/data/data.ts`: the project list (`display`, `featured`)
- `src/theme.ts`: UI kit v0.2 colors, fonts and focus outline
- `src/Components/`: header, logo, card, footer
- `src/assets/fonts/`: Inter (Latin characters only) and its licence
- `public/images/`: card screenshots, 640 × 401 px JPEG

## Rules
- Navy text on orange, never white. Take colors from `src/theme.ts`.
- No phone numbers or private e-mail addresses in screenshots.
- Large upgrades (React 19, Material UI 9, Vite 8) are postponed on purpose.
