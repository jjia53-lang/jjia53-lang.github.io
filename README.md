# Alfred Jia Portfolio

Bilingual (`/cn/`, `/en/`) personal portfolio for management consulting,
digital transformation, ERP / SAP and enterprise AI roles. Next.js App Router,
static export to GitHub Pages.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000/cn/` or `http://localhost:3000/en/`.

To preview the exact static export instead:

```bash
npm run build
npx serve out   # then open http://localhost:3000/cn/
```

## Validation

```bash
npm run lint
npm run build
```

## Where content lives

| What | File |
| --- | --- |
| Hero, about, experience, skills, contact, SEO | `content/cn/*.ts`, `content/en/*.ts` (keep both in sync) |
| Case studies | `content/projects/{cn,en}/*.ts` |
| Case-study diagrams | `components/diagrams/ProjectDiagram.tsx` (labels come from each case file) |
| Resume PDFs, headshot, QR code | `content/assets.ts` + files in `public/` |
| Work samples (SAP, Python, SQL, R, Tableau, Excel, PowerPoint …) | `content/portfolio.ts` |

Assets set to `null` are simply not rendered — no "coming soon" placeholders
reach the live site. A WeChat QR code appears on the homepage contact band and
the contact page once `wechatQrCode` points to an image under `public/`.

### Assets / config you still need to provide

| Item | Where | Notes |
| --- | --- | --- |
| WeChat QR | `public/images/wechat-qr.png` + set `wechatQrCode` in `content/assets.ts` | Square PNG/JPG, preferably ≥320px |
| JIMU demo URL | `jimuClawDemo` in `content/assets.ts` | Optional public link |
| JIMU GitHub | `jimuClawGithub` in `content/assets.ts` | Optional public repo |
| Work samples | `public/portfolio/` + entries in `content/portfolio.ts` | Anonymize client data first |
| Real form submit | `.env.local` Formspree or Web3Forms (see `.env.example`) | Without this, the form stays mailto-only |

### Adding a work sample

1. Remove client data, then put the file in `public/portfolio/` (or use an
   external link such as Tableau Public or GitHub).
2. Add an entry to `content/portfolio.ts` with `published: true` and the
   matching `skillIds` (ids from `content/<locale>/skills.ts`; add a new skill
   item there first for R, Tableau, etc.).
3. The sample then shows next to that skill on the homepage and in a
   "Work samples" grid on `/projects/`.

## Canonical URL

Canonical links, Open Graph URLs and the sitemap use
`https://jjia53-lang.github.io`. If a custom domain is added later (with a
`public/CNAME`), build with `NEXT_PUBLIC_SITE_URL=https://your-domain`.

## Publishing

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds
the static export and publishes it automatically. Work on a branch until the
changes are ready to go live.
