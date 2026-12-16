import { useEffect, useRef, useState } from 'react';
import { SKILL_GROUPS } from '../data/cvData';

interface SphereTag {
  label: string;
  groupId: string;
  x: number;
  y: number;
  z: number;
}

export function TechSphere3D({
  activeGroupId,
  onSelectGroup,
}: {
  activeGroupId: string | null;
  onSelectGroup: (id: string | null) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredTag, setHoveredTag] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [projected, setProjected] = useState<
    {
      label: string;
      groupId: string;
      sx: number;
      sy: number;
      scale: number;
      opacity: number;
      z: number;
    }[]
  >([]);

  const rotRef = useRef({
    ax: 0.35,
    ay: 0.55,
    vx: 0.004,
    vy: 0.008,
    radius: 152,
    targetRadius: 152,
  });

  useEffect(() => {
    rotRef.current.targetRadius = expanded ? 182 : 152;
  }, [expanded]);

  useEffect(() => {
    const allTags: { label: string; groupId: string }[] = [];
    SKILL_GROUPS.forEach((g) => {
      g.items.forEach((item) => {
        const short = item.includes('Cổng thanh toán')
          ? 'VNPay / MoMo'
          : item.includes('đối soát')
            ? 'Excel Data'
            : item.replace(' (Unit Test)', '');
        allTags.push({ label: short, groupId: g.id });
      });
    });

    const n = allTags.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const baseTags: SphereTag[] = allTags.map((t, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        label: t.label,
        groupId: t.groupId,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });

    // Build geodesic mesh neighbor edges (connect nearest 2 neighbors per vertex)
    const edges: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const dists = baseTags
        .map((other, j) => ({
          j,
          d: Math.hypot(
            baseTags[i].x - other.x,
            baseTags[i].y - other.y,
            baseTags[i].z - other.z,
          ),
        }))
        .filter((o) => o.j > i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      dists.forEach((nb) => edges.push([i, nb.j]));
    }

    let lastY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      rotRef.current.vy += dy * 0.00025;
      rotRef.current.vy = Math.max(-0.045, Math.min(0.045, rotRef.current.vy));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let raf = 0;

    const tick = () => {
      const r = rotRef.current;
      r.ax += r.vx;
      r.ay += r.vy;
      // Gently decay scroll spin back to steady rotation
      r.vy += (0.008 - r.vy) * 0.025;
      r.radius += (r.targetRadius - r.radius) * 0.1;

      const cosX = Math.cos(r.ax);
      const sinX = Math.sin(r.ax);
      const cosY = Math.cos(r.ay);
      const sinY = Math.sin(r.ay);

      const next = baseTags.map((t) => {
        const x1 = t.x * cosY - t.z * sinY;
        const z1 = t.z * cosY + t.x * sinY;
        const y2 = t.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + t.y * sinX;

        const depth = (z2 + 1.5) / 2.5;
        return {
          label: t.label,
          groupId: t.groupId,
          sx: x1 * r.radius,
          sy: y2 * r.radius,
          scale: 0.7 + depth * 0.55,
          opacity: 0.28 + depth * 0.72,
          z: z2,
        };
      });

      // Draw live 3D geodesic wireframe lines onto background canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const cw = canvas.width;
          const ch = canvas.height;
          ctx.clearRect(0, 0, cw, ch);
          const cx = cw / 2;
          const cy = ch / 2;

          for (const [i, j] of edges) {
            const p1 = next[i];
            const p2 = next[j];
            const avgDepth = (p1.z + p2.z + 2) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + p1.sx, cy + p1.sy);
            ctx.lineTo(cx + p2.sx, cy + p2.sy);
            ctx.strokeStyle = `rgba(250, 246, 240, ${0.08 + avgDepth * 0.28})`;
            ctx.lineWidth = 0.8 + avgDepth * 1.1;
            ctx.stroke();
          }
        }
      }

      setProjected(next);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotRef.current.vy = nx * 0.045;
    rotRef.current.vx = -ny * 0.035;
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setExpanded(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setExpanded(false);
        rotRef.current.vx = 0.004;
        setHoveredTag(null);
      }}
      onClick={() => setExpanded((p) => !p)}
      data-cursor="3D NEBULA"
      className="relative mx-auto flex h-[390px] w-full max-w-[440px] cursor-pointer items-center justify-center select-none"
    >
      {/* 3D Geodesic Wireframe Canvas */}
      <canvas
        ref={canvasRef}
        width={440}
        height={390}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {projected.map((item) => {
        const isMatchedGroup =
          activeGroupId === null || activeGroupId === item.groupId;
        const isSelfHover = hoveredTag === item.label;

        return (
          <button
            key={`${item.groupId}-${item.label}`}
            type="button"
            onMouseEnter={() => {
              setHoveredTag(item.label);
              onSelectGroup(item.groupId);
            }}
            onMouseLeave={() => setHoveredTag(null)}
            style={{
              transform: `translate3d(${item.sx}px, ${item.sy}px, 0) scale(${
                isSelfHover ? 1.35 : item.scale
              })`,
              opacity: isMatchedGroup ? item.opacity : 0.14,
              zIndex: Math.round((item.z + 1) * 50) + (isSelfHover ? 100 : 0),
            }}
            className={`absolute rounded-full px-3 py-1 font-mono text-[11px] font-bold whitespace-nowrap transition-colors duration-200 focus:outline-none ${
              isSelfHover || activeGroupId === item.groupId
                ? 'bg-[#FAF6F0] text-[#A81622] shadow-[0_0_24px_rgba(250,246,240,0.6)]'
                : 'text-[#FAF6F0] hover:bg-[#FAF6F0] hover:text-[#A81622]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
