# Linh Chung — Marketing Portfolio

A single-page marketing portfolio built with Vite + React + Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build      # outputs to /dist
npm run preview    # preview the built site locally
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, import the repo. Vercel auto-detects Vite.
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Deploy.

## Project structure

```
index.html              # Vite entry, loads Google Fonts
src/
  main.jsx              # React entry
  App.jsx               # assembles all sections
  index.css            # Tailwind directives + ported portfolio styles
  assets/linh-hero.png # hero portrait
  components/          # Nav, Hero, About, PublicRelations, Projects,
                       # CaseStudies, Strip, Photography, Contact, Footer
```
