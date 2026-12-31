"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import FanRegulator from "@/components/FanRegulator";
import MobileNav from "@/components/MobileNav";
import HomeSlide from "@/components/HomeSlide";
import AboutSlide from "@/components/AboutSlide";
import SkillsSlide from "@/components/SkillsSlide";
import ProjectsSlide from "@/components/ProjectsSlide";
import EducationSlide from "@/components/EducationSlide";
import ContactSlide from "@/components/ContactSlide";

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
  const [theme, setTheme] = useState("abyss");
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
    // On mobile the page scrolls as a normal document, so start each section at the top.
    if (window.matchMedia("(max-width: 767px)").matches) {
      window.scrollTo({ top: 0 });
    }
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

  // Wheel and arrow keys turn the regulator on desktop only; below md the page scrolls.
  useEffect(() => {
    const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;

    const handleWheel = (event) => {
      if (!isDesktop()) return;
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
      if (!isDesktop()) return;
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

  // Keep the document theme in sync with the selected theme dot in the dial.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const active = SECTIONS[index];

  return (
    <main className="portfolio-root relative flex min-h-dvh w-full flex-col overflow-x-clip text-base-content md:h-dvh md:overflow-hidden">
      <MobileNav
        sections={SECTIONS}
        activeIndex={index}
        onSelect={goTo}
        theme={theme}
        onThemeChange={setTheme}
      />

      {/* Slide card: flows under the mobile header, or leaves room for the dial from md up */}
      <div className="slide-panel slide-shadow relative mx-3 mb-3 mt-16 flex flex-1 flex-col sm:mx-6 sm:mb-6 sm:mt-[4.5rem] md:absolute md:bottom-6 md:left-6 md:top-6 md:m-0">
        <div className="slide-card-mask abyss-card flex w-full flex-1 flex-col rounded-[1.75rem] px-4 py-3 sm:rounded-[2.5rem] sm:px-8 md:overflow-hidden md:py-0 md:pl-8 md:pr-[calc(0.29*var(--dial-w)+1.75rem)]">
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
            <ContactSlide direction={direction} />
          )}
        </div>
      </div>

      {/* Fan regulator navbar: desktop only, half circle sitting on the right edge */}
      <div
        className="absolute top-1/2 hidden -translate-y-1/2 md:block"
        style={{ right: "calc(var(--dial-w) * -0.5)", width: "var(--dial-w)" }}
      >
        <FanRegulator
          sections={SECTIONS}
          activeIndex={index}
          onSelect={goTo}
          theme={theme}
          onThemeChange={setTheme}
        />
      </div>
    </main>
  );
}
