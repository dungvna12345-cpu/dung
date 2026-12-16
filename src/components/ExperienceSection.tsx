import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCES, type ExperienceItem } from '../data/cvData';
import { useIsTouchOrMobile } from '../hooks/useTouchDevice';

function AnimatedCounter({
  target,
  suffix = '',
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <div
      ref={ref}
      className="border-y border-[#A81622]/20 py-4 text-center sm:text-left"
    >
      <div className="font-mono text-3xl font-black text-[#A81622] sm:text-4xl">
        {val.toLocaleString('en-US')}
        {suffix}
      </div>
      <div className="mt-1 text-xs font-bold text-[#5C4B49] uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

function ExperienceHighlightRow({
  item,
  expId,
  hoveredRowKey,
  onHover,
  isTouch,
}: {
  item: ExperienceItem['highlights'][number];
  expId: string;
  hoveredRowKey: string | null;
  onHover: (key: string | null) => void;
  isTouch: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inCenter = useInView(rowRef, { margin: '-35% 0px -35% 0px' });
  const rowKey = `${expId}-${item.label}`;

  const isFocused = isTouch ? inCenter : hoveredRowKey === rowKey;
  const isDimmed =
    !isTouch &&
    hoveredRowKey !== null &&
    hoveredRowKey.startsWith(expId) &&
    !isFocused;

  return (
    <div
      ref={rowRef}
      onMouseEnter={() => !isTouch && onHover(rowKey)}
      onMouseLeave={() => !isTouch && onHover(null)}
      className={`relative px-6 py-6 transition-all duration-300 sm:px-9 ${
        isFocused
          ? 'bg-[#FAF6F0] pl-9 sm:pl-12'
          : isDimmed
            ? 'opacity-35'
            : 'opacity-100'
      }`}
    >
      <span
        className={`absolute top-5 bottom-5 left-0 w-1.5 rounded-r-full bg-[#A81622] transition-transform duration-300 origin-top ${
          isFocused ? 'scale-y-100' : 'scale-y-0'
        }`}
      />

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4
          className={`text-base font-extrabold transition-colors sm:text-lg ${
            isFocused ? 'text-[#A81622]' : 'text-[#160E0E]'
          }`}
        >
          {item.label}
        </h4>
        {item.stack && (
          <div className="flex flex-wrap gap-1.5">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                  isFocused
                    ? 'border-[#A81622] bg-[#A81622] text-[#FAF6F0]'
                    : 'border-[#A81622]/25 text-[#A81622]'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[#3B2F2E]">
        {item.detail}
      </p>
    </div>
  );
}

function ExperienceRoleCard({
  exp,
  idx,
  hoveredRowKey,
  onHover,
  isTouch,
}: {
  exp: ExperienceItem;
  idx: number;
  hoveredRowKey: string | null;
  onHover: (key: string | null) => void;
  isTouch: boolean;
}) {
  const sideRef = useRef<HTMLDivElement>(null);
  const sideInCenter = useInView(sideRef, { margin: '-32% 0px -32% 0px' });
  const [sideHovered, setSideHovered] = useState(false);

  const sideActive = isTouch ? sideInCenter : sideHovered;

  return (
    <motion.article
      initial={{ opacity: 0, y: 50, rotateX: 16, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200 }}
      className="grid grid-cols-1 border-y border-[#A81622]/25 lg:grid-cols-12"
    >
      {/* LEFT SIDE: LIQUID UPWARD RED CURTAIN ON HOVER OR MOBILE SCROLL-IN-VIEW */}
      <div
        ref={sideRef}
        data-cursor="ĐẠI VIỆT"
        onMouseEnter={() => !isTouch && setSideHovered(true)}
        onMouseLeave={() => !isTouch && setSideHovered(false)}
        className={`relative flex flex-col justify-between gap-6 overflow-hidden border-b border-[#A81622]/20 bg-[#F3ECE1]/60 p-7 transition-colors duration-500 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-10 ${
          sideActive ? 'text-[#FAF6F0]' : 'text-[#160E0E]'
        }`}
      >
        <div
          className={`absolute inset-0 bg-[#A81622] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            sideActive ? 'translate-y-0' : 'translate-y-full'
          }`}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 font-mono text-xs font-bold">
            <span
              className={`transition-colors ${
                sideActive ? 'text-[#FAF6F0]' : 'text-[#A81622]'
              }`}
            >
              {exp.period}
            </span>
            {exp.current && (
              <span
                className={`rounded-full px-3 py-0.5 text-[10px] tracking-widest uppercase transition-colors ${
                  sideActive
                    ? 'bg-[#FAF6F0] text-[#A81622]'
                    : 'bg-[#A81622] text-[#FAF6F0]'
                }`}
              >
                Hiện tại
              </span>
            )}
          </div>

          <div
            className={`mt-5 font-serif text-5xl font-bold italic transition-colors ${
              sideActive ? 'text-[#FAF6F0]/40' : 'text-[#A81622]/30'
            }`}
          >
            {exp.index}
          </div>

          <h3 className="mt-2 text-2xl font-extrabold leading-snug">
            {exp.role}
          </h3>
          <p
            className={`mt-2 text-sm font-bold transition-colors ${
              sideActive ? 'text-[#FAF6F0]/90' : 'text-[#A81622]'
            }`}
          >
            {exp.company}
          </p>
        </div>

        <div
          className={`relative z-10 font-mono text-[10px] font-bold tracking-[0.2em] uppercase transition-colors ${
            sideActive ? 'text-[#FAF6F0]/80' : 'text-[#5C4B49]'
          }`}
        >
          {exp.domainTag}
        </div>
      </div>

      {/* RIGHT SIDE: SPOTLIGHT DIMMING + SCROLL CENTER HIGHLIGHT */}
      <div className="flex flex-col divide-y divide-[#A81622]/15 lg:col-span-8">
        {exp.highlights.map((item) => (
          <ExperienceHighlightRow
            key={item.label}
            item={item}
            expId={exp.id}
            hoveredRowKey={hoveredRowKey}
            onHover={onHover}
            isTouch={isTouch}
          />
        ))}
      </div>
    </motion.article>
  );
}

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isTouch = useIsTouchOrMobile();
  const [hoveredRowKey, setHoveredRowKey] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const dialRotate = useTransform(scrollYProgress, [0.1, 0.9], [0, 180]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-polarity="cream"
      className="relative bg-[#FAF6F0] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#A81622]/20 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs font-extrabold tracking-[0.16em] text-[#A81622] uppercase">
              04 // KINH NGHIỆM LÀM VIỆC
            </div>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#160E0E] sm:text-5xl">
              Dữ liệu Vận hành ➔{' '}
              <span className="font-serif font-medium italic text-[#A81622]">
                Hệ thống Nội bộ
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <motion.div
              style={{ rotate: dialRotate }}
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#A81622]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#A81622]" />
            </motion.div>
            <div className="font-mono text-xs font-bold text-[#A81622]">
              01/2026 ➔ HIỆN TẠI
            </div>
          </div>
        </div>

        {/* Live Counting Impact Metrics */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <AnimatedCounter
            target={1000}
            suffix="+"
            label="Đơn TMĐT đối soát / ngày"
          />
          <AnimatedCounter
            target={3}
            label="Phòng ban Tự động hóa (Kho, KT, HCNS)"
          />
          <AnimatedCounter
            target={4}
            label="Hệ thống Golang, Node.js, Next.js thực tế"
          />
        </div>

        <div className="flex flex-col gap-14">
          {EXPERIENCES.map((exp, idx) => (
            <ExperienceRoleCard
              key={exp.id}
              exp={exp}
              idx={idx}
              hoveredRowKey={hoveredRowKey}
              onHover={setHoveredRowKey}
              isTouch={isTouch}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
