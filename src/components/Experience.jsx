import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { experience } from '../data';

export default function Experience() {
  const listRef = useRef(null);
  const scrollerRef = useRef(null);
  const reduce = useReducedMotion();

  // The tab panel (not the window) is what scrolls, so track that element
  useLayoutEffect(() => {
    scrollerRef.current = listRef.current?.closest('[role="tabpanel"]') ?? null;
  }, []);

  const { scrollYProgress } = useScroll({ target: listRef, container: scrollerRef, offset: ['start 70%', 'end end'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  // Light each dot once the purple line has reached it (the first one is lit straight away)
  const n = experience.length;
  const [lit, setLit] = useState(1);
  useMotionValueEvent(scrollYProgress, 'change', v => {
    const next = Math.max(1, Math.min(n, 1 + Math.floor(v * (n - 1) + 0.15)));
    setLit(l => Math.max(l, next));
  });

  return (
    <div className="py-6">
      <Heading eyebrow="Where I've worked" title="Experience" />
      <ol ref={listRef} className="relative mt-10 ml-2 sm:ml-44">
        {/* Track and the purple fill that grows as you scroll */}
        <span className="absolute bottom-0 left-0 top-0 w-px bg-line" aria-hidden="true" />
        <motion.span
          className="absolute bottom-0 left-0 top-0 w-[2px] -translate-x-[0.5px] origin-top rounded-full"
          style={{ scaleY: reduce ? 1 : fill, background: 'linear-gradient(180deg, var(--accent), var(--pink))' }}
          aria-hidden="true"
        />
        {experience.map((job, i) => (
          <motion.li
            key={job.role + job.org}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-10 pl-8 last:mb-0"
          >
            <motion.span
              className="absolute -left-[7px] top-2 size-3.5 rounded-full border-2 border-bg"
              initial={false}
              animate={
                reduce || i < lit
                  ? { scale: 1, backgroundColor: 'var(--accent)', boxShadow: '0 0 0 5px var(--accent-soft)' }
                  : { scale: 0.7, backgroundColor: 'var(--line)', boxShadow: '0 0 0 0px var(--accent-soft)' }
              }
              transition={{ type: 'spring', stiffness: 380, damping: 18 }}
              aria-hidden="true"
            />
            <time className="mb-2 block text-sm text-muted sm:absolute sm:-left-44 sm:top-1 sm:mb-0 sm:w-36 sm:whitespace-nowrap sm:text-right">
              {job.date}
            </time>
            <article className="glass rounded-3xl p-6 transition hover:-translate-y-0.5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="grid grid-cols-[auto_1fr] items-center gap-x-4">
                  {job.status && (
                    <span
                      className={`col-start-2 mb-1.5 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        job.status === 'Current' ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400' : 'bg-accent-soft text-accent'
                      }`}
                    >
                      <span className={`size-1.5 rounded-full bg-current ${job.status === 'Current' ? 'animate-pulse' : ''}`} aria-hidden="true" /> {job.status}
                    </span>
                  )}
                  {job.logo ? (
                    <img src={job.logo} alt={`${job.org} logo`} className="col-start-1 size-14 shrink-0 rounded-2xl border border-line bg-white object-contain p-1.5" />
                  ) : (
                    <span className="col-start-1 grid size-14 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
                      <Briefcase size={22} aria-hidden="true" />
                    </span>
                  )}
                  <div className="col-start-2">
                    <h3 className="font-display text-2xl leading-tight sm:text-3xl">{job.role}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {job.org} · {job.team}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
                  <MapPin size={12} aria-hidden="true" /> {job.location}
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {job.points.map(p => (
                  <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-pink" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {job.tags.map(t => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-xs">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function Heading({ eyebrow, title }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h1 className="mt-2 font-display text-5xl tracking-tight sm:text-6xl">{title}</h1>
    </motion.div>
  );
}
