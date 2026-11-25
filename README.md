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

The form posts to `functions/api/contact.js`, a Cloudflare Pages Function. It checks the Turnstile
token (bot protection), ignores bots that fill a hidden field, and emails the message to you with Resend.
The visitor's address is set as reply-to, so you can just hit Reply.

It only runs on Cloudflare, so `npm run dev` can't send. To test sending on your computer:

1. Get a Resend API key: sign up at https://resend.com **with aleenacaranguian@gmail.com**, then API Keys → Create.
2. Copy `.dev.vars.example` to `.dev.vars` and paste your key into `RESEND_API_KEY`.
   (It already has Cloudflare's Turnstile *test* secret, which always passes.)
3. Run `npm run cf` and open http://localhost:8788. Send yourself a message.

## Deploy on Cloudflare Pages

1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
   - Framework preset: Vite (or none) · Build command: `npm run build` · Output directory: `dist`
3. Turnstile: Cloudflare dashboard → Turnstile → Add widget → add your site's domain
   (e.g. `your-project.pages.dev`) → mode Managed. Copy the site key and secret key.
4. Pages project → Settings → Variables and secrets → add (for Production):
   - `VITE_TURNSTILE_SITE_KEY`: Turnstile site key
   - `TURNSTILE_SECRET_KEY`: Turnstile secret key (type: Secret)
   - `RESEND_API_KEY`: Resend API key (type: Secret)
   - `CONTACT_FROM` (optional): e.g. `Portfolio <hello@yourdomain.com>`, only after you verify a domain in Resend
5. Deployments → Retry deployment, so the build picks up the site key.

Without your own domain, Resend sends from its test address, which can only deliver to the email you
signed up to Resend with. That's why step 1 uses aleenacaranguian@gmail.com.
