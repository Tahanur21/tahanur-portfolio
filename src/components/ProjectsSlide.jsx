"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuCalendarDays,
  LuChartColumn,
  LuChevronLeft,
  LuChevronRight,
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

// Projects slide: slide 0 is the overview cards, slides 1-3 are project details.
// Set `image` (e.g. "/projects/nilamibd.png") once real screenshots are added.
const PROJECTS = [
  {
    name: "NilamiBD",
    type: "Live Auction Marketplace",
    status: "In progress",
    Icon: LuGavel,
    accent: "text-secondary",
    summary:
      "A live auction marketplace for Bangladesh where anyone can watch free and buy a coupon to bid. This version is a frontend demo with mock data and buyer, seller and admin roles.",
    detail:
      "NilamiBD is a live auction marketplace for Bangladesh: anyone can watch auctions for free, then buy a coupon to place bids. This version is a frontend demo built from a PRD, TRD and mockups, with mock data for buyer, seller and admin roles.",
    highlights: [
      "Watch free, buy a coupon to bid — the core auction flow",
      "Buyer, seller and admin views backed by mock data",
      "Built with React, Vite, React Router, Tailwind CSS and DaisyUI",
    ],
    stack: [
      { label: "React", Icon: SiReact, color: "#61DAFB" },
      { label: "Vite", Icon: SiVite, color: "#8B7BFF" },
      { label: "React Router", Icon: SiReactrouter, color: "#F44250" },
      { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
      { label: "DaisyUI", Icon: SiDaisyui, color: "#FFC0CB" },
    ],
    live: "https://visionary-blini-caa455.netlify.app",
    code: "https://github.com/Tahanur21/Nilami_BD",
    image: null,
  },
  {
    name: "The Dragon News",
    type: "News Portal",
    status: "Live",
    Icon: LuNewspaper,
    accent: "text-primary",
    summary:
      "A responsive news portal with category browsing, a latest-news ticker, Firebase login and protected pages.",
    detail:
      "The Dragon News is a responsive news portal with category browsing, a scrolling latest-news ticker and Firebase login. Protected pages keep the full experience behind sign-in, and the app is deployed on Firebase Hosting.",
    highlights: [
      "Category browsing with a latest-news ticker",
      "Firebase email/password login and protected pages",
      "Responsive UI built with React, Tailwind CSS and DaisyUI",
    ],
    stack: [
      { label: "React", Icon: SiReact, color: "#61DAFB" },
      { label: "React Router", Icon: SiReactrouter, color: "#F44250" },
      { label: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
      { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
      { label: "DaisyUI", Icon: SiDaisyui, color: "#FFC0CB" },
    ],
    live: "https://dragon-new-project-c4784.web.app",
    code: "https://github.com/Tahanur21/Dragon-news-project",
    image: null,
  },
  {
    name: "Academic Schedule Management System",
    type: "University Class Scheduler",
    status: "Completed",
    Icon: LuCalendarDays,
    accent: "text-info",
    summary:
      "A university class scheduler with separate panels for admins, teachers and students, including room management and automatic schedule generation.",
    detail:
      "A university class scheduler with separate panels for admins, teachers and students. Admins manage rooms and courses while the system generates schedules automatically, with Recharts dashboards for a quick overview.",
    highlights: [
      "Separate admin, teacher and student panels",
      "Room management and automatic schedule generation",
      "React front end with a Flask backend API",
    ],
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
    image: null,
  },
];

function StatusPill({ status, className = "" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.08em] lg:text-[9px] ${STATUS_STYLES[status]} ${className}`}
    >
      <span className="h-1 w-1 rounded-full bg-current" />
      {status}
    </span>
  );
}

function ProjectLinks({ name, live, code }) {
  return (
    <>
      {live && (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} live site`}
          className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-1.5 py-1 text-[9px] font-semibold text-primary transition hover:bg-primary/20 lg:px-2 lg:text-[10px] xl:text-[11px]"
        >
          Live
          <LuArrowUpRight aria-hidden="true" className="h-3 w-3" />
        </a>
      )}
      {code && (
        <a
          href={code}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} source code on GitHub`}
          className="inline-flex items-center gap-1 rounded-full border border-base-content/15 bg-base-100/50 px-1.5 py-1 text-[9px] font-semibold text-base-content/80 transition hover:border-secondary/50 hover:text-secondary lg:px-2 lg:text-[10px] xl:text-[11px]"
        >
          <SiGithub aria-hidden="true" className="h-2.5 w-2.5" />
          Code
        </a>
      )}
    </>
  );
}

export default function ProjectsSlide({ direction }) {
  const trackRef = useRef(null);
  const [slide, setSlide] = useState(0);

  // Scroll the daisyUI carousel to a slide; wraps around at the ends.
  const goToSlide = (target) => {
    const track = trackRef.current;
    const total = PROJECTS.length + 1;
    const next = ((target % total) + total) % total;
    setSlide(next);
    if (!track) return;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  };

  // Keep dots and counter in sync with manual scroll / swipe.
  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.round(track.scrollLeft / track.clientWidth);
    setSlide((current) => (current === next ? current : next));
  };

  return (
    <div
      className={`h-full w-full ${
        direction === "next" ? "section-enter-next" : "section-enter-prev"
      }`}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="carousel h-full w-full overflow-y-hidden"
      >
        {/* Slide 0: Projects overview */}
        <section className="carousel-item h-full w-full" inert={slide !== 0}>
          <div className="mx-auto flex h-full w-full max-w-4xl flex-col justify-center gap-4 py-3 sm:gap-5 sm:py-4 md:gap-3 lg:gap-5">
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
                (
                  { name, type, status, Icon, accent, summary, stack, live, code },
                  index,
                ) => (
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
                      <StatusPill status={status} className="order-2" />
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

                    <div className="order-7 mt-2 flex w-full flex-wrap items-center gap-1 sm:gap-1.5 md:order-none md:mt-2.5 lg:mt-3 lg:gap-1.5">
                      <ProjectLinks name={name} live={live} code={code} />
                      <button
                        type="button"
                        onClick={() => goToSlide(index + 1)}
                        aria-label={`Open ${name} details`}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-secondary/40 bg-secondary/10 px-1.5 py-1 text-[9px] font-semibold text-secondary transition hover:bg-secondary/20 lg:px-2 lg:text-[10px] xl:text-[11px]"
                      >
                        Details
                        <LuArrowRight
                          aria-hidden="true"
                          className="hidden h-2.5 w-2.5 sm:block"
                        />
                      </button>
                    </div>
                  </article>
                ),
              )}
            </div>

            {/* Footer strip */}
            <div className="hidden flex-wrap items-center justify-between gap-4 border-t border-base-content/10 pt-3 text-[11px] text-base-content/55 md:flex lg:pt-4 lg:text-xs">
              <span>
                <span className="font-medium text-primary">Open source:</span>{" "}
                every project&rsquo;s code is on GitHub.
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
        </section>

        {/* Slides 1-3: Project details */}
        {PROJECTS.map((project, index) => {
          const {
            name,
            type,
            status,
            Icon,
            accent,
            detail,
            highlights,
            stack,
            live,
            code,
            image,
          } = project;
          const current = index + 1;

          return (
            <section
              key={name}
              className="carousel-item h-full w-full"
              inert={slide !== current}
            >
              <div className="mx-auto flex h-full w-full max-w-4xl flex-col justify-center gap-3 py-3 sm:gap-4 sm:py-4 md:gap-3 lg:gap-5">
                {/* Top bar */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => goToSlide(0)}
                    className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-base-content/15 bg-base-100/50 px-2.5 py-1 text-[9px] font-medium text-base-content/75 backdrop-blur-sm transition hover:border-secondary/50 hover:text-secondary lg:text-[10px]"
                  >
                    <LuArrowLeft aria-hidden="true" className="h-3 w-3" />
                    <span className="sm:hidden">Back</span>
                    <span className="hidden sm:inline">All projects</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <span className="hidden whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.12em] text-base-content/45 sm:inline lg:text-[10px]">
                      {current} / {PROJECTS.length}
                    </span>
                    <StatusPill status={status} />
                  </div>
                </div>

                {/* Screenshot + detail copy */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 lg:gap-6">
                  {/* Screenshot frame: demo placeholder until image is set */}
                  <div className="w-full shrink-0 overflow-hidden rounded-2xl border border-base-content/10 bg-base-100/40 backdrop-blur-sm sm:w-[44%] lg:w-[52%] lg:rounded-[1.4rem]">
                    <div className="flex items-center gap-1.5 border-b border-base-content/10 bg-base-100/60 px-2.5 py-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-base-content/20" />
                      <span className="h-1.5 w-1.5 rounded-full bg-base-content/20" />
                      <span className="h-1.5 w-1.5 rounded-full bg-base-content/20" />
                      <span className="ml-1.5 min-w-0 truncate rounded-full bg-base-300/60 px-2 py-0.5 text-[8px] text-base-content/45">
                        {live
                          ? live.replace(/^https?:\/\//, "")
                          : "github.com/Tahanur21/Schedule_DB"}
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      {image ? (
                        <Image
                          src={image}
                          alt={`${name} screenshot`}
                          fill
                          sizes="(min-width: 768px) 45vw, 100vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-base-100/80 via-base-200/40 to-base-300/70 px-2 text-center">
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-xl border border-base-content/10 bg-base-100/60 lg:h-12 lg:w-12 lg:rounded-2xl ${accent}`}
                          >
                            <Icon
                              aria-hidden="true"
                              className="h-4 w-4 lg:h-6 lg:w-6"
                            />
                          </span>
                          <p className="text-[10px] font-semibold text-base-content/80 lg:text-sm">
                            {name}
                          </p>
                          <p className="text-[8px] font-medium uppercase tracking-[0.14em] text-base-content/40 lg:text-[9px]">
                            Demo preview · screenshot coming soon
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Detail text */}
                  <div className="min-w-0 flex-1">
                    <h2 className="abyss-heading-gradient text-base font-bold leading-tight sm:text-lg lg:text-2xl xl:text-[1.75rem]">
                      {name}
                    </h2>
                    <p
                      className={`mt-0.5 text-[9px] font-medium uppercase tracking-[0.1em] lg:text-[10px] ${accent}`}
                    >
                      {type}
                    </p>
                    <p className="mt-2 text-[10px] leading-relaxed text-base-content/70 sm:text-[11px] lg:text-[13px]">
                      {detail}
                    </p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-1.5 text-[9px] leading-snug text-base-content/65 sm:text-[10px] lg:text-xs"
                        >
                          <span
                            className={`mt-1 h-1 w-1 shrink-0 rounded-full bg-current ${accent}`}
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2.5 hidden flex-wrap gap-1 md:flex lg:mt-3 lg:gap-1.5">
                      {stack.map(({ label, Icon: StackIcon, color }) => (
                        <span
                          key={label}
                          className="inline-flex items-center gap-1 rounded-full border border-base-content/10 bg-base-100/50 px-1.5 py-0.5 text-[9px] font-medium text-base-content/75 lg:px-2 lg:text-[10px]"
                        >
                          <StackIcon
                            aria-hidden="true"
                            className="h-2.5 w-2.5 shrink-0"
                            style={{ color }}
                          />
                          {label}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 lg:mt-3 lg:gap-2">
                      <ProjectLinks name={name} live={live} code={code} />
                    </div>
                  </div>
                </div>

                {/* Carousel controls */}
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={() => goToSlide(current - 1)}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-base-content/15 bg-base-100/50 text-base-content/75 transition hover:border-primary/50 hover:text-primary lg:h-8 lg:w-8"
                  >
                    <LuChevronLeft aria-hidden="true" className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {[0, ...PROJECTS.map((_, i) => i + 1)].map((dot) => (
                      <button
                        key={dot}
                        type="button"
                        aria-label={
                          dot === 0
                            ? "Projects overview"
                            : `Open project ${dot}`
                        }
                        aria-current={slide === dot ? "true" : undefined}
                        onClick={() => goToSlide(dot)}
                        className={`h-1.5 cursor-pointer rounded-full transition-all ${
                          slide === dot
                            ? "w-4 bg-primary"
                            : "w-1.5 bg-base-content/25 hover:bg-base-content/50"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={() => goToSlide(current + 1)}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-base-content/15 bg-base-100/50 text-base-content/75 transition hover:border-primary/50 hover:text-primary lg:h-8 lg:w-8"
                  >
                    <LuChevronRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
