# Portfolio — M.S. Applications

A static portfolio site — plain HTML, CSS and JavaScript, no build step.

## Edit your content
- **Projects, skills:** `projects.js` — every card, filter, stat and the featured spotlight are generated from this file. Set `featured: true` on the project you want spotlighted.
- **Project illustrations:** `graphics.js` — each project picks one with `graphic: "queue"` (or `library`, `guide`, `assistant`) in `projects.js`. A `cover:` image replaces it.
- **Essays:** `posts.js` — the Writing section and each article page (`post.html?id=...`) are built from this file. Formatting rules are at the top of the file.
- **Intro, research interests, about, education:** `index.html` — replace the `[bracketed]` placeholders.
- **Files:** put your CV (`resume.pdf`), writing samples, posters and cover images in `assets/`.

## Preview locally
Run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Publish (free)
- **GitHub Pages:** push this folder to a repo → Settings → Pages → deploy from the `main` branch.
- **Netlify / Vercel:** drag and drop this folder.

Each project has a shareable link, e.g. `yoursite.com/#project-2` opens that project directly.
