import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function IntroCurtain() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShow(false);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 950;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setShow(false), 160);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden pointer-events-auto no-print"
        >
          {/* Left Cream Curtain */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#F8F4EC]"
          />
          {/* Right Crimson Curtain */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#B81D28]"
          />

          {/* Center Counter */}
          <motion.div
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex flex-col items-center gap-3 text-center"
          >
            <div className="flex items-center gap-4 rounded-full border border-[#B81D28]/30 bg-[#F8F4EC] px-7 py-3 shadow-2xl">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#171010] uppercase">
                LÒ VĂN DŨNG
              </span>
              <span className="h-3 w-px bg-[#B81D28]/30" />
              <span className="font-mono text-sm font-black text-[#B81D28] tabular-nums">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShow(false)}
              className="font-mono text-[10px] tracking-[0.2em] text-[#171010]/60 uppercase hover:text-[#B81D28]"
            >
              Bỏ qua →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

