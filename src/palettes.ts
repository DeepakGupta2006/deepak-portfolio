/* =====================================================================
   LOOKS  (Dark + Light together)  -  pick ONE word:

     LOOK = "forest" | "plum" | "ember" | "ocean" | "mocha"

   Each look has its own Dark and Light colours AND its own background
   (colour glows + pattern). The Realistic theme is not affected.
   ===================================================================== */
export const LOOK = "aqua";

/* true  = ONLY the background changes (your buttons, cards, text colours stay as they were)
   false = the whole colour set of the look changes too */
export const BACKGROUND_ONLY = false;
const BG_KEYS = new Set(["--bg", "--bg-top", "--bg-bottom", "--pat-img", "--pat-size", "--g1-rgb", "--g2-rgb", "--g3-rgb", "--g4-rgb"]);

type Pat = "dots" | "grid" | "lines" | "none";
interface Mode {
  bg: string; top: string; bottom: string; // page + gradient ends
  surface: string; // "r,g,b" cards (dark only)
  accent: string; accent2: string; accent3: string;
  muted: string; text: string;
  g: [string, string, string, string]; // 4 background glow colours
  pat: Pat;
  btn?: [string, string, string]; // optional button [from, to, text colour]
}
interface Look { name: string; dark: Mode; light: Mode }

export const LOOKS: Record<string, Look> = {
  aqua: {
    name: "Cocoa dark + Aqua light (#99dde7 #2ec7c0 #87dfe9 #b2e5ed #00abc5)",
    dark: { bg: "#241b12", top: "#382c1e", bottom: "#1a130c", surface: "56,44,30", accent: "#c2a67e", accent2: "#9a805e", accent3: "#dcc7a4", muted: "#b5a58d", text: "#f8f0e4", g: ["#685339", "#9a805e", "#685339", "#9a805e"], pat: "dots" },
    light: { bg: "#eefafc", top: "#d6f1f5", bottom: "#c9eef2", surface: "255,255,255", accent: "#00879c", accent2: "#2ec7c0", accent3: "#00abc5", muted: "#3f6f78", text: "#0b3a43", g: ["#99dde7", "#2ec7c0", "#87dfe9", "#b2e5ed"], pat: "dots", btn: ["#2ec7c0", "#00abc5", "#04303a"] },
  },
  brown: {
    name: "Cocoa Silk (#382C1E, #685339, #9A805E)",
    dark: { bg: "#241b12", top: "#382c1e", bottom: "#1a130c", surface: "56,44,30", accent: "#c2a67e", accent2: "#9a805e", accent3: "#dcc7a4", muted: "#b5a58d", text: "#f8f0e4", g: ["#685339", "#9a805e", "#685339", "#9a805e"], pat: "dots" },
    light: { bg: "#f5ede2", top: "#ecdfca", bottom: "#f8f1e6", surface: "255,255,255", accent: "#685339", accent2: "#9a805e", accent3: "#7d6747", muted: "#685339", text: "#382c1e", g: ["#9a805e", "#dcc7a4", "#685339", "#c2a67e"], pat: "dots" },
  },
  forest: {
    name: "Aurora Forest (green + gold)",
    dark: { bg: "#06181a", top: "#0b2e2a", bottom: "#040f10", surface: "12,40,38", accent: "#4ade80", accent2: "#facc15", accent3: "#86efac", muted: "#95b8ac", text: "#f3fbf6", g: ["#10b981", "#facc15", "#0d9488", "#84cc16"], pat: "dots" },
    light: { bg: "#f2f8ee", top: "#dff3df", bottom: "#fdf6d8", surface: "255,255,255", accent: "#15803d", accent2: "#ca8a04", accent3: "#16a34a", muted: "#4b5d52", text: "#10231a", g: ["#34d399", "#fde047", "#5eead4", "#a3e635"], pat: "dots" },
  },
  plum: {
    name: "Royal Plum (fuchsia + gold)",
    dark: { bg: "#150a26", top: "#2b1348", bottom: "#0d0618", surface: "42,20,72", accent: "#e879f9", accent2: "#fbbf24", accent3: "#c4b5fd", muted: "#b4a3cf", text: "#fbf5ff", g: ["#a21caf", "#7c3aed", "#f472b6", "#fbbf24"], pat: "grid" },
    light: { bg: "#f9f1ff", top: "#f1dcff", bottom: "#ffe8f1", surface: "255,255,255", accent: "#a21caf", accent2: "#d97706", accent3: "#7c3aed", muted: "#5f4f78", text: "#24113a", g: ["#e879f9", "#a78bfa", "#fbbf24", "#f472b6"], pat: "grid" },
  },
  ember: {
    name: "Sunset Ember (orange + rose)",
    dark: { bg: "#1a0d12", top: "#3b1522", bottom: "#12080b", surface: "52,22,32", accent: "#fb923c", accent2: "#f43f5e", accent3: "#fdba74", muted: "#c2a3a8", text: "#fff6f2", g: ["#ea580c", "#e11d48", "#f59e0b", "#be185d"], pat: "lines" },
    light: { bg: "#fff3ec", top: "#ffe1d0", bottom: "#ffe8ee", surface: "255,255,255", accent: "#c2410c", accent2: "#be123c", accent3: "#ea580c", muted: "#6e5550", text: "#2d130c", g: ["#fb923c", "#fb7185", "#fbbf24", "#f472b6"], pat: "lines" },
  },
  ocean: {
    name: "Teal Slate (teal + coral)",
    dark: { bg: "#08181f", top: "#103644", bottom: "#050f14", surface: "14,46,58", accent: "#2dd4bf", accent2: "#fb7185", accent3: "#67e8f9", muted: "#92b4bd", text: "#f1fbfc", g: ["#0d9488", "#fb7185", "#0891b2", "#f59e0b"], pat: "grid" },
    light: { bg: "#eefaf8", top: "#d3f4ef", bottom: "#ffe9e4", surface: "255,255,255", accent: "#0f766e", accent2: "#e11d48", accent3: "#0891b2", muted: "#476a6a", text: "#0c2a2c", g: ["#2dd4bf", "#67e8f9", "#fda4af", "#fcd34d"], pat: "grid" },
  },
  mocha: {
    name: "Mocha Gold (gold + copper)",
    dark: { bg: "#17100b", top: "#34220f", bottom: "#0f0a06", surface: "46,31,18", accent: "#f5c26b", accent2: "#e0804a", accent3: "#fde68a", muted: "#bba98f", text: "#fdf8ef", g: ["#d97706", "#b45309", "#f5c26b", "#9a3412"], pat: "dots" },
    light: { bg: "#fbf5ec", top: "#f6e6cf", bottom: "#fdf0dc", surface: "255,255,255", accent: "#92400e", accent2: "#b45309", accent3: "#c2410c", muted: "#6b5a4a", text: "#2a1a10", g: ["#f5c26b", "#e9a35a", "#fcd9a0", "#d6a272"], pat: "dots" },
  },
};

