import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PROFILE } from '../data/cvData';
import { CHAPTERS } from './ScrollProgressRail';

export function StoryTimelineDock({ onJump }: { onJump: (id: string) => void }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      setPct(Math.round(v * 100));
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          const found = CHAPTERS.findIndex((c) => c.id === visible[0].target.id);
          if (found !== -1) setActiveIdx(found);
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

  const current = CHAPTERS[activeIdx] ?? CHAPTERS[0];
  const onRed = current.polarity === 'red';

  return (
    <>
      {/* Desktop / Tablet Full Dock */}
      <div className="pointer-events-none fixed right-0 bottom-4 left-0 z-40 hidden justify-center px-4 md:flex no-print">
        <div
          className={`pointer-events-auto flex items-center gap-4 rounded-full border px-4 py-2 backdrop-blur-xl transition-all duration-300 ${
            onRed
              ? 'border-[#FAF6F0]/25 bg-[#2D0609]/80 text-[#FAF6F0] shadow-[0_16px_40px_rgba(0,0,0,0.4)]'
              : 'border-[#A81622]/25 bg-[#FAF6F0]/90 text-[#160E0E] shadow-[0_16px_40px_rgba(168,22,34,0.14)]'
          }`}
        >
          {/* Dũng's traveling mini portrait anchored to the story dock */}
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-current/30">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.shortName}
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Connected Chapter Nodes 01 -> 07 */}
          <div className="relative flex items-center gap-1.5 sm:gap-2.5">
            <div
              className={`absolute right-3 left-3 top-1/2 h-[2px] -translate-y-1/2 ${
                onRed ? 'bg-[#FAF6F0]/20' : 'bg-[#A81622]/15'
              }`}
            />
            <motion.div
              style={{ scaleX: smoothProgress, originX: 0 }}
              className={`absolute right-3 left-3 top-1/2 h-[2px] -translate-y-1/2 ${
                onRed ? 'bg-[#FAF6F0]' : 'bg-[#A81622]'
              }`}
            />

            {CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onJump(ch.id)}
                  data-cursor={ch.code}
                  className={`relative z-10 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all duration-300 ${
                    isActive
                      ? onRed
                        ? 'bg-[#FAF6F0] text-[#A81622] shadow-md scale-105'
                        : 'bg-[#A81622] text-[#FAF6F0] shadow-md scale-105'
                      : isPassed
                        ? onRed
                          ? 'bg-[#660A12] text-[#FAF6F0]'
                          : 'bg-[#F3ECE1] text-[#A81622]'
                        : onRed
                          ? 'bg-[#2D0609] text-[#FAF6F0]/65 hover:text-[#FAF6F0]'
                          : 'bg-[#FAF6F0] text-[#5C4B49] hover:text-[#A81622]'
                  }`}
                >
                  <span className="font-mono text-[10px]">{ch.code}</span>
                  {isActive && <span className="hidden lg:inline">{ch.label}</span>}
                </button>
              );
            })}
          </div>

          <span
            className={`font-mono text-[10px] font-black tabular-nums ${
              onRed ? 'text-[#FAF6F0]/80' : 'text-[#A81622]'
            }`}
          >
            {String(pct).padStart(2, '0')}%
          </span>
        </div>
      </div>

      {/* Compact Mobile Bottom Chapter Pill */}
      <div className="pointer-events-none fixed right-0 bottom-3 left-0 z-40 flex justify-center px-4 md:hidden no-print">
        <button
          type="button"
          onClick={() => {
            const next = CHAPTERS[(activeIdx + 1) % CHAPTERS.length];
            onJump(next.id);
          }}
          className={`pointer-events-auto flex items-center gap-3 rounded-full border px-3.5 py-1.5 backdrop-blur-xl transition-all duration-300 ${
            onRed
              ? 'border-[#FAF6F0]/30 bg-[#2D0609]/85 text-[#FAF6F0] shadow-lg'
              : 'border-[#A81622]/30 bg-[#FAF6F0]/92 text-[#160E0E] shadow-lg'
          }`}
        >
          <img
            src={PROFILE.heroCrimson}
            alt={PROFILE.shortName}
            className="h-6 w-6 rounded-full object-cover object-top"
          />
          <span className="font-mono text-[10px] font-black">
            {current.code} / 07
          </span>
          <span className="text-[11px] font-bold">{current.label}</span>
          <span
            className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-black ${
              onRed ? 'bg-[#FAF6F0] text-[#A81622]' : 'bg-[#A81622] text-[#FAF6F0]'
            }`}
          >
            {pct}%
          </span>
        </button>
      </div>
    </>
  );
}

