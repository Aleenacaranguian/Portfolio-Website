import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

// Overlay that closes with the X button, the Esc key, or a click outside the card.
export default function Modal({ onClose, labelledBy, wide, children }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`relative flex max-h-[90vh] w-full ${wide ? 'max-w-4xl' : 'max-w-3xl'} flex-col overflow-hidden rounded-3xl border border-line bg-surface-strong shadow-2xl`}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-line bg-surface-strong text-muted transition hover:rotate-90 hover:text-fg"
        >
          <X size={18} />
        </button>
        <div className="panel-scroll overflow-y-auto">{children}</div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