/* ---------- helpers ---------- */
const hex = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: string, b: string, t: number) => {
  const x = hex(a);
  const y = hex(b);
  return x.map((v, i) => Math.round(v + (y[i] - v) * t));
};
const rgb = (c: number[]) => c.join(" ");
const comma = (c: number[]) => c.join(",");
const toHex = (c: number[]) => "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");

const KEYS = new Set<string>();

function set(vars: Record<string, string>) {
  const s = document.documentElement.style;
  for (const k of Object.keys(vars)) {
    if (BACKGROUND_ONLY && !BG_KEYS.has(k)) continue;
    s.setProperty(k, vars[k]);
    KEYS.add(k);
  }
}

function clear() {
  const s = document.documentElement.style;
  KEYS.forEach((k) => s.removeProperty(k));
  KEYS.clear();
}

function pick<T>(table: Record<string, T>, fallback: string, key: string): T {
  let id = fallback;
  try {
    const o = localStorage.getItem(key); // optional override (used for previews)
    if (o && table[o]) id = o;
  } catch {
    /* ignore */
  }
  return table[id] ?? table[Object.keys(table)[0]];
}

/* Tailwind colour families (cyan / indigo / purple) are mapped to the palette */
function families(a: string, b: string, c: string) {
  const fam = (name: string, base: string) => ({
    [`--${name}-300`]: rgb(mix(base, "#ffffff", 0.42)),
    [`--${name}-400`]: rgb(mix(base, "#ffffff", 0.2)),
    [`--${name}-500`]: rgb(hex(base)),
    [`--${name}-600`]: rgb(mix(base, "#000000", 0.14)),
  });
  return { ...fam("fa", a), ...fam("fi", c), ...fam("fp", b) };
}

