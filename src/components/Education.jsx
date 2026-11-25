import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, GraduationCap } from 'lucide-react';
import { Heading } from './Experience';
import { education } from '../data';

export default function Education() {
  return (
    <div className="py-6">
      <Heading eyebrow="Where I study" title="Education" />
      <div className="mt-8 grid gap-4">
        {education.map((e, i) => (
          <EducationCard key={e.id} e={e} i={i} />
        ))}
      </div>
    </div>
  );
}

function EducationCard({ e, i }) {
  const [open, setOpen] = useState(false);
  const count = e.activities.reduce((n, g) => n + g.items.length, 0);
  const panelId = `activities-${e.id}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + i * 0.08 }}
      className="glass rounded-3xl p-6 transition duration-300 hover:border-accent/30 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
            <GraduationCap size={24} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl leading-tight sm:text-3xl">{e.school}</h2>
            <p className="mt-0.5 text-sm text-muted">{[e.degree, e.specialisation, e.date, e.score].filter(Boolean).join(' · ')}</p>
          </div>
        </div>
      </div>

      {count > 0 && (
        <>
          <button
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-controls={panelId}
            className="mt-5 flex w-full items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 text-left text-sm transition hover:border-accent/40 hover:bg-accent-soft focus-visible:border-accent focus-visible:outline-none"
          >
            <span>
              <span className="font-medium">Activities and co-curriculars</span>
              <span className="ml-2 text-muted">{count}</span>
            </span>
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} className="text-muted">
              <ChevronDown size={18} aria-hidden="true" />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                key="panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  {e.activities.map(group => (
                    <div key={group.year || 'all'} className="mt-5 first:mt-0">
                      {group.year && <p className="mb-1 text-xs font-medium uppercase tracking-[0.14em] text-accent">{group.year}</p>}
                      <ul className="grid gap-x-10 sm:grid-cols-2">
                        {group.items.map(a => (
                          <li key={a.org + a.title} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 text-sm">
                            <span className="font-medium">{a.org}</span>
                            {a.title && <span className="text-right text-muted">{a.title}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </motion.article>
  );
}
