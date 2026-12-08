# Portfolio — Marie Celine Cyuzuzo (CC.DEV)

A personal developer portfolio built as a **pure React 18 + Tailwind CSS** project.
Components live in real `.jsx` files under `src/`. React, ReactDOM, Babel and Tailwind
are vendored locally, so there is no Vite, no bundler, no build step and no external
requests. `npm start` runs a tiny dependency-free Node server that serves the files
so the browser can load the JSX modules.

## Palette

White canvas, near-black headings, slate grays for surfaces and copy, and sky blue
(`#0ea5e9`) as the accent. A dark theme mirrors the same tokens and is toggled from
the navigation bar. The preference persists in `localStorage` and falls back to the
operating system setting on first visit.

## Structure

```
my portifolio/
├── index.html                 # Metadata, icon sprite, vendor scripts, React entry
├── package.json               # "npm start" runs the local server
├── scripts/start.js           # Dependency-free static server + browser opener
├── src/
│   ├── main.jsx               # Mounts <App /> into #root
│   ├── App.jsx                # Top-level app, theme, scroll observers
│   ├── data.js                # Profile/project/content constants
│   └── components/            # Header, Hero, About, Credentials, Projects,
│       │                      # Stack, Contact, Footer, SectionHead, Icon
├── assets/
│   ├── css/styles.css         # Small custom layer: reveal, glow, caret, print
│   ├── js/loader.js           # No-build module loader (transpiles + resolves imports)
│   ├── vendor/                # Local React, ReactDOM, Babel and Tailwind scripts
│   └── images/
│       ├── profile-transparent.png # Portrait with transparent background
│       └── profile-square.jpg      # Square crop for social previews
└── 118e6d5b-…-1_all_2232.jpg  # Original source photograph
```

Components live in `src/components/` and are imported with ES module syntax.
`assets/js/loader.js` fetches each `.jsx` module, transpiles it in the browser with
Babel (React + CommonJS) and resolves relative imports against the importing file —
so the multi-file app runs with no bundler and no build step.

## Running it

Run `npm start` from this folder. It starts a small Node server at
`http://localhost:5173/` and opens your browser. There is no npm install, Python,
Vite or build step. Double-clicking `index.html` will not work because the browser
needs HTTP to load the separate `.jsx` files.

## Deploying

Upload the folder as-is to any static host — GitHub Pages, Netlify, Vercel or
Cloudflare Pages. Nothing needs to be compiled.

## Before you deploy

1. **Contact inbox** — replace `CONTACT_EMAIL` in `src/data.js`.
2. **Social profiles** — replace `PROFILE_URL` and the LinkedIn/X URLs in `src/data.js`.
3. **Repository links** — point each "View repository" link at the real repo in
   `src/components/Projects.jsx`.
4. **Project content** — edit the `PROJECTS`, `STACK`, `TIMELINE` and `VALUES`
   arrays in `src/data.js`.

## Features

- Responsive from 360px to ultrawide, with a mobile navigation drawer
- Light / dark theme switch with no flash of the wrong theme on load
- Scroll-spy navigation and IntersectionObserver reveal animations
- Searchable, technology-filterable project grid with an empty state
- Contact form validation, `mailto:` composer, email copy button and character counter
- Inline SVG icon sprite — no icon font
- Print stylesheet for exporting the CV to PDF

## Browser support

Current evergreen browsers (Chrome, Edge, Firefox, Safari). The page uses React 18,
Tailwind CSS, CSS custom properties and `IntersectionObserver`.
