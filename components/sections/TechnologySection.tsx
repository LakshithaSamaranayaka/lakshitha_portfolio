"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { technologies } from "./technology-data";
import type { Technology } from "./technology-data";
import "./technology-section.css";

const TechnologyKeyboard = dynamic(
  () => import("./TechnologyKeyboard"),
  { ssr: false }
);

const categories = [
  "ALL",
  "FRONTEND",
  "BACKEND",
  "DATABASE",
  "LANGUAGE",
  "TOOLS",
];

type TechnologyBadge = {
  label: string;
  cornerTag: string;
  bg: string;
  fg: string;
  renderLogo?: () => React.ReactNode;
};

const ICON_STYLE: React.CSSProperties = {
  width: 46,
  height: 46,
  minWidth: 46,
  minHeight: 46,
  maxWidth: 46,
  maxHeight: 46,
  display: "block",
};

const tileStyle = (
  bg: string,
  fg: string,
  extra?: React.CSSProperties
): React.CSSProperties => ({
  width: 50,
  height: 50,
  borderRadius: 12,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 800,
  fontSize: 20,
  lineHeight: 1,
  letterSpacing: "-0.04em",
  background: bg,
  color: fg,
  ...extra,
});

const badgePresets: Record<string, TechnologyBadge> = {
  typescript: {
    label: "TS",
    cornerTag: "Y",
    bg: "#3178c6",
    fg: "#ffffff",
    renderLogo: () => <span style={tileStyle("#3178c6", "#ffffff")}>TS</span>,
  },
  ts: {
    label: "TS",
    cornerTag: "Y",
    bg: "#3178c6",
    fg: "#ffffff",
    renderLogo: () => <span style={tileStyle("#3178c6", "#ffffff")}>TS</span>,
  },
  javascript: {
    label: "JS",
    cornerTag: "J",
    bg: "#f7df1e",
    fg: "#111827",
    renderLogo: () => <span style={tileStyle("#f7df1e", "#111827")}>JS</span>,
  },
  js: {
    label: "JS",
    cornerTag: "J",
    bg: "#f7df1e",
    fg: "#111827",
    renderLogo: () => <span style={tileStyle("#f7df1e", "#111827")}>JS</span>,
  },
  nextjs: {
    label: "N",
    cornerTag: "N",
    bg: "#e2e8f0",
    fg: "#ffffff",
    renderLogo: () => (
      <span
        style={tileStyle("#090d16", "#ffffff", {
          borderRadius: "50%",
          border: "1.5px solid rgba(255,255,255,0.28)",
          fontSize: 24,
        })}
      >
        N
      </span>
    ),
  },
  react: {
    label: "RE",
    cornerTag: "R",
    bg: "#38bdf8",
    fg: "#e0f2fe",
    renderLogo: () => (
      <svg
        viewBox="-11.5 -10.23174 23 20.46348"
        style={ICON_STYLE}
        aria-hidden="true"
      >
        <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
        <g stroke="#61dafb" strokeWidth="1.15" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  html5: {
    label: "5",
    cornerTag: "H",
    bg: "#e34f26",
    fg: "#ffffff",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" style={ICON_STYLE} aria-hidden="true">
        <path fill="#e34f26" d="M5 3l2 22 9 4 9-4 2-22H5z" />
        <path fill="#ef652a" d="M16 5v22.1l7.3-3.2L25 5h-9z" />
        <path
          fill="#ffffff"
          d="M9.6 9.5h12.8l-.4 4.2H12.9l.3 3.5h8.4l-.7 6.8-4.9 1.6-4.9-1.6-.3-3.6h3.2l.2 1.8 1.8.6 1.8-.6.3-2.5H10.5l-.9-10.2z"
        />
      </svg>
    ),
  },
  css3: {
    label: "3",
    cornerTag: "C",
    bg: "#264de4",
    fg: "#ffffff",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" style={ICON_STYLE} aria-hidden="true">
        <path fill="#264de4" d="M5 3l2 22 9 4 9-4 2-22H5z" />
        <path fill="#2965f1" d="M16 5v22.1l7.3-3.2L25 5h-9z" />
        <path
          fill="#ffffff"
          d="M9.6 9.5h12.8l-.6 6.2H13.3l.3 3h7.9l-.7 5.3-4.8 1.6-4.8-1.6-.3-3h3.1l.2 1.4 1.8.6 1.8-.6.3-2.1H10.4l-.8-10.8z"
        />
      </svg>
    ),
  },
  tailwindcss: {
    label: "TW",
    cornerTag: "T",
    bg: "#06b6d4",
    fg: "#ffffff",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" style={ICON_STYLE} aria-hidden="true">
        <path
          fill="#38bdf8"
          d="M16 9.5c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1 .3 1.8 1 2.6 1.8 1.4 1.4 3 3 6.5 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1-.3-1.8-1-2.6-1.8-1.4-1.4-3-3-6.5-3zm-7 8.5c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1 .3 1.8 1 2.6 1.8 1.4 1.4 3 3 6.5 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1-.3-1.8-1-2.6-1.8-1.4-1.4-3-3-6.5-3z"
        />
      </svg>
    ),
  },
  node: {
    label: "ND",
    cornerTag: "B",
    bg: "#4ade80",
    fg: "#dcfce7",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" style={ICON_STYLE} aria-hidden="true">
        <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#68a063" />
      </svg>
    ),
  },
  expressjs: {
    label: "EX",
    cornerTag: "E",
    bg: "#94a3b8",
    fg: "#ffffff",
    renderLogo: () => (
      <span
        style={tileStyle("#1e293b", "#f8fafc", {
          border: "1.5px solid rgba(255,255,255,0.22)",
          fontSize: 18,
          fontWeight: 600,
        })}
      >
        ex
      </span>
    ),
  },
  mongodb: {
    label: "MG",
    cornerTag: "D",
    bg: "#13aa52",
    fg: "#ffffff",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" style={ICON_STYLE} aria-hidden="true">
        <path
          fill="#13aa52"
          d="M16.4 3s6.6 7.5 6.6 14.3c0 5.4-3.2 8.7-6.1 10.2v1.5h-1.8v-1.5C12.2 26 9 22.7 9 17.3 9 10.5 15.6 3 15.6 3h.8z"
        />
        <path
          fill="#109046"
          d="M16 3.6V27c2.8-1.4 5.8-4.5 5.8-9.7 0-6.2-5.8-13.7-5.8-13.7z"
        />
      </svg>
    ),
  },
  mongoose: {
    label: "MG",
    cornerTag: "M",
    bg: "#dc2626",
    fg: "#ffffff",
    renderLogo: () => (
      <span
        style={tileStyle("#7f1d1d", "#fecaca", {
          border: "1.5px solid rgba(248,113,113,0.45)",
          fontSize: 15,
        })}
      >
        MGo
      </span>
    ),
  },
  python: {
    label: "PY",
    cornerTag: "P",
    bg: "#3776ab",
    fg: "#ffd43b",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" style={ICON_STYLE} aria-hidden="true">
        <path
          fill="#3776ab"
          d="M15.8 4c-3.8 0-3.6 1.7-3.6 1.7v3h7.3v1H9.4S5 9.2 5 14.3s3.8 4.9 3.8 4.9h2.2v-2.4s-.1-3.8 3.7-3.8h6.4s3.6.1 3.6-3.5V7.3S25.2 4 15.8 4zm-2.1 2.2c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1z"
        />
        <path
          fill="#ffd43b"
          d="M16.2 28c3.8 0 3.6-1.7 3.6-1.7v-3h-7.3v-1h10.1s4.4.5 4.4-4.6-3.8-4.9-3.8-4.9H21v2.4s.1 3.8-3.7 3.8h-6.4s-3.6-.1-3.6 3.5v2.2S6.8 28 16.2 28zm2.1-2.2c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z"
        />
      </svg>
    ),
  },
  java: {
    label: "JV",
    cornerTag: "J",
    bg: "#ea580c",
    fg: "#ffffff",
    renderLogo: () => <span style={tileStyle("#ea580c", "#ffffff")}>JV</span>,
  },
  socketio: {
    label: "IO",
    cornerTag: "S",
    bg: "#e2e8f0",
    fg: "#0f172a",
    renderLogo: () => (
      <span
        style={tileStyle("#0f172a", "#ffffff", {
          borderRadius: "50%",
          border: "2px solid #e2e8f0",
          fontSize: 18,
        })}
      >
        IO
      </span>
    ),
  },
  docker: {
    label: "DK",
    cornerTag: "D",
    bg: "#2496ed",
    fg: "#ffffff",
    renderLogo: () => (
      <svg viewBox="0 0 32 32" style={ICON_STYLE} aria-hidden="true">
        <path
          fill="#2496ed"
          d="M5 18h20c-.4 4.8-3.8 8-9.2 8-5.7 0-10.2-3.4-10.8-8zm3-4h3v3H8v-3zm4 0h3v3h-3v-3zm4 0h3v3h-3v-3zm-4-4h3v3h-3v-3zm4 0h3v3h-3v-3zm4 4h3v3h-3v-3z"
        />
      </svg>
    ),
  },
  vscode: {
    label: "VS",
    cornerTag: "V",
    bg: "#007acc",
    fg: "#ffffff",
    renderLogo: () => (
      <span style={tileStyle("#007acc", "#ffffff", { fontSize: 18 })}>VS</span>
    ),
  },
  github: {
    label: "GH",
    cornerTag: "G",
    bg: "#e2e8f0",
    fg: "#ffffff",
    renderLogo: () => (
      <svg viewBox="0 0 24 24" style={ICON_STYLE} aria-hidden="true">
        <path
          fill="#f8fafc"
          d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.4 9.4 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
        />
      </svg>
    ),
  },
  git: {
    label: "GT",
    cornerTag: "G",
    bg: "#f05032",
    fg: "#ffffff",
    renderLogo: () => (
      <span style={tileStyle("#f05032", "#ffffff", { fontSize: 16 })}>git</span>
    ),
  },
  figma: {
    label: "FG",
    cornerTag: "U",
    bg: "#a855f7",
    fg: "#ffffff",
    renderLogo: () => (
      <svg viewBox="0 0 38 57" style={ICON_STYLE} aria-hidden="true">
        <path fill="#f24e1e" d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" />
        <path fill="#ff7262" d="M9.5 9.5A9.5 9.5 0 0 1 19 0v19a9.5 9.5 0 0 1-9.5-9.5Z" />
        <path fill="#a259ff" d="M9.5 28.5A9.5 9.5 0 0 1 19 19v19a9.5 9.5 0 0 1-9.5-9.5Z" />
        <path fill="#1abcfe" d="M28.5 28.5A9.5 9.5 0 1 1 19 19a9.5 9.5 0 0 1 9.5 9.5Z" />
        <path fill="#0acf83" d="M19 47.5A9.5 9.5 0 1 1 9.5 38H19v9.5Z" />
      </svg>
    ),
  },
};

