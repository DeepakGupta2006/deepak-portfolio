import { useEffect, useRef } from "react";

/* =====================================================================
   CUSTOM CURSOR  -  pick ONE word:

     CURSOR_STYLE = "ring" | "orb" | "reticle" | "spot" | "comet"      (follow-effects)
                  | "arrow" | "neon" | "plane" | "label" | "drop"      (real pointer shapes)
                  | "off"

     ring    : small dot + trailing ring (grows on links)
     orb     : soft glowing orb
     reticle : rotating tech crosshair corners
     spot    : big soft spotlight + dot
     comet   : dot with a fading comet tail
     arrow   : modern gradient arrow pointer
     neon    : glowing outline arrow
     plane   : paper-plane pointer
     label   : arrow + a small "Open" label over links
     drop    : round drop pointer (sharp tip at top-left)
     off     : normal system cursor

   Colours follow your theme (--accent). Hidden on phones/tablets.
   Over text you can select (class "cursor-text") it becomes a thin bar.
   ===================================================================== */
export const CURSOR_STYLE: string = "arrow";

type Mode = "normal" | "link" | "text";

const PTR = ["arrow", "neon", "plane", "label", "drop"];

function Ptr({ kind }: { kind: string }) {
  if (kind === "arrow" || kind === "label")
    return (
      <>
        <svg viewBox="0 0 32 32" className="ptr-svg">
          <defs>
            <linearGradient id="pg1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--accent-2)" />
            </linearGradient>
          </defs>
          <path d="M3 3 L3 25 L9 19.5 L13.2 28 L17.2 26.2 L13 17.8 L21.5 17.8 Z" fill="url(#pg1)" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        {kind === "label" && <span className="ptr-label">Open ↗</span>}
      </>
    );
  if (kind === "neon")
    return (
      <svg viewBox="0 0 32 32" className="ptr-svg ptr-neon">
        <path d="M3 3 L3 25 L9 19.5 L13.2 28 L17.2 26.2 L13 17.8 L21.5 17.8 Z" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  if (kind === "plane")
    return (
      <svg viewBox="0 0 32 32" className="ptr-svg">
        <defs>
          <linearGradient id="pg2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>
        <path d="M3 3 L29 13 L18 17 Z" fill="url(#pg2)" />
        <path d="M3 3 L18 17 L14 28 Z" fill="var(--accent)" opacity="0.65" />
        <path d="M18 17 L14 28 L12 20 Z" fill="var(--accent-2)" opacity="0.9" />
      </svg>
    );
  return <div className="ptr-drop" />;
}

export default function CustomCursor() {
  const root = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null); // follows fast (dot / core)
  const b = useRef<HTMLDivElement>(null); // follows slow (ring / glow)
  const cv = useRef<HTMLCanvasElement>(null);

  let style = CURSOR_STYLE;
  try {
    const o = localStorage.getItem("portfolio-cursor"); // optional override (previews)
    if (o) style = o;
  } catch {
    /* ignore */
  }

  useEffect(() => {
    if (style === "off") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const html = document.documentElement;
    html.classList.add("cursor-on");

    const m = { x: -100, y: -100 };
    const s1 = { x: -100, y: -100 };
    const s2 = { x: -100, y: -100 };
    let mode: Mode = "normal";
    let down = false;
    const trail: { x: number; y: number }[] = [];
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      m.x = e.clientX;
      m.y = e.clientY;
      const t = e.target as Element | null;
      if (t?.closest?.("input,textarea,.cursor-text")) mode = "text";
      else if (t?.closest?.("a,button,[role=button],.cursor-pointer,summary,label")) mode = "link";
      else mode = "normal";
      root.current?.setAttribute("data-mode", mode);
    };
    const onDown = () => { down = true; root.current?.setAttribute("data-down", "1"); };
    const onUp = () => { down = false; root.current?.removeAttribute("data-down"); };
    const onLeave = () => root.current?.setAttribute("data-hide", "1");
    const onEnter = () => root.current?.removeAttribute("data-hide");

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const cs = getComputedStyle(html);
    const canvas = cv.current;
    const ctx = canvas?.getContext("2d") ?? null;
    const resize = () => {
      if (canvas) { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      const k1 = style === "spot" ? 0.35 : 0.5;
      const k2 = style === "spot" ? 0.08 : style === "orb" ? 0.2 : 0.16;
      s1.x += (m.x - s1.x) * k1; s1.y += (m.y - s1.y) * k1;
      s2.x += (m.x - s2.x) * k2; s2.y += (m.y - s2.y) * k2;
      if (a.current) a.current.style.transform = `translate3d(${s1.x}px,${s1.y}px,0)`;
      if (b.current) b.current.style.transform = `translate3d(${s2.x}px,${s2.y}px,0)`;

      if (style === "comet" && ctx && canvas) {
        trail.push({ x: s1.x, y: s1.y });
        if (trail.length > 26) trail.shift();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const col = cs.getPropertyValue("--a-rgb").trim() || "34,211,238";
        const col2 = cs.getPropertyValue("--a2-rgb").trim() || col;
        for (let i = 1; i < trail.length; i++) {
          const t = i / trail.length;
          ctx.strokeStyle = `rgba(${t > 0.5 ? col : col2},${t * 0.85})`;
          ctx.lineWidth = 1 + t * 7;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
          ctx.lineTo(trail[i].x, trail[i].y);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("cursor-on");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("resize", resize);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      void down;
    };
  }, [style]);

  if (style === "off") return null;

  return (
    <div ref={root} className={`cur cur-${style} ${PTR.includes(style) ? "cur-ptr" : ""}`} data-mode="normal" aria-hidden="true">
      {style === "comet" && <canvas ref={cv} className="cur-canvas" />}
      <div ref={b} className="cur-pos">
        <div className="cur-slow">
          {style === "reticle" && (
            <svg viewBox="0 0 40 40" className="cur-svg">
              <path d="M3 13V3h10M27 3h10v10M37 27v10H27M13 37H3V27" />
            </svg>
          )}
        </div>
      </div>
      <div ref={a} className="cur-pos">
        <div className="cur-fast">{PTR.includes(style) && <Ptr kind={style} />}</div>
      </div>
    </div>
  );
}
