import { useRef, useEffect, useCallback } from "react";

export type ParticleVariant =
  | "network"    // Index: interconnected nodes like a network topology
  | "shield"     // Services: rising particles forming a protective shield
  | "globe"      // About: orbiting particles around a sphere
  | "signal"     // Contact: radiating signal waves
  | "cloud"      // Training: floating cloud clusters
  | "data"       // Blog: matrix-style falling data streams
  | "matrix"     // About & Contact: matrix rain effect
  ;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  hue: number;
}

interface ParticleFieldProps {
  variant: ParticleVariant;
  className?: string;
  particleCount?: number;
}

const COLORS = {
  primary: [207, 100, 45],   // HSL primary
  accent: [207, 80, 55],
  glow: [207, 90, 65],
};

export function ParticleField({ variant, className = "", particleCount }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const timeRef = useRef(0);

  const getCount = useCallback(() => {
    if (particleCount) return particleCount;
    const isMobile = window.innerWidth < 768;
    return isMobile ? 60 : 120;
  }, [particleCount]);

  const createParticle = useCallback((w: number, h: number, v: ParticleVariant, i: number): Particle => {
    const base: Particle = {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.6 + 0.2,
      life: Math.random() * 1000,
      maxLife: 1000 + Math.random() * 2000,
      hue: COLORS.primary[0] + (Math.random() - 0.5) * 20,
    };

    switch (v) {
      case "network":
        base.size = Math.random() * 3 + 1.5;
        base.vx = (Math.random() - 0.5) * 0.3;
        base.vy = (Math.random() - 0.5) * 0.3;
        break;
      case "shield":
        base.y = h + Math.random() * 50;
        base.vy = -(Math.random() * 1.5 + 0.5);
        base.vx = (Math.random() - 0.5) * 0.3;
        base.size = Math.random() * 2.5 + 0.5;
        break;
      case "globe": {
        const angle = (i / getCount()) * Math.PI * 2;
        const radius = Math.min(w, h) * 0.25 + Math.random() * 40;
        base.x = w / 2 + Math.cos(angle) * radius;
        base.y = h / 2 + Math.sin(angle) * radius;
        base.vx = Math.cos(angle + Math.PI / 2) * 0.5;
        base.vy = Math.sin(angle + Math.PI / 2) * 0.5;
        base.size = Math.random() * 2 + 1;
        break;
      }
      case "signal": {
        const cx = w / 2;
        const cy = h / 2;
        const dist = Math.random() * Math.min(w, h) * 0.4;
        const a = Math.random() * Math.PI * 2;
        base.x = cx + Math.cos(a) * dist;
        base.y = cy + Math.sin(a) * dist;
        base.vx = Math.cos(a) * 0.8;
        base.vy = Math.sin(a) * 0.8;
        base.size = Math.random() * 2 + 1;
        break;
      }
      case "cloud":
        base.x = Math.random() * w;
        base.y = Math.random() * h * 0.6;
        base.vx = Math.random() * 0.3 + 0.1;
        base.vy = Math.sin(i) * 0.2;
        base.size = Math.random() * 3 + 1;
        break;
      case "data":
        base.x = Math.random() * w;
        base.y = Math.random() * h;
        base.vx = 0;
        base.vy = Math.random() * 2 + 0.5;
        base.size = Math.random() * 2 + 0.5;
        base.alpha = Math.random() * 0.4 + 0.1;
        break;
      case "matrix":
        base.x = (i % Math.ceil(Math.sqrt(getCount()))) * (w / Math.ceil(Math.sqrt(getCount()))) + Math.random() * 10;
        base.y = Math.random() * h;
        base.vx = 0;
        base.vy = Math.random() * 3 + 1;
        base.size = Math.random() * 2 + 1;
        base.alpha = Math.random() * 0.8 + 0.2;
        base.hue = 160 + Math.random() * 30; // green hue for matrix
        break;
    }
    return base;
  }, [getCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();

    const w = () => canvas.getBoundingClientRect().width;
    const h = () => canvas.getBoundingClientRect().height;

    // Init particles
    const count = getCount();
    particlesRef.current = Array.from({ length: count }, (_, i) =>
      createParticle(w(), h(), variant, i)
    );

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };
    canvas.addEventListener("mousemove", handleMouse);
    canvas.addEventListener("mouseleave", handleLeave);
    window.addEventListener("resize", resize);

    const draw = () => {
      const W = w();
      const H = h();
      timeRef.current += 0.016;
      const t = timeRef.current;

      ctx.clearRect(0, 0, W, H);

      const particles = particlesRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += 1;

        // Variant-specific behavior
        switch (variant) {
          case "globe": {
            const cx = W / 2;
            const cy = H / 2;
            const dx = p.x - cx;
            const dy = p.y - cy;
            const angle = Math.atan2(dy, dx);
            const radius = Math.sqrt(dx * dx + dy * dy);
            const targetR = Math.min(W, H) * 0.25 + Math.sin(t * 0.5 + i) * 20;
            const newAngle = angle + 0.003;
            p.x = cx + Math.cos(newAngle) * (radius + (targetR - radius) * 0.01);
            p.y = cy + Math.sin(newAngle) * (radius + (targetR - radius) * 0.01);
            break;
          }
          case "signal": {
            const cx2 = W / 2;
            const cy2 = H / 2;
            const dx2 = p.x - cx2;
            const dy2 = p.y - cy2;
            const dist = Math.sqrt(dx2 * dx2 + dy2 * dy2);
            if (dist > Math.min(W, H) * 0.45) {
              const a = Math.random() * Math.PI * 2;
              p.x = cx2 + Math.cos(a) * 10;
              p.y = cy2 + Math.sin(a) * 10;
            }
            p.alpha = Math.max(0.05, 0.6 - dist / (Math.min(W, H) * 0.45));
            p.x += p.vx;
            p.y += p.vy;
            break;
          }
          case "shield":
            p.x += p.vx + Math.sin(t + i * 0.1) * 0.3;
            p.y += p.vy;
            if (p.y < -10) {
              p.y = H + 10;
              p.x = Math.random() * W;
            }
            p.alpha = Math.max(0.05, 1 - (H - p.y) / H);
            break;
          case "data":
            p.x += p.vx;
            p.y += p.vy;
            if (p.y > H + 10) {
              p.y = -10;
              p.x = Math.random() * W;
            }
            p.alpha = 0.15 + Math.sin(t * 2 + i) * 0.1;
            break;
          case "matrix": {
            p.y += p.vy;
            // Slight horizontal wobble
            p.x += Math.sin(t * 3 + i * 0.5) * 0.2;
            if (p.y > H + 10) {
              p.y = -Math.random() * 100;
              p.vy = Math.random() * 3 + 1;
            }
            // Flickering effect
            p.alpha = 0.3 + Math.sin(t * 5 + i * 2) * 0.3;
            // Trail effect - vary size based on position
            p.size = 1 + Math.sin(t + i) * 0.5;
            break;
          }
          default:
            p.x += p.vx;
            p.y += p.vy;
            break;
        }

        // Mouse repulsion
        const dxM = p.x - mx;
        const dyM = p.y - my;
        const distM = Math.sqrt(dxM * dxM + dyM * dyM);
        if (distM < 100) {
          const force = (100 - distM) / 100;
          p.x += (dxM / distM) * force * 2;
          p.y += (dyM / distM) * force * 2;
        }

        // Wrap around (for non-special variants)
        if (variant !== "shield" && variant !== "data" && variant !== "signal" && variant !== "matrix") {
          if (p.x < -10) p.x = W + 10;
          if (p.x > W + 10) p.x = -10;
          if (p.y < -10) p.y = H + 10;
          if (p.y > H + 10) p.y = -10;
        }

        // Draw particle
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
        glow.addColorStop(0, `hsla(${p.hue}, 100%, 65%, ${p.alpha})`);
        glow.addColorStop(0.5, `hsla(${p.hue}, 90%, 55%, ${p.alpha * 0.4})`);
        glow.addColorStop(1, `hsla(${p.hue}, 80%, 45%, 0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 80%, ${p.alpha})`;
        ctx.fill();
      }

      // Draw connections for network variant
      if (variant === "network") {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              const alpha = (1 - dist / 120) * 0.15;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `hsla(207, 100%, 60%, ${alpha})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener("mousemove", handleMouse);
      canvas.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("resize", resize);
    };
  }, [variant, createParticle, getCount]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-auto ${className}`}
      style={{ zIndex: 1 }}
    />
  );
}
