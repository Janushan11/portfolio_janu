# Janushan Kalaikumar: Developer Portfolio

Personal portfolio of **Janushan Kalaikumar**, full-stack developer (MERN · Spring Boot + React) with QA automation experience.
Live: https://portfolio-janu-nine.vercel.app

## Tech

A static site with no framework runtime:

- `index.html`: the single-page portfolio (hero, about, skills, experience, projects, education, contact)
- `qa-experience.html`: details of the QA internship at Bohar Solutions
- `assets/css/input.css` → compiled to `assets/css/styles.css` with **Tailwind CSS v3** (dark mode via the `dark` class)
- `assets/js/projects.js`: **project data** (the single source for the project cards and the details modal)
- `assets/js/main.js`: theme toggle, typing effect, mobile menu, scroll spy, reveal animations, project filter and modal, contact form
- `assets/img/`: optimised WebP images, generated SVG project covers, favicon and OG image
- `Janushan_Kalaikumar_Resume.pdf`: the downloadable CV

## Editing

```bash
npm install          # installs the Tailwind CLI (dev only)
npm run watch:css    # rebuild CSS while editing
npm run build:css    # minified build; commit assets/css/styles.css
npm run dev          # local server on http://localhost:5173
```

The compiled `styles.css` is committed, so Vercel needs no install step.
To add a project, add an entry to `assets/js/projects.js`.
To update the CV, replace `Janushan_Kalaikumar_Resume.pdf` (and the copy in `public/`).

### Contact form

The form opens the visitor's email app (`mailto:`) by default. To send messages directly instead,
fill in `publicKey` and `templateId` in `EMAILJS_CONFIG` in `assets/js/main.js`. The EmailJS script then loads automatically.

## Deployment (Vercel)

`vercel.json` runs `build.sh`, which copies `public/*` into the root, and serves the repository root.
Keep `public/qa-experience.html` and `public/Janushan_Kalaikumar_Resume.pdf` in sync with the root copies.
