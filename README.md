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

`/ucsc-portfolio/` presents Intervene / Collaborate / Recommend through an accessible project selector, original research figures, and a four-stage Unreel intervention illustration. Direct project links use `#unreel`, `#hax`, and `#articulation`. The writing sample remains visible alongside every project. Its components are in `src/components/portfolio/`; its scoped stylesheet is `src/app/ucsc-portfolio/console.css`. The academic homepage is unchanged.

Research presentation data lives in `src/data/portfolio/`. `scripts/export-portfolio-data.py` exports sanitized aggregates and saved benchmark examples from the local research checkouts; see [the implementation report](docs/ucsc-portfolio-implementation.md) for source inventory, conversion commands, limitations, media counts, and checks. Downloadable copies of these data are in `public/portfolio/data/`.

The CCSC writing sample remains unchanged and submitted to CCSC Southwest 2027. The updated CV source is compiled into `public/cv.pdf`. Neither raw participant material nor the private chess-tutor deployment is published.
