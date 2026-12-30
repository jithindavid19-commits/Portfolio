import { about } from "@/lib/data";
import DetailShell from "../DetailShell";

const ICON = (
  <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2.5c-4.4 0-8 2.2-8 5v1.5h16V19.5c0-2.8-3.6-5-8-5Z" />
);

export default function AboutDetail() {
  return (
    <DetailShell id="about" index="01" label="About Me" icon={ICON}>
      <p className="font-display text-2xl leading-[1.35] tracking-tight text-paper md:text-3xl">
        {about.summary}
      </p>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {about.paragraphs.map((p, i) => (
          <p key={i} className="panel rounded-2xl p-6 text-[15px] leading-relaxed text-paper-dim md:text-base">
            {p}
          </p>
        ))}
      </div>
    </DetailShell>
  );
}
