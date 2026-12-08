import { useEffect, useRef } from "react";

// Nieve en un solo <canvas> fijo: no captura clics, se pausa con la pestana oculta,
// usa menos copos en pantallas chicas y respeta prefers-reduced-motion (copos quietos).
const ChristmasSnow = ({ animated = true }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flakes = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const makeFlake = (anywhere) => {
      const depth = Math.random(); // 0 = lejos (pequeno, lento, tenue), 1 = cerca
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -10,
        r: 0.6 + depth * 2.2,
        speed: 14 + depth * 38, // px por segundo
        drift: 6 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        sway: 0.25 + Math.random() * 0.5,
        alpha: 0.25 + depth * 0.55,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const sameWidth = flakes.length > 0 && window.innerWidth === width;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // En el celular la barra del navegador cambia el alto al desplazarse: no se reparte la nieve de nuevo.
      if (sameWidth) return;
      const target = width < 640 ? 34 : width < 1024 ? 55 : 85;
      const count = reduceMotion.matches ? Math.round(target / 3) : target;
      flakes = Array.from({ length: count }, () => makeFlake(true));
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        const x = f.x + Math.sin(time / 1000 * f.sway + f.phase) * f.drift;
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (time) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speed * dt;
        if (f.y > height + 10) flakes[i] = makeFlake(false);
      }
      draw(time);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      ctx.fillStyle = "#F5F5F5";
      if (!animated || reduceMotion.matches || document.hidden) {
        draw(0);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const onResize = () => {
      resize();
      start();
    };

    const onMotionChange = () => {
      flakes = [];
      onResize();
    };

    resize();
    start();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    reduceMotion.addEventListener?.("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
      reduceMotion.removeEventListener?.("change", onMotionChange);
    };
  }, [animated]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
};

export default ChristmasSnow;
