import { contact, profile } from "@/lib/data";
import MagneticButton from "@/components/ui/MagneticButton";
import DetailShell from "../DetailShell";

const ICON = (
  <path d="M4 5.5h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm0 0 8 7 8-7" />
);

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

export default function ConnectDetail() {
  return (
    <DetailShell id="connect" index="06" label="Let's Connect" icon={ICON}>
      <h3 className="max-w-2xl font-display text-3xl leading-[1.15] tracking-tight text-paper md:text-5xl">
        {contact.headline}
      </h3>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-paper-dim">{contact.sub}</p>

      <div className="mt-10">
        <MagneticButton
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 font-display text-2xl text-paper transition-colors hover:text-accent sm:text-4xl"
          strength={0.25}
        >
          {profile.email}
          <span aria-hidden className="inline-block -rotate-45 text-xl transition-transform group-hover:rotate-0 sm:text-3xl">
            →
          </span>
        </MagneticButton>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="panel group flex flex-col gap-1 rounded-2xl px-6 py-4 transition-colors hover:border-accent"
            data-cursor="magnetic"
          >
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors group-hover:text-accent">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {link.icon}
              </svg>
              {link.label}
            </span>
            <span className="text-xs text-paper-dim">{link.sub}</span>
          </a>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-ink-line pt-8 font-mono text-xs uppercase tracking-[0.14em] text-paper-dim">
        <span>{profile.phone}</span>
        <span className="hidden text-ink-line sm:inline">/</span>
        <span>{profile.location}</span>
      </div>
    </DetailShell>
  );
}
