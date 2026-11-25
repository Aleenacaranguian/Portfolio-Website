import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Check, CirclePlay, FileText, Layers, Lightbulb, Presentation, Sparkles, Target, TrendingUp } from 'lucide-react';
import Modal from './Modal';
import { Heading } from './Experience';
import { GithubIcon } from './Icons';
import { projectFilters, projects } from '../data';

const LINKS = {
  repo: { label: 'View Repo', Icon: GithubIcon },
  presentation: { label: 'View Presentation', Icon: Presentation },
  report: { label: 'View Report', Icon: FileText },
  video: { label: 'Watch Video', Icon: CirclePlay }
};

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const shown = projects.filter(p => filter === 'All' || p.category === filter);

  return (
    <div className="py-6">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <Heading eyebrow="Selected work" title="Projects" />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectFilters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`relative rounded-full px-4 py-1.5 text-sm transition ${
                filter === f ? 'text-bg' : 'glass text-muted hover:text-fg'
              }`}
            >
              {filter === f && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }}
              exit={{ opacity: 0, scale: 0.96 }}
            >
              <button
                onClick={() => setOpen(p)}
                className="glass group flex h-full w-full flex-col rounded-3xl p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_50px_-20px_var(--accent)]"
              >
                <div className="flex w-full items-start justify-between gap-3">
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] text-accent">{p.category}</span>
                  <ArrowUpRight size={18} className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-2xl leading-tight">{p.title}</h2>
                <p className="mt-1 text-sm text-muted">{p.subtitle}</p>
                <p className="mt-0.5 text-xs text-muted/80">{p.date}</p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed">{p.overview}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map(s => (
                    <li key={s} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>{open && <ProjectDetail project={open} onClose={close} />}</AnimatePresence>
    </div>
  );
}

function ProjectDetail({ project: p, onClose }) {
  const link = p.link?.url ? LINKS[p.link.type] : null;
  return (
    <Modal onClose={onClose} labelledBy={`title-${p.id}`} wide>
      {/* Header */}
      <header className="relative overflow-hidden border-b border-line px-6 pb-7 pt-8 sm:px-10 sm:pt-10">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: 'radial-gradient(120% 140% at 0% 0%, var(--accent-soft), transparent 60%)' }}
          aria-hidden="true"
        />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2 pr-12 text-xs">
            <span className="rounded-full bg-accent-soft px-2.5 py-1 font-medium text-accent">{p.category}</span>
            <span className="inline-flex items-center gap-1 text-muted">
              <CalendarDays size={13} aria-hidden="true" /> {p.date}
            </span>
          </div>
          <h2 id={`title-${p.id}`} className="mt-4 pr-10 font-display text-3xl leading-[1.05] sm:text-5xl">
            {p.title}
          </h2>
          <p className="mt-2 text-muted">{p.subtitle}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">{p.overview}</p>
          {link && (
            <a
              href={p.link.url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:-translate-y-0.5"
            >
              <link.Icon size={16} aria-hidden="true" /> {link.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div className="space-y-8 px-6 py-8 sm:px-10">
        {/* Problem → Solution */}
        <div className="grid gap-4 md:grid-cols-[1fr_1.35fr]">
          <Block icon={Target} label="Problem" tone="problem">
            {p.problem}
          </Block>
          <Block icon={Lightbulb} label="Solution" tone="solution">
            {p.solution}
          </Block>
        </div>

        {/* Outcome */}
        <section>
          <Label icon={TrendingUp}>Outcome</Label>
          {p.stats?.length > 0 && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {p.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="relative overflow-hidden rounded-2xl border border-line p-5"
                >
                  <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: 'linear-gradient(90deg, var(--accent), var(--pink))' }} aria-hidden="true" />
                  <div className="font-display text-4xl leading-none text-gradient sm:text-5xl">{s.value}</div>
                  <div className="mt-2 text-sm text-muted">{s.label}</div>
                </motion.div>
              ))}
            </div>
          )}
          {p.outcome && <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.outcome}</p>}
        </section>

        {/* Highlights + Stack */}
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <section>
            <Label icon={Sparkles}>Highlights</Label>
            <ul className="mt-3 space-y-2.5">
              {p.highlights.map(h => (
                <li key={h} className="flex gap-3 text-[15px] leading-relaxed">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <Label icon={Layers}>Stack</Label>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.stack.map(s => (
                <li key={s} className="rounded-full border border-line bg-accent-soft/50 px-3 py-1 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Modal>
  );
}

function Label({ icon: Icon, children }) {
  return (
    <h3 className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-accent">
      <Icon size={14} aria-hidden="true" /> {children}
    </h3>
  );
}

function Block({ icon, label, tone, children }) {
  const problem = tone === 'problem';
  return (
    <section className={`rounded-2xl border p-5 ${problem ? 'border-line' : 'border-accent/25 bg-accent-soft/60'}`}>
      <Label icon={icon}>{label}</Label>
      <p className={`mt-3 text-[15px] leading-relaxed ${problem ? 'text-muted' : ''}`}>{children}</p>
    </section>
  );
}
