import { ChartBar, ChartColumn, Database, Sheet, Workflow } from 'lucide-react';
import {
  siExpo,
  siFigma,
  siFirebase,
  siFlask,
  siGit,
  siGoogleads,
  siGoogleanalytics,
  siGooglegemini,
  siJavascript,
  siMeta,
  siMongodb,
  siN8n,
  siNextdotjs,
  siPostgresql,
  siPython,
  siR,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVuedotjs,
  siWordpress
} from 'simple-icons';

// Tools shown in the scrolling strip on Home. Brand logos come from Simple Icons;
// tools without an open logo use a matching generic icon.
const TOOLS = [
  { name: 'Python', icon: siPython },
  { name: 'SQL', Icon: Database },
  { name: 'R', icon: siR },
  { name: 'Excel', Icon: Sheet },
  { name: 'Tableau', Icon: ChartBar },
  { name: 'Power BI', Icon: ChartColumn },
  { name: 'Google Analytics', icon: siGoogleanalytics },
  { name: 'TypeScript', icon: siTypescript },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'React', icon: siReact },
  { name: 'Next.js', icon: siNextdotjs },
  { name: 'Vue.js', icon: siVuedotjs },
  { name: 'React Native', icon: siReact },
  { name: 'Expo', icon: siExpo },
  { name: 'Tailwind CSS', icon: siTailwindcss },
  { name: 'Firebase', icon: siFirebase },
  { name: 'Supabase', icon: siSupabase },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'MongoDB', icon: siMongodb },
  { name: 'Flask', icon: siFlask },
  { name: 'Git', icon: siGit },
  { name: 'Vercel', icon: siVercel },
  { name: 'Power Automate', Icon: Workflow },
  { name: 'n8n', icon: siN8n },
  { name: 'Gemini', icon: siGooglegemini },
  { name: 'Google Ads', icon: siGoogleads },
  { name: 'Meta Ads', icon: siMeta },
  { name: 'WordPress', icon: siWordpress },
  { name: 'Figma', icon: siFigma }
];

function Tool({ name, icon, Icon }) {
  return (
    <li className="flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted backdrop-blur transition hover:border-accent/50 hover:text-fg">
      {icon ? (
        <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
          <path d={icon.path} />
        </svg>
      ) : (
        <Icon size={18} aria-hidden="true" />
      )}
      {name}
    </li>
  );
}

export default function ToolMarquee() {
  return (
    <div className="marquee overflow-hidden py-1" role="region" aria-label="Tools I work with">
      <ul className="marquee-track flex w-max gap-3">
        {[...TOOLS, ...TOOLS].map((t, i) => (
          <Tool key={`${t.name}-${i}`} {...t} />
        ))}
      </ul>
    </div>
  );
}
