# Lakshitha Samaranayaka Portfolio

A Next.js portfolio starter based on the structure and interaction patterns of the supplied reference site, populated with information from Lakshitha's CV.

## Requirements
- Node.js 20.9 or newer
- VS Code

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Main files
- `app/page.tsx` — homepage entry
- `app/layout.tsx` — page metadata and root layout
- `app/globals.css` — all styling and responsive rules
- `components/Portfolio.tsx` — sections, skill filters, project search, system explorer and contact form
- `public/profile.png` — supplied profile image
- `public/Lakshitha-Samaranayaka-CV.pdf` — supplied CV

## Before publishing
1. Confirm the degree completion year displayed in the About section.
2. Review all CV details and links.
3. Add screenshots for the projects if available.
4. The contact form currently opens the visitor's email application using `mailto:`. Connect a form service or backend for direct submissions.
5. Update the project list if you want to add more projects.

## Deploy
Push the project to GitHub, import the repository into Vercel, and deploy using the default Next.js settings.
