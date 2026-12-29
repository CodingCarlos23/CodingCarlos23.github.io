# Carlos Deleon — Personal portfolio

Personal portfolio built with Astro, Three.js, Lucide icons and plain CSS. Generates a static website for GitHub Pages at https://codingcarlos23.github.io/.

## Local development

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Astro (normally http://localhost:4321/). Changes reload automatically.

## Check the production site

```sh
npm test
npm run build
npm run preview
```

The build produces `dist/`. The workflow in `.github/workflows/deploy.yml` runs the calculator tests, builds Astro, and publishes only that output on pushes to `main` or a manual workflow run. In the repository's Settings → Pages, select **GitHub Actions** as the source before deploying. Commit the source files and `package-lock.json`; generated output remains ignored.

## Pages

- `/`: portfolio, research, projects, education, timeline and personal interests.
- `/craters/`: Blender impact-crater experiments, renders and comparison videos.
- `/roulette/`: browser-only odds calculator, with isolated styling and no backend.
- `/studio/`: development-only model and icon review gallery. Available with `npm run dev`; omitted from production builds and previews.

Homepage anchors include `#about`, `#work`, `#projects`, `#education`, `#timeline`, `#what-i-adore`, `#contact` and `#top`. Older education/timeline/interests aliases remain supported.

## Project structure

- `src/pages/`: public Astro routes and a development-only studio route.
- `src/components/`, `src/scripts/`: shared content and procedural 3D scenes.
- `src/layouts/`, `src/styles/`: document layout and responsive styling.
- `src/dev/`: local model studio.
- `public/`: published images, videos, icons and calculator runtime assets. Every file here is public.
- `vendor/roulette-app/`: original calculator HTML, documentation and tests, outside published output.
- `docs/assets/`: asset provenance and development notes, outside website output.
- `archive/`: ignored local-only legacy material and originals, never deployed.

## Calculator source and tests

Vendored from CodingCarlos23/roulette-odds-calculator at commit `43439f8c5bf3935650823a811d21bc1ed5596188`. See `vendor/roulette-app/SOURCE.md`. Upstream updates must be synced explicitly. `npm test` checks the exact browser odds script in `public/roulette-app/roulette.js`.

## Rendering and accessibility

Decorative scenes load when visible and pause offscreen or in hidden tabs. Reduced-motion preferences are respected. Scenes use WebGL, SVG rendering or static fallbacks where applicable. Portfolio content remains usable without 3D. Hero frame supports pointer and keyboard rotation.

## Publication boundaries

The studio, developer documentation, tests, original calculator HTML and archived PDFs are not included in `dist/`. Displayed portraits, videos, logos, scripts and licenses are necessarily public.

Ignored local files are excluded from future normal Git staging; this does not remove copies already present in Git history. Review staged files before committing. No Git-history rewriting has been performed.

## Attribution

Published licenses remain in `public/images/tool-logos/LICENSE.txt` and `public/roulette-app/LICENSE`. Asset source notes are in `docs/assets/`. School and software marks belong to their respective owners; decorative artwork does not imply endorsement.
