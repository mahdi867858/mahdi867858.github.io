# Mumshad Chowdhury Mahdi — Portfolio Setup, Assets & GitHub Pages Guide

This workspace contains **two synchronized deliverables**:

1. **`3d-portfolio-main/`** — Full **Next.js 16 + Chibi3D + Three.js** interactive portfolio configured for static export (`output: "export"` -> `out/`), featuring all 8 sections on `/` (Home, About Me, Education, Skills, Projects, Research, Career Goals, Contact) plus dedicated routes (`/about`, `/projects`, `/contact`, `/resume`, `/blogs`).
2. **`academic-html/`** — Standalone **Plain HTML5 + CSS3 + Vanilla JS** portfolio (`index.html`, `about.html`, `projects.html`, `contact.html`) that opens directly in any browser or deploys to GitHub Pages with zero build step.

---

## 1. Personal Assets Already Configured

* **Profile Portrait:**
  Copied from `3d-portfolio-main/Mumshad Chowdhury mahdi pic/Mumshad Chowdhury Mahdi pic.png` to:
  * `3d-portfolio-main/public/assets/profile/mahdi-portrait.png`
  * `academic-html/assets/profile/mahdi-portrait.png`
* **Project Artwork & Diagrams:**
  * `bornocompiler/` — custom cover SVG + resized architecture diagram `pipeline.png` (from `D:\BornoCompiler\diagrams\fig_6_6_pipeline.png`)
  * `imposter/`, `profile-card/`, `supabase-imposter-platform/` — custom local SVG previews

## 2. Optional Details to Add Later

* **CV / Resume PDF:**
  Place your PDF at `3d-portfolio-main/public/Mumshad_Chowdhury_Mahdi_CV.pdf` and set `cvAvailable: true` in `3d-portfolio-main/src/data/config.ts`.
* **Imposter Game & Supabase Imposter Platform URLs:**
  Add confirmed GitHub and Netlify URLs inside `3d-portfolio-main/src/data/projects.tsx` and `academic-html/{index,projects}.html`.
* **Research Publications:**
  Once publication count and bibliographic details are confirmed, populate `RESEARCH_PUBLICATIONS` in `3d-portfolio-main/src/data/constants.ts` and update the Publications card in `academic-html/{index,projects}.html`.

---

## 3. Running Locally & Building

### Next.js 3D Portfolio (`3d-portfolio-main/`)
```bash
cd "3d-portfolio-main"
corepack pnpm install
corepack pnpm dev        # http://localhost:3000
corepack pnpm typecheck  # TypeScript check
corepack pnpm lint       # ESLint check
corepack pnpm build      # Generates static export in out/
```

### Plain HTML Site (`academic-html/`)
Open `academic-html/index.html` directly in your browser, or serve locally via:
```bash
npx serve academic-html
```

---

## 4. Deploying to GitHub Pages

1. Push `3d-portfolio-main/` contents to `main` in your GitHub repository (e.g. `mahdi867858.github.io` or a repo subpath).
2. Under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy-pages.yml` builds `out/` and publishes it automatically.
