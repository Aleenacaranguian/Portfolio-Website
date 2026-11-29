import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import GrainSilk from './components/GrainSilk/GrainSilk.jsx';
import Home from './components/Home';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

const TABS = [
  { id: 'home', label: 'Home', Panel: Home },
  { id: 'experience', label: 'Experience', Panel: Experience },
  { id: 'projects', label: 'Projects', Panel: Projects },
  { id: 'education', label: 'Education', Panel: Education },
  { id: 'contact', label: 'Contact', Panel: Contact }
];

const fromHash = () => {
  const id = window.location.hash.replace('#', '');
  return TABS.some(t => t.id === id) ? id : 'home';
};

export default function App() {
  const [tab, setTab] = useState(fromHash);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onHash = () => setTab(fromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const label = TABS.find(t => t.id === tab).label;
    document.title = tab === 'home' ? 'Aleena Caranguian · Portfolio' : `${label} · Aleena Caranguian`;
  }, [tab]);

  useEffect(() => setScrolled(false), [tab]);

  const goTo = useCallback(id => {
    if (id === fromHash()) return;
    window.location.hash = id; // adds a history entry, so Back works
  }, []);

  // Theme switch: the new theme spreads out as a circle from the toggle button
  const toggleTheme = e => {
    const next = !dark;
    const apply = () => {
      flushSync(() => setDark(next));
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light');
      } catch {}
    };
    if (!document.startViewTransition || reduce) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(apply);
    t.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
        )
      )
      .catch(() => {});
  };

  const { Panel } = TABS.find(t => t.id === tab);

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden">
      {/* Background silk */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700"
        style={{ opacity: tab === 'home' && !scrolled ? 1 : 0.45 }}
        aria-hidden="true"
      >
        <GrainSilk
          className="h-full w-full"
          backgroundColor={dark ? '#0A0A0A' : '#F6F5F1'}
          colors={['#FF9FFC', '#5227FF']}
          opacity={dark ? 0.75 : 0.7}
          speed={0.45}
          layers={2}
          centerY={0.34}
          centerX={0.1}
          highlight={0.1}
          sheen={0.15}
          stir={0.6}
          scatter={0.5}
          billow={0.8}
          paused={!!reduce}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--bg) 85%, transparent) 0%, color-mix(in srgb, var(--bg) 55%, transparent) 35%, transparent 65%)'
          }}
        />
      </div>

      <Nav tab={tab} goTo={goTo} dark={dark} toggleTheme={toggleTheme} />

      <main className="relative z-10 min-h-0 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            id={`panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            tabIndex={-1}
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onScroll={e => setScrolled(e.currentTarget.scrollTop > e.currentTarget.clientHeight * 0.35)}
            className="panel-scroll h-full overflow-y-auto outline-none"
          >
            <div className="mx-auto min-h-full w-full max-w-6xl px-5 pb-8 sm:px-8">
              <Panel goTo={goTo} />
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="relative z-10 shrink-0 border-t border-line bg-bg/70 py-3 text-center text-xs text-muted backdrop-blur">
        © 2026 Aleena. All rights reserved.
      </footer>
    </div>
  );
}

function Nav({ tab, goTo, dark, toggleTheme }) {
  const refs = useRef({});

  const onKeyDown = e => {
    const i = TABS.findIndex(t => t.id === tab);
    let next = null;
    if (e.key === 'ArrowRight') next = (i + 1) % TABS.length;
    if (e.key === 'ArrowLeft') next = (i - 1 + TABS.length) % TABS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    goTo(TABS[next].id);
    refs.current[TABS[next].id]?.focus();
  };

  const tabButton = (t, mobile) => {
    const active = t.id === tab;
    return (
      <button
        key={t.id}
        ref={el => {
          if (!mobile) refs.current[t.id] = el;
        }}
        id={mobile ? undefined : `tab-${t.id}`}
        role="tab"
        aria-selected={active}
        aria-controls={`panel-${t.id}`}
        tabIndex={active ? 0 : -1}
        onClick={() => goTo(t.id)}
        className={
          mobile
            ? `relative shrink-0 rounded-full px-4 py-1.5 text-sm transition focus-visible:outline-none ${active ? 'text-bg' : 'text-muted'}`
            : `relative px-1 py-2 text-sm transition focus-visible:outline-none ${active ? 'text-fg' : 'text-muted hover:text-fg'}`
        }
      >
        {mobile && active && (
          <motion.span layoutId="mobile-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
        )}
        <span className="relative">{t.label}</span>
        {!mobile && active && (
          <motion.span
            layoutId="tab-underline"
            className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full"
            style={{ background: 'linear-gradient(90deg, var(--accent), var(--pink))' }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
          />
        )}
      </button>
    );
  };

  return (
    <header className="relative z-20 shrink-0">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <button onClick={() => goTo('home')} className="group flex items-center gap-2.5 font-display text-2xl tracking-tight" aria-label="Aleena Caranguian, go to Home">
          <img src="/logo-mark.png" alt="" className="size-8 transition duration-300 group-hover:-rotate-6 group-hover:scale-105" />
          <span>
            Aleena<span className="text-gradient">.</span>
          </span>
        </button>

        <nav aria-label="Sections" className="hidden md:block">
          <div role="tablist" aria-label="Sections" onKeyDown={onKeyDown} className="glass flex items-center gap-7 rounded-full px-7 py-1.5">
            {TABS.map(t => tabButton(t, false))}
          </div>
        </nav>

        <button
          onClick={toggleTheme}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="glass grid size-10 place-items-center rounded-full transition hover:-translate-y-0.5"
        >
          <AnimatePresence mode="wait">
            <motion.span key={dark ? 'sun' : 'moon'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile: horizontally scrollable pill bar */}
      <div className="md:hidden">
        <div role="tablist" aria-label="Sections" className="no-scrollbar flex gap-1 overflow-x-auto px-4 pb-3">
          {TABS.map(t => tabButton(t, true))}
        </div>
      </div>
    </header>
  );
}
