# Zach Moodie | Front-End Designer & Developer

I bridge the gap between design and development, turning complex functionality into intuitive digital experiences. This repo is the source for my portfolio.

**[View the live site → zachmoodie.com](https://www.zachmoodie.com)**

[![Homepage of zachmoodie.com](docs/preview.jpg)](https://www.zachmoodie.com)

## What's Inside

- **Homepage** with intro, about, skills, projects, and contact sections, plus scroll-aware numbered navigation
- **Project case studies** covering the problem, a screenshot gallery, the stack, key features, and engineering highlights
- **Resume**, linked from the header and the contact section
- **Custom 404 page** that echoes the path you tried to reach

## Highlights

- **Statically generated case studies.** Each `/projects/[slug]` page is pre-rendered at build time from plain data files, and unknown slugs fall through to the 404 instead of rendering on demand.
- **A design system without a CSS framework.** Notched neon panels, status chips, glitch display type, terminal lines, and buttons are shared primitives in `app/globals.css`, reused by every page so nothing drifts.
- **Scroll animations with no JavaScript.** Section reveals use native scroll-driven CSS animations (`animation-timeline: view()`), and browsers without support simply show the content.
- **Motion that respects the user.** `prefers-reduced-motion` turns off every animation in CSS, and the JavaScript smooth scrolling checks the same preference.
- **Fonts as one setting.** Display, body, and monospace faces are loaded once through `next/font` and consumed as CSS variables, so the type can be swapped in a single file.
- **Optimized images.** Screenshots are imported statically, so `next/image` knows their dimensions and serves responsive sizes with blur placeholders.

## Built With

- [Next.js 16](https://nextjs.org/) (App Router) and React 19
- Plain CSS, one stylesheet per component
- `next/font` with Thunder, Barlow, and Geist Mono
- Font Awesome icons
- Deployed on [Vercel](https://vercel.com/)

## Running Locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). For notes on updating projects, skills, and the resume, see [docs/MAINTAINING.md](docs/MAINTAINING.md).

## Get in Touch

- Portfolio: [zachmoodie.com](https://www.zachmoodie.com)
- Resume: [zachmoodie.com/Zach-Moodie-Resume.pdf](https://www.zachmoodie.com/Zach-Moodie-Resume.pdf)
- LinkedIn: [linkedin.com/in/zachmoodie](https://linkedin.com/in/zachmoodie)
- Email: [dev@zachmoodie.com](mailto:dev@zachmoodie.com)

## Usage

This is my personal portfolio. You're welcome to read the code and learn from it, but please don't reuse the design, written content, or images, or publish a copy of the site as your own.

© Zach Moodie. All rights reserved.
