import { useRef, useEffect, useCallback } from "react";

export type ParticleVariant =
  | "network"    // Index: network topology with glowing nodes & connections
  | "shield"     // Services: hexagonal shield grid rising upward
  | "globe"      // About: spinning wireframe globe
  | "signal"     // Contact: pulsing concentric signal rings
  | "cloud"      // Training: floating layered cloud formation
  | "data"       // Blog: flowing data stream columns
  ;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  hue: number;
  angle?: number;
  radius?: number;
  col?: number;
  row?: number;
  baseX?: number;
  baseY?: number;
  delay?: number;
}

interface ParticleFieldProps {
  variant: ParticleVariant;
  className?: string;
}

export function ParticleField({ variant, className = "" }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const timeRef = useRef(0);

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const animate = useCallback((ctx: CanvasRenderingContext2D, W: number, H: number) => {
    timeRef.current += 0.012;
    const t = timeRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;
    ctx.clearRect(0, 0, W, H);

    switch (variant) {
      case "network":
        drawNetwork(ctx, W, H, t, mx, my, isMobile);
        break;
      case "shield":
        drawShield(ctx, W, H, t, mx, my, isMobile);
        break;
      case "globe":
        drawGlobe(ctx, W, H, t, mx, my, isMobile);
        break;
      case "signal":
        drawSignal(ctx, W, H, t, mx, my, isMobile);
        break;
      case "cloud":
        drawCloud(ctx, W, H, t, mx, my, isMobile);
        break;
      case "data":
        drawData(ctx, W, H, t, mx, my, isMobile);
        break;
    }
  }, [variant, isMobile]);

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
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleLeave = () => { mouseRef.current = { x: -1000, y: -1000 }; };

    canvas.addEventListener("mousemove", handleMouse);
    canvas.addEventListener("mouseleave", handleLeave);
    window.addEventListener("resize", resize);

    const loop = () => {
      const rect = canvas.getBoundingClientRect();
      animate(ctx, rect.width, rect.height);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener("mousemove", handleMouse);
      canvas.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("resize", resize);
    };
  }, [animate]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-auto ${className}`}
      style={{ zIndex: 1 }}
    />
  );
}

// ── Helpers ──

function drawGlowDot(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, alpha: number, hue = 207) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, size * 4);
  g.addColorStop(0, `hsla(${hue}, 100%, 75%, ${alpha})`);
  g.addColorStop(0.4, `hsla(${hue}, 90%, 60%, ${alpha * 0.5})`);
  g.addColorStop(1, `hsla(${hue}, 80%, 50%, 0)`);
  ctx.beginPath();
  ctx.arc(x, y, size * 4, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  // core
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fillStyle = `hsla(${hue}, 100%, 85%, ${alpha})`;
  ctx.fill();
}

function mouseRepel(x: number, y: number, mx: number, my: number, radius = 120): [number, number] {
  const dx = x - mx, dy = y - my;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist < radius && dist > 0) {
    const force = (radius - dist) / radius * 15;
    return [dx / dist * force, dy / dist * force];
  }
  return [0, 0];
}

// ── NETWORK: Nodes with pulsing connections forming a topology ──
function drawNetwork(ctx: CanvasRenderingContext2D, W: number, H: number, t: number, mx: number, my: number, mobile: boolean) {
  const cols = mobile ? 6 : 10;
  const rows = mobile ? 4 : 6;
  const spacingX = W / (cols + 1);
  const spacingY = H / (rows + 1);
  const nodes: { x: number; y: number; pulse: number }[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const baseX = spacingX * (c + 1);
      const baseY = spacingY * (r + 1);
      const offsetX = Math.sin(t * 0.8 + c * 1.3 + r * 0.7) * 15;
      const offsetY = Math.cos(t * 0.6 + r * 1.5 + c * 0.9) * 12;
      let x = baseX + offsetX;
      let y = baseY + offsetY;
      const [rx, ry] = mouseRepel(x, y, mx, my, 100);
      x += rx; y += ry;
      const pulse = 0.4 + Math.sin(t * 2 + c + r * 2) * 0.3;
      nodes.push({ x, y, pulse });
    }
  }

  // connections
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = mobile ? 130 : 160;
      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * 0.2;
        // animated data pulse along the line
        const pulsePos = (t * 0.5 + i * 0.3) % 1;
        const px = nodes[i].x + (nodes[j].x - nodes[i].x) * pulsePos;
        const py = nodes[i].y + (nodes[j].y - nodes[i].y) * pulsePos;

        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.strokeStyle = `hsla(207, 100%, 60%, ${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // data packet traveling along line
        drawGlowDot(ctx, px, py, 1, alpha * 2, 207);
      }
    }
  }

  // nodes
  for (const node of nodes) {
    drawGlowDot(ctx, node.x, node.y, 2.5, node.pulse, 207);
  }
}

