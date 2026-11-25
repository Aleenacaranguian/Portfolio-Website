import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Briefcase, ChevronDown, Download, FolderKanban, MapPin, MessageCircle } from 'lucide-react';
import Typewriter from './Typewriter';
import { profile } from '../data';

const rise = i => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
});

export default function Home({ goTo }) {
  const exploreRef = useRef(null);

  const explore = [
    { title: 'View Projects', text: 'Product builds, analytics and marketing work, with the problem, solution and outcomes.', Icon: FolderKanban, onClick: () => goTo('projects') },
    { title: 'Experience', text: 'What I shipped as a Product Innovation Intern at CPF’s AI Enablement Office.', Icon: Briefcase, onClick: () => goTo('experience') },
    { title: 'Contact Me', text: 'Email, WhatsApp, LinkedIn, or send a message straight from the site.', Icon: MessageCircle, onClick: () => goTo('contact') },
    { title: 'Download Resume', text: 'My resume as a PDF, with experience, projects and skills.', Icon: Download, href: profile.resume }
  ];

  return (
    <>
      {/* Landing: fills the screen */}
      <section className="relative flex min-h-[calc(100dvh-7.5rem)] flex-col justify-center py-8">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-14">
          <div className="order-2 md:order-1">

            <motion.h1 {...rise(1)} className="font-display text-5xl leading-[1.02] sm:text-6xl xl:text-7xl">
              Hi, I'm <span className="text-gradient">{profile.name}</span>
            </motion.h1>

            <motion.p {...rise(2)} className="mt-4 max-w-xl text-lg leading-snug sm:text-xl">
              {profile.availability}
            </motion.p>

            <motion.p {...rise(2)} className="mt-5 text-xl font-medium text-accent sm:text-2xl">
              <Typewriter words={profile.roles} />
            </motion.p>

            <motion.p {...rise(3)} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.intro}
            </motion.p>
            <motion.p {...rise(3)} className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={14} aria-hidden="true" /> {profile.location}
            </motion.p>

            <motion.div {...rise(4)} className="mt-7 flex flex-wrap gap-3">
              <a
                href={profile.resume}
                download={profile.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Download size={16} aria-hidden="true" /> Download Resume
              </a>
              <button
                onClick={() => goTo('projects')}
                className="glass group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:-translate-y-0.5"
              >
                View Projects
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 justify-self-start md:order-2 md:justify-self-end"
          >
            <div className="relative size-40 sm:size-56 lg:size-72">
              <div
                className="absolute -inset-5 rounded-full opacity-35 blur-3xl"
                style={{ background: 'conic-gradient(from 200deg, var(--accent), var(--pink), var(--accent))' }}
                aria-hidden="true"
              />
              <div className="relative size-full rounded-full p-[3px]" style={{ background: 'linear-gradient(140deg, var(--accent), var(--pink))' }}>
                <div className="size-full rounded-full bg-bg p-1.5">
                  <img
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    className="size-full rounded-full object-cover object-[50%_18%]"
                  />
                </div>
              </div>
              {profile.badge && (
                <div className="absolute -bottom-4 left-1/2 hidden -translate-x-1/2 sm:block">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface-strong py-1.5 pl-1.5 pr-3.5 text-xs font-medium shadow-lg"
                  >
                    <img src={profile.badge.logo} alt="" className="size-6 rounded-full border border-line bg-white object-contain p-0.5" />
                    {profile.badge.text}
                  </motion.div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <motion.button
          {...rise(6)}
          onClick={() => exploreRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="mx-auto mt-10 flex flex-col items-center lg:absolute lg:bottom-1 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2 gap-1 text-[11px] uppercase tracking-[0.2em] text-muted transition hover:text-fg"
        >
          Scroll to explore
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
            <ChevronDown size={18} aria-hidden="true" />
          </motion.span>
        </motion.button>
      </section>

      {/* Explore */}
      <section ref={exploreRef} aria-labelledby="explore-title" className="scroll-mt-4 pb-10 pt-12">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">Where to next</p>
        <h2 id="explore-title" className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
          Explore
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {explore.map(({ title, text, Icon, onClick, href }, i) => {
            const inner = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent transition group-hover:scale-105">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-2xl leading-tight sm:text-[1.7rem]">{title}</span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{text}</span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
              </>
            );
            const cls =
              'glass group flex h-full w-full items-start gap-5 rounded-3xl p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_50px_-20px_var(--accent)] sm:p-7';
            return (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {href ? (
                  <a href={href} download={profile.resumeDownloadName} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <button onClick={onClick} className={cls}>
                    {inner}
                  </button>
                )}
              </motion.li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
