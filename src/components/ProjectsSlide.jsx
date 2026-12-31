"use client";

import {
  LuArrowUpRight,
  LuCalendarDays,
  LuChartColumn,
  LuGavel,
  LuNewspaper,
} from "react-icons/lu";
import {
  SiDaisyui,
  SiFirebase,
  SiFlask,
  SiGithub,
  SiReact,
  SiReactrouter,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";

// Pill colours per status, kept honest: live, in progress, completed.
const STATUS_STYLES = {
  Live: "border-primary/30 bg-primary/10 text-primary",
  "In progress": "border-secondary/30 bg-secondary/10 text-secondary",
  Completed: "border-info/30 bg-info/10 text-info",
};

// Projects slide: three real builds with links; no screenshots needed for v1.
const PROJECTS = [
  {
    name: "NilamiBD",
    type: "Live Auction Marketplace",
    status: "In progress",
    Icon: LuGavel,
    accent: "text-secondary",
    summary:
      "A live auction marketplace for Bangladesh where anyone can watch free and buy a coupon to bid. This version is a frontend demo with mock data and buyer, seller and admin roles.",
    stack: [
      { label: "React", Icon: SiReact, color: "#61DAFB" },
      { label: "Vite", Icon: SiVite, color: "#8B7BFF" },
      { label: "React Router", Icon: SiReactrouter, color: "#F44250" },
      { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
      { label: "DaisyUI", Icon: SiDaisyui, color: "#FFC0CB" },
    ],
    live: "https://visionary-blini-caa455.netlify.app",
    code: "https://github.com/Tahanur21/Nilami_BD",
  },
  {
    name: "The Dragon News",
    type: "News Portal",
    status: "Live",
    Icon: LuNewspaper,
    accent: "text-primary",
    summary:
      "A responsive news portal with category browsing, a latest-news ticker, Firebase login and protected pages.",
    stack: [
      { label: "React", Icon: SiReact, color: "#61DAFB" },
      { label: "React Router", Icon: SiReactrouter, color: "#F44250" },
      { label: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
      { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
      { label: "DaisyUI", Icon: SiDaisyui, color: "#FFC0CB" },
    ],
    live: "https://dragon-new-project-c4784.web.app",
    code: "https://github.com/Tahanur21/Dragon-news-project",
  },
  {
    name: "Academic Schedule Management System",
    type: "University Class Scheduler",
    status: "Completed",
    Icon: LuCalendarDays,
    accent: "text-info",
    summary:
      "A university class scheduler with separate panels for admins, teachers and students, including room management and automatic schedule generation.",
    stack: [
      { label: "React", Icon: SiReact, color: "#61DAFB" },
      { label: "React Router", Icon: SiReactrouter, color: "#F44250" },
      { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
      { label: "DaisyUI", Icon: SiDaisyui, color: "#FFC0CB" },
      { label: "Recharts", Icon: LuChartColumn, color: "#F59E0B" },
      { label: "Flask", Icon: SiFlask, color: "#E5E5E5" },
    ],
    live: null,
    code: "https://github.com/Tahanur21/Schedule_DB",
  },
];

export default function ProjectsSlide({ direction }) {
  return (
    <div
      className={`mx-auto flex h-full w-full max-w-4xl flex-col justify-center gap-4 py-3 sm:gap-5 sm:py-4 md:gap-3 lg:gap-5 ${
        direction === "next" ? "section-enter-next" : "section-enter-prev"
      }`}
    >
      {/* Heading */}
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-primary backdrop-blur-sm sm:text-[11px]">
          <span className="abyss-dot h-1.5 w-1.5 rounded-full" />
          Projects
        </p>

        <h1 className="abyss-heading-gradient mt-3 text-[1.55rem] font-bold leading-[1.08] tracking-tight sm:mt-4 sm:text-[2rem] md:text-[1.9rem] lg:text-[2.4rem] xl:text-[3rem]">
          A few things I&apos;ve built along the way.
        </h1>
      </div>

      {/* Project cards: compact rows below md, three-column cards from md up */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 md:gap-2 lg:gap-3">
        {PROJECTS.map(
          ({ name, type, status, Icon, accent, summary, stack, live, code }) => (
            <article
              key={name}
              className="flex flex-wrap items-center gap-x-2 gap-y-1.5 rounded-2xl border border-base-content/10 bg-base-100/40 p-2.5 backdrop-blur-sm md:flex-col md:flex-nowrap md:items-stretch md:gap-0 md:p-3 lg:rounded-[1.4rem] lg:p-4 xl:p-5"
            >
              {/* Icon + status: join the flex row on small screens, top row on md+ */}
              <div className="contents md:flex md:items-center md:justify-between md:gap-2">
                <span
                  className={`hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-content/10 bg-base-100/60 md:flex md:h-6 md:w-6 lg:h-9 lg:w-9 lg:rounded-xl ${accent}`}
                >
                  <Icon
                    aria-hidden="true"
                    className="h-3.5 w-3.5 md:h-3 md:w-3 lg:h-4 lg:w-4"
                  />
                </span>
                <span
                  className={`order-2 inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.08em] md:order-none lg:text-[9px] ${STATUS_STYLES[status]}`}
                >
                  <span className="h-1 w-1 rounded-full bg-current" />
                  {status}
                </span>
              </div>

              <h2 className="order-1 min-w-0 flex-1 text-xs font-semibold leading-tight text-base-content md:order-none md:mt-2.5 md:flex-none lg:text-sm xl:text-base">
                {name}
              </h2>
              <p
                className={`order-3 w-full text-[9px] font-medium uppercase tracking-[0.1em] md:order-none md:mt-0.5 lg:text-[10px] ${accent}`}
              >
                {type}
              </p>

              <p className="order-4 mt-2 hidden w-full text-[10px] leading-relaxed text-base-content/65 md:order-none md:line-clamp-4 lg:line-clamp-none lg:text-[11px] xl:text-xs">
                {summary}
              </p>

              {/* Stack: plain text on small screens, chips from md up */}
              <p className="order-5 w-full text-[9px] font-medium leading-relaxed text-base-content/55 md:hidden">
                {stack.map((item) => item.label).join(" · ")}
              </p>
              <div className="order-6 mt-2.5 hidden w-full flex-wrap gap-1 md:order-none md:flex lg:mt-auto lg:gap-1.5 lg:pt-3">
                {stack.map(({ label, Icon: StackIcon, color }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1 rounded-full border border-base-content/10 bg-base-100/50 px-1.5 py-0.5 text-[9px] font-medium text-base-content/75 lg:px-2 lg:text-[10px] xl:text-[11px]"
                  >
                    <StackIcon
                      aria-hidden="true"
                      className="hidden h-2.5 w-2.5 shrink-0 lg:block"
                      style={{ color }}
                    />
                    {label}
                  </span>
                ))}
              </div>

              <div className="order-7 mt-2 flex w-full flex-wrap items-center gap-1.5 md:order-none md:mt-2.5 lg:mt-3 lg:gap-2">
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} live site`}
                    className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2 py-1 text-[9px] font-semibold text-primary transition hover:bg-primary/20 lg:px-2.5 lg:text-[10px] xl:text-[11px]"
                  >
                    Live
                    <LuArrowUpRight
                      aria-hidden="true"
                      className="h-3 w-3"
                    />
                  </a>
                )}
                {code && (
                  <a
                    href={code}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} source code on GitHub`}
                    className="inline-flex items-center gap-1 rounded-full border border-base-content/15 bg-base-100/50 px-2 py-1 text-[9px] font-semibold text-base-content/80 transition hover:border-secondary/50 hover:text-secondary lg:px-2.5 lg:text-[10px] xl:text-[11px]"
                  >
                    <SiGithub aria-hidden="true" className="h-2.5 w-2.5" />
                    Code
                  </a>
                )}
              </div>
            </article>
          ),
        )}
      </div>

      {/* Footer strip */}
      <div className="hidden flex-wrap items-center justify-between gap-4 border-t border-base-content/10 pt-3 text-[11px] text-base-content/55 md:flex lg:pt-4 lg:text-xs">
        <span>
          <span className="font-medium text-primary">Open source:</span> every
          project&rsquo;s code is on GitHub.
        </span>
        <a
          href="https://github.com/Tahanur21"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 font-medium text-primary transition hover:text-primary/80"
        >
          More on GitHub
          <LuArrowUpRight
            aria-hidden="true"
            className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </div>
  );
}
