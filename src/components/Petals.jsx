import { useEffect, useRef } from "react";

export default function Petals({ colors, count = 14 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!canvas || reduce) return undefined;

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const palette = colors?.length ? colors : ["#dfe8f2", "#b9cde0", "#ffffff"];
    let width = 0;
    let height = 0;
    let frame = 0;
    const parts = [];

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const random = (min, max) => min + Math.random() * (max - min);

    const spawn = (initial) => ({
      x: random(0, width),
      y: initial ? random(0, height) : -20,
      size: random(7, 13),
      speed: random(0.35, 0.9),
      drift: random(-0.2, 0.3),
      angle: random(0, Math.PI * 2),
      spin: random(-0.02, 0.02),
      phase: random(0, Math.PI * 2),
      color: palette[Math.floor(Math.random() * palette.length)],
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of parts) {
        p.phase += 0.02;
        p.angle += p.spin;
        p.x += p.drift + Math.sin(p.phase) * 0.5;
        p.y += p.speed;

        if (p.y > height + 30) Object.assign(p, spawn(false));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.scale(1, Math.abs(Math.sin(p.phase)) * 0.6 + 0.4);
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.6);
        ctx.bezierCurveTo(
          p.size * 0.6,
          -p.size * 0.5,
          p.size * 0.5,
          p.size * 0.5,
          0,
          p.size * 0.6
        );
        ctx.bezierCurveTo(
          -p.size * 0.5,
          p.size * 0.5,
          -p.size * 0.6,
          -p.size * 0.5,
          0,
          -p.size * 0.6
        );
        ctx.fill();
        ctx.restore();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    const total = Math.round(count * Math.min(1.4, width / 400));
    for (let i = 0; i < total; i += 1) parts.push(spawn(true));
    draw();

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [colors, count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
