# Aleena Caranguian · Portfolio

React + Vite + Tailwind CSS + Framer Motion, with a custom WebGL "Grain Silk" background.
Deploys to Cloudflare Pages.

## Run it locally

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

## Edit the content

Everything (intro, experience, projects, education, contact links) is in **`src/data.js`**.

Still to do:
- **Resume:** `public/Aleena's Resume.pdf`. To swap it, replace that file (or change `resume` in `src/data.js`).
- **Telegram:** add your link to `telegram` in `src/data.js`. The button stays hidden until you do.
- **Education details:** add bullet points to `details` in `src/data.js` to show them when the card is opened.

## Background silk

The settings are on `<GrainSilk ... />` in `src/App.jsx` (opacity, speed, position, colours).
The effect itself is in `src/components/GrainSilk/`.

## Contact form (Cloudflare Turnstile + Resend)

The form posts to `api/contact.js`, a Vercel Serverless Function. It checks the Turnstile token
(bot protection), ignores bots that fill a hidden field, and emails the message to you with Resend.
The visitor's address is set as reply-to, so you can just hit Reply.

## Deploy on Vercel

1. Push this repo to GitHub.
2. vercel.com → Add New → Project → import the repo. Vercel detects Vite automatically
   (build command `npm run build`, output `dist`). The `api/` folder becomes your serverless functions.
3. **Resend:** sign up at https://resend.com **with aleenacaranguian@gmail.com**, then API Keys → Create.
4. **Turnstile:** Cloudflare dashboard → Turnstile → Add widget → add your Vercel domain
   (e.g. `your-project.vercel.app`, plus `localhost` for testing) → copy the site key and secret key.
5. Vercel → Project → Settings → Environment Variables, add:
   - `VITE_TURNSTILE_SITE_KEY`: Turnstile site key
   - `TURNSTILE_SECRET_KEY`: Turnstile secret key
   - `RESEND_API_KEY`: Resend API key
   - `CONTACT_FROM` (optional): e.g. `Portfolio <hello@yourdomain.com>`, only after you verify a domain in Resend
6. Deployments → Redeploy, so the build picks up the site key.

Without your own domain, Resend sends from its test address, which only delivers to the email you
signed up to Resend with. That's why step 3 uses aleenacaranguian@gmail.com.

### Test sending on your computer

`npm run dev` can't run the `api/` function. To test the real form locally:
1. `npx vercel login`, then `npx vercel link` (connect this folder to your Vercel project)
2. `npx vercel env pull .env.local` (downloads your environment variables)
3. `npx vercel dev`, then open the link it prints
