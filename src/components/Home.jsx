import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Briefcase, ChevronDown, Download, FolderKanban, GraduationCap, Languages, MapPin, MessageCircle } from 'lucide-react';
import Typewriter from './Typewriter';
import Avatar from './Avatar';
import ToolMarquee from './ToolMarquee';
import { about, profile } from '../data';

const rise = i => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
});

export default function Home({ goTo }) {
  const reduce = useReducedMotion();
  const exploreRef = useRef(null);

  const explore = [
    { title: 'Experience', text: 'Product, AI and automation work at CPF, and my incoming role at Shopee.', Icon: Briefcase, onClick: () => goTo('experience') },
    { title: 'Projects', text: 'Product builds, analytics and marketing work, with the problem, solution and outcome.', Icon: FolderKanban, onClick: () => goTo('projects') },
    { title: 'Education', text: 'Business Analytics at NUS, Temasek Junior College, and my co-curriculars.', Icon: GraduationCap, onClick: () => goTo('education') },
    { title: 'Contact', text: 'Email, WhatsApp, LinkedIn, or drop me a note from the site.', Icon: MessageCircle, onClick: () => goTo('contact') },
    { title: 'Download Resume', text: 'Everything in one page, as a PDF.', Icon: Download, href: profile.resume }
  ];


  return (
    <>
      {/* Landing: fills the screen */}
      <section className="relative flex min-h-[calc(100dvh-7.5rem)] flex-col justify-center py-8">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-14">
          <div className="order-2 md:order-1">

            <h1 className="font-display text-5xl leading-[1.08] sm:text-6xl xl:text-7xl" aria-label={`Hi, I'm ${profile.name}`}>
              <span aria-hidden="true">
                <Letters text="Hi, I'm " delay={0.1} />
                <motion.span
                  className="name-shimmer inline-block pb-[0.08em]"
                  initial={reduce ? false : { clipPath: 'inset(-10% 100% -20% 0)', y: 14, filter: 'blur(6px)' }}
                  animate={{ clipPath: 'inset(-10% -2% -20% 0)', y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.45, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                >
                  {profile.name}
                </motion.span>
              </span>
            </h1>

            <motion.p {...rise(2)} className="mt-5 whitespace-nowrap text-xl leading-snug sm:text-2xl">
              {/* Full tagline on wide screens; just "Exploring" on smaller ones so it stays on one line */}
              <span className="hidden text-muted lg:inline">{profile.tagline} </span>
              <span className="text-muted lg:hidden">Exploring </span>
              <span className="font-medium text-accent">
                <Typewriter words={profile.roles} />
              </span>
            </motion.p>

            <motion.div {...rise(4)} className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.resume}
                download={profile.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Download size={16} aria-hidden="true" /> Download Resume
              </a>
              <button
                onClick={() => goTo('experience')}
                className="glass group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:-translate-y-0.5"
              >
                View Experience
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
          className="mt-12 inline-flex items-center gap-2 self-start text-[11px] uppercase tracking-[0.2em] text-muted transition hover:text-fg lg:absolute lg:bottom-3 lg:left-0 lg:mt-0"
        >
          <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} className="inline-flex">
            <ChevronDown size={16} aria-hidden="true" />
          </motion.span>
          More about me
        </motion.button>
      </section>

      {/* About me */}
      <section ref={exploreRef} aria-labelledby="about-title" className="scroll-mt-4 pb-12 pt-14">
        <div className="glass grid gap-10 rounded-3xl p-6 sm:p-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">Nice to meet you</p>
            <h2 id="about-title" className="mt-2 font-display text-4xl sm:text-5xl">
              About me
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {about.paragraphs.map((para, i) => (
                <p key={i} className={i === 0 ? 'text-fg' : undefined}>
                  {para}
                </p>
              ))}
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} aria-hidden="true" /> {about.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Languages size={15} aria-hidden="true" /> {about.languages}
              </span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                onClick={() => goTo('contact')}
                className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Let's connect
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[9rem] self-center sm:max-w-[10.5rem] lg:max-w-[12rem]"
          >
            <Avatar />
          </motion.div>
        </div>
      </section>

      {/* Tools */}
      <section aria-labelledby="tools-title" className="pb-12 pt-2">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">What I work with</p>
        <h2 id="tools-title" className="mb-6 mt-2 font-display text-4xl sm:text-5xl">
          Tools
        </h2>
        <ToolMarquee />
      </section>

      {/* Explore */}
      <section aria-labelledby="explore-title" className="pb-12 pt-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">Where to next</p>
        <h2 id="explore-title" className="mt-2 font-display text-4xl sm:text-5xl">
          Explore
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {explore.map(({ title, text, Icon, onClick, href }, i) => {
            const inner = (
              <>
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent transition group-hover:bg-accent group-hover:text-white">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-2xl leading-tight">{title}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted">{text}</span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
              </>
            );
            const cls =
              'glass group flex h-full w-full items-start gap-4 rounded-3xl p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_50px_-20px_var(--accent)]';
            return (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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

// "Hi, I'm" types in letter by letter
function Letters({ text, delay = 0 }) {
  const reduce = useReducedMotion();
  return text.split('').map((ch, i) => (
    <motion.span
      key={i}
      className="inline-block whitespace-pre"
      initial={reduce ? false : { opacity: 0, y: '0.4em' }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay + i * 0.035, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {ch}
    </motion.span>
  ));
}
