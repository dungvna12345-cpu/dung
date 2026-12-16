import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PROFILE, SKILL_GROUPS, type SkillGroup } from '../data/cvData';
import { TechSphere3D } from './TechSphere3D';
import { useIsTouchOrMobile } from '../hooks/useTouchDevice';

function SkillRow({
  group,
  isOpen,
  isTouch,
  onActivate,
  onLeave,
  onToggle,
}: {
  group: SkillGroup;
  isOpen: boolean;
  isTouch: boolean;
  onActivate: () => void;
  onLeave: () => void;
  onToggle: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inCenter = useInView(rowRef, { margin: '-36% 0px -36% 0px' });

  useEffect(() => {
    if (isTouch && inCenter) {
      onActivate();
    }
  }, [isTouch, inCenter, onActivate]);

  return (
    <div
      ref={rowRef}
      onMouseEnter={() => !isTouch && onActivate()}
      onMouseLeave={() => !isTouch && onLeave()}
      onClick={onToggle}
      data-cursor="KỸ NĂNG"
      className={`cursor-pointer border-b border-[#FAF6F0]/25 px-4 py-4 transition-colors duration-300 sm:px-6 ${
        isOpen
          ? 'bg-[#FAF6F0] text-[#160E0E]'
          : 'text-[#FAF6F0] hover:bg-[#FAF6F0]/12'
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-3">
          <span
            className={`font-mono text-xs font-bold ${
              isOpen ? 'text-[#A81622]' : 'text-[#FAF6F0]/75'
            }`}
          >
            {group.code}
          </span>
          <h3 className="text-lg font-extrabold sm:text-xl">{group.title}</h3>
        </div>
        <span
          className={`font-mono text-xs font-bold ${
            isOpen ? 'text-[#A81622]' : 'text-[#FAF6F0]/70'
          }`}
        >
          {isOpen ? '−' : '+'}
        </span>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.25 }}
          className="mt-3"
        >
          <p className="mb-2.5 text-xs text-[#5C4B49]">{group.subtitle}</p>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#A81622]/25 bg-[#F3ECE1] px-3 py-1 font-mono text-xs font-bold text-[#160E0E] transition-colors hover:bg-[#A81622] hover:text-[#FAF6F0]"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchOrMobile();
  const [activeId, setActiveId] = useState<string | null>(SKILL_GROUPS[0].id);
  const [portraitHovered, setPortraitHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-driven optical lens pulse (works automatically on phones without hover!)
  const scrollLens = useTransform(scrollYProgress, [0.08, 0.42, 0.85], [0, 56, 12]);
  const scrollSpotX = useTransform(scrollYProgress, [0.1, 0.8], [30, 70]);

  const rawMx = useMotionValue(50);
  const rawMy = useMotionValue(42);
  const mx = useSpring(rawMx, { stiffness: 200, damping: 24 });
  const my = useSpring(rawMy, { stiffness: 200, damping: 24 });
  const lensSize = useSpring(0, { stiffness: 190, damping: 22 });

  const effectiveSize = useTransform(
    [lensSize, scrollLens],
    ([hoverVal, scrollVal]) =>
      isTouch ? (scrollVal as number) : Math.max(hoverVal as number, (scrollVal as number) * 0.35),
  );
  const effectiveX = useTransform(
    [mx, scrollSpotX],
    ([m, s]) => (portraitHovered ? (m as number) : (s as number)),
  );
  const creamMask = useMotionTemplate`circle(${effectiveSize}% at ${effectiveX}% ${my}%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = portraitRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawMx.set(((e.clientX - rect.left) / rect.width) * 100);
    rawMy.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      data-polarity="red"
      className="relative bg-[#A81622] text-[#FAF6F0]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT STICKY SIDE: DUAL-TONE PORTRAIT LENS (dung-hero-crimson <-> dung-hero-cream) */}
        <div className="lg:col-span-5">
          <div
            ref={portraitRef}
            onMouseEnter={() => {
              setPortraitHovered(true);
              lensSize.set(38);
            }}
            onMouseMove={handleMove}
            onMouseLeave={() => {
              setPortraitHovered(false);
              lensSize.set(0);
            }}
            onClick={() => lensSize.set(lensSize.get() > 20 ? 0 : 48)}
            data-cursor="ĐẢO CỰC"
            className="relative h-[460px] w-full overflow-hidden lg:sticky lg:top-0 lg:h-screen"
          >
            <img
              src={PROFILE.heroCrimson}
              alt="Lò Văn Dũng — Nền Đỏ"
              className="h-full w-full object-cover object-[50%_18%]"
            />

            <motion.div
              style={{ clipPath: creamMask }}
              data-polarity="cream"
              className="pointer-events-none absolute inset-0"
            >
              <img
                src={PROFILE.heroCream}
                alt="Lò Văn Dũng — Nền Trắng Sữa"
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </motion.div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2D0609]/85 via-[#2D0609]/35 to-transparent p-7">
              <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#FAF6F0]/80 uppercase">
                {isTouch
                  ? 'CUỘN HOẶC CHẠM ĐỂ ĐỔI CỰC ĐỎ ↔ SỮA'
                  : portraitHovered
                    ? 'CHẾ ĐỘ SOI TRẮNG SỮA'
                    : 'RÊ CHUỘT QUA ẢNH ĐỂ ĐỔI CỰC'}
              </div>
              <div className="mt-1 font-serif text-2xl italic">
                Đỏ Sơn Mài × Trắng Sữa
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: 3D TECH SPHERE + INTERACTIVE SKILL BLADES */}
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:col-span-7 lg:px-14 lg:py-20">
          <div className="mb-8 border-b border-[#FAF6F0]/25 pb-5">
            <div className="text-xs font-extrabold tracking-[0.18em] text-[#FAF6F0]/80 uppercase">
              03 // KỸ NĂNG CHUYÊN MÔN
            </div>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
              Quả cầu 3D &{' '}
              <span className="font-serif font-medium italic text-[#F3ECE1]">
                Công nghệ Thực chiến
              </span>
            </h2>
          </div>

          <div className="mb-8">
            <TechSphere3D
              activeGroupId={activeId}
              onSelectGroup={setActiveId}
            />
          </div>

          <div className="border-t border-[#FAF6F0]/25">
            {SKILL_GROUPS.map((group) => (
              <SkillRow
                key={group.id}
                group={group}
                isOpen={activeId === group.id}
                isTouch={isTouch}
                onActivate={() => {
                  setActiveId(group.id);
                  lensSize.set(22);
                }}
                onLeave={() => {
                  if (!portraitHovered) lensSize.set(0);
                }}
                onToggle={() =>
                  setActiveId(activeId === group.id ? null : group.id)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
