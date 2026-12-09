# Maintaining the Site

Notes for updating content and styles. For an overview of the project, see the [README](../README.md).

## Commands

```bash
npm run dev     # dev server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

The site is hosted on Vercel.

## Project Structure

```
app/
  layout.js               Root layout: fonts, metadata, analytics
  page.js                 Homepage and section/nav wiring
  not-found.js            404 page
  projects/[slug]/page.js Project case-study route
  globals.css             Reset, theme tokens, and shared neon primitives
src/
  components/             One component per section, each with its own CSS
  data/
    projectList.js        Project cards shown on the homepage
    projectDetails.js     Long-form case-study content and screenshots
    techStack.js          Skills & Tools groups (mirrors the resume)
    resume.js             Path to the resume PDF
  assets/                 Fonts, images, and project screenshots
public/                   Static files, including the resume PDF
docs/                     README preview image and these notes
```

## Updating Content

**Add a project.** Add a card to `src/data/projectList.js` with a unique `slug`, then add a matching entry under that slug in `src/data/projectDetails.js`. For screenshots, save images to `src/assets/images/projects/<slug>/`, import them in `projectDetails.js`, and list them in the project's `screenshots` array. The comment at the top of that file explains the fields.

**Update skills.** Edit `src/data/techStack.js`. It mirrors the skills section of the resume, so keep the two in step.

**Update the resume.** Replace `public/Zach-Moodie-Resume.pdf`, keeping the same filename. The header and contact links both point to it.

**Update the README preview.** Replace `docs/preview.jpg` with a 1440×900 screenshot of the homepage.

## Styling

- Theme colors, the type scale, and spacing are CSS custom properties in `:root` in `app/globals.css`.
- Fonts are set once in `app/layout.js` and used everywhere through `--font-display`, `--font-body`, and `--font-mono`. To change a font, edit only `layout.js`.
- The shared building blocks live at the bottom of `app/globals.css`: `.neon-panel`, `.fx-scanlines`, `.fx-corner`, `.status-chip`, `.glitch`, `.terminal-line`, `.btn-neon`, and `.section-head`. Prefer them over new one-off styles.
- Any new animation is covered by the global `prefers-reduced-motion` rule. JavaScript-driven scrolling should go through `scrollToElement` in `src/utils/scroll.js`, which respects the same preference.
