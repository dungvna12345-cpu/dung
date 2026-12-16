import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const CHAPTERS = [
  { id: 'hero', code: '01', label: 'Hồ sơ', polarity: 'cream' as const },
  { id: 'objective', code: '02', label: 'Mục tiêu', polarity: 'cream' as const },
  { id: 'skills', code: '03', label: 'Kỹ năng', polarity: 'red' as const },
  { id: 'experience', code: '04', label: 'Kinh nghiệm', polarity: 'cream' as const },
  { id: 'projects', code: '05', label: 'Dự án', polarity: 'red' as const },
  { id: 'education', code: '06', label: 'Học vấn', polarity: 'cream' as const },
  { id: 'contact', code: '07', label: 'Liên hệ', polarity: 'red' as const },
];

export function ScrollProgressRail({ onJump }: { onJump: (id: string) => void }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: [0.08, 0.3, 0.6] },
    );

    CHAPTERS.forEach((c) => {
      const node = document.getElementById(c.id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const currentChapter = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];
  const onRed = currentChapter.polarity === 'red';

  return (
    <aside
      aria-label="Mục lục cuộn"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-3 no-print"
    >
      <div className="relative flex flex-col items-end gap-3 py-2">
        <div
          className={`absolute right-[4px] top-2 bottom-2 w-[1px] ${
            onRed ? 'bg-[#F8F4EC]/25' : 'bg-[#B81D28]/20'
          }`}
        />
        <motion.div
          style={{ scaleY: smoothProgress, originY: 0 }}
          className={`absolute right-[4px] top-2 bottom-2 w-[1.5px] ${
            onRed ? 'bg-[#F8F4EC]' : 'bg-[#B81D28]'
          }`}
        />

        {CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onJump(chapter.id)}
              data-cursor={chapter.code}
              className="group relative flex items-center gap-3 focus:outline-none"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.16em] uppercase transition-all duration-300 ${
                  isActive
                    ? onRed
                      ? 'opacity-100 font-bold text-[#F8F4EC]'
                      : 'opacity-100 font-bold text-[#B81D28]'
                    : onRed
                      ? 'opacity-0 translate-x-2 text-[#F8F4EC]/75 group-hover:opacity-100 group-hover:translate-x-0'
                      : 'opacity-0 translate-x-2 text-[#171010]/75 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`relative z-10 h-2 w-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? onRed
                      ? 'scale-125 bg-[#F8F4EC]'
                      : 'scale-125 bg-[#B81D28]'
                    : onRed
                      ? 'bg-[#F8F4EC]/35 group-hover:bg-[#F8F4EC]'
                      : 'bg-[#B81D28]/30 group-hover:bg-[#B81D28]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
