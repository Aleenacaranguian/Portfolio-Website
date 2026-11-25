import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { createGrainSilk } from './silkCore.js';

/**
 * <GrainSilk /> — layered sheets of flowing, billowing particles.
 * Fills its parent; give the parent a height (e.g. className="h-screen").
 * All options from GRAIN_SILK_DEFAULTS can be passed as props.
 * ref.current.scatter(strength?) makes the silk breathe out.
 */
const GrainSilk = forwardRef(function GrainSilk({ children, className = '', style, ...options }, ref) {
  const silkRef = useRef(null);
  const instance = useRef(null);
  const latest = useRef(options);
  latest.current = options;

  useEffect(() => {
    instance.current = createGrainSilk(silkRef.current, latest.current);
    return () => instance.current?.destroy();
  }, []);

  useEffect(() => {
    instance.current?.update(options);
  });

  useImperativeHandle(ref, () => ({ scatter: s => instance.current?.scatter(s) }), []);

  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      <div ref={silkRef} className="absolute inset-0" />
      {children && <div className="relative z-10 h-full">{children}</div>}
    </div>
  );
});

export default GrainSilk;
