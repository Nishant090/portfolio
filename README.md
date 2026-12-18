# Nishant’s portfolio

A static portfolio built with React, Vite and Tailwind CSS v4. No backend, so it loads instantly and is free to host.

## Run it locally

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Update your content

Everything you see is controlled by `src/data.js`: headline, projects, skills and education.
To add a project, copy one object in the `projects` array and edit it.

- **Live site / source links:** fill in `live` and `repo`. Empty ones are hidden.
- **Screenshots:** put an image in `public/projects/` (for example `public/projects/resume-analyzer.png`) and set `image: "/projects/resume-analyzer.png"`. A 16:10 ratio looks best.
- **Resume:** put your PDF at `public/resume.pdf`. The download buttons use it.
- **LinkedIn:** paste your URL into `linkedin` to show it.
- **Contact form:** leave `formEndpoint` empty to open the visitor’s email app, or create a free form at formspree.io and paste its URL there to receive messages in your inbox.

## Change the look

Colors, fonts and animations are defined at the top of `src/index.css`. Edit the color variables in `:root` (light) and `.dark` (dark).

## Deploy on Vercel (free)

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output directory `dist`). Click **Deploy**.
4. Every `git push` after that redeploys the site.
