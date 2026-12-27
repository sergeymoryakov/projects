# Projects: web portfolio

A one-page portfolio of my web projects. Each card shows a screenshot, a short description, the technologies used, and links to the live site and its code.

**Live:** <https://sergeymoryakov.github.io/projects/>

## Built with

React, TypeScript, Material UI and Vite. The Inter font is stored in the project (SIL Open Font License).

## Run it locally

You need [Node.js](https://nodejs.org/).

```
npm install
npm run dev
```

Then open the address shown in the Terminal.

## Add or change a project

1. Edit the list in `src/data/data.ts`.
2. Put a screenshot (640 × 401 px, JPEG) in `public/images/`.

- `display: false` hides a card.
- `featured: true` puts it first, in the order of the list. The other cards are sorted by title.

## License

MIT
