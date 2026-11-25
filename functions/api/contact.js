// Cloudflare Pages Function: POST /api/contact
// Verifies the Turnstile token, then emails the message with Resend.
// Test it locally with `npm run cf` (see README).
//
// Set these in Cloudflare Pages → Settings → Environment variables:
//   TURNSTILE_SECRET_KEY  – from Cloudflare Turnstile
//   RESEND_API_KEY        – from resend.com
//   CONTACT_TO            – optional, defaults to aleenacaranguian@gmail.com
//   CONTACT_FROM          – optional, a sender on a domain you verified in Resend,
//                           e.g. "Portfolio <hello@yourdomain.com>".
//                           Defaults to Resend's test sender, which can only deliver
//                           to the email address on your Resend account.

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const escape = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const name = String(data.name || '').trim().slice(0, 120);
  const email = String(data.email || '').trim().slice(0, 200);
  const subject = String(data.subject || '').trim().slice(0, 200);
  const message = String(data.message || '').trim().slice(0, 5000);

  // Honeypot: real visitors never see or fill this field
  if (String(data.website || '').trim()) return json({ ok: true });

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.length < 3 || message.length < 10) {
    return json({ error: 'Please fill in every field.' }, 400);
  }

  if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY) {
    return json({ error: 'The contact form is not configured yet. Please email me directly.' }, 500);
  }

  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET_KEY);
  form.append('response', String(data.token || ''));
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) form.append('remoteip', ip);
  let outcome;
  try {
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    outcome = await verify.json();
  } catch {
    return json({ error: "Couldn't verify you right now. Please try again in a moment." }, 502);
  }
  if (!outcome.success) return json({ error: 'Verification failed. Please try again.' }, 403);

  let res;
  try {
    res = await fetch('https://api.resend.com/emails', {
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
  } catch {
    return json({ error: "Your message couldn't be sent. Please email me directly." }, 502);
  }

  if (!res.ok) return json({ error: "Your message couldn't be sent. Please email me directly." }, 502);
  return json({ ok: true });
}
