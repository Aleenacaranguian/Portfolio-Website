import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

// Animated 3D cartoon of Aleena waving (looping, transparent background).
// Shows a still frame for visitors who prefer reduced motion.
export default function Avatar({ className = '' }) {
  const reduce = useReducedMotion();
  const [hello, setHello] = useState(false);
  const [safari] = useState(() => typeof navigator !== 'undefined' && /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent));

  useEffect(() => {
    const t = setTimeout(() => setHello(true), 1000);
    const t2 = setTimeout(() => setHello(false), 4500);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className={`relative ${className}`} onMouseEnter={() => setHello(true)} onMouseLeave={() => setHello(false)}>
      <AnimatePresence>
        {hello && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            className="absolute -right-6 top-6 z-10 rounded-2xl rounded-bl-sm border border-line bg-surface-strong px-3.5 py-2 text-sm font-medium shadow-lg"
          >
            Hi, thanks for visiting!
          </motion.div>
        )}
      </AnimatePresence>

      {/* soft glow + floor shadow */}
      <div
        className="absolute inset-x-6 bottom-10 top-10 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, var(--accent), transparent)' }}
        aria-hidden="true"
      />
      <div className="absolute bottom-1 left-1/2 h-4 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/25 blur-md dark:bg-black/60" aria-hidden="true" />

      {reduce ? (
        <img src="/aleena-poster.webp" alt="3D cartoon of Aleena smiling" width="254" height="640" className="relative mx-auto h-auto w-full" />
      ) : safari ? (
        // Safari can't show transparent WebM, so it gets an animated WebP instead
        <img src="/aleena-wave.webp" alt="3D cartoon of Aleena smiling and waving" width="254" height="640" className="relative mx-auto h-auto w-full" />
      ) : (
        <video
          className="relative mx-auto h-auto w-full"
          src="/aleena-wave.webm"
          poster="/aleena-poster.webp"
          width="254"
          height="640"
          autoPlay
          loop
          muted
          playsInline
          aria-label="3D cartoon of Aleena smiling and waving"
        />
      )}
    </div>
  );
}
