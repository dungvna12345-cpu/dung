import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { OBJECTIVE_PILLARS, PROFILE } from '../data/cvData';
import { useIsTouchOrMobile } from '../hooks/useTouchDevice';

function MonolithCard({
  pillar,
  idx,
  isTouch,
}: {
  pillar: (typeof OBJECTIVE_PILLARS)[number];
  idx: number;
  isTouch: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inCenter = useInView(cardRef, { margin: '-28% 0px -28% 0px' });
  const [manualFlip, setManualFlip] = useState<boolean | null>(null);

  useEffect(() => {
    if (!isTouch) {
      setManualFlip(null);
    }
  }, [isTouch]);

  const isFlipped = manualFlip !== null ? manualFlip : isTouch ? inCenter : false;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: idx * 0.08 }}
      onMouseEnter={() => !isTouch && setManualFlip(true)}
      onMouseLeave={() => !isTouch && setManualFlip(false)}
      onClick={() => setManualFlip(!isFlipped)}
      data-cursor="LẬT 3D"
      className="relative h-[230px] cursor-pointer [perspective:1200px]"
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        {/* FRONT FACE: TRẮNG SỮA */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="absolute inset-0 flex flex-col justify-between border-y-2 border-[#A81622]/25 bg-[#F3ECE1]/65 p-5"
        >
          <div className="flex items-start justify-between">
            <span className="font-serif text-4xl font-bold italic text-[#A81622]">
              {pillar.index}
            </span>
            <span className="font-mono text-[10px] font-bold text-[#A81622]">
              3D ↻
            </span>
          </div>

          <div>
            <h3 className="text-base font-extrabold leading-snug text-[#160E0E]">
              {pillar.title}
            </h3>
            <div className="mt-2 font-mono text-[11px] font-bold text-[#A81622]">
              {pillar.metric}
            </div>
          </div>
        </div>

        {/* BACK FACE: ĐỎ SƠN MÀI */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute inset-0 flex flex-col justify-between bg-[#A81622] p-5 text-[#FAF6F0] shadow-xl"
        >
          <span className="font-mono text-[10px] font-bold tracking-wider uppercase opacity-80">
            {pillar.metric}
          </span>
          <p className="text-xs leading-relaxed text-[#FAF6F0]/95">
            {pillar.desc}
          </p>
          <span className="font-mono text-[10px] font-bold">
            {pillar.index} // CORE
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ObjectiveSection() {
  const stageRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchOrMobile();
  const [photoHovered, setPhotoHovered] = useState(false);
  const photoInView = useInView(photoRef, { margin: '-25% 0px -25% 0px' });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const photoScale = useTransform(scrollYProgress, [0, 0.75], [1.14, 1]);
  const photoClear = photoHovered || (isTouch && photoInView);

  return (
    <section
      id="objective"
      ref={stageRef}
      data-polarity="cream"
      className="relative overflow-hidden bg-[#FAF6F0] text-[#160E0E]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT SIDE (TRẮNG SỮA): Mục tiêu & 3 Khối lật 3D 180° */}
        <div className="flex flex-col justify-between px-6 py-20 sm:px-10 lg:col-span-6 lg:px-14 lg:py-24 xl:px-16">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <div className="text-xs font-extrabold tracking-[0.18em] text-[#A81622] uppercase">
              02 // MỤC TIÊU NGHỀ NGHIỆP
            </div>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
              Tư duy logic{' '}
              <span className="font-serif font-medium italic text-[#A81622]">
                gắn liền thực tiễn
              </span>
            </h2>

            <p className="mt-6 text-base leading-[1.8] text-[#352A29] sm:text-lg">
              {PROFILE.objective}
            </p>
          </motion.div>

          {/* 3 Interactive 3D Flipping Monoliths (Auto-flip on mobile scroll + tap/hover) */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {OBJECTIVE_PILLARS.map((pillar, idx) => (
              <MonolithCard
                key={pillar.index}
                pillar={pillar}
                idx={idx}
                isTouch={isTouch}
              />
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: CLEAN FULL-BLEED STUDIO DOLLY (dung-studio-work.jpg) */}
        <div
          ref={photoRef}
          onMouseEnter={() => setPhotoHovered(true)}
          onMouseLeave={() => setPhotoHovered(false)}
          data-cursor="STUDIO 3D"
          className="relative min-h-[420px] overflow-hidden border-t border-[#A81622]/15 lg:col-span-6 lg:min-h-[780px] lg:border-t-0 lg:border-l"
        >
          <motion.img
            src={PROFILE.studioWork}
            alt="Lò Văn Dũng làm việc với kiến trúc dữ liệu 3D"
            style={{ scale: photoScale }}
            className={`h-full w-full object-cover object-[70%_25%] transition-all duration-700 ${
              photoClear ? 'saturate-115 brightness-105' : 'saturate-90'
            }`}
          />

          <div
            className={`pointer-events-none absolute inset-0 bg-[#A81622]/22 mix-blend-multiply transition-opacity duration-500 ${
              photoClear ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Interactive Pulsing Studio Architecture HUD Targets */}
          <div className="pointer-events-none absolute inset-0">
            {[
              { label: 'GOLANG CORE', top: '24%', left: '14%', delay: 0 },
              { label: 'POSTGRESQL DB', top: '48%', left: '26%', delay: 0.35 },
              { label: 'NEXT.JS SSR', top: '68%', left: '16%', delay: 0.7 },
            ].map((node) => (
              <motion.div
                key={node.label}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: node.delay }}
                className="absolute flex items-center gap-2 rounded-full border border-[#FAF6F0]/45 bg-[#2D0609]/75 px-3 py-1 font-mono text-[10px] font-bold text-[#FAF6F0] shadow-lg backdrop-blur-md"
                style={{ top: node.top, left: node.left }}
              >
                <span className="h-2 w-2 rounded-full bg-[#E62E3D] animate-ping" />
                <span>{node.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="pointer-events-none absolute right-6 bottom-6 left-6 flex items-center justify-between text-[#FAF6F0]">
            <span className="rounded-full bg-[#160E0E]/65 px-4 py-1.5 font-mono text-[11px] font-bold backdrop-blur-md">
              SYSTEM ARCHITECTURE • GOLANG & NODE.JS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
