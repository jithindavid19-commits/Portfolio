"use client";

import { contact, profile } from "@/lib/data";
import MagneticButton from "@/components/ui/MagneticButton";
import ChapterHeader from "@/components/ui/ChapterHeader";
import { usePager } from "@/components/pager/PagerContext";

const LINKS = [
  {
    label: "LinkedIn",
    href: profile.linkedin.url,
    sub: profile.linkedin.label,
    icon: <path d="M4.5 8.5h3V19h-3V8.5ZM6 3.5A1.75 1.75 0 1 1 6 7a1.75 1.75 0 0 1 0-3.5ZM10.5 8.5h3v1.4c.6-.9 1.6-1.6 3-1.6 2.3 0 3.5 1.5 3.5 4.2V19h-3v-5.6c0-1.2-.5-2-1.6-2s-1.9.8-1.9 2V19h-3V8.5Z" />,
  },
  {
    label: "Instagram",
    href: profile.instagram.url,
    sub: profile.instagram.handle,
    icon: <path d="M7 3.5h10a3.5 3.5 0 0 1 3.5 3.5v10a3.5 3.5 0 0 1-3.5 3.5H7a3.5 3.5 0 0 1-3.5-3.5V7A3.5 3.5 0 0 1 7 3.5Zm5 4.75a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Zm5-0.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />,
  },
] as const;

export default function ContactChapter() {
  const { jump } = usePager();
  const year = new Date().getFullYear();

  return (
    <div className="relative flex h-full w-full flex-col bg-ink">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[55vmax] w-[55vmax] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-[0.16] blur-[120px]"
        style={{ backgroundImage: "var(--gradient-holo)" }}
        aria-hidden
      />

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-16 md:px-10">
        <ChapterHeader index="06" eyebrow={contact.eyebrow} />

        <h2 className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-paper sm:text-6xl md:text-7xl">
          {contact.headline}
        </h2>

        <p className="mt-6 max-w-lg text-base leading-relaxed text-paper-dim md:text-lg">
          {contact.sub}
        </p>

        <div className="mt-12">
          <MagneticButton
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-wrap items-center gap-3 pb-2 font-display text-xl text-paper transition-colors hover:text-accent sm:gap-4 sm:text-3xl md:text-5xl"
            strength={0.25}
          >
            <span className="break-all">{profile.email}</span>
            <span
              aria-hidden
              className="inline-block -rotate-45 text-xl transition-transform group-hover:rotate-0 sm:text-2xl md:text-4xl"
            >
              →
            </span>
          </MagneticButton>
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex flex-col gap-1 rounded-2xl px-6 py-4 transition-colors hover:border-accent"
              data-cursor="magnetic"
            >
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors group-hover:text-accent">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {link.icon}
                </svg>
                {link.label}
              </span>
              <span className="text-xs text-paper-dim">{link.sub}</span>
            </a>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-ink-line pt-8 font-mono text-xs uppercase tracking-[0.14em] text-paper-dim">
          <span>{profile.phone}</span>
          <span className="hidden text-ink-line sm:inline">/</span>
          <span>{profile.location}</span>
        </div>
      </div>

      <div className="relative border-t border-ink-line px-6 py-6 md:px-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-dim md:flex-row">
          <p>
            &copy; {year} {profile.name}
          </p>
          <button
            type="button"
            onClick={() => jump(0)}
            className="group flex items-center gap-2 text-paper-dim transition-colors hover:text-accent"
            data-cursor="magnetic"
            aria-label="Back to start"
          >
            Back to start
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-ink-line transition-colors group-hover:border-accent">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 19V5M5 12l7-7 7 7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
          <p>Designed &amp; built for the next role.</p>
        </div>
      </div>
    </div>
  );
}
