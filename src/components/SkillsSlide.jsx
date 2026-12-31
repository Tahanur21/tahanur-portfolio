"use client";

import {
  LuKeyRound,
  LuLayoutTemplate,
  LuServer,
  LuSmartphone,
  LuWebhook,
  LuWorkflow,
} from "react-icons/lu";
import {
  SiDaisyui,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiReactrouter,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";

// Skills slide: three grouped cards; levels are honest labels, not fake percentage bars.
const SKILL_GROUPS = [
  {
    title: "Frontend",
    level: "Core strength",
    Icon: LuLayoutTemplate,
    accent: "text-primary",
    items: [
      { label: "React", Icon: SiReact, color: "#61DAFB" },
      { label: "Next.js", Icon: SiNextdotjs, color: "#E5E5E5" },
      { label: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
      { label: "DaisyUI", Icon: SiDaisyui, color: "#FFC0CB" },
      { label: "React Router", Icon: SiReactrouter, color: "#F44250" },
      { label: "Vite", Icon: SiVite, color: "#8B7BFF" },
    ],
  },
  {
    title: "Backend & data",
    level: "Growing",
    Icon: LuServer,
    accent: "text-secondary",
    items: [
      { label: "Node.js", Icon: SiNodedotjs, color: "#7CC24D" },
      { label: "Express.js", Icon: SiExpress, color: "#D4D4D4" },
      { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { label: "REST APIs", Icon: LuWebhook, color: "#93C5FD" },
      { label: "Firebase Auth", Icon: SiFirebase, color: "#FFCA28" },
      { label: "JWT auth", Icon: LuKeyRound, color: "#A78BFA" },
    ],
  },
  {
    title: "Workflow & tools",
    level: "Daily workflow",
    Icon: LuWorkflow,
    accent: "text-info",
    items: [
      { label: "Git & GitHub", Icon: SiGithub, color: "#E5E5E5" },
      { label: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
      { label: "Netlify", Icon: SiNetlify, color: "#32E6E6" },
      { label: "Figma → React", Icon: SiFigma, color: "#F24E1E" },
      { label: "Responsive UI", Icon: LuSmartphone, color: "#93C5FD" },
    ],
  },
];

export default function SkillsSlide({ direction }) {
  return (
    <div
      className={`mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-4 py-3 sm:gap-5 sm:py-4 md:gap-3 lg:gap-5 ${
        direction === "next" ? "section-enter-next" : "section-enter-prev"
      }`}
    >
      {/* Heading */}
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-primary backdrop-blur-sm sm:text-[11px]">
          <span className="abyss-dot h-1.5 w-1.5 rounded-full" />
          Skills &amp; tools
        </p>

        <h1 className="abyss-heading-gradient mt-3 text-[1.55rem] font-bold leading-[1.08] tracking-tight sm:mt-4 sm:text-[2rem] md:text-[1.9rem] lg:text-[2.4rem] xl:text-[3rem]">
          The tools I use to build and ship.
        </h1>
      </div>

      {/* Skill groups */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 md:gap-2 lg:gap-3">
        {SKILL_GROUPS.map(({ title, level, Icon, accent, items }) => (
          <section
            key={title}
            className="rounded-2xl border border-base-content/10 bg-base-100/40 p-2.5 backdrop-blur-sm sm:p-3 lg:rounded-[1.4rem] lg:p-4 xl:p-5"
          >
            <div className="flex items-center gap-2 md:gap-1.5 lg:gap-2.5">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-content/10 bg-base-100/60 md:h-6 md:w-6 lg:h-9 lg:w-9 lg:rounded-xl ${accent}`}
              >
                <Icon
                  aria-hidden="true"
                  className="h-3.5 w-3.5 md:h-3 md:w-3 lg:h-4 lg:w-4"
                />
              </span>
              <div className="min-w-0">
                <h2 className="text-xs font-semibold leading-tight text-base-content lg:text-sm xl:text-base">
                  {title}
                </h2>
                <p
                  className={`text-[9px] font-medium uppercase tracking-[0.12em] md:tracking-[0.08em] lg:text-[10px] ${accent}`}
                >
                  {level}
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1 sm:gap-1.5 lg:mt-3 lg:gap-2">
              {items.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1 rounded-full border border-base-content/10 bg-base-100/50 px-2 py-0.5 text-[10px] font-medium text-base-content/80 lg:px-2.5 lg:py-1 lg:text-[11px] xl:text-xs"
                >
                  <item.Icon
                    aria-hidden="true"
                    className="hidden h-3 w-3 shrink-0 md:block"
                    style={{ color: item.color }}
                  />
                  {item.label}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Footer strip */}
      <div className="hidden flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-base-content/10 pt-3 text-[10px] text-base-content/55 sm:flex sm:pt-2.5 sm:text-[11px] md:pt-3 lg:pt-4 lg:text-xs">
        <span>
          <span className="font-medium text-primary">
            Currently levelling up:
          </span>{" "}
          full-stack MERN — Express routes, MongoDB, and auth flows.
        </span>
        <span className="hidden md:inline">
          <span className="font-medium text-secondary">Also familiar:</span>{" "}
          Python · Flask · MySQL · C++ basics
        </span>
      </div>
    </div>
  );
}
