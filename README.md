# Personal site — Aly Shariff

Minimal portfolio built with React 19, Vite, and Tailwind CSS v4.

## Requirements

Node.js 20.19+ or 22.12+ (see `.nvmrc`). If you use nvm:

```bash
nvm install && nvm use
```

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs to build/
npm run preview    # serve the production build locally
```

## Editing content

All site content — experience, publications, projects, skills, and contact
links — lives in [`src/data/content.js`](src/data/content.js). Edit that file;
the components render whatever it contains.

## Adding blog posts

`/blog` currently renders a "Coming soon" placeholder from
[`src/Pages/BlogPage.jsx`](src/Pages/BlogPage.jsx). To add posts, create a
posts array (or MDX files) and add a `/blog/:slug` route in
[`src/App.jsx`](src/App.jsx).

## Deploying

Configured for Netlify via `netlify.toml`: builds with `npm run build`,
publishes `build/`, and rewrites all paths to `index.html` so client-side
routes like `/blog` resolve on direct visits.
