import { useEffect, useRef } from 'react';

export function CrimsonSilkCanvas() {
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

    const mouse = { x: w * 0.5, y: h * 0.5, tx: w * 0.5, ty: h * 0.5 };
    let scrollBoost = 0;
    let lastY = window.scrollY;
    let phase = 0;

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onMove = (e: MouseEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };

    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      scrollBoost = Math.max(-3.5, Math.min(3.5, scrollBoost + dy * 0.025));
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    // Vertical silk strands flowing continuously TOP -> BOTTOM along viewport edges
    const strands = [
      { xRatio: 0.045, amp: 22, freq: 0.004, speed: 0.022, width: 1.8, color: 'rgba(168, 22, 34, 0.24)' },
      { xRatio: 0.055, amp: 32, freq: 0.003, speed: -0.016, width: 1.2, color: 'rgba(250, 246, 240, 0.25)' },
      { xRatio: 0.945, amp: 24, freq: 0.0038, speed: 0.02, width: 1.8, color: 'rgba(168, 22, 34, 0.24)' },
      { xRatio: 0.955, amp: 30, freq: 0.0029, speed: -0.015, width: 1.2, color: 'rgba(250, 246, 240, 0.25)' },
    ];

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      scrollBoost *= 0.92;
      phase += 1 + scrollBoost * 2.2;

      for (const s of strands) {
        ctx.beginPath();
        const baseX = w * s.xRatio;
        const mousePull = (mouse.x / w - 0.5) * 40;

        for (let y = 0; y <= h; y += 16) {
          const distToMouse = Math.abs(y - mouse.y);
          const localWave =
            distToMouse < 260
              ? Math.cos((distToMouse / 260) * (Math.PI / 2)) * mousePull
              : 0;

          const x =
            baseX +
            Math.sin(y * s.freq + phase * s.speed) * (s.amp + Math.abs(scrollBoost) * 14) +
            localWave;

          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width + Math.abs(scrollBoost) * 0.5;
        ctx.stroke();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 no-print"
    />
  );
}
