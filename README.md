# Alfred Jia Portfolio

Bilingual personal portfolio for management consulting, digital transformation,
SAP, data, and enterprise AI work.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000/cn/` for Chinese or
`http://localhost:3000/en/` for English.

## Validation

```bash
npm run lint
npm run build
```

The production build is a static export in `out/`.

## Publishing

Every push to `main` runs the GitHub Pages workflow in
`.github/workflows/deploy-pages.yml`. The workflow installs dependencies,
builds the static export, and publishes the result automatically.
