import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

interface KineticMarqueeProps {
  items: string[];
  variant?: 'red-on-cream' | 'cream-on-red';
}

export function KineticMarquee({
  items,
  variant = 'red-on-cream',
}: KineticMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 300,
  });

  const skewX = useTransform(smoothVelocity, [-2000, 0, 2000], [-6, 0, 6]);
  const xShift = useTransform(smoothVelocity, [-2000, 2000], [-50, 50]);

  const isRedOnCream = variant === 'red-on-cream';
  const rowContent = [...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      data-polarity={isRedOnCream ? 'red' : 'cream'}
      className={`group relative overflow-hidden border-y py-3.5 transition-colors duration-500 select-none ${
        isRedOnCream
          ? 'border-[#B81D28]/20 bg-[#B81D28] text-[#F8F4EC] hover:bg-[#F8F4EC] hover:text-[#B81D28]'
          : 'border-[#B81D28]/20 bg-[#F8F4EC] text-[#B81D28] hover:bg-[#B81D28] hover:text-[#F8F4EC]'
      }`}
    >
      <motion.div
        style={{ skewX, x: xShift }}
        className="flex w-max items-center gap-8 whitespace-nowrap"
      >
        <motion.div
          animate={{ x: ['0%', '-33.333%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex items-center gap-8"
        >
          {rowContent.map((text, idx) => (
            <span
              key={`${text}-${idx}`}
              className="flex items-center gap-8 font-mono text-[11px] font-semibold tracking-[0.24em] uppercase"
            >
              <span>{text}</span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-current opacity-60" />
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
