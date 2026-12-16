import { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE } from '../data/cvData';

function InteractiveChars({
  text,
  baseColor,
  hoverColor,
}: {
  text: string;
  baseColor: string;
  hoverColor: string;
}) {
  return (
    <span className="inline-flex flex-wrap">
      {Array.from(text).map((ch, idx) =>
        ch === ' ' ? (
          <span key={idx} className="w-[0.26em]" />
        ) : (
          <motion.span
            key={idx}
            whileHover={{
              y: -16,
              rotate: idx % 2 === 0 ? -8 : 8,
              scale: 1.16,
              color: hoverColor,
              textShadow: '0 10px 26px rgba(168, 22, 34, 0.7)',
            }}
            transition={{ type: 'spring', stiffness: 450, damping: 14 }}
            style={{ color: baseColor }}
            className="inline-block cursor-default transition-colors"
          >
            {ch}
          </motion.span>
        ),
      )}
    </span>
  );
}

function ShutterBlade({
  index,
  scrollYProgress,
}: {
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const start = 0.3 + index * 0.08;
  const end = Math.min(0.98, start + 0.38);
  const y = useTransform(scrollYProgress, [start, end], ['105%', '0%']);
  const bg = index % 2 === 0 ? 'bg-[#FAF6F0]' : 'bg-[#A81622]';

  return (
    <motion.div
      style={{ y }}
      className={`h-full w-full ${bg}`}
    />
  );
}

export function HeroSection({
  onJump,
  onOpenCv,
}: {
  onJump: (id: string) => void;
  onOpenCv: () => void;
}) {
  const stageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });

  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.84]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.24]);
  const contentY = useTransform(scrollYProgress, [0, 0.85], [0, -110]);
  const contentOpacity = useTransform(scrollYProgress, [0.15, 0.65], [1, 0]);

  const rawMx = useMotionValue(55);
  const rawMy = useMotionValue(45);
  const mx = useSpring(rawMx, { stiffness: 120, damping: 20 });
  const my = useSpring(rawMy, { stiffness: 120, damping: 20 });
  const imgX = useTransform(mx, [0, 100], [20, -20]);
  const imgY = useTransform(my, [0, 100], [14, -14]);
  const [hovered, setHovered] = useState(false);

  const scrollSpotX = useTransform(scrollYProgress, [0, 1], [30, 86]);
  const effectiveSpotX = useTransform(
    [mx, scrollSpotX],
    ([m, s]) => (hovered ? (m as number) : (s as number)),
  );
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${effectiveSpotX}% ${my}%, rgba(250, 246, 240, 0.28), transparent 65%)`;

  return (
    <section
      id="hero"
      ref={stageRef}
      data-polarity="red"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        rawMx.set(55);
        rawMy.set(45);
      }}
      onMouseMove={(e) => {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        rawMx.set(((e.clientX - rect.left) / rect.width) * 100);
        rawMy.set(((e.clientY - rect.top) / rect.height) * 100);
      }}
      className="relative h-[135vh] bg-[#1D0406]"
    >
      <motion.div
        style={{ scale: stageScale }}
        className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-[#2D0609] pt-24 pb-16 text-[#FAF6F0]"
      >
        <motion.div
          style={{ scale: bgScale, x: imgX, y: imgY }}
          className="pointer-events-none absolute inset-[-3%] z-0"
        >
          <img
            src={PROFILE.visionaryFinale}
            alt="Lò Văn Dũng — Software Developer"
            className="h-full w-full object-cover object-[64%_22%]"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#2D0609]/92 via-[#2D0609]/55 via-45% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#2D0609]/90 via-transparent to-[#2D0609]/35"
        />

        <motion.div
          style={{ background: spotlight }}
          animate={{ opacity: hovered ? 1 : 0.65 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute inset-0 z-[2]"
        />

        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14"
        >
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 text-xs font-extrabold tracking-[0.18em] text-[#FAF6F0]/85 uppercase"
            >
              <span className="h-2 w-2 rounded-full bg-[#FAF6F0] animate-ping" />
              <span>01 // Software Developer • {PROFILE.location}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[clamp(3.3rem,7.4vw,6.8rem)] font-black leading-[0.88] tracking-[-0.045em]"
            >
              <span className="block">
                <InteractiveChars
                  text="LÒ VĂN"
                  baseColor="#FAF6F0"
                  hoverColor="#F3ECE1"
                />
              </span>
              <span className="mt-1.5 block font-serif italic font-bold">
                <InteractiveChars
                  text="DŨNG."
                  baseColor="#F3ECE1"
                  hoverColor="#FAF6F0"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-[1.7] text-[#FAF6F0]/90 sm:text-lg"
            >
              Xây dựng{' '}
              <strong className="font-bold text-[#FAF6F0]">
                hệ thống web tập trung hóa dữ liệu
              </strong>{' '}
              (Golang, Node.js, ReactJS, PostgreSQL), ứng dụng{' '}
              <strong className="font-bold text-[#FAF6F0]">Fullstack</strong>{' '}
              (Next.js, Java Spring Boot 3.2, Angular) và website doanh nghiệp{' '}
              <span className="font-mono text-sm font-bold underline decoration-[#FAF6F0]/50 underline-offset-4">
                acbt.vn
              </span>
              .
            </motion.p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {[
                { label: PROFILE.phone, href: PROFILE.phoneHref, tag: 'GỌI' },
                { label: PROFILE.email, href: PROFILE.emailHref, tag: 'EMAIL' },
                {
                  label: PROFILE.githubDisplay,
                  href: PROFILE.githubUrl,
                  tag: 'GITHUB',
                  ext: true,
                },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.ext ? '_blank' : undefined}
                  rel={link.ext ? 'noopener noreferrer' : undefined}
                  data-cursor={link.tag}
                  className="group relative overflow-hidden rounded-full border border-[#FAF6F0]/35 bg-[#2D0609]/45 px-4 py-2 font-mono text-xs font-bold text-[#FAF6F0] backdrop-blur-md transition-colors duration-300 hover:border-[#FAF6F0] hover:text-[#A81622]"
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute inset-0 -translate-x-full bg-[#FAF6F0] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
                </a>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onJump('projects')}
                data-cursor="DỰ ÁN"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#FAF6F0] px-7 py-3.5 text-xs font-extrabold tracking-[0.12em] text-[#A81622] uppercase shadow-[0_14px_34px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-[1.03] hover:text-[#FAF6F0]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Khám phá Dự án
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="absolute inset-0 translate-y-full rounded-full bg-[#A81622] transition-transform duration-300 ease-out group-hover:translate-y-0" />
              </button>

              <button
                type="button"
                onClick={onOpenCv}
                data-cursor="XEM CV"
                className="group inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/45 bg-[#2D0609]/40 px-5 py-3.5 text-xs font-bold tracking-[0.1em] text-[#FAF6F0] uppercase backdrop-blur-md transition-colors hover:bg-[#FAF6F0] hover:text-[#A81622]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Xem nhanh CV</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <button
            type="button"
            onClick={() => onJump('objective')}
            data-cursor="CUỘN"
            className="group inline-flex items-center gap-2.5 text-xs font-bold tracking-widest text-[#FAF6F0]/85 uppercase transition-colors hover:text-[#FAF6F0]"
          >
            <span>Cuộn xuống mở màn chuyển cảnh</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </button>

          <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#FAF6F0]/75 uppercase sm:inline">
            GOLANG • NEXT.JS • SPRING BOOT • POSTGRESQL
          </span>
        </div>

        {/* 5-BLADE VENETIAN SHUTTER CURTAIN SWEEPING UP ON SCROLL */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 grid grid-cols-5"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <ShutterBlade key={i} index={i} scrollYProgress={scrollYProgress} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
