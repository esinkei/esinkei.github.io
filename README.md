# sushilkhatri.com

Personal site of Sushil Khatri, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Preview locally

Requires Node 20 or newer.

```sh
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Editing content

All text lives in `src/data/`. Pages render from these files, so a change shows up everywhere it is used.

| To change | Edit |
|---|---|
| Name, email, links, tagline, About, interests, headline facts | `src/data/profile.ts` |
| Education (incl. coursework), experience, skills, honors, workshops, certifications | `src/data/cv.ts` |
| Publications and BibTeX | `src/data/publications.ts` |
| Projects | `src/data/projects.ts` |
| Notes | `src/content/notes/*.md` |

- **Profile links**: set `linkedin`, `orcid`, `scholar` or `researchgate` in `profile.ts`. Each link stays hidden while it is empty. Once set, it appears in the footer (LinkedIn also in the hero, the academic ones on the Publications page) and in the search-engine `sameAs` data.
- **Coursework**: fill `coursework` on an education entry in `cv.ts` to show "Selected coursework: …".
- **CV PDF**: save it as `public/cv/SushilKhatri_CV.pdf`. The download buttons appear once the file exists. Before adding it, check it for a phone number, home address or personal email, including the PDF's author metadata.
- **Projects**: add an entry to `projects.ts`. A Projects section then appears on the home page and the CV, along with a `/projects/` page and nav link.
- **Notes**: copy `src/content/notes/example.md` to a new file and set `draft: false`. Math is written as `$…$` and `$$…$$` and rendered with KaTeX. The `/notes/` page, the nav link and a home section appear once one note is published.
- **Link preview image**: `public/og.png`. After changing the name or eyebrow, regenerate it with `npm run og` and commit it.
- `public/projects.html` and `public/blog.html` are redirect stubs for old addresses and point at `/`.

## Layout

```
src/
  data/        content
  layouts/     Base.astro: <head>, SEO tags, header, footer
  components/  header, footer, theme toggle, entry and publication lists
  pages/       index, cv, publications, 404, projects/, notes/
  content/     notes (Markdown)
  lib/         helpers: CV PDF check, notes, copy-to-clipboard
  styles/      global.css: colour tokens (light and dark) and all styles
scripts/       og-image.mjs: renders public/og.png
public/        files copied as-is: CNAME, favicon, og.png, robots.txt, CV PDF,
               and redirect stubs for the old .html addresses
```

## Deployment

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.

This requires the repository's **Settings → Pages → Build and deployment → Source** to be set to **GitHub Actions**. The custom domain is kept by `public/CNAME`.
