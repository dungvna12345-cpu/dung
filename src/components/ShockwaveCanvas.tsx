import { useEffect, useRef } from 'react';

interface ShockRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  color: string;
}

export function ShockwaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const rings: ShockRing[] = [];
    const sparks: Spark[] = [];
    let lastScrollY = window.scrollY;
    let lastMouse = { x: w / 2, y: h / 2, moved: false };

    const spawnBurst = (x: number, y: number, count: number, withRing = true) => {
      if (withRing) {
        rings.push({
          x,
          y,
          r: 8,
          maxR: 130,
          alpha: 0.75,
          color: '#E62E3D',
        });
        rings.push({
          x,
          y,
          r: 4,
          maxR: 90,
          alpha: 0.65,
          color: '#FAF6F0',
        });
      }
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 2.2 + Math.random() * 5.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.8 + Math.random() * 2.6,
          life: 1,
          color: i % 2 === 0 ? '#E62E3D' : '#FAF6F0',
        });
      }
    };

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY, 16, true);
    };

    const onMouseMove = (e: MouseEvent) => {
      const dist = Math.hypot(e.clientX - lastMouse.x, e.clientY - lastMouse.y);
      if (lastMouse.moved && dist > 38) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.8,
          vy: (Math.random() - 0.5) * 1.8,
          size: 1.8 + Math.random() * 1.6,
          life: 0.85,
          color: Math.random() > 0.5 ? '#E62E3D' : '#FAF6F0',
        });
      }
      lastMouse = { x: e.clientX, y: e.clientY, moved: true };
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (Math.abs(dy) > 22) {
        const sx = Math.random() * w;
        const sy = dy > 0 ? h * 0.88 : h * 0.12;
        sparks.push({
          x: sx,
          y: sy,
          vx: (Math.random() - 0.5) * 2.4,
          vy: (dy > 0 ? -1 : 1) * (2.5 + Math.random() * 3.5),
          size: 2 + Math.random() * 2.2,
          life: 0.9,
          color: Math.random() > 0.45 ? '#E62E3D' : '#FAF6F0',
        });
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r += (ring.maxR - ring.r) * 0.13 + 1.4;
        ring.alpha *= 0.91;
        if (ring.alpha < 0.02 || ring.r >= ring.maxR) {
          rings.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.globalAlpha = ring.alpha;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.95;
        s.vy *= 0.95;
        s.life -= 0.032;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.life;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] no-print"
    />
  );
}

