# Aria Voss — Portfolio

A dark, futuristic portfolio site built with React + Vite, featuring an
interactive 3D wireframe scene (Three.js) in the hero.

## Project structure

```
src/
  data/content.js     ← all editable content: name, bio, projects, skills, links
  components/         ← one component per section (Nav, Hero, About, Work, Skills, Contact, Footer)
  App.jsx             ← composes the page
  index.css           ← design tokens + all styles
```

**To make this your own, start with `src/data/content.js`.** That's where your
name, bio, project list, skills, and social links live — you shouldn't need to
touch component code for basic edits. Swap the `.portrait` placeholder block in
`About.jsx` for a real `<img>` tag when you have a headshot, and replace the
letter "glyphs" in `Work.jsx` / `content.js` with project screenshots the same
way.

## Run it locally

Requires [Node.js](https://nodejs.org) 18+.

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/`. Preview it locally with:

```bash
npm run preview
```

## Deploying

This is a static site (no server/backend needed), so any static host works.

### Vercel (recommended, easiest)
1. Push this project to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Vite — framework preset "Vite", build command
   `npm run build`, output directory `dist`. Click Deploy.

### Netlify
1. Push to GitHub (or drag-and-drop the `dist/` folder after running
   `npm run build` at [app.netlify.com/drop](https://app.netlify.com/drop)).
2. If connecting a repo: build command `npm run build`, publish directory `dist`.

### GitHub Pages
1. `npm install -D gh-pages`
2. Add to `package.json` scripts: `"deploy": "npm run build && gh-pages -d dist"`
3. Set `base: '/your-repo-name/'` in `vite.config.js`.
4. Run `npm run deploy`.

## Notes

- Fonts (Space Grotesk, Inter, JetBrains Mono) load from Google Fonts via
  `index.html` — no local font files needed.
- The 3D scene respects `prefers-reduced-motion` and cleans up its WebGL
  context on unmount.
- Nav collapses to a mobile menu under 640px; layout is responsive down to
  small phones.
