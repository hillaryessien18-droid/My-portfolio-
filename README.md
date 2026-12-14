# Ubong Essien — Developer Portfolio

A fast, single-page, responsive portfolio built with **React 19 + Vite + TypeScript + Tailwind CSS v4**, with Framer Motion animations and lucide-react icons. Light/dark mode, reduced-motion support, and SEO/Open Graph tags are built in.

All content lives in **`src/data/portfolio.ts`** — edit text, projects and links there without touching components.

---

## 1. Fill in your placeholders

Anything written like `[SOMETHING]` is a placeholder. Buttons for LinkedIn and WhatsApp stay hidden until you fill them in.

| What | Where | Notes |
|---|---|---|
| Portrait photo | `public/me.webp` | Replace the placeholder. Portrait crop, about 640×760, WebP, under 100 KB. |
| CV | `public/Ubong-Essien-CV.pdf` | Add this file (exact name). The "Download CV" buttons link to it. |
| Project screenshots | `public/projects/nestfind.webp`, `glowbyyou.webp`, `edumind-ai.webp`, `teamflow.webp` | 1200×750 (16:10), WebP. |
| LinkedIn | `site.linkedin` in `src/data/portfolio.ts` | Full URL, e.g. `https://www.linkedin.com/in/your-name` |
| WhatsApp | `site.whatsapp` in `src/data/portfolio.ts` | `https://wa.me/234XXXXXXXXXX` (country code, no `+` or leading 0) |
| Formspree ID | `site.formspreeId` in `src/data/portfolio.ts` | Create a form at formspree.io; the ID is the part after `/f/`. Until set, the form shows "please email me directly". |
| NYSC start date | `journey` → `[START DATE]` | e.g. `Nov 2025` |
| MEDIXAB dates | `journey` → `[DATES]` | e.g. `2024 – 2025` |
| Freelance dates | `journey` → `[DATES]` | |
| Site URL | `VITE_SITE_URL` env var on Vercel, plus `public/robots.txt` and `public/sitemap.xml` | Defaults to `https://ubong-essien.vercel.app`. Change all three when you get a custom domain. |
| Case-study text | `projects[].caseStudy` | First drafts written from your project bullets — read and adjust. |

To convert images to WebP on Windows: use https://squoosh.app (drag in, choose WebP, quality ~75, download).

---

## 2. Run locally on Windows (PowerShell)

Install **Node.js 22 LTS** from https://nodejs.org and **Git** from https://git-scm.com first.

```powershell
git clone https://github.com/hillaryessien18-droid/My-portfolio-.git
cd My-portfolio-
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173). Edits to `src/data/portfolio.ts` reload instantly.

Other commands:

```powershell
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm run build       # production build into dist/
npm run preview     # serve the production build locally
```

If PowerShell blocks `npm` with "running scripts is disabled", run once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

---

## 3. Deploy to Vercel

1. Push your changes to GitHub (`git add . ; git commit -m "Update content" ; git push`).
2. Go to https://vercel.com → sign in with GitHub → **Add New… → Project**.
3. Import **My-portfolio-**. Vercel detects Vite automatically (build `npm run build`, output `dist`).
4. Under **Environment Variables**, add `VITE_SITE_URL` = your site URL (e.g. `https://ubong-essien.vercel.app`).
5. Click **Deploy**. Every future push to `main` redeploys automatically.

### Custom domain

1. Buy a domain (e.g. from Namecheap, Porkbun or Vercel itself).
2. In Vercel: **Project → Settings → Domains → Add** and enter `yourdomain.com`.
3. At your registrar, add the DNS records Vercel shows you — usually:
   - `A` record, host `@`, value `76.76.21.21`
   - `CNAME` record, host `www`, value `cname.vercel-dns.com`
4. Wait for Vercel to show "Valid Configuration" (minutes to a few hours). HTTPS is automatic.
5. Update `VITE_SITE_URL` in Vercel, plus the URLs in `public/robots.txt` and `public/sitemap.xml`, then redeploy.

---

## 4. CI

`.github/workflows/ci.yml` runs **lint → typecheck → build** on every push and pull request to `main`.

## 5. Checking Lighthouse

After deploying, open the live site in Chrome → DevTools → **Lighthouse** → Mobile → Analyze. Real photos and screenshots should be WebP and reasonably small to keep Performance at 90+.

## Project structure

```
src/
  data/portfolio.ts      ← all content
  components/            ← one file per section
  hooks/useTheme.ts      ← dark mode (saved in localStorage)
  index.css              ← Tailwind theme, colours, fonts
public/                  ← images, CV, favicon, robots.txt, sitemap.xml
```
