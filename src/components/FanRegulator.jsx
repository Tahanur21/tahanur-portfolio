"use client";

import { useEffect, useRef, useState } from "react";

const ANCHOR_ANGLE = 180; // where the active link sits (directly left of the circle center)
const LABEL_RING = 46; // radius (in % of the whole dial box) where the link names sit

// Theme dots sit at 11, 9 and 7 o'clock inside the dial,
// each filled with that theme's primary colour.
export const THEMES = [
  { id: "abyss", label: "Abyss", color: "#bdff00", angle: 240 }, // 11 o'clock
  { id: "light", label: "Light", color: "#422ad5", angle: 180 }, // 9 o'clock
  { id: "holonoir", label: "Holo Noir", color: "#ff4fd8", angle: 120 }, // 7 o'clock
];
const THEME_RING = 18; // radius (in % of the whole dial box), inside the plate

// Degrees between consecutive links, starting from the active one.
// The gaps grow as the links travel toward the top/bottom of the circle so
// the vertical rhythm stays even (sin compresses the spacing near 90deg).
const SLOT_GAPS = [10.83, 11.25, 12.24, 14.43, 21.25];

// Each label tilts slightly toward the circle center, growing with its
// distance from the anchor so the text follows the arc without becoming
// vertical (which would make long words collide near the top/bottom).
const TILT_PER_SLOT = 2.3;
const MAX_TILT = 11;

function travelForOffset(offset) {
  const sign = Math.sign(offset);
  let remaining = Math.abs(offset);
  let total = 0;
  let slot = 0;
  while (remaining > 1e-9) {
    const portion = Math.min(1, remaining);
    total += portion * SLOT_GAPS[Math.min(slot, SLOT_GAPS.length - 1)];
    remaining -= portion;
    slot += 1;
  }
  return sign * total;
}

function polar(angleDeg, radiusPct) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: 50 + Math.cos(rad) * radiusPct,
    y: 50 + Math.sin(rad) * radiusPct,
  };
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export default function FanRegulator({
  sections,
  activeIndex,
  onSelect,
  theme,
  onThemeChange,
}) {
  const [pos, setPos] = useState(activeIndex);
  const [nearTheme, setNearTheme] = useState(null);
  const posRef = useRef(activeIndex);
  const rafRef = useRef(null);
  const navRef = useRef(null);

  // Light up the theme dot the cursor is close to, before it lands on the dot.
  const handlePointerMove = (event) => {
    const nav = navRef.current;
    if (!nav) return;
    const rect = nav.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    const reach = Math.max(24, rect.width * 0.09); // how close counts as "near"
    let nearest = null;
    let nearestDist = reach;
    for (const item of THEMES) {
      const { x, y } = polar(item.angle, THEME_RING);
      const dx = (x / 100) * rect.width - px;
      const dy = (y / 100) * rect.height - py;
      const dist = Math.hypot(dx, dy);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = item.id;
      }
    }
    setNearTheme((prev) => (prev === nearest ? prev : nearest));
  };

  // Animate the dial position along the arc (not straight chords) so every
  // label glides around the circle and keeps its spacing the whole way.
  useEffect(() => {
    const target = activeIndex;
    const start = posRef.current;
    const distance = Math.abs(target - start);

    clearAnimationFrame(rafRef);

    if (distance < 0.0005) {
      posRef.current = target;
      return;
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      rafRef.current = requestAnimationFrame(() => {
        posRef.current = target;
        setPos(target);
      });
      return () => cancelAnimationFrame(rafRef.current);
    }

    const duration = Math.min(900, 220 + distance * 260);
    let startTime;

    const step = (now) => {
      if (startTime === undefined) startTime = now;
      const t = Math.min(1, (now - startTime) / duration);
      const value = start + (target - start) * easeOutCubic(t);
      posRef.current = value;
      setPos(value);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        posRef.current = target;
        setPos(target);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [activeIndex]);

  return (
    <nav
      ref={navRef}
      aria-label="Sections"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setNearTheme(null)}
      className="relative aspect-square w-full select-none [container-type:inline-size]"
    >
      {/* Plain circle */}
      <div className="abyss-dial-plate absolute inset-[19%] rounded-full">
        <div className="abyss-dial-ring absolute inset-[6%] rounded-full" />
      </div>

      {/* Theme switcher dots at 11, 9 and 7 o'clock: active dot is bold,
          a dot near the cursor grows and glows */}
      {THEMES.map((item) => {
        const isActive = item.id === theme;
        const isNear = item.id === nearTheme;
        const { x, y } = polar(item.angle, THEME_RING);
        const ring =
          "0 0 0 1.5px color-mix(in oklab, var(--color-base-content) 55%, transparent)";
        const glow = `0 0 14px ${item.color}, 0 0 0 2px color-mix(in oklab, ${item.color} 45%, transparent), 0 0 0 2.5px color-mix(in oklab, var(--color-base-content) 30%, transparent)`;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onThemeChange(item.id)}
            aria-label={`Switch to ${item.label} theme`}
            aria-pressed={isActive}
            title={`${item.label} theme`}
            className="absolute left-0 top-0 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
            style={{
              // Rounded so server and client render the same inline style.
              left: `${x.toFixed(3)}%`,
              top: `${y.toFixed(3)}%`,
            }}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none rounded-full transition-all duration-200 ${
                isActive ? "h-4 w-4" : "h-3 w-3"
              } ${
                isNear ? (isActive ? "scale-110" : "scale-[1.35]") : "scale-100"
              } ${isActive || isNear ? "opacity-100" : "opacity-90"}`}
              style={{
                backgroundColor: item.color,
                boxShadow: isActive || isNear ? glow : ring,
              }}
            />
          </button>
        );
      })}

      {/* Links: the active one sits at the anchor, previous ones move upward,
          the next ones wait below along the arc. Each label tilts toward the
          circle center so the text gently follows the curve. */}
      {sections.map((section, i) => {
        const offset = i - pos;
        const angle = ANCHOR_ANGLE - travelForOffset(offset);
        const { x, y } = polar(angle, LABEL_RING);
        const rotation = clamp(-offset * TILT_PER_SLOT, -MAX_TILT, MAX_TILT);
        const isActive = i === activeIndex;
        const distance = Math.abs(offset);
        const dim = Math.max(0.35, 0.62 - distance * 0.06);
        const emphasis = Math.max(0, 1 - distance);
        const opacity = dim + (1 - dim) * emphasis;

        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onSelect(i)}
            aria-current={isActive ? "true" : undefined}
            className={`absolute left-0 top-0 z-10 cursor-pointer whitespace-nowrap text-[11px] leading-none tracking-wide sm:text-sm lg:text-base ${
              isActive
                ? "abyss-nav-active font-bold text-primary"
                : "font-normal text-base-content hover:!opacity-80"
            }`}
            style={{
              transform: `translate(calc(${x.toFixed(3)}cqw - 50%), calc(${y.toFixed(3)}cqw - 50%)) rotate(${rotation.toFixed(2)}deg)`,
              opacity: opacity.toFixed(3),
              willChange: "transform, opacity",
            }}
          >
            {section.label}
          </button>
        );
      })}
    </nav>
  );
}

function clearAnimationFrame(ref) {
  if (ref.current != null) {
    cancelAnimationFrame(ref.current);
    ref.current = null;
  }
}