function pattern(p: Pat, dark: boolean, text: string) {
  const ink = dark ? "255,255,255" : comma(hex(text));
  const o = dark ? 1 : 1.6;
  switch (p) {
    case "dots":
      return [`radial-gradient(rgba(${ink},${0.12 * o}) 1px, transparent 1.6px)`, "26px 26px"];
    case "grid":
      return [`linear-gradient(rgba(${ink},${0.035 * o}) 1px, transparent 1px), linear-gradient(90deg, rgba(${ink},${0.035 * o}) 1px, transparent 1px)`, "46px 46px"];
    case "lines":
      return [`repeating-linear-gradient(45deg, rgba(${ink},${0.04 * o}) 0 1px, transparent 1px 20px)`, "auto"];
    default:
      return ["none", "auto"];
  }
}

export function applyPalette(theme: string) {
  clear();
  if (theme !== "dark" && theme !== "light") return;
  const look = pick(LOOKS, LOOK, "portfolio-look");
  const dark = theme === "dark";
  const p = dark ? look.dark : look.light;
  const S = p.surface;
  const [pi, ps] = pattern(p.pat, dark, p.text);
  const common = {
    "--bg": p.bg,
    "--bg-top": p.top,
    "--bg-bottom": p.bottom,
    "--text": p.text,
    "--muted": p.muted,
    "--accent": p.accent,
    "--accent-2": p.accent2,
    "--accent-3": p.accent3,
    "--accent-soft": `rgba(${comma(hex(p.accent))},${dark ? 0.16 : 0.14})`,
    "--pat-img": pi,
    "--pat-size": ps,
    "--a-ink": p.text,
    "--a-sub": p.muted,
    "--a-rgb": comma(hex(p.accent)),
    "--a2-rgb": comma(hex(p.accent2)),
    "--a3-rgb": comma(hex(p.accent3)),
    "--g1-rgb": comma(hex(p.g[0])),
    "--g2-rgb": comma(hex(p.g[1])),
    "--g3-rgb": comma(hex(p.g[2])),
    "--g4-rgb": comma(hex(p.g[3])),
    ...families(p.accent, p.accent2, p.accent3),
  };
  if (dark) {
    set({
      ...common,
      "--card": `rgba(${S},0.62)`,
      "--line": "rgba(255,255,255,0.11)",
      "--nav-bg": `rgba(${S},0.8)`,
      "--grid": "rgba(255,255,255,0.03)",
      "--title-from": "#ffffff",
      "--title-via": toHex(mix(p.text, p.accent, 0.12)),
      "--title-to": toHex(mix(p.accent, "#ffffff", 0.5)),
      "--tile": `rgba(${S},0.92)`,
      "--track": `rgb(${S})`,
      "--modal": p.bg,
      "--card-solid": `rgba(${S},0.94)`,
      "--img-fade": `rgba(${comma(hex(p.bg))},0.95)`,
      "--logo-d": p.accent2,
      "--pc-bg": `linear-gradient(180deg, rgba(${S},0.96), rgba(${comma(mix(toHex(S.split(",").map(Number)), p.bg, 0.5))},0.96))`,
      "--pc-border": "rgba(255,255,255,0.2)",
      "--pc-chip-bg": `rgba(${comma(hex(p.bg))},0.6)`,
      "--pc-chip-border": "rgba(255,255,255,0.3)",
      "--pc-btn-from": p.accent,
      "--pc-btn-to": p.accent2,
      "--pc-btn-text": "#1f160c",
      "--row-bg": `rgba(${comma(hex(p.bg))},0.5)`,
      "--a-bg1": p.bg,
      "--a-bg2": toHex(mix(p.bg, p.accent, 0.24)),
    });
  } else {
    set({
      ...common,
      "--card": "rgba(255,255,255,0.86)",
      "--line": `rgba(${comma(hex(p.text))},0.14)`,
      "--nav-bg": "rgba(255,255,255,0.88)",
      "--grid": `rgba(${comma(hex(p.text))},0.06)`,
      "--title-from": p.text,
      "--title-via": p.text,
      "--title-to": p.accent,
      "--tile": "rgba(255,255,255,0.95)",
      "--card-solid": "rgba(255,255,255,0.96)",
      "--logo-d": p.accent,
      "--pc-bg": "rgba(255,255,255,0.92)",
      "--pc-border": `rgba(${comma(hex(p.text))},0.16)`,
      "--pc-chip-bg": `rgba(${comma(hex(p.text))},0.05)`,
      "--pc-chip-border": `rgba(${comma(hex(p.text))},0.2)`,
      "--pc-btn-from": p.btn ? p.btn[0] : p.accent3,
      "--pc-btn-to": p.btn ? p.btn[1] : p.accent,
      "--pc-btn-text": p.btn ? p.btn[2] : "#ffffff",
      "--a-bg1": "#ffffff",
      "--a-bg2": toHex(mix("#ffffff", p.accent, 0.16)),
    });
  }
}
