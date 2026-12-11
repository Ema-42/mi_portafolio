import React, { useEffect, useRef } from "react";

// Fondo animado: partículas que flotan y se conectan (como nodos de una red)
// y una luz suave que sigue al mouse. Respeta "reducir movimiento" y se pausa
// cuando la pestaña no está visible.
const ACCENT = "255,107,61";
const PAPER = "237,237,239";

const BackgroundFX = () => {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let particles = [];
    let raf = 0;
    let running = true;
    const mouse = { x: -9999, y: -9999, active: false };

    const LINK = 130; // distancia máxima para unir partículas
    const MOUSE_R = 170; // radio de influencia del mouse

    const makeParticles = () => {
      const count = Math.round(Math.min(90, Math.max(26, (w * h) / 17000)));
      particles = Array.from({ length: count }, () => {
        const speed = 0.08 + Math.random() * 0.22;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 0.6 + Math.random() * 1.4,
          a: 0.25 + Math.random() * 0.45,
          accent: Math.random() < 0.18,
          tw: Math.random() * Math.PI * 2, // fase del parpadeo
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeParticles();
      if (reduced) draw(0);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);

      // Mover
      if (!reduced) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          // Empuje suave lejos del mouse
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < MOUSE_R * MOUSE_R && d2 > 1) {
              const d = Math.sqrt(d2);
              const f = (1 - d / MOUSE_R) * 0.6;
              p.x += (dx / d) * f;
              p.y += (dy / d) * f;
            }
          }
          if (p.x < -20) p.x = w + 20;
          if (p.x > w + 20) p.x = -20;
          if (p.y < -20) p.y = h + 20;
          if (p.y > h + 20) p.y = -20;
        }
      }

      // Líneas entre partículas cercanas
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const alpha = (1 - Math.sqrt(d2) / LINK) * 0.11;
            ctx.strokeStyle = `rgba(${PAPER},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        // Líneas hacia el mouse (color de acento)
        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < MOUSE_R * MOUSE_R) {
            const alpha = (1 - Math.sqrt(d2) / MOUSE_R) * 0.35;
            ctx.strokeStyle = `rgba(${ACCENT},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Puntos (con un parpadeo muy leve)
      for (const p of particles) {
        const twinkle = reduced ? 1 : 0.75 + Math.sin(t * 0.0012 + p.tw) * 0.25;
        ctx.fillStyle = `rgba(${p.accent ? ACCENT : PAPER},${p.a * twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.accent ? p.r + 0.4 : p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (t) => {
      if (!running) return;
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      glow.style.setProperty("--mx", `${e.clientX}px`);
      glow.style.setProperty("--my", `${e.clientY}px`);
      glow.style.opacity = "1";
      if (reduced) draw(0);
    };
    const onLeave = () => {
      mouse.active = false;
      glow.style.opacity = "0";
      if (reduced) draw(0);
    };
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduced && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    if (finePointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
      {/* Luz que sigue al mouse */}
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(255,107,61,0.075), rgba(255,107,61,0.02) 40%, transparent 70%)",
        }}
      />
    </div>
  );
};

export default BackgroundFX;
