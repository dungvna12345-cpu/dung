import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [overRedSurface, setOverRedSurface] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.25 });

  const ringX = useSpring(mouseX, { stiffness: 300, damping: 30, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 300, damping: 30, mass: 0.55 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      if (el) {
        const cursorNode = el.closest('[data-cursor]') as HTMLElement | null;
        setCursorLabel(cursorNode?.getAttribute('data-cursor') || '');
        setIsHoveringInteractive(
          Boolean(el.closest('a, button, [data-cursor], [role="button"]')),
        );
        const polarityNode = el.closest('[data-polarity]') as HTMLElement | null;
        setOverRedSurface(polarityNode?.getAttribute('data-polarity') === 'red');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const ringSize = cursorLabel ? 76 : isHoveringInteractive ? 42 : 28;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden no-print">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          backgroundColor: cursorLabel
            ? overRedSurface
              ? '#F8F4EC'
              : '#B81D28'
            : 'transparent',
          borderColor: overRedSurface ? '#F8F4EC' : '#B81D28',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border"
      >
        {cursorLabel && (
          <span
            className={`font-mono text-[9px] font-bold tracking-[0.14em] uppercase ${
              overRedSurface ? 'text-[#B81D28]' : 'text-[#F8F4EC]'
            }`}
          >
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {!cursorLabel && (
        <motion.div
          style={{
            x: dotX,
            y: dotY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            scale: isHoveringInteractive ? 0.5 : 1,
            backgroundColor: overRedSurface ? '#F8F4EC' : '#B81D28',
          }}
          transition={{ duration: 0.15 }}
          className="fixed top-0 left-0 h-2 w-2 rounded-full"
        />
      )}
    </div>
  );
}
