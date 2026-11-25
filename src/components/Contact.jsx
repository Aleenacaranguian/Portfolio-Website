import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, CircleAlert, CircleCheck, Copy, LoaderCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Heading } from './Experience';
import { GithubIcon, LinkedinIcon, TelegramIcon, WhatsappIcon } from './Icons';
import { contact } from '../data';

// Real key: set VITE_TURNSTILE_SITE_KEY in Vercel's environment variables. Locally, Cloudflare's public
// test key (always passes) is used so you can try the form with `npx vercel dev`.
const SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY || (import.meta.env.MODE === 'development' ? '1x00000000000000000000AA' : '');

const links = [
  { label: 'Email', value: contact.email, action: 'Send an email', href: `mailto:${contact.email}`, Icon: Mail, copy: contact.email },
  { label: 'Phone', value: contact.phone, action: 'Call me', href: contact.phoneHref, Icon: Phone, copy: contact.phone },
  { label: 'WhatsApp', value: 'Chat on WhatsApp', action: 'Open WhatsApp', href: contact.whatsapp, Icon: WhatsappIcon },
  { label: 'Telegram', value: 'Chat on Telegram', action: 'Open Telegram', href: contact.telegram, Icon: TelegramIcon },
  { label: 'LinkedIn', value: 'View my profile', action: 'Open LinkedIn', href: contact.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', value: 'See my code', action: 'Open GitHub', href: contact.github, Icon: GithubIcon }
].filter(l => l.href);

const empty = { name: '', email: '', subject: '', message: '', website: '' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (v.subject.trim().length < 3) e.subject = 'Add a short subject.';
  if (v.message.trim().length < 10) e.message = 'Your message needs at least 10 characters.';
  return e;
}

export default function Contact() {
  return (
    <div className="py-6">
      <Heading eyebrow="Say hello" title="Contact" />
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 }}>
          <p className="max-w-sm text-muted">
            Always happy to connect! If you have a question, a project idea, an opportunity, or even just want to say hello, drop a note below or find me on any of the links here. I’ll be in touch soon.
          </p>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {links.map(link => (
              <li key={link.label} className={link.label === 'Email' ? 'sm:col-span-2 lg:col-span-1' : undefined}>
                <ContactCard {...link} />
              </li>
            ))}
          </ul>
          <p className="mt-5 inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={15} aria-hidden="true" /> {contact.location}
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.14 }}>
          <ContactForm />
        </motion.div>
      </div>
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverMsg, setServerMsg] = useState('');
  const [token, setToken] = useState('');
  const widgetRef = useRef(null);
  const widgetId = useRef(null);

  // Cloudflare Turnstile
  useEffect(() => {
    if (!SITE_KEY) return;
    const render = () => {
      if (!window.turnstile || !widgetRef.current || widgetId.current !== null) return;
      widgetId.current = window.turnstile.render(widgetRef.current, {
        sitekey: SITE_KEY,
        theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
        callback: t => setToken(t),
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken('')
      });
    };
    if (window.turnstile) render();
    else {
      let s = document.getElementById('cf-turnstile');
      if (!s) {
        s = document.createElement('script');
        s.id = 'cf-turnstile';
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        s.async = true;
        document.head.appendChild(s);
      }
      s.addEventListener('load', render);
    }
    return () => {
      if (widgetId.current !== null && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, []);

  const set = key => e => {
    setValues(v => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors(er => ({ ...er, [key]: undefined }));
  };

  const submit = async e => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    if (SITE_KEY && !token) {
      setStatus('error');
      setServerMsg('Please complete the verification check first.');
      return;
    }
    setStatus('loading');
    setServerMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, token })
      });
      if (res.status === 404 && import.meta.env.MODE === 'development') {
        throw new Error('The form only sends once the site is on Vercel. To test it on your computer, run "npx vercel dev" instead of "npm run dev".');
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your message couldn't be sent. Try again, or email me directly.");
      setStatus('success');
      setValues(empty);
    } catch (err) {
      setStatus('error');
      setServerMsg(err.message === 'Failed to fetch' ? "Couldn't reach the server. Try again, or email me directly." : err.message);
    } finally {
      if (SITE_KEY && window.turnstile && widgetId.current !== null) window.turnstile.reset(widgetId.current);
      setToken('');
    }
  };

  return (
    <form onSubmit={submit} noValidate className="glass relative rounded-3xl p-6 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Full Name" value={values.name} onChange={set('name')} error={errors.name} autoComplete="name" placeholder="John Doe" />
        <Field id="email" label="Email" type="email" value={values.email} onChange={set('email')} error={errors.email} autoComplete="email" placeholder="johndoe@example.com" />
      </div>
      <div className="mt-4">
        <Field id="subject" label="Subject" value={values.subject} onChange={set('subject')} error={errors.subject} placeholder="What's on your mind?" />
      </div>
      <div className="mt-4">
        <Field id="message" label="Message" textarea value={values.message} onChange={set('message')} error={errors.message} placeholder="Write your note here…" />
      </div>

      {/* Hidden from people; bots that fill it in are ignored */}
      <input type="text" name="website" value={values.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {SITE_KEY && <div ref={widgetRef} className="mt-4 min-h-[65px]" />}

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-2.5 text-sm font-medium text-bg transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'loading' ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
          {status === 'loading' ? 'Sending…' : 'Send note'}
        </button>
        <div aria-live="polite" className="text-sm">
          <AnimatePresence mode="wait">
            {status === 'success' && (
              <motion.p key="ok" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-emerald-500">
                <CircleCheck size={16} aria-hidden="true" /> Thanks! Your message is on its way.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p key="err" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-rose-500">
                <CircleAlert size={16} aria-hidden="true" /> {serverMsg}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}

function Field({ id, label, textarea, error, ...props }) {
  const cls = `w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-[15px] text-fg placeholder:text-muted/60 outline-none transition focus:border-accent ${
    error ? 'border-rose-500/70' : 'border-line'
  }`;
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      {textarea ? (
        <textarea id={id} name={id} rows={5} className={`${cls} resize-none`} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...props} />
      ) : (
        <input id={id} name={id} className={cls} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...props} />
      )}
      {error && (
        <span id={`${id}-err`} className="mt-1 block text-xs text-rose-500">
          {error}
        </span>
      )}
    </label>
  );
}

function ContactCard({ label, value, action, href, Icon, copy }) {
  const [copied, setCopied] = useState(false);
  const external = href.startsWith('http');
  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };
  return (
    <div className="glass group relative flex items-center gap-3 rounded-2xl p-3 transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_12px_30px_-18px_var(--accent)]">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent transition group-hover:bg-accent group-hover:text-white">
        <Icon size={18} />
      </span>
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel="noreferrer"
        aria-label={`${action}: ${label}${copy ? ` ${copy}` : ''}`}
        className="min-w-0 flex-1 after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none"
      >
        <span className="block text-xs text-muted">{label}</span>
        <span className="block truncate text-sm font-medium">{value}</span>
      </a>
      {copy && (
        <button
          type="button"
          onClick={doCopy}
          aria-label={copied ? 'Copied' : `Copy ${label.toLowerCase()}`}
          title={copied ? 'Copied' : `Copy ${label.toLowerCase()}`}
          className="relative z-10 grid size-8 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-accent-soft hover:text-accent"
        >
          {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
        </button>
      )}
      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition group-hover:border-accent group-hover:bg-accent group-hover:text-white" aria-hidden="true">
        <ArrowUpRight size={15} className="transition group-hover:-translate-y-px group-hover:translate-x-px" />
      </span>
    </div>
  );
}
