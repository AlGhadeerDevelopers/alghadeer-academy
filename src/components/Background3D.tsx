"use client";
import React, { useEffect, useRef } from "react";

const PALETTE_RGB: Record<string, [[number, number, number], [number, number, number]]> = {
  emerald: [[16, 185, 129], [197, 155, 39]],
  sapphire: [[59, 130, 246], [6, 182, 212]],
  amethyst: [[168, 85, 247], [236, 72, 153]],
  amber: [[245, 158, 11], [234, 88, 12]],
  rose: [[244, 63, 94], [168, 85, 247]],
};

export function Background3D({ palette, dark }: { palette: string; dark: boolean }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let mx = 0, my = 0, raf = 0;
    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 32;
      my = (e.clientY / window.innerHeight - 0.5) * 32;
    };
    const onResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    onResize();
    window.addEventListener("mousemove", onMove);
    window.addEventListener("resize", onResize);

    const spheres = Array.from({ length: 10 }, (_, i) => ({
      x: Math.random(), y: Math.random(), r: 40 + Math.random() * 80,
      vx: (Math.random() - 0.5) * 0.00025, vy: (Math.random() - 0.5) * 0.00025,
      phase: i * 0.8, gold: i % 3 === 0
    }));

    const draw = () => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const [c1, c2] = PALETTE_RGB[palette] || PALETTE_RGB.emerald;
      const t = Date.now() * 0.001;
      spheres.forEach((s) => {
        s.x = (s.x + s.vx + 1) % 1;
        s.y = (s.y + s.vy + 1) % 1;
        const cx = s.x * W + Math.sin(t + s.phase) * 16 + mx * (s.r / 90);
        const cy = s.y * H + Math.cos(t * 0.8 + s.phase) * 16 + my * (s.r / 90);
        const col = s.gold ? c2 : c1;
        const g = ctx.createRadialGradient(cx - s.r * 0.35, cy - s.r * 0.35, s.r * 0.08, cx, cy, s.r);
        g.addColorStop(0, dark ? "rgba(255,255,255,0.42)" : "rgba(255,255,255,0.88)");
        g.addColorStop(0.35, `rgba(${col[0]},${col[1]},${col[2]},${dark ? 0.3 : 0.25})`);
        g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0.02)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, s.r, 0, Math.PI * 2); ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove); window.removeEventListener("resize", onResize); };
  }, [palette, dark]);

  return <canvas ref={ref} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
}
