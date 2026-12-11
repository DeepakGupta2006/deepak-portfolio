import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css";
import { applyPalette } from "./palettes";

try {
  const t = localStorage.getItem("portfolio-theme");
  const theme = t === "light" || t === "realistic" ? t : "dark";
  document.documentElement.setAttribute("data-theme", theme);
  applyPalette(theme);
} catch {
  document.documentElement.setAttribute("data-theme", "dark");
  applyPalette("dark");
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);