import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// Animated 3D cartoon of Aleena waving (looping, transparent background).
// Shows a still frame for visitors who prefer reduced motion.
export default function Avatar({ className = '' }) {
  const reduce = useReducedMotion();
  const [safari] = useState(() => typeof navigator !== 'undefined' && /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent));

  return (
    <div className={`relative ${className}`}>

      {/* soft glow + floor shadow */}
      <div
        className="absolute inset-x-6 bottom-10 top-10 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, var(--accent), transparent)' }}
        aria-hidden="true"
      />
      <div className="absolute bottom-1 left-1/2 h-4 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/25 blur-md dark:bg-black/60" aria-hidden="true" />

      {reduce ? (
        <img src="/aleena-loop-poster.webp" alt="3D cartoon of Aleena smiling" width="446" height="1120" className="relative mx-auto h-auto w-full" />
      ) : safari ? (
        // Safari can't show transparent WebM, so it gets an animated WebP instead
        <img src="/aleena-loop.webp" alt="3D cartoon of Aleena smiling and waving" width="446" height="1120" className="relative mx-auto h-auto w-full" />
      ) : (
        <video
          className="relative mx-auto h-auto w-full"
          src="/aleena-loop.webm"
          poster="/aleena-loop-poster.webp"
          width="446"
          height="1120"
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
