import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { EDUCATION_DATA } from '../data/cvData';
import { useIsTouchOrMobile } from '../hooks/useTouchDevice';

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const eduCardRef = useRef<HTMLDivElement>(null);
  const toeicRef = useRef<HTMLDivElement>(null);
  const actContainerRef = useRef<HTMLDivElement>(null);

  const isTouch = useIsTouchOrMobile();
  const [leftHovered, setLeftHovered] = useState(false);

  const eduInCenter = useInView(eduCardRef, { margin: '-30% 0px -30% 0px' });
  const toeicInCenter = useInView(toeicRef, { margin: '-30% 0px -30% 0px' });
  const actInCenter = useInView(actContainerRef, { margin: '-30% 0px -30% 0px' });

  const curveOffset = useMotionValue(0);
  const smoothCurve = useSpring(curveOffset, { stiffness: 150, damping: 18 });
  const dividerPath = useTransform(
    smoothCurve,
    (v) => `M 50 0 C ${50 + v} 350, ${50 + v * 0.8} 650, 50 1000 L 100 1000 L 100 0 Z`,
  );

  const { scrollYProgress: eduScroll } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const leftDoorRotate = useTransform(eduScroll, [0, 1], [18, 0]);
  const rightDoorRotate = useTransform(eduScroll, [0, 1], [-18, 0]);
  const leftDoorX = useTransform(eduScroll, [0, 1], [-60, 0]);
  const rightDoorX = useTransform(eduScroll, [0, 1], [60, 0]);

  const gpaPercentage = (3.46 / 4.0) * 100;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (gpaPercentage / 100) * circumference;

  const eduActive = isTouch ? eduInCenter : leftHovered;
  const toeicActive = isTouch ? toeicInCenter : false;

  return (
    <section
      id="education"
      ref={sectionRef}
      onMouseMove={(e) => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 26;
        curveOffset.set(nx);
      }}
      onMouseLeave={() => curveOffset.set(0)}
      className="relative overflow-hidden bg-[#A81622]"
    >
      {/* Elastic SVG Curve Dividing Left Red & Right Milky Cream */}
      <svg
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
      >
        <motion.path d={dividerPath} fill="#FAF6F0" />
      </svg>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT SIDE (ĐỎ): Học vấn & Chứng chỉ — 3D Double Door */}
        <motion.div
          style={{
            rotateY: leftDoorRotate,
            x: leftDoorX,
            transformPerspective: 1200,
          }}
          data-polarity="red"
          data-cursor="HỌC VẤN"
          onMouseEnter={() => !isTouch && setLeftHovered(true)}
          onMouseLeave={() => !isTouch && setLeftHovered(false)}
          className="bg-[#A81622] px-6 py-24 text-[#FAF6F0] sm:px-12 lg:bg-transparent lg:px-16 lg:py-32"
        >
          <div className="mx-auto max-w-xl">
            <div className="text-xs font-extrabold tracking-[0.16em] text-[#FAF6F0]/80 uppercase">
              06A // HỌC VẤN & CHỨNG CHỈ
            </div>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              Nền tảng{' '}
              <span className="font-serif font-medium italic text-[#F3ECE1]">
                Học thuật
              </span>
            </h2>

            <div
              ref={eduCardRef}
              className={`group/edu mt-10 border-y border-[#FAF6F0]/25 py-8 transition-all duration-[400ms] hover:bg-[#FAF6F0] hover:px-6 hover:text-[#160E0E] ${
                eduActive && isTouch ? 'bg-[#FAF6F0] px-6 text-[#160E0E]' : ''
              }`}
            >
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <div
                    className={`font-mono text-xs font-bold tracking-widest opacity-80 group-hover/edu:text-[#A81622] ${
                      eduActive && isTouch ? 'text-[#A81622] opacity-100' : ''
                    }`}
                  >
                    {EDUCATION_DATA.period}
                  </div>
                  <h3 className="mt-2 text-2xl font-extrabold">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium opacity-90">
                    {EDUCATION_DATA.school}
                  </p>
                </div>

                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 96 96">
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.2"
                      strokeWidth="5"
                    />
                    <motion.circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: targetOffset }}
                      animate={{
                        strokeDashoffset: eduActive
                          ? targetOffset
                          : targetOffset + 12,
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      className={`group-hover/edu:text-[#A81622] ${
                        eduActive && isTouch ? 'text-[#A81622]' : 'text-[#FAF6F0]'
                      }`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span
                      className={`font-mono text-base font-black leading-none group-hover/edu:text-[#A81622] ${
                        eduActive && isTouch ? 'text-[#A81622]' : ''
                      }`}
                    >
                      {EDUCATION_DATA.gpa}
                    </span>
                    <span className="font-mono text-[9px] font-bold opacity-75">
                      / {EDUCATION_DATA.gpaScale}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={toeicRef}
              className={`group/toeic border-b border-[#FAF6F0]/25 py-7 transition-all duration-[400ms] hover:bg-[#FAF6F0] hover:px-6 hover:text-[#160E0E] ${
                toeicActive ? 'bg-[#FAF6F0] px-6 text-[#160E0E]' : ''
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span
                    className={`font-mono text-xs font-bold tracking-widest opacity-80 group-hover/toeic:text-[#A81622] ${
                      toeicActive ? 'text-[#A81622] opacity-100' : ''
                    }`}
                  >
                    CHỨNG CHỈ • {EDUCATION_DATA.certificate.year}
                  </span>
                  <h4 className="mt-1 text-xl font-extrabold">
                    {EDUCATION_DATA.certificate.name}
                  </h4>
                  <p className="mt-1 text-sm opacity-90">
                    {EDUCATION_DATA.certificate.desc}
                  </p>
                </div>
                <span
                  className={`font-serif text-4xl font-bold italic opacity-45 group-hover/toeic:text-[#A81622] group-hover/toeic:opacity-100 ${
                    toeicActive ? 'text-[#A81622] opacity-100' : ''
                  }`}
                >
                  615
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE (TRẮNG SỮA): Hoạt động & Bổ trợ — 3D Double Door */}
        <motion.div
          style={{
            rotateY: rightDoorRotate,
            x: rightDoorX,
            transformPerspective: 1200,
          }}
          data-polarity="cream"
          data-cursor="HOẠT ĐỘNG"
          className="bg-[#FAF6F0] px-6 py-24 text-[#160E0E] sm:px-12 lg:bg-transparent lg:px-16 lg:py-32"
        >
          <div className="mx-auto max-w-xl" ref={actContainerRef}>
            <div className="text-xs font-extrabold tracking-[0.16em] text-[#A81622] uppercase">
              06B // HOẠT ĐỘNG & BỔ TRỢ
            </div>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              Cộng đồng &{' '}
              <span className="font-serif font-medium italic text-[#A81622]">
                Tăng tốc AI
              </span>
            </h2>

            <div className="mt-10 border-t border-[#A81622]/25">
              {EDUCATION_DATA.activities.map((act, idx) => {
                const mobileActive = isTouch && actInCenter;
                return (
                  <motion.div
                    key={act.title}
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className={`group/act relative overflow-hidden border-b border-[#A81622]/25 py-8 transition-colors duration-300 hover:text-[#FAF6F0] ${
                      mobileActive ? 'text-[#FAF6F0]' : ''
                    }`}
                  >
                    <div
                      className={`absolute inset-0 bg-[#A81622] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/act:translate-x-0 ${
                        mobileActive ? 'translate-x-0' : '-translate-x-full'
                      }`}
                    />

                    <div
                      className={`relative z-10 px-2 transition-all duration-300 group-hover/act:px-6 ${
                        mobileActive ? 'px-6' : ''
                      }`}
                    >
                      <div
                        className={`flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase transition-colors group-hover/act:text-[#FAF6F0]/80 ${
                          mobileActive ? 'text-[#FAF6F0]/80' : 'text-[#A81622]'
                        }`}
                      >
                        <span>{act.org}</span>
                        <span>0{idx + 1}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-extrabold sm:text-2xl">
                        {act.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed transition-colors group-hover/act:text-[#FAF6F0]/92 ${
                          mobileActive ? 'text-[#FAF6F0]/92' : 'text-[#3B2F2E]'
                        }`}
                      >
                        {act.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
