"use client";

import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { THEMES } from "@/components/FanRegulator";

// Mobile navigation: a hamburger button that opens a scrollable menu with
// section links and the three theme choices. Hidden from md up, where the dial takes over.
export default function MobileNav({
  sections,
  activeIndex,
  onSelect,
  theme,
  onThemeChange,
}) {
  const [open, setOpen] = useState(false);

  // Close the menu with Escape.
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const selectSection = (index) => {
    onSelect(index);
    setOpen(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="md:hidden">
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-base-content/10 bg-base-300/80 px-4 backdrop-blur-md">
        <button
          type="button"
          onClick={() => selectSection(0)}
          className="cursor-pointer text-sm font-bold tracking-tight text-base-content"
        >
          Tahanur<span className="text-primary">.</span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-base-content/15 bg-base-100/60 text-base-content transition hover:border-primary/40 hover:text-primary"
        >
          {open ? (
            <LuX aria-hidden="true" className="h-5 w-5" />
          ) : (
            <LuMenu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-14 z-30 overflow-y-auto overscroll-contain border-t border-base-content/10 bg-base-300/95 px-4 pb-10 pt-4 backdrop-blur-xl"
        >
          <nav aria-label="Sections" className="flex flex-col gap-2">
            {sections.map((section, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => selectSection(index)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-base transition ${
                    isActive
                      ? "abyss-nav-active border-primary/40 bg-primary/10 font-bold text-primary"
                      : "border-base-content/10 bg-base-100/40 font-medium text-base-content/75 hover:border-primary/30 hover:text-base-content"
                  }`}
                >
                  {section.label}
                  <span className="text-xs font-medium text-base-content/40">
                    0{index + 1}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Theme switcher for mobile, since the dial dots are desktop only */}
          <div className="mt-6 rounded-2xl border border-base-content/10 bg-base-100/40 p-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-base-content/45">
              Theme
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {THEMES.map((item) => {
                const isActive = item.id === theme;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onThemeChange(item.id)}
                    aria-pressed={isActive}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                      isActive
                        ? "border-primary/50 bg-primary/10 text-primary"
                        : "border-base-content/10 bg-base-100/40 text-base-content/65 hover:text-base-content"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`rounded-full ${isActive ? "h-3 w-3" : "h-2.5 w-2.5"}`}
                      style={{
                        backgroundColor: item.color,
                        boxShadow: isActive ? `0 0 10px ${item.color}` : "none",
                      }}
                    />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
