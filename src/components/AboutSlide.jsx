"use client";

import {
  LuBriefcase,
  LuGraduationCap,
  LuMapPin,
} from "react-icons/lu";
import {
  SiDaisyui,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

const TECH_TAGS = [
  { label: "React", Icon: SiReact, color: "#61DAFB" },
  { label: "Next.js", Icon: SiNextdotjs, color: "#E5E5E5" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
  { label: "DaisyUI", Icon: SiDaisyui, color: "#FFC0CB" },
  { label: "Express.js", Icon: SiExpress, color: "#D4D4D4" },
  { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
];

const QUICK_FACTS = [
  {
    label: "Based in",
    value: "Nabinagar, Savar, Dhaka, Bangladesh",
    short: "Savar, Dhaka, Bangladesh",
    Icon: LuMapPin,
    accent: "text-primary",
  },
  {
    label: "Education",
    value: "B.Sc. CSE, NITER · 2023–2028",
    short: "B.Sc. CSE · NITER",
    Icon: LuGraduationCap,
    accent: "text-secondary",
  },
  {
    label: "Availability",
    value: "Junior roles & freelance",
    short: "Junior roles & freelance",
    Icon: LuBriefcase,
    accent: "text-primary",
  },
];

export default function AboutSlide({ direction, onNavigate }) {
  return (
    <div
      className={`mx-auto flex h-full w-full max-w-4xl flex-col justify-center gap-4 py-3 sm:gap-5 sm:py-4 md:gap-3 lg:gap-5 ${
        direction === "next" ? "section-enter-next" : "section-enter-prev"
      }`}
    >
      {/* Text block */}
      <div className="min-w-0">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-primary backdrop-blur-sm sm:text-[11px]">
          <span className="abyss-dot h-1.5 w-1.5 rounded-full" />
          About me
        </p>

        <h1 className="abyss-heading-gradient mt-3 text-[1.55rem] font-bold leading-[1.08] tracking-tight sm:mt-4 sm:text-[2rem] md:text-[2rem] lg:text-[2.5rem] xl:text-[3.1rem]">
          I build interfaces that feel simple to use.
        </h1>

        <p className="mt-3 max-w-3xl text-[13px] leading-relaxed text-base-content/70 sm:mt-4 sm:text-[15px] md:text-sm lg:text-base">
          I&apos;m Tahanur Islam, a frontend developer and B.Sc. CSE student at
          NITER, Savar. I turn ideas into clean, responsive web interfaces
          with React and Tailwind CSS — from portfolio sites and news portals
          to a multi-vendor auction platform.
        </p>

        <p className="mt-2.5 hidden max-w-3xl text-[13px] leading-relaxed text-base-content/70 sm:mt-3 sm:block sm:text-[15px] md:text-sm lg:text-base">
          Right now I&apos;m expanding into full-stack development with Node.js,
          Express and MongoDB, and I&apos;m open to junior frontend roles and
          freelance projects.
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-medium text-base-content/80 sm:mt-4 sm:text-[11px] md:mt-3 lg:text-xs">
          {TECH_TAGS.map(({ label, Icon, color }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-base-content/10 bg-base-100/50 px-2.5 py-1 backdrop-blur-sm"
            >
              <Icon
                aria-hidden="true"
                className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5"
                style={{ color }}
              />
              {label}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 md:mt-4">
          <button
            type="button"
            onClick={() => onNavigate(2)}
            className="abyss-btn-primary group inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition sm:text-[15px] md:py-2.5 lg:py-3 lg:text-base"
          >
            View Skills
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(5)}
            className="abyss-btn-secondary cursor-pointer rounded-full px-4 py-3 text-sm font-semibold transition sm:text-[15px] md:py-2.5 lg:px-5 lg:py-3 lg:text-base"
          >
            Contact Me
          </button>
        </div>
      </div>

      {/* Quick facts — full-width row at the bottom */}
      <div className="hidden gap-2 md:grid md:grid-cols-3 lg:gap-3">
        {QUICK_FACTS.map(({ label, short, value, Icon, accent }) => (
          <div
            key={label}
            className="flex items-center gap-2 rounded-2xl border border-base-content/10 bg-base-100/40 px-2.5 py-1.5 backdrop-blur-sm md:gap-2 lg:gap-3 lg:px-4 lg:py-3"
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-base-content/10 bg-base-100/50 lg:h-9 lg:w-9 lg:rounded-xl xl:h-10 xl:w-10 ${accent}`}
            >
              <Icon
                aria-hidden="true"
                className="h-3.5 w-3.5 lg:h-4 lg:w-4 xl:h-[18px] xl:w-[18px]"
              />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-base-content/45 lg:text-[10px]">
                {label}
              </p>
              <p className="text-[11px] font-medium leading-snug text-base-content/85 lg:text-[13px] xl:text-sm">
                <span className="lg:hidden">{short ?? value}</span>
                <span className="hidden lg:inline">{value}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
