import { education, certifications } from "@/lib/data";
import DetailShell from "../DetailShell";

const ICON = (
  <path d="M2 8.5 12 4l10 4.5-10 4.5L2 8.5Zm5 2.5v5.5c0 1.5 2.5 3 5 3s5-1.5 5-3V11M20 9v7" />
);

export default function EducationDetail() {
  return (
    <DetailShell id="education" index="05" label="Education" icon={ICON}>
      <div className="space-y-6">
        {education.map((e) => (
          <div key={e.degree} className="panel rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl tracking-tight text-paper md:text-3xl">{e.degree}</h3>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-paper-dim">{e.period}</p>
            </div>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">{e.institution}</p>
            {e.detail && <p className="mt-4 text-sm leading-relaxed text-paper-dim">{e.detail}</p>}
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-ink-line pt-8">
        <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-dim">Certifications</h3>
        <ul className="space-y-2.5">
          {certifications.map((c) => (
            <li key={c} className="flex gap-3 text-sm leading-relaxed text-paper-dim">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </DetailShell>
  );
}
