// Vercel Serverless Function: POST /api/contact
// Verifies the Cloudflare Turnstile token, then emails the message with Resend.
//
// Set these in Vercel → Project → Settings → Environment Variables:
//   VITE_TURNSTILE_SITE_KEY – Turnstile site key (used by the form at build time)
//   TURNSTILE_SECRET_KEY    – Turnstile secret key
//   RESEND_API_KEY          – from resend.com
//   CONTACT_TO              – optional, defaults to aleenacaranguian@gmail.com
//   CONTACT_FROM            – optional, a sender on a domain you verified in Resend,
//                             e.g. "Portfolio <hello@yourdomain.com>". Without one, Resend's
//                             test sender only delivers to the email on your Resend account.

const escape = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let data = req.body;
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data);
    } catch {
      return res.status(400).json({ error: 'Invalid request.' });
    }
  }
  data = data || {};

  // Honeypot: real visitors never see or fill this field
  if (String(data.website || '').trim()) return res.status(200).json({ ok: true });

  const name = String(data.name || '').trim().slice(0, 120);
  const email = String(data.email || '').trim().slice(0, 200);
  const subject = String(data.subject || '').trim().slice(0, 200);
  const message = String(data.message || '').trim().slice(0, 5000);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.length < 3 || message.length < 10) {
    return res.status(400).json({ error: 'Please fill in every field.' });
  }

  const env = process.env;
  if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY) {
    return res.status(500).json({ error: 'The contact form is not configured yet. Please email me directly.' });
  }

  let outcome;
  try {
    const form = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: String(data.token || '') });
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (ip) form.append('remoteip', ip);
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    outcome = await verify.json();
  } catch {
    return res.status(502).json({ error: "Couldn't verify you right now. Please try again in a moment." });
  }
  if (!outcome.success) return res.status(403).json({ error: 'Verification failed. Please try again.' });

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [env.CONTACT_TO || 'aleenacaranguian@gmail.com'],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
        html: `<p><strong>From:</strong> ${escape(name)} &lt;${escape(email)}&gt;</p><p><strong>Subject:</strong> ${escape(subject)}</p><p style="white-space:pre-wrap">${escape(message)}</p>`
      })
    });
    if (!r.ok) return res.status(502).json({ error: "Your message couldn't be sent. Please email me directly." });
  } catch {
    return res.status(502).json({ error: "Your message couldn't be sent. Please email me directly." });
  }

  return res.status(200).json({ ok: true });
}
