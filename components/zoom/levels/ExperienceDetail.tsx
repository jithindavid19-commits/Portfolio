import { experience, statBand } from "@/lib/data";
import DetailShell from "../DetailShell";

const ICON = (
  <path d="M4 7.5h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-11Zm3 0V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.5M4 12h16" />
);

export default function ExperienceDetail() {
  return (
    <DetailShell id="experience" index="02" label="Experience" icon={ICON} maxWidth="max-w-5xl">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {statBand.map((stat) => (
          <div key={stat.label} className="panel rounded-2xl px-4 py-6 text-center">
            <p className="font-display text-2xl text-paper md:text-3xl">{stat.value}</p>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper-dim">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-10">
        {experience.map((job) => (
          <div key={job.company} className="panel rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-2xl tracking-tight text-paper md:text-3xl">{job.role}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-accent">{job.company}</p>
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-paper-dim">{job.period}</p>
            </div>
            <ul className="mt-5 space-y-2.5">
              {job.bullets.map((b, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-paper-dim">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </DetailShell>
  );
}
