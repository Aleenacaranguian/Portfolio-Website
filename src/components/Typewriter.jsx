import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// Types a word, backspaces it letter by letter, then types the next one — forever.
export default function Typewriter({ words, typeMs = 85, deleteMs = 45, holdMs = 1500 }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && text === word) delay = holdMs;
    if (deleting && text === '') delay = 350;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex(i => i + 1);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduce, typeMs, deleteMs, holdMs]);

  if (reduce) return <span>{words.join(' · ')}</span>;

  return (
    <span aria-label={words.join(', ')}>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