// ── SHIELD: Hexagonal grid forming a protective barrier ──
function drawShield(ctx: CanvasRenderingContext2D, W: number, H: number, t: number, mx: number, my: number, mobile: boolean) {
  const hexSize = mobile ? 30 : 40;
  const cx = W / 2, cy = H / 2;

  for (let row = -6; row <= 6; row++) {
    for (let col = -8; col <= 8; col++) {
      const x = cx + col * hexSize * 1.75 + (row % 2 ? hexSize * 0.875 : 0);
      const y = cy + row * hexSize * 1.5;
      
      const distFromCenter = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
      const maxRadius = Math.min(W, H) * 0.45;
      if (distFromCenter > maxRadius) continue;

      const wave = Math.sin(t * 1.5 - distFromCenter * 0.015) * 0.5 + 0.5;
      const alpha = (1 - distFromCenter / maxRadius) * 0.25 * wave;

      const [rx, ry] = mouseRepel(x, y, mx, my, 80);

      // draw hex outline
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const hx = x + rx + Math.cos(angle) * hexSize * 0.4;
        const hy = y + ry + Math.sin(angle) * hexSize * 0.4;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.strokeStyle = `hsla(207, 100%, 60%, ${alpha})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // corner dots
      if (wave > 0.6) {
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i - Math.PI / 6;
          const hx = x + rx + Math.cos(angle) * hexSize * 0.4;
          const hy = y + ry + Math.sin(angle) * hexSize * 0.4;
          drawGlowDot(ctx, hx, hy, 1, alpha * 1.5, 207);
        }
      }
    }
  }
}

// ── GLOBE: Wireframe sphere with rotating latitude/longitude lines ──
function drawGlobe(ctx: CanvasRenderingContext2D, W: number, H: number, t: number, mx: number, my: number, mobile: boolean) {
  const cx = W / 2, cy = H / 2;
  const R = Math.min(W, H) * (mobile ? 0.25 : 0.3);
  const pointCount = mobile ? 200 : 400;
  const rotSpeed = t * 0.3;

  // latitude lines as dots
  for (let i = 0; i < pointCount; i++) {
    const phi = Math.acos(1 - 2 * (i / pointCount)); // latitude
    const theta = ((i * 2.399963) + rotSpeed); // golden angle spiral + rotation

    const x3d = Math.sin(phi) * Math.cos(theta);
    const y3d = Math.cos(phi);
    const z3d = Math.sin(phi) * Math.sin(theta);

    // only draw front hemisphere
    if (z3d < -0.1) continue;

    const scale = 1 + z3d * 0.3;
    let x = cx + x3d * R * scale;
    let y = cy + y3d * R * scale;

    const [rx, ry] = mouseRepel(x, y, mx, my, 80);
    x += rx; y += ry;

    const alpha = (z3d + 0.1) * 0.6;
    const size = 1 + z3d * 1.2;
    drawGlowDot(ctx, x, y, Math.max(0.5, size), Math.max(0.05, alpha), 207);
  }

  // equator ring
  const ringPoints = mobile ? 40 : 60;
  for (let i = 0; i < ringPoints; i++) {
    const angle = (i / ringPoints) * Math.PI * 2 + rotSpeed;
    const x3d = Math.cos(angle);
    const z3d = Math.sin(angle);
    if (z3d < -0.1) continue;
    const scale = 1 + z3d * 0.3;
    const x = cx + x3d * R * scale;
    const y = cy;
    const alpha = (z3d + 0.1) * 0.4;
    drawGlowDot(ctx, x, y, 1.5, Math.max(0.05, alpha), 200);
  }

  // meridian
  for (let i = 0; i < ringPoints; i++) {
    const angle = (i / ringPoints) * Math.PI * 2;
    const y3d = Math.cos(angle);
    const z3d = Math.sin(angle) * Math.cos(rotSpeed);
    const x3d = Math.sin(angle) * Math.sin(rotSpeed);
    if (z3d < -0.1) continue;
    const scale = 1 + z3d * 0.3;
    const x = cx + x3d * R * scale;
    const y = cy + y3d * R * scale;
    const alpha = (z3d + 0.1) * 0.4;
    drawGlowDot(ctx, x, y, 1.5, Math.max(0.05, alpha), 200);
  }
}

// ── SIGNAL: Concentric pulsing rings radiating from center ──
function drawSignal(ctx: CanvasRenderingContext2D, W: number, H: number, t: number, mx: number, my: number, mobile: boolean) {
  const cx = W / 2, cy = H / 2;
  const maxRadius = Math.min(W, H) * 0.45;
  const ringCount = mobile ? 5 : 8;

  // Radiating rings
  for (let i = 0; i < ringCount; i++) {
    const phase = (t * 0.6 + i * 0.8) % (ringCount * 0.8);
    const radius = (phase / (ringCount * 0.8)) * maxRadius;
    const alpha = (1 - radius / maxRadius) * 0.3;

    if (alpha <= 0.01) continue;

    // ring made of dots
    const dotCount = Math.floor(radius * 0.3) + 10;
    for (let d = 0; d < dotCount; d++) {
      const angle = (d / dotCount) * Math.PI * 2;
      let x = cx + Math.cos(angle) * radius;
      let y = cy + Math.sin(angle) * radius;
      const [rx, ry] = mouseRepel(x, y, mx, my, 80);
      x += rx; y += ry;
      drawGlowDot(ctx, x, y, 1, alpha, 207);
    }
  }

  // Central beacon
  const beaconPulse = 0.6 + Math.sin(t * 3) * 0.3;
  drawGlowDot(ctx, cx, cy, 5, beaconPulse, 200);

  // Cross lines from center
  const lineAlpha = 0.08 + Math.sin(t * 2) * 0.04;
  ctx.strokeStyle = `hsla(207, 100%, 60%, ${lineAlpha})`;
  ctx.lineWidth = 0.5;
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2 + t * 0.1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * maxRadius, cy + Math.sin(angle) * maxRadius);
    ctx.stroke();

    // dots along line
    for (let d = 0; d < 8; d++) {
      const dist = (d + 1) / 9 * maxRadius;
      const x = cx + Math.cos(angle) * dist;
      const y = cy + Math.sin(angle) * dist;
      const pulse = Math.sin(t * 2 - d * 0.5) * 0.3 + 0.3;
      drawGlowDot(ctx, x, y, 1.5, pulse, 207);
    }
  }
}

// ── CLOUD: Layered floating cloud formations ──
function drawCloud(ctx: CanvasRenderingContext2D, W: number, H: number, t: number, mx: number, my: number, mobile: boolean) {
  const cx = W / 2, cy = H * 0.45;
  const layers = mobile ? 3 : 4;
  const dotsPerLayer = mobile ? 40 : 70;

  for (let layer = 0; layer < layers; layer++) {
    const layerOffset = layer * 25;
    const yBase = cy - layerOffset;
    const spreadX = W * (0.25 + layer * 0.05);
    const spreadY = 30 + layer * 15;
    const driftSpeed = 0.2 + layer * 0.1;

    for (let i = 0; i < dotsPerLayer; i++) {
      // cloud shape using multiple overlapping ellipses
      const cluster = Math.floor(i / (dotsPerLayer / 3));
      const clusterX = (cluster - 1) * spreadX * 0.4;

      const angle = (i / dotsPerLayer) * Math.PI * 2 + t * driftSpeed;
      const rx = Math.cos(angle * 3 + cluster) * spreadX * 0.5;
      const ry = Math.sin(angle * 2) * spreadY;

      let x = cx + clusterX + rx + Math.sin(t * 0.3 + i * 0.2) * 20;
      let y = yBase + ry + Math.cos(t * 0.5 + i * 0.15) * 10;

      const [rpx, rpy] = mouseRepel(x, y, mx, my, 80);
      x += rpx; y += rpy;

      const alpha = (0.15 + layer * 0.05) * (0.7 + Math.sin(t + i) * 0.3);
      const size = 1.5 + layer * 0.5 + Math.sin(t * 2 + i) * 0.5;
      drawGlowDot(ctx, x, y, size, alpha, 205 + layer * 5);
    }
  }

  // Connection arcs between cloud clusters
  const arcCount = mobile ? 3 : 5;
  for (let i = 0; i < arcCount; i++) {
    const startAngle = (i / arcCount) * Math.PI + t * 0.1;
    const arcRadius = W * 0.15 + i * 20;
    ctx.beginPath();
    ctx.arc(cx, cy, arcRadius, startAngle, startAngle + Math.PI * 0.4);
    ctx.strokeStyle = `hsla(207, 80%, 60%, ${0.06 + Math.sin(t + i) * 0.03})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }
}

// ── DATA: Matrix-style flowing data columns ──
function drawData(ctx: CanvasRenderingContext2D, W: number, H: number, t: number, mx: number, my: number, mobile: boolean) {
  const colCount = mobile ? 12 : 24;
  const colSpacing = W / (colCount + 1);
  const dotsPerCol = mobile ? 10 : 16;
  const dotSpacing = H / (dotsPerCol + 2);

  for (let c = 0; c < colCount; c++) {
    const colX = colSpacing * (c + 1);
    const speed = 0.5 + (c % 3) * 0.3;
    const colPhase = t * speed + c * 1.7;

    // vertical guide line
    ctx.beginPath();
    ctx.moveTo(colX, 0);
    ctx.lineTo(colX, H);
    ctx.strokeStyle = `hsla(207, 60%, 50%, 0.03)`;
    ctx.lineWidth = 0.5;
    ctx.stroke();

    for (let r = 0; r < dotsPerCol; r++) {
      const baseY = (r * dotSpacing + colPhase * 60) % (H + 40) - 20;
      let x = colX;
      let y = baseY;

      const [rx, ry] = mouseRepel(x, y, mx, my, 100);
      x += rx; y += ry;

      // brightness wave going down
      const wave = Math.sin(colPhase * 2 - r * 0.5);
      const alpha = Math.max(0.05, 0.15 + wave * 0.2);
      const size = 1 + wave * 0.8;
      const hue = 200 + (c % 5) * 3;

      drawGlowDot(ctx, x, y, Math.max(0.5, size), alpha, hue);

      // trailing fade
      if (wave > 0.3) {
        for (let trail = 1; trail <= 3; trail++) {
          const ty = y + trail * 8;
          const ta = alpha * (1 - trail * 0.3);
          if (ta > 0.02) drawGlowDot(ctx, x, ty, size * 0.6, ta, hue);
        }
      }
    }
  }

  // Horizontal scan line
  const scanY = (t * 40) % H;
  ctx.beginPath();
  ctx.moveTo(0, scanY);
  ctx.lineTo(W, scanY);
  ctx.strokeStyle = `hsla(207, 100%, 65%, 0.08)`;
  ctx.lineWidth = 1;
  ctx.stroke();
}
