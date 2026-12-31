# Pranav Gunhal — Research website

Academic personal website built with Next.js. Content is adapted from the supplied November 2026 CV.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Editing content

- `src/app/content.js`: research, publications, manuscripts, presentations, and technical experience.
- `src/app/page.jsx`: bio, education, educational tools, leadership, and profile links.
- `src/app/globals.css`: responsive layout and typography.
- `docs/cv.tex`: current CV source, compiled with `tectonic docs/cv.tex --outdir public` to update `public/cv.pdf`.

Keep manuscript submission and review statuses separate from published papers. Update dates and the footer as the content changes.

## Static hosting / GitHub Pages

```sh
npm run build
```

The generated `out/` directory can be hosted on GitHub Pages or any static host. For a project site such as `pgunhal.github.io/devsite/`, set the repository path at build time:

```sh
NEXT_PUBLIC_BASE_PATH=/devsite npm run build
```

For a user site (`pgunhal.github.io`) or custom domain, leave `NEXT_PUBLIC_BASE_PATH` unset. Deploy the contents of `out/` using the host's static publishing workflow. The website requires no server at runtime.

The live website is https://pgunhal.github.io/. Source lives in `pgunhal/devsite`; its static export is published to the root of `pgunhal/pgunhal.github.io` on `main`.

## UCSC portfolio

The dedicated page at `/ucsc-portfolio/` is implemented in `src/app/ucsc-portfolio/page.jsx`. It keeps the homepage intact. Its images and writing sample are in `public/portfolio/`; the Unreel presentation photograph is reused from `public/images/`. The reading-tool screenshot comes from the project README. The HAX illustration is Figure 2 of the public arXiv paper; no private chess-tutor deployment or screenshot is included. Unreel interface and system diagrams are rendered from `insta-research/Scripts/poster.pdf`. The coverage figure is rendered from page 12 of the supplied CCSC manuscript. The user confirmed submission to CCSC Southwest 2027 and leadership of its research and writing. Update the manuscript status when a decision arrives.
