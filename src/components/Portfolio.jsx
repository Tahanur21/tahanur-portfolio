"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import FanRegulator from "@/components/FanRegulator";
import HomeSlide from "@/components/HomeSlide";
import AboutSlide from "@/components/AboutSlide";
import SkillsSlide from "@/components/SkillsSlide";
import ProjectsSlide from "@/components/ProjectsSlide";
import EducationSlide from "@/components/EducationSlide";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const WHEEL_STEP_THRESHOLD = 40; // accumulated deltaY needed to turn one step
const TURN_LOCK_MS = 380; // minimum time between two wheel-driven steps

export default function Portfolio() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("next");
  const indexRef = useRef(0);
  const lockedRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const lockTimerRef = useRef(null);
  const wheelResetTimerRef = useRef(null);

  const goTo = useCallback((target) => {
    const clamped = Math.min(SECTIONS.length - 1, Math.max(0, target));
    if (clamped === indexRef.current) return;
    setDirection(clamped > indexRef.current ? "next" : "prev");
    indexRef.current = clamped;
    setIndex(clamped);
    lockedRef.current = true;
    clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      lockedRef.current = false;
    }, TURN_LOCK_MS);
  }, []);

  const turn = useCallback(
    (delta) => {
      if (lockedRef.current) return;
      goTo(indexRef.current + delta);
    },
    [goTo],
  );

  // Wheel anywhere on the page, plus arrow / page keys, turns the regulator.
  useEffect(() => {
    const handleWheel = (event) => {
      event.preventDefault();
      if (lockedRef.current) return;

      wheelAccumRef.current += event.deltaY;
      clearTimeout(wheelResetTimerRef.current);
      wheelResetTimerRef.current = setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 200);

      if (Math.abs(wheelAccumRef.current) < WHEEL_STEP_THRESHOLD) return;
      const delta = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      turn(delta);
    };

    const handleKeyDown = (event) => {
      if (["ArrowDown", "ArrowRight", "PageDown"].includes(event.key)) {
        event.preventDefault();
        turn(1);
      } else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        turn(-1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(lockTimerRef.current);
      clearTimeout(wheelResetTimerRef.current);
    };
  }, [turn]);

  const active = SECTIONS[index];

  return (
    <main className="portfolio-root relative h-dvh w-full overflow-hidden text-base-content">
      {/* Slide card: rounded panel with a bite carved out around the dial */}
      <div
        className="slide-shadow absolute bottom-3 left-3 top-3 sm:bottom-6 sm:left-6 sm:top-6"
        style={{ right: "calc(var(--dial-pad) + 0.30 * var(--dial-w))" }}
      >
        <div className="slide-card-mask abyss-card flex h-full w-full items-center justify-center rounded-[1.75rem] pl-4 pr-[calc(0.29*var(--dial-w)+1.25rem)] sm:rounded-[2.5rem] sm:pl-8 sm:pr-[calc(0.29*var(--dial-w)+1.75rem)]">
          {active.id === "home" ? (
            <HomeSlide direction={direction} onNavigate={goTo} />
          ) : active.id === "about" ? (
            <AboutSlide direction={direction} onNavigate={goTo} />
          ) : active.id === "skills" ? (
            <SkillsSlide direction={direction} />
          ) : active.id === "projects" ? (
            <ProjectsSlide direction={direction} />
          ) : active.id === "education" ? (
            <EducationSlide direction={direction} />
          ) : (
            /* Placeholder slides for the remaining sections */
            <h1
              key={active.id}
              className={`abyss-heading-gradient text-center text-2xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-8xl ${
                direction === "next"
                  ? "section-enter-next"
                  : "section-enter-prev"
              }`}
            >
              {active.label}
            </h1>
          )}
        </div>
      </div>

      {/* Fan regulator navbar: half circle sitting on the right edge of the page */}
      <div
        className="absolute top-1/2 -translate-y-1/2"
        style={{ right: "calc(var(--dial-w) * -0.5)", width: "var(--dial-w)" }}
      >
        <FanRegulator
          sections={SECTIONS}
          activeIndex={index}
          onSelect={goTo}
        />
      </div>
    </main>
  );
}
