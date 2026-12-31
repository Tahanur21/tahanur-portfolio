"use client";

import {
  LuCalendarDays,
  LuGraduationCap,
  LuIdCard,
  LuMapPin,
  LuSchool,
} from "react-icons/lu";

// Degree facts: short values show below lg, full values from lg up.
const DEGREE_FACTS = [
  {
    label: "Timeline",
    value: "2023 – 2028 (expected)",
    short: "2023–2028",
    Icon: LuCalendarDays,
    accent: "text-primary",
  },
  {
    label: "Session",
    value: "2022–2023",
    short: "2022–2023",
    Icon: LuSchool,
    accent: "text-secondary",
  },
  {
    label: "Student ID",
    value: "CS 2304081",
    short: "CS 2304081",
    Icon: LuIdCard,
    accent: "text-info",
  },
  {
    label: "Campus",
    value: "Savar, Dhaka, Bangladesh",
    short: "Savar, Dhaka",
    Icon: LuMapPin,
    accent: "text-secondary",
  },
];

export default function EducationSlide({ direction }) {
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
          Education
        </p>

        <h1 className="abyss-heading-gradient mt-3 text-[1.55rem] font-bold leading-[1.08] tracking-tight sm:mt-4 sm:text-[2rem] md:text-[1.9rem] lg:text-[2.4rem] xl:text-[3rem]">
          The classroom behind the code.
        </h1>
      </div>

      {/* Degree card */}
      <section className="rounded-2xl border border-base-content/10 bg-base-100/40 p-2.5 backdrop-blur-sm sm:p-3 lg:rounded-[1.4rem] lg:p-4 xl:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-content/10 bg-base-100/60 text-primary md:h-6 md:w-6 lg:h-9 lg:w-9 lg:rounded-xl">
            <LuGraduationCap
              aria-hidden="true"
              className="h-3.5 w-3.5 md:h-3 md:w-3 lg:h-4 lg:w-4"
            />
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.08em] text-primary lg:text-[9px]">
            <span className="h-1 w-1 rounded-full bg-current" />
            In progress
          </span>
        </div>

        <h2 className="mt-2 text-sm font-semibold leading-tight text-base-content lg:mt-2.5 lg:text-base xl:text-lg">
          B.Sc. in Computer Science &amp; Engineering
        </h2>
        <p className="mt-0.5 text-[10px] font-medium leading-snug text-base-content/60 lg:text-xs">
          National Institute of Textile Engineering and Research (NITER)
        </p>

        <div className="mt-2.5 grid grid-cols-2 gap-1.5 lg:mt-3.5 lg:grid-cols-4 lg:gap-2">
          {DEGREE_FACTS.map(({ label, value, short, Icon, accent }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 rounded-xl border border-base-content/10 bg-base-100/50 px-2 py-1.5 lg:gap-2 lg:px-2.5 lg:py-2"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-base-content/10 bg-base-100/60 lg:h-7 lg:w-7 lg:rounded-lg ${accent}`}
              >
                <Icon
                  aria-hidden="true"
                  className="h-2.5 w-2.5 lg:h-3.5 lg:w-3.5"
                />
              </span>
              <div className="min-w-0">
                <p className="text-[8px] font-medium uppercase tracking-[0.12em] text-base-content/45 lg:text-[9px]">
                  {label}
                </p>
                <p className="text-[9px] font-medium leading-snug text-base-content/85 lg:text-[11px] xl:text-xs">
                  <span className="lg:hidden">{short ?? value}</span>
                  <span className="hidden lg:inline">{value}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer strip */}
      <div className="hidden flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-base-content/10 pt-3 text-[10px] text-base-content/55 md:flex md:text-[11px] lg:pt-4 lg:text-xs">
        <span>
          <span className="font-medium text-primary">
            Beyond the syllabus:
          </span>{" "}
          full-stack MERN — building real projects as I learn.
        </span>
        <span className="hidden lg:inline">
          <span className="font-medium text-secondary">
            Expected graduation:
          </span>{" "}
          2028
        </span>
      </div>
    </div>
  );
}
