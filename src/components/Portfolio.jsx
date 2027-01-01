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

// Pick the right slide component for a section id.
function SectionSlide({ id, direction, onNavigate, active = true }) {
  if (id === "home") {
    return <HomeSlide direction={direction} onNavigate={onNavigate} />;
  }
  if (id === "about") {
    return <AboutSlide direction={direction} onNavigate={onNavigate} />;
  }
  if (id === "skills") return <SkillsSlide direction={direction} />;
  if (id === "projects") {
    return <ProjectsSlide direction={direction} active={active} />;
  }
  if (id === "education") return <EducationSlide direction={direction} />;
  return <ContactSlide direction={direction} />;
}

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

  // Mobile: the six sections are stacked pages, so links scroll to the page instead.
  const goToPage = useCallback((target) => {
    const clamped = Math.min(SECTIONS.length - 1, Math.max(0, target));
    const page = document.querySelectorAll("[data-mobile-page]")[clamped];
    page?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Mobile: keep the active section in sync with the page currently in view.
  useEffect(() => {
    const pages = document.querySelectorAll("[data-mobile-page]");
    if (!pages.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const next = Number(entry.target.dataset.mobilePage);
          indexRef.current = next;
          setIndex(next);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    pages.forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, []);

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
    <main className="portfolio-root relative min-h-dvh w-full overflow-x-clip text-base-content md:h-dvh md:overflow-hidden">
      <MobileNav
        sections={SECTIONS}
        activeIndex={index}
        onSelect={goToPage}
        theme={theme}
        onThemeChange={setTheme}
      />

      {/* Mobile: all sections stacked as full pages, so the site scrolls page after page */}
      <div className="md:hidden">
        {SECTIONS.map((section, i) => (
          <section
            key={section.id}
            data-mobile-page={i}
            aria-label={`${section.label} page`}
            className="mobile-page flex min-h-dvh flex-col px-3 pb-3 pt-16"
          >
            <div className="slide-shadow flex flex-1 flex-col">
              <div className="abyss-card flex flex-1 flex-col rounded-[1.75rem] px-4 py-3">
                <SectionSlide
                  id={section.id}
                  direction={direction}
                  onNavigate={goToPage}
                  active={i === index}
                />
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Desktop slide card: leaves room for the dial on the right */}
      <div className="slide-panel slide-shadow hidden md:absolute md:bottom-6 md:left-6 md:top-6 md:flex md:flex-col">
        <div className="slide-card-mask abyss-card flex w-full flex-1 flex-col overflow-hidden rounded-[2.5rem] py-0 pl-8 pr-[calc(0.29*var(--dial-w)+1.75rem)]">
          <SectionSlide
            id={active.id}
            direction={direction}
            onNavigate={goTo}
          />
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
