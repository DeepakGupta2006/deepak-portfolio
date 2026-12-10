import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

/* =====================================================================
   MOUSE-MOVE EFFECTS  -  something unique appears when the mouse moves.
   Pick ONE word:

     FX_STYLE = "stardust" | "ribbon" | "code" | "bubbles" | "web" | "off"

     stardust : sparkling stars burst behind the mouse
     ribbon   : smooth glowing neon ribbon that follows the mouse
     code     : { } </> 01 => symbols float out of the mouse (developer vibe)
     bubbles  : glassy bubbles float up from the mouse
     web      : constellation of dots joined by lines around the mouse

   Colours follow your theme. Works together with any cursor style.
   ===================================================================== */
export const FX_STYLE: string = "stardust"; // (used only if FX_BY_THEME has no entry)

/* Effect per theme (change a word to switch): */
export const FX_BY_THEME: Record<string, string> = {
  dark: "code",
  light: "code",
  realistic: "stardust",
};

interface P { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; rot: number; vr: number; c: number; ch?: string; ph?: number }

export default function CursorFX() {
  const ref = useRef<HTMLCanvasElement>(null);

  const { theme } = useTheme();
  let style = FX_BY_THEME[theme] ?? FX_STYLE;
  try {
    const o = localStorage.getItem("portfolio-fx"); // optional override (previews)
    if (o) style = o;
  } catch {
    /* ignore */
  }

  useEffect(() => {
    if (style === "off") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0;
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = w + "px"; cv.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const root = document.documentElement;
    let cols: string[] = ["34,211,238", "139,92,246", "255,255,255"];
    const readCols = () => {
      if (root.getAttribute("data-theme") === "realistic") {
        cols = ["45,212,191", "245,158,11", "255,255,255"]; // teal + gold
        return;
      }
      const cs = getComputedStyle(root);
      cols = [cs.getPropertyValue("--a-rgb"), cs.getPropertyValue("--a2-rgb"), cs.getPropertyValue("--a3-rgb")].map((v) => v.trim() || "34,211,238");
    };
    readCols();
    const obs = new MutationObserver(readCols);
    obs.observe(root, { attributes: true, attributeFilter: ["data-theme", "style"] });

    const m = { x: -999, y: -999, px: -999, py: -999, moved: false, acc: 0 };
    const ps: P[] = [];
    const trail: { x: number; y: number }[] = [];
    const web: { x: number; y: number; vx: number; vy: number }[] = [];
    if (style === "web") {
      for (let i = 0; i < 150; i++) web.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 });
    }
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const CODE = ["{ }", "</>", "01", "=>", "( )", "[ ]", ";", "&&", "<div>", "fn()", "#", "//"];

    const spawn = (dist: number) => {
      m.acc += dist;
      if (style === "stardust") {
        const n = Math.min(4, 1 + Math.floor(dist / 12));
        for (let i = 0; i < n; i++) ps.push({ x: m.x + rnd(-4, 4), y: m.y + rnd(-4, 4), vx: rnd(-1.1, 1.1), vy: rnd(-1.1, 1.4), life: 0, max: rnd(34, 60), size: rnd(4, 10), rot: rnd(0, 6.28), vr: rnd(-0.08, 0.08), c: Math.floor(rnd(0, 3)) });
      } else if (style === "code" && m.acc > 26) {
        m.acc = 0;
        ps.push({ x: m.x + rnd(-6, 6), y: m.y + 10, vx: rnd(-0.4, 0.4), vy: rnd(0.5, 1.3), life: 0, max: rnd(50, 80), size: rnd(13, 19), rot: 0, vr: 0, c: Math.floor(rnd(0, 2)), ch: CODE[Math.floor(rnd(0, CODE.length))] });
      } else if (style === "bubbles" && m.acc > 22) {
        m.acc = 0;
        ps.push({ x: m.x + rnd(-8, 8), y: m.y + rnd(-4, 8), vx: 0, vy: rnd(-1.3, -0.5), life: 0, max: rnd(70, 120), size: rnd(3, 12), rot: 0, vr: rnd(0.04, 0.1), c: 2, ph: rnd(0, 6.28) });
      }
    };

    const onMove = (e: MouseEvent) => {
      m.px = m.x; m.py = m.y;
      m.x = e.clientX; m.y = e.clientY;
      if (m.px === -999) { m.px = m.x; m.py = m.y; }
      m.moved = true;
      const d = Math.hypot(m.x - m.px, m.y - m.py);
      if (style === "ribbon") { /* handled in loop */ } else spawn(d);
    };
    window.addEventListener("mousemove", onMove);

    const star = (x: number, y: number, r: number, rot: number) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.28, Math.sin(a + Math.PI / 4) * r * 0.28);
      }
      ctx.closePath(); ctx.fill(); ctx.restore();
    };

    let raf = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);

      if (style === "ribbon") {
        if (m.x > -900) trail.push({ x: m.x, y: m.y });
        if (trail.length > 34) trail.shift();
        else if (!m.moved && trail.length) trail.shift();
        m.moved = false;
        if (trail.length > 3) {
          // smooth the points
          const pts = trail.map((p, i) => {
            const a = trail[Math.max(0, i - 1)], b = trail[Math.min(trail.length - 1, i + 1)];
            return { x: (a.x + p.x + b.x) / 3, y: (a.y + p.y + b.y) / 3 };
          });
          ctx.lineCap = "round"; ctx.lineJoin = "round";
          for (let pass = 0; pass < 2; pass++) {
            for (let i = 1; i < pts.length; i++) {
              const t = i / pts.length;
              ctx.beginPath();
              ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
              ctx.lineTo(pts[i].x, pts[i].y);
              ctx.lineWidth = pass === 0 ? 2 + t * 14 : 1 + t * 4;
              ctx.strokeStyle = pass === 0 ? `rgba(${t > 0.55 ? cols[0] : cols[1]},${t * 0.45})` : `rgba(255,255,255,${t * 0.9})`;
              ctx.shadowColor = `rgb(${cols[0]})`;
              ctx.shadowBlur = pass === 0 ? 18 : 0;
              ctx.stroke();
            }
          }
          ctx.shadowBlur = 0;
        }
      } else if (style === "web") {
        for (const p of web) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        for (let i = 0; i < web.length; i++) {
          const p = web[i];
          const dm = Math.hypot(p.x - m.x, p.y - m.y);
          if (dm < 230) {
            ctx.strokeStyle = `rgba(${cols[0]},${(1 - dm / 230) * 0.85})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(m.x, m.y); ctx.stroke();
            ctx.fillStyle = `rgba(${cols[0]},${1 - dm / 230})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, 2.6, 0, 6.28); ctx.fill();
            for (let j = i + 1; j < web.length; j++) {
              const q = web[j];
              const d2 = Math.hypot(p.x - q.x, p.y - q.y);
              const dq = Math.hypot(q.x - m.x, q.y - m.y);
              if (d2 < 130 && dq < 230) {
                ctx.strokeStyle = `rgba(${cols[1]},${(1 - d2 / 130) * 0.6})`;
                ctx.lineWidth = 0.9;
                ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
              }
            }
          }
        }
      } else {
        for (let i = ps.length - 1; i >= 0; i--) {
          const p = ps[i];
          p.life++;
          if (p.life > p.max) { ps.splice(i, 1); continue; }
          const t = p.life / p.max;
          if (style === "stardust") {
            p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.rot += p.vr;
            ctx.fillStyle = `rgba(${p.c === 2 ? "255,255,255" : cols[p.c]},${1 - t})`;
            ctx.shadowColor = `rgb(${cols[0]})`; ctx.shadowBlur = 10;
            star(p.x, p.y, p.size * (1 - t * 0.6), p.rot);
            ctx.shadowBlur = 0;
          } else if (style === "code") {
            p.x += p.vx; p.y += p.vy;
            ctx.font = `600 ${p.size}px ui-monospace, Menlo, Consolas, monospace`;
            ctx.fillStyle = `rgba(${cols[p.c]},${(1 - t) * 0.95})`;
            ctx.shadowColor = `rgba(${cols[0]},.7)`; ctx.shadowBlur = 8;
            ctx.fillText(p.ch || "", p.x, p.y);
            ctx.shadowBlur = 0;
          } else if (style === "bubbles") {
            p.ph = (p.ph || 0) + p.vr;
            p.x += Math.sin(p.ph) * 0.7; p.y += p.vy; p.size += 0.02;
            const a = 1 - t;
            ctx.strokeStyle = `rgba(255,255,255,${a * 0.8})`;
            ctx.fillStyle = `rgba(${cols[0]},${a * 0.14})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.28); ctx.fill(); ctx.stroke();
            ctx.fillStyle = `rgba(255,255,255,${a * 0.85})`;
            ctx.beginPath(); ctx.arc(p.x - p.size * 0.35, p.y - p.size * 0.35, Math.max(1, p.size * 0.18), 0, 6.28); ctx.fill();
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [style]);

  if (style === "off") return null;
  return <canvas key={style} ref={ref} aria-hidden="true" style={{ position: "fixed", left: 0, top: 0, zIndex: 9998, pointerEvents: "none" }} />;
}
