import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CirclePlay, FileText, Presentation } from 'lucide-react';
import Modal from './Modal';
import { Heading } from './Experience';
import { GithubIcon } from './Icons';
import { projectFilters, projects } from '../data';

const LINKS = {
  repo: { label: 'View Repo', Icon: GithubIcon },
  presentation: { label: 'View Slides', Icon: Presentation },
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
              className={`relative rounded-full px-4 py-1.5 text-sm transition ${filter === f ? 'text-bg' : 'glass text-muted hover:text-fg'}`}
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
        <AnimatePresence mode="popLayout" initial={false}>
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
                className="glass group flex h-full w-full flex-col overflow-hidden rounded-3xl text-left transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_50px_-20px_var(--accent)]"
              >
                {p.cover && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-accent-soft">
                    <img
                      src={p.cover}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                <div className="flex w-full items-start justify-between gap-3">
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] text-accent">{p.category}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl leading-tight">{p.title}</h2>
                <p className="mt-1 text-xs text-muted">{[p.context, p.date].filter(Boolean).join(' · ')}</p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map(s => (
                    <li key={s} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
                      {s}
                    </li>
                  ))}
                  {p.stack.length > 4 && <li className="px-1 py-0.5 text-xs text-muted">+{p.stack.length - 4}</li>}
                </ul>
                </div>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {open && (
          <Modal onClose={close} labelledBy={`title-${open.id}`}>
            <div className="p-6 sm:p-9">
              <ProjectCard p={open} />
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({ p }) {
  return (
    <article>
      {p.cover && (
        <img src={p.cover} alt={`${p.title} cover`} className="mb-6 aspect-[16/9] w-full rounded-2xl border border-line object-cover" />
      )}
      <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs text-accent">{p.category}</span>
      <h2 id={`title-${p.id}`} className="mt-4 pr-10 font-display text-3xl leading-tight">
        {p.title}
      </h2>
      <p className="mt-1 text-sm text-muted">{[p.context, p.date].filter(Boolean).join(' · ')}</p>

      <p className="mt-5 text-[15px] leading-relaxed">{p.description}</p>

      {p.links?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {p.links.map(link => {
            const kind = LINKS[link.type];
            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm font-medium transition hover:border-accent hover:bg-accent hover:text-white"
              >
                <kind.Icon size={15} aria-hidden="true" /> {kind.label}
                <ArrowUpRight size={14} className="transition group-hover:-translate-y-px group-hover:translate-x-px" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      )}

      <h3 className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-accent">Key highlights</h3>

      <ul className="mt-3 space-y-2">
        {p.highlights.map(h => (
          <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-muted">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <h3 className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-accent">{p.category === 'Product/Dev' ? 'Tech stack' : 'Tools'}</h3>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {p.stack.map(s => (
          <li key={s} className="rounded-full bg-accent-soft px-3 py-1 text-sm">
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}
