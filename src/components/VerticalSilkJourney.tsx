import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface JourneyPoint {
  id: string;
  code: string;
  label: string;
  x: number;
  y: number;
}

const SECTION_ANCHORS = [
  { id: 'hero', code: '01', label: 'HỒ SƠ', xRatio: 0.5 },
  { id: 'objective', code: '02', label: 'MỤC TIÊU', xRatio: 0.5 },
  { id: 'skills', code: '03', label: 'KỸ NĂNG', xRatio: 0.417 },
  { id: 'experience', code: '04', label: 'KINH NGHIỆM', xRatio: 0.345 },
  { id: 'projects', code: '05', label: 'DỰ ÁN', xRatio: 0.5 },
  { id: 'education', code: '06', label: 'HỌC VẤN', xRatio: 0.5 },
  { id: 'contact', code: '07', label: 'LIÊN HỆ', xRatio: 0.5 },
];

export function VerticalSilkJourney({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  const [dims, setDims] = useState({ w: 1440, h: 5000 });
  const [pathD, setPathD] = useState('');
  const [points, setPoints] = useState<JourneyPoint[]>([]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateGeometry = () => {
      const container = containerRef.current;
      if (!container) return;

      const w = container.clientWidth || window.innerWidth;
      const h = container.scrollHeight || 5000;
      setDims({ w, h });

      const containerTop = container.getBoundingClientRect().top + window.scrollY;
      const measured: JourneyPoint[] = [];

      SECTION_ANCHORS.forEach((anchor, idx) => {
        const el = document.getElementById(anchor.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elTop = rect.top + window.scrollY - containerTop;

        // Place start inside lower Hero, middle sections near top/entry, footer near top heading
        const yOffset =
          idx === 0
            ? Math.min(rect.height * 0.84, 760)
            : idx === SECTION_ANCHORS.length - 1
              ? 88
              : 64;

        measured.push({
          id: anchor.id,
          code: anchor.code,
          label: anchor.label,
          x: Math.round(w * anchor.xRatio),
          y: Math.round(elTop + yOffset),
        });
      });

      if (measured.length < 2) return;
      setPoints(measured);

      // Build smooth continuous cubic Bezier vertical S-curve connecting all milestones top-to-bottom
      let d = `M ${measured[0].x} ${measured[0].y}`;
      for (let i = 1; i < measured.length; i++) {
        const prev = measured[i - 1];
        const curr = measured[i];
        const midY = (prev.y + curr.y) / 2;
        d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
      }
      setPathD(d);
    };

    updateGeometry();

    const ro = new ResizeObserver(() => {
      updateGeometry();
    });
    if (containerRef.current) {
      ro.observe(containerRef.current);
    }
    window.addEventListener('resize', updateGeometry);
    const timer = setTimeout(updateGeometry, 600);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateGeometry);
      clearTimeout(timer);
    };
  }, [containerRef]);

  // Sync glowing traveling Silk Core Orb to exact path position as user scrolls
  useEffect(() => {
    const updateOrb = (v: number) => {
      const pathEl = pathRef.current;
      const orbEl = orbRef.current;
      if (!pathEl || !orbEl || !pathD) return;
      const total = pathEl.getTotalLength();
      if (!total) return;
      const pt = pathEl.getPointAtLength(Math.max(0, Math.min(1, v)) * total);
      orbEl.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%)`;
    };

    updateOrb(smoothProgress.get());
    const unsub = smoothProgress.on('change', updateOrb);
    return () => unsub();
  }, [smoothProgress, pathD]);

  if (!pathD) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[25] hidden overflow-hidden lg:block no-print"
    >
      <svg
        width={dims.w}
        height={dims.h}
        viewBox={`0 0 ${dims.w} ${dims.h}`}
        className="block h-full w-full"
      >
        <defs>
          <linearGradient id="silkCoreGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF6F0" />
            <stop offset="22%" stopColor="#A81622" />
            <stop offset="50%" stopColor="#FAF6F0" />
            <stop offset="78%" stopColor="#A81622" />
            <stop offset="100%" stopColor="#FAF6F0" />
          </linearGradient>
        </defs>

        {/* Faint Full-Journey Guide Track */}
        <path
          d={pathD}
          fill="none"
          stroke="rgba(168, 22, 34, 0.16)"
          strokeWidth="2"
          strokeDasharray="6 8"
        />

        {/* Dual-Polarity Outer Halo so line ALWAYS contrasts on both Red & Milky Cream */}
        <motion.path
          d={pathD}
          fill="none"
          stroke="rgba(250, 246, 240, 0.72)"
          strokeWidth="6"
          strokeLinecap="round"
          style={{ pathLength: smoothProgress }}
        />

        {/* Primary Drawn Crimson Silk Conduit */}
        <motion.path
          ref={pathRef}
          d={pathD}
          fill="none"
          stroke="#A81622"
          strokeWidth="2.8"
          strokeLinecap="round"
          style={{ pathLength: smoothProgress }}
        />

        {/* Milestone Nodes anchored cleanly on the vertical thread */}
        {points.map((pt) => (
          <g key={pt.id} transform={`translate(${pt.x}, ${pt.y})`}>
            <circle r="10" fill="#FAF6F0" stroke="#A81622" strokeWidth="2.2" />
            <circle r="3.5" fill="#A81622" />
          </g>
        ))}
      </svg>

      {/* Traveling Luminous Core sliding along the exact vertical S-curve */}
      <div
        ref={orbRef}
        className="absolute top-0 left-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FAF6F0] bg-[#A81622] font-mono text-[9px] font-black text-[#FAF6F0] shadow-[0_0_24px_rgba(168,22,34,0.65)] will-change-transform"
      >
        LD
      </div>
    </div>
  );
}
