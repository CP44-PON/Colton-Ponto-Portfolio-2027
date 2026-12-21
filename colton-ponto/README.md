# Colton Ponto portfolio (Next.js)

Next.js 15 (App Router) + TypeScript, plain CSS in `app/globals.css`. No other dependencies.

## Run it
    npm install
    npm run dev

## Put it in V0
Push this folder to a GitHub repo, then in V0 choose Import from GitHub (or add the repo to a V0 project). V0 can then edit it with prompts.

## Before launch
- `app/page.tsx`: set `CALENDLY_URL`, fill the `WORK` list with the 4 real projects, fill the BUY panel (MEETING and SPRINT price), and the drawer bio and socials.
- The contact form (`onSubmit` in `app/page.tsx`) only shows a demo note. Send it to your inbox (a Next.js route handler, Formspree, Resend, etc.).
- VIDEOS has no action yet.
- Scene art: `public/scene-far.png` and `public/scene-near.png` (1-bit dither, black / off-white / yellow).
- Fonts load from Google Fonts in `app/layout.tsx`.
