"use client";

import { useEffect, useRef, useState } from "react";
import {
  LuArrowUpRight,
  LuCheck,
  LuCopy,
  LuMail,
  LuMapPin,
} from "react-icons/lu";
import { SiGithub } from "react-icons/si";

const EMAIL = "tahanurislam.dev@gmail.com";
const GITHUB = "https://github.com/Tahanur21";

export default function ContactSlide({ direction }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Copy the email address and briefly show a "Copied" label on the button.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be blocked; the mailto button still works.
    }
  };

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
          Contact
        </p>

        <h1 className="abyss-heading-gradient mt-3 text-[1.55rem] font-bold leading-[1.08] tracking-tight sm:mt-4 sm:text-[2rem] md:text-[1.9rem] lg:text-[2.4rem] xl:text-[3rem]">
          Let&apos;s build something clean together.
        </h1>
      </div>

      {/* Email card */}
      <section className="rounded-2xl border border-base-content/10 bg-base-100/40 p-2.5 backdrop-blur-sm sm:p-3 lg:flex lg:items-center lg:justify-between lg:gap-4 lg:rounded-[1.4rem] lg:p-4 xl:p-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 lg:gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-content/10 bg-base-100/60 text-primary md:h-6 md:w-6 lg:h-9 lg:w-9 lg:rounded-xl">
              <LuMail
                aria-hidden="true"
                className="h-3.5 w-3.5 md:h-3 md:w-3 lg:h-4 lg:w-4"
              />
            </span>
            <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-base-content/45 lg:text-[10px]">
              Email
            </p>
          </div>
          <p className="mt-1 break-all text-[10px] font-semibold leading-tight text-base-content sm:mt-1.5 sm:text-lg lg:text-xl xl:text-2xl">
            {EMAIL}
          </p>
          <p className="mt-1.5 hidden text-[10px] leading-relaxed text-base-content/60 sm:block lg:mt-2 lg:text-xs">
            The fastest way to reach me for junior frontend roles or freelance
            projects.
          </p>
        </div>

        <div className="mt-2.5 flex shrink-0 flex-col items-stretch gap-1.5 sm:flex-row sm:items-center sm:gap-2 lg:mt-0">
          <a
            href={`mailto:${EMAIL}`}
            className="abyss-btn-primary inline-flex items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-[9px] font-semibold transition sm:px-3 sm:py-2 sm:text-[11px] lg:px-4 lg:py-2.5 lg:text-sm"
          >
            <LuMail aria-hidden="true" className="h-3 w-3 lg:h-4 lg:w-4" />
            Send email
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-live="polite"
            className="abyss-btn-secondary inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-[9px] font-semibold transition sm:px-3 sm:py-2 sm:text-[11px] lg:px-4 lg:py-2.5 lg:text-sm"
          >
            {copied ? (
              <LuCheck aria-hidden="true" className="h-3 w-3 lg:h-4 lg:w-4" />
            ) : (
              <LuCopy aria-hidden="true" className="h-3 w-3 lg:h-4 lg:w-4" />
            )}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
      </section>

      {/* GitHub + location */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-2 lg:gap-3">
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 rounded-2xl border border-base-content/10 bg-base-100/40 p-2.5 backdrop-blur-sm transition hover:border-primary/40 hover:bg-base-100/60 sm:p-3 lg:rounded-[1.4rem] lg:p-4"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-content/10 bg-base-100/60 text-base-content/85 md:h-6 md:w-6 lg:h-9 lg:w-9 lg:rounded-xl">
            <SiGithub
              aria-hidden="true"
              className="h-3.5 w-3.5 md:h-3 md:w-3 lg:h-4 lg:w-4"
            />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-base-content/45 lg:text-[10px]">
              GitHub
            </p>
            <p className="text-[11px] font-semibold leading-tight text-base-content/85 transition group-hover:text-primary sm:text-xs lg:text-sm">
              github.com/Tahanur21
            </p>
          </div>
          <LuArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-base-content/40 transition group-hover:text-primary lg:h-4 lg:w-4"
          />
        </a>

        <div className="flex items-center gap-2 rounded-2xl border border-base-content/10 bg-base-100/40 p-2.5 backdrop-blur-sm sm:p-3 lg:rounded-[1.4rem] lg:p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-content/10 bg-base-100/60 text-secondary md:h-6 md:w-6 lg:h-9 lg:w-9 lg:rounded-xl">
            <LuMapPin
              aria-hidden="true"
              className="h-3.5 w-3.5 md:h-3 md:w-3 lg:h-4 lg:w-4"
            />
          </span>
          <div className="min-w-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.12em] text-base-content/45 lg:text-[10px]">
              Based in
            </p>
            <p className="text-[11px] font-semibold leading-tight text-base-content/85 sm:text-xs lg:text-sm">
              <span className="lg:hidden">Nabinagar, Savar</span>
              <span className="hidden lg:inline">
                Nabinagar, Savar, Dhaka, Bangladesh
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer strip */}
      <div className="hidden flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-base-content/10 pt-3 text-[10px] text-base-content/55 sm:flex sm:pt-2.5 sm:text-[11px] md:pt-3 lg:pt-4 lg:text-xs">
        <span>
          <span className="font-medium text-primary">Open to:</span> junior
          frontend roles &amp; freelance projects.
        </span>
        <span className="hidden lg:inline">
          <span className="font-medium text-secondary">Code &amp; projects:</span>{" "}
          always on GitHub.
        </span>
      </div>
    </div>
  );
}
