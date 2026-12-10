import LiveBackground from "./LiveBackground";
import { useTheme } from "../context/ThemeContext";

export default function Background() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isDark = theme === "dark";
  const isRealistic = theme === "realistic";

  const fade = (on: boolean) =>
    `absolute inset-0 transition-opacity duration-700 ${
      on ? "opacity-100" : "opacity-0"
    }`;

  return (
    <>
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* ============ LIGHT: pastel mesh + soft grid ============ */}
      <div
        className={fade(isLight)}
        style={{
          background: `
            radial-gradient(50% 45% at 12% 8%, rgba(var(--g1-rgb),.42), transparent 70%),
            radial-gradient(45% 45% at 90% 14%, rgba(var(--g2-rgb),.38), transparent 70%),
            radial-gradient(50% 50% at 82% 94%, rgba(var(--g3-rgb),.36), transparent 70%),
            radial-gradient(42% 42% at 6% 90%, rgba(var(--g4-rgb),.32), transparent 70%),
            linear-gradient(180deg, var(--bg-top) 0%, var(--bg) 52%, var(--bg-bottom) 100%)
          `,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "var(--pat-img)",
            backgroundSize: "var(--pat-size)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, #000 40%, transparent 95%)",
            maskImage:
              "radial-gradient(ellipse at center, #000 40%, transparent 95%)",
          }}
        />
      </div>

      {/* ============ DARK: your original obsidian look ============ */}
      <div
        className={fade(isDark)}
        style={{
          background: `
            radial-gradient(55% 45% at 12% 4%, rgba(var(--g1-rgb),.34), transparent 70%),
            radial-gradient(48% 45% at 92% 14%, rgba(var(--g2-rgb),.26), transparent 70%),
            radial-gradient(55% 50% at 84% 96%, rgba(var(--g3-rgb),.30), transparent 70%),
            radial-gradient(42% 42% at 4% 92%, rgba(var(--g4-rgb),.22), transparent 70%),
            linear-gradient(180deg, var(--bg-top) 0%, var(--bg) 55%, var(--bg-bottom) 100%)
          `,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "var(--pat-img)",
            backgroundSize: "var(--pat-size)",
          }}
        />
      </div>

    </div>
    {isRealistic && <LiveBackground />}
    </>
  );
}
