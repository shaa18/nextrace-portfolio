# NEXTRACE — Personal Engineering & Technology Portfolio

An independent engineering and technology portfolio for **Shashank Dadhich**, exploring the intersection of infrastructure, software, cloud, AI and product thinking. Built with **Astro 5**, **Tailwind CSS v4**, **TypeScript**, self-hosted typography (`Newsreader`, `IBM Plex Sans`, `IBM Plex Mono`), **Mermaid + inline SVG diagrams**, dark-first theming, and **Pages CMS** compatibility for GitHub Pages.

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run check    # TypeScript + Astro schema check
npm run build    # Typecheck + production static build -> dist/
npm run preview  # Preview built site locally
```

## Content Architecture (Zero-Code Updates)

All site data lives outside UI components inside `src/content/` with strict Zod schema validation (`src/content.config.ts`):

| Content Type | Path | Format |
|---|---|---|
| Profile, positioning, explorations, links | `src/content/profile/site.json` | JSON |
| Projects / Systems library | `src/content/projects/*.yaml` | YAML (one file per project) |
| 10-section Case Studies | `src/content/case-studies/*.md` | Markdown + structured frontmatter + Mermaid |
| Field Notes (articles) | `src/content/field-notes/*.md` | Markdown + frontmatter |
| Milestones (experience, education, certs, etc.) | `src/content/milestones/*.yaml` | YAML (one file per milestone) |

### Using Pages CMS (Optional Git-Based UI)
`.pages.yml` is pre-configured at the repository root. Connect this repository in [Pages CMS](https://pagescms.org/) to add/edit projects, case studies, field notes, milestones, and profile details from your browser without modifying frontend code. Every save commits directly to Git and triggers the GitHub Pages workflow.

### Resume PDF
Place your verified resume PDF under `public/assets/resume/` and set `links.resumePath` in `src/content/profile/site.json` (for example `"/assets/resume/shashank-dadhich-resume.pdf"`). Unconfigured links stay hidden so no broken buttons appear.

## Deploying to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) automatically derives `SITE_URL` and `BASE_PATH` from GitHub Pages (works for both `<user>.github.io/` and `<user>.github.io/<repo>/`).

## Pre-Launch Content Audit Checklist

Every scaffolded entry currently carries `isTemplatePlaceholder: true` so it is clearly marked with a `TEMPLATE` banner and never presents invented claims or metrics:

- [ ] Replace profile copy, location, GitHub, LinkedIn, email, and resume PDF in `src/content/profile/site.json`.
- [ ] Replace/remove sample files in `src/content/projects/`, `src/content/case-studies/`, `src/content/field-notes/`, and `src/content/milestones/`.
- [ ] Verify every claim, date, status (`completed` / `experiment` / `in-progress`), technology, and link.
- [ ] Ensure zero confidential employer or Cisco information is included.
- [ ] Set `isTemplatePlaceholder: false` on every live entry and rebuild (`npm run build`).
