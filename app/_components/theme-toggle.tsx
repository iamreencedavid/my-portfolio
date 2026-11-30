"use client";

import { useSyncExternalStore } from "react";
import { iconButton, navIcons } from "./nav-icons";

type Theme = "light" | "dark";

// The inline script in layout.tsx sets data-theme before paint; this store reads it back.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const getTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";

// Unknown on the server; render the light icon until hydration.
const getServerTheme = (): Theme => "light";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      aria-label={`Switch to ${next} theme`}
      onClick={() => {
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("theme", next);
        } catch {}
      }}
      className={iconButton}
    >
      {theme === "dark" ? navIcons.moon : navIcons.sun}
    </button>
  );
}