function formatCategoryLabel(category: string): string {
  switch (category) {
    case "FRONTEND":
    case "BACKEND":
    case "DATABASE":
      return "Web & Apps";
    case "TOOLS":
      return "Tools";
    case "LANGUAGE":
      return "Languages";
    default:
      return category;
  }
}

function getTechnologyBadge(tech: Technology): TechnologyBadge {
  const norm = [tech.id, tech.name, tech.short]
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  const orderedKeys = Object.keys(badgePresets).sort(
    (a, b) => b.length - a.length
  );

  const matchedKey = orderedKeys.find((key) => norm.includes(key));

  if (matchedKey) {
    return badgePresets[matchedKey];
  }

  return {
    label: tech.short.slice(0, 3).toUpperCase(),
    cornerTag: (tech.short[0] || "T").toUpperCase(),
    bg: "#60a5fa",
    fg: "#f8fafc",
  };
}



export default function TechnologySection() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selected, setSelected] = useState<Technology>(technologies[0]);
  const [hovered, setHovered] = useState<Technology | null>(null);
  const hoverClearTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const visibleTechnologies =
    activeCategory === "ALL"
      ? technologies
      : technologies.filter(
          (technology) => technology.category === activeCategory
        );

  const activeTechnology = hovered ?? selected;

  const activeBadge = useMemo(
    () => getTechnologyBadge(activeTechnology),
    [activeTechnology]
  );

  const accentColor = activeBadge.bg;

  const handleHoverChange = (technology: Technology | null) => {
    if (hoverClearTimeoutRef.current) {
      clearTimeout(hoverClearTimeoutRef.current);
      hoverClearTimeoutRef.current = null;
    }

    if (technology) {
      setHovered(technology);
      return;
    }

    hoverClearTimeoutRef.current = setTimeout(() => {
      setHovered(null);
    }, 80);
  };

  useEffect(() => {
    return () => {
      if (hoverClearTimeoutRef.current) {
        clearTimeout(hoverClearTimeoutRef.current);
      }
    };
  }, []);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setHovered(null);

    const filtered =
      category === "ALL"
        ? technologies
        : technologies.filter(
            (technology) => technology.category === category
          );

    if (filtered.length > 0) {
      setSelected(filtered[0]);
    }
  };

  const workItems = activeTechnology.use.slice(0, 2);

  return (
    <section className="technology-section" id="technologies">
      <div className="technology-background-glow" />

      <div className="technology-inner">
        <div className="technology-category-bar">
          <span>EXPLORE TECHNOLOGIES</span>

          <div className="technology-category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="technology-showcase">
          <div className="technology-keyboard-area">
            <TechnologyKeyboard
              technologies={visibleTechnologies}
              selectedId={activeTechnology.id}
              onSelect={(technology) => {
                setSelected(technology);
                setHovered(technology);
              }}
              onHover={handleHoverChange}
            />
          </div>

          <aside
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              height: 550,
              minHeight: 550,
              maxHeight: 550,
              flexShrink: 0,
              padding: "32px 30px 28px",
              borderRadius: 24,
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: `${accentColor}44`,
              background:
                "linear-gradient(180deg, rgba(24, 24, 27, 0.94) 0%, rgba(13, 14, 18, 0.98) 100%)",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.55)",
              backdropFilter: "blur(18px)",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 32,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(226, 232, 240, 0.72)",
                }}
              >
                {hovered ? "CURRENTLY EXPLORING" : "SELECTED TECHNOLOGY"}
              </span>
              <span
                aria-hidden="true"
                style={{
                  fontSize: 18,
                  lineHeight: 1,
                  color: "rgba(248, 250, 252, 0.85)",
                }}
              >
                ✦
              </span>
            </div>

            <div
              style={{
                position: "relative",
                width: 96,
                height: 96,
                minWidth: 96,
                minHeight: 96,
                flexShrink: 0,
                borderRadius: 24,
                borderWidth: 1.5,
                borderStyle: "solid",
                borderColor: `${accentColor}cc`,
                background: "rgba(10, 12, 16, 0.96)",
                boxShadow: `0 0 22px ${accentColor}38`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 28,
              }}
            >
              {activeBadge.renderLogo ? (
                activeBadge.renderLogo()
              ) : (
                <span
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 20,
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    background: accentColor,
                    color: "#0f172a",
                  }}
                >
                  {activeBadge.label}
                </span>
              )}
              <span
                style={{
                  position: "absolute",
                  right: 10,
                  bottom: 8,
                  fontSize: 11,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: "rgba(226, 232, 240, 0.72)",
                  pointerEvents: "none",
                }}
              >
                {activeBadge.cornerTag}
              </span>
            </div>

            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 10,
                color: accentColor,
                flexShrink: 0,
              }}
            >
              {formatCategoryLabel(activeTechnology.category)}
            </div>

            <h3
              style={{
                margin: "0 0 14px",
                fontSize: 40,
                lineHeight: 1.08,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                flexShrink: 0,
              }}
            >
              {activeTechnology.name}
            </h3>

            <p
              style={{
                margin: 0,
                minHeight: 56,
                maxHeight: 56,
                fontSize: 17,
                lineHeight: 1.55,
                color: "rgba(226, 232, 240, 0.84)",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              {activeTechnology.description}
            </p>

            <div
              style={{
                marginTop: "auto",
                paddingTop: 24,
                borderBottom: "1px solid rgba(255, 255, 255, 0.09)",
                marginBottom: 22,
                flexShrink: 0,
              }}
            />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "rgba(203, 213, 225, 0.65)",
                }}
              >
                EXPLORE IT IN MY WORK
              </span>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {workItems.map((item) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: 17,
                      fontWeight: 600,
                      color: "#f8fafc",
                    }}
                  >
                    <span>{item}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        color: "rgba(248, 250, 252, 0.85)",
                        fontSize: 18,
                      }}
                    >
                      ↗
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="technology-selector">
          <div className="technology-selector-heading">
            <span>TECHNOLOGY INDEX</span>
            <span>{visibleTechnologies.length} TECHNOLOGIES</span>
          </div>

          <div className="technology-index-list">
            {visibleTechnologies.map((technology) => {
              const badge = getTechnologyBadge(technology);
              const isActive = activeTechnology.id === technology.id;

              return (
                <button
                  key={technology.id}
                  type="button"
                  className={`technology-index-btn ${isActive ? "active" : ""}`}
                  onClick={() => {
                    setSelected(technology);
                    setHovered(null);
                  }}
                  onMouseEnter={() => handleHoverChange(technology)}
                  onMouseLeave={() => handleHoverChange(null)}
                  title={technology.name}
                  style={{
                    borderColor: isActive ? badge.bg : undefined,
                    boxShadow: isActive
                      ? `0 0 0 1px ${badge.bg}55, 0 8px 24px rgba(0, 0, 0, 0.45)`
                      : undefined,
                  }}
                >
                  <span className="technology-index-icon">
                    {badge.renderLogo ? (
                      <span className="technology-index-logo-scale">
                        {badge.renderLogo()}
                      </span>
                    ) : (
                      <span
                        className="technology-index-fallback"
                        style={{ background: badge.bg, color: badge.fg }}
                      >
                        {badge.label.slice(0, 2)}
                      </span>
                    )}
                  </span>

                  <span className="technology-index-name">
                    {technology.name}
                  </span>

                  <kbd
                    className="technology-index-kbd"
                    style={{ color: isActive ? badge.bg : undefined }}
                  >
                    {badge.cornerTag}
                  </kbd>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}