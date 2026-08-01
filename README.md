# Iftikhar Ahmad — Frontend Engineer Portfolio

A responsive portfolio built with Next.js, React, TypeScript, and custom CSS.

## Run locally

Requirements:

- Node.js 20.9 or newer
- npm

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production check

```bash
npm run lint
npm run build
```

## Deploy through GitHub and Vercel

1. Create an empty GitHub repository named `iftikhar-portfolio`.
2. Run these commands from this project directory:

```bash
git init
git add .
git commit -m "Create portfolio"
git branch -M main
git remote add origin https://github.com/iffi47/iftikhar-portfolio.git
git push -u origin main
```

3. Open `https://vercel.com/new`.
4. Import the `iftikhar-portfolio` repository.
5. Keep the detected framework as **Next.js** and deploy.

Vercel will automatically publish later pushes to the `main` branch.

## Deploy with the Vercel CLI

```bash
npm install -g vercel
vercel
vercel --prod
```

## Main files

- `app/page.tsx` — portfolio content and sections
- `app/globals.css` — responsive design and visual system
- `app/layout.tsx` — fonts and SEO metadata

Update the profile links, email address, experience, and project content in
`app/page.tsx`.
