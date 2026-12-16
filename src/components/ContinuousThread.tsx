import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/cvData';
import { CHAPTERS } from './ScrollProgressRail';

const CHAPTER_STORIES: Record<string, string> = {
  hero: 'Khởi hành — Software Developer tại Hà Nội',
  objective: 'Định hướng Tập trung hóa Dữ liệu & Fullstack',
  skills: 'Hệ sinh thái 3D — Golang, Next.js, Spring Boot',
  experience: 'Thực chiến Đại Việt Food & Sàn TMĐT',
  projects: '3 Dự án Tiêu biểu — acbt.vn • MusicTicket • HRMS',
  education: 'Nền tảng ĐH Tài nguyên & Môi trường + AI Tools',
  contact: 'Kết nối & Đồng hành phát triển sản phẩm',
};

export function ContinuousThread({ onJump }: { onJump: (id: string) => void }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      setPercent(Math.round(v * 100));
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
  const next = CHAPTERS[Math.min(CHAPTERS.length - 1, activeIdx + 1)];
  const onRed = current.polarity === 'red';

  // Traveling glowing node vertical offset along left rail
  const nodeTop = useTransform(smoothProgress, [0, 1], ['8%', '92%']);

  return (
    <>
      {/* Continuous Left-Edge Living Thread + Traveling Energy Packet */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 bottom-0 left-5 z-40 hidden xl:block no-print"
      >
        <div
          className={`absolute top-20 bottom-20 left-1/2 w-[1.5px] -translate-x-1/2 transition-colors duration-300 ${
            onRed ? 'bg-[#F8F4EC]/20' : 'bg-[#B81D28]/20'
          }`}
        />
        <motion.div
          style={{ scaleY: smoothProgress, originY: 0 }}
          className={`absolute top-20 bottom-20 left-1/2 w-[2px] -translate-x-1/2 transition-colors duration-300 ${
            onRed ? 'bg-[#F8F4EC]' : 'bg-[#B81D28]'
          }`}
        />
        <motion.div
          style={{ top: nodeTop }}
          className={`absolute left-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-colors duration-300 ${
            onRed
              ? 'bg-[#F8F4EC] ring-4 ring-[#F8F4EC]/25'
              : 'bg-[#B81D28] ring-4 ring-[#B81D28]/20'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              onRed ? 'bg-[#B81D28]' : 'bg-[#F8F4EC]'
            }`}
          />
        </motion.div>
      </div>

      {/* Persistent Floating Journey Capsule connecting Hero -> Footer */}
      <div className="fixed bottom-4 left-4 z-40 hidden md:flex items-center gap-3 no-print sm:left-6">
        <div
          className={`flex items-center gap-3 rounded-full border px-4 py-2 backdrop-blur-xl transition-all duration-300 ${
            onRed
              ? 'border-[#F8F4EC]/30 bg-[#720D15]/85 text-[#F8F4EC] shadow-[0_12px_32px_rgba(30,4,8,0.35)]'
              : 'border-[#B81D28]/25 bg-[#F8F4EC]/92 text-[#171010] shadow-[0_12px_32px_rgba(184,29,40,0.12)]'
          }`}
        >
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-current/25 bg-[#F8F4EC]">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.shortName}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-[10px] font-black transition-colors ${
              onRed ? 'bg-[#F8F4EC] text-[#B81D28]' : 'bg-[#B81D28] text-[#F8F4EC]'
            }`}
          >
            {current.code}
          </span>

          <div className="pr-1">
            <div className="flex items-center gap-2 text-[11px] font-bold">
              <span>{CHAPTER_STORIES[current.id]}</span>
              <span
                className={`font-mono text-[10px] ${
                  onRed ? 'text-[#F8F4EC]/75' : 'text-[#B81D28]'
                }`}
              >
                • {percent}%
              </span>
            </div>
          </div>

          {current.id !== 'contact' && (
            <button
              type="button"
              onClick={() => onJump(next.id)}
              data-cursor="TIẾP"
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider transition-colors ${
                onRed
                  ? 'bg-[#F8F4EC]/15 text-[#F8F4EC] hover:bg-[#F8F4EC] hover:text-[#B81D28]'
                  : 'bg-[#B81D28]/10 text-[#B81D28] hover:bg-[#B81D28] hover:text-[#F8F4EC]'
              }`}
            >
              <span>{next.label}</span>
              <ArrowDown className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}

