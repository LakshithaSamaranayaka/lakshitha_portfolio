"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type ThemeMode = "dark" | "light" | "gold";

const ORDER: ThemeMode[] = ["dark", "light", "gold"];

const META: Record<
  ThemeMode,
  { label: string; nextTitle: string; accent: string }
> = {
  dark: {
    label: "Dark",
    nextTitle: "Switch to Light theme",
    accent: "#e6c97a",
  },
  light: {
    label: "Light",
    nextTitle: "Switch to Gold Studio theme",
    accent: "#9a7424",
  },
  gold: {
    label: "Gold",
    nextTitle: "Switch to Dark theme",
    accent: "#ffe7a3",
  },
};

function applyTheme(mode: ThemeMode) {
  document.documentElement.dataset.theme = mode;
  try {
    window.localStorage.setItem("portfolio-theme", mode);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme") as ThemeMode | null;
    const initial: ThemeMode = saved && ORDER.includes(saved) ? saved : "dark";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const cycleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    document.documentElement.style.setProperty("--wipe-x", `${x}px`);
    document.documentElement.style.setProperty("--wipe-y", `${y}px`);

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    const commit = () => {
      setTheme(next);
      applyTheme(next);
    };

    if (doc.startViewTransition) {
      doc.startViewTransition(commit);
    } else {
      commit();
    }
  };

  return (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={META[theme].nextTitle}
      title={`${META[theme].label} mode — ${META[theme].nextTitle}`}
      style={{
        position: "relative",
        width: 38,
        height: 38,
        borderRadius: 999,
        border: "1px solid var(--border-subtle)",
        background: "var(--surface-pill)",
        color: "var(--text-primary)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        backdropFilter: "blur(10px)",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -65, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 65, scale: 0.7 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          {theme === "dark" && <SunIcon />}
          {theme === "light" && <MoonIcon />}
          {theme === "gold" && <PrismIcon />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function SunIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
    </svg>
  );
}

function PrismIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
      <path d="M12 3 21 19H3L12 3Z" />
      <circle cx="12" cy="14" r="2" />
    </svg>
  );
}