import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function CurtainRevealStage({
  children,
  zIndex,
  allowSticky = false,
  className = '',
}: {
  children: ReactNode;
  zIndex: number;
  allowSticky?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.15'],
  });

  const radius = useTransform(scrollYProgress, [0, 1], [52, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0.72, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        zIndex,
        borderTopLeftRadius: radius,
        borderTopRightRadius: radius,
        opacity,
        ...(allowSticky
          ? {}
          : {
              scale,
              rotateX,
              transformPerspective: 1400,
              transformOrigin: 'top center',
            }),
      }}
      className={`relative shadow-[0_-45px_110px_rgba(22,14,14,0.45)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
