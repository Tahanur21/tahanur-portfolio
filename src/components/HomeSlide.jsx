"use client";

import Image from "next/image";
import {
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

const STACK_TAGS = [
  { label: "React", Icon: SiReact, color: "#61DAFB" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
  { label: "Node.js", Icon: SiNodedotjs, color: "#7CC24D" },
  { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
];

export default function HomeSlide({ direction, onNavigate }) {
  // Shared pill styling for the availability badge.
  const badgeClass =
    "items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-primary backdrop-blur-sm sm:text-[11px]";

  return (
    <div
      className={`mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-2 py-2 sm:gap-5 sm:py-4 ${
        direction === "next" ? "section-enter-next" : "section-enter-prev"
      }`}
    >
      {/* Mobile: portrait on top, text below; from md up: text left, portrait right */}
      <div className="flex w-full flex-1 flex-col-reverse items-center justify-center gap-3 sm:gap-4 md:flex-none md:flex-row">
        {/* Text block */}
        <div className="min-w-0 flex-1 max-w-xl">
          {/* Badge lives in the text block from md up; on small screens it moves above the portrait */}
          <p className={`hidden ${badgeClass} md:inline-flex`}>
            <span className="abyss-dot h-1.5 w-1.5 rounded-full" />
            Open to junior roles &amp; freelance
          </p>

          <h1 className="abyss-heading-gradient mt-2 text-[2.2rem] font-bold leading-[1.06] tracking-tight sm:mt-4 sm:text-[2.65rem] md:text-[2.5rem] lg:text-[4rem] xl:text-[4.5rem]">
            <span className="block text-base font-medium tracking-normal text-base-content/60 sm:text-lg lg:text-xl">
              Hi, I&apos;m
            </span>
            Tahanur Islam
          </h1>

          <p className="mt-2 text-base font-semibold text-secondary sm:mt-4 sm:text-lg lg:text-xl xl:text-2xl">
            Frontend Developer
            <span className="block text-sm font-normal text-base-content/65 sm:text-[15px] lg:text-base">
              React &amp; Tailwind · responsive interfaces
            </span>
          </p>

          <p className="mt-3 hidden max-w-xl text-sm leading-relaxed text-base-content/70 sm:block sm:text-[15px] lg:text-base">
            I build clean, responsive interfaces with React and Tailwind CSS,
            and I&apos;m expanding into full-stack development with Node.js and
            MongoDB.
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-medium text-base-content/80 sm:mt-4 sm:text-[11px] lg:text-xs">
            {STACK_TAGS.map(({ label, Icon, color }) => (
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

          <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-6">
            <button
              type="button"
              onClick={() => onNavigate(3)}
              className="abyss-btn-primary group inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition sm:text-[15px] lg:text-base"
            >
              View Projects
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
              className="abyss-btn-secondary cursor-pointer rounded-full px-4 py-3 text-sm font-semibold transition sm:text-[15px] lg:px-5 lg:text-base"
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* Portrait: stacked above the text on small devices, beside it from md up */}
        <div className="relative block aspect-[4/5] w-36 shrink-0 sm:w-48 md:w-36 lg:w-60 xl:w-72">
          <div className="abyss-photo-ring absolute -inset-2.5 rounded-[2rem]" />
          <div className="relative h-full w-full overflow-hidden rounded-[1.65rem] border border-base-100/70 bg-base-200 shadow-inner">
            <Image
              src="/profile.jpg"
              alt="Tahanur Islam"
              fill
              sizes="(min-width: 1280px) 288px, (min-width: 1024px) 240px, (min-width: 768px) 144px, (min-width: 640px) 192px, 144px"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Mobile only: centered badge sits above the portrait with some space below it */}
        <p
          className={`inline-flex ${badgeClass} mb-1.5 self-center sm:mb-2 md:hidden`}
        >
          <span className="abyss-dot h-1.5 w-1.5 rounded-full" />
          Open to junior roles &amp; freelance
        </p>
      </div>

      {/* Credibility strip */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-base-content/10 pt-2 text-[11px] text-base-content/55 sm:pt-4 sm:text-xs lg:text-sm">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span>B.Sc. CSE student · NITER</span>
          <span className="hidden h-1 w-1 rounded-full bg-base-content/30 sm:inline-block" />
          <span>Dhaka, Bangladesh</span>
        </div>
        <div className="flex items-center gap-3.5">
          <a
            href="https://github.com/Tahanur21"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-base-content/80 transition hover:text-primary"
          >
            GitHub ↗
          </a>
          <a
            href="mailto:tahanurislam.dev@gmail.com"
            className="font-medium text-base-content/80 transition hover:text-primary"
          >
            Email
          </a>
        </div>
      </div>
    </div>
  );
}
