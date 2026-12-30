"use client";

import { motion } from "framer-motion";
import { caseStudies, instagramInsights, photography } from "@/lib/data";
import Frame from "@/components/ui/Frame";
import DetailShell from "../DetailShell";
import { useZoomNavigator, type LevelId } from "../ZoomNavigator";

const ICON = (
  <path d="M3.5 7.5 12 3l8.5 4.5L12 12 3.5 7.5Zm0 0V16L12 20.5M20.5 7.5V16L12 20.5M12 12v8.5" />
);

const CARDS: { slug: LevelId; title: string; sub: string; image: string }[] = [
  {
    slug: "project-eleve",
    title: caseStudies[0].title,
    sub: caseStudies[0].tagline,
    image: "/assets/campaigns/eleve-assignment.pdf",
  },
  {
    slug: "project-magnifly",
    title: caseStudies[1].title,
    sub: caseStudies[1].tagline,
    image: "/assets/campaigns/magnifly-assignment.pdf",
  },
  {
    slug: "project-instagram",
    title: instagramInsights.title,
    sub: instagramInsights.description,
    image: instagramInsights.reelGrid.path,
  },
  {
    slug: "project-creative",
    title: "Creative Work",
    sub: photography.description,
    image: photography.categories[0].path,
  },
];

export default function ProjectsDetail() {
  const { push } = useZoomNavigator();

  return (
    <DetailShell id="projects" index="03" label="Projects" icon={ICON} maxWidth="max-w-6xl">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {CARDS.map((card) => (
          <motion.button
            key={card.slug}
            type="button"
            layoutId={`project-card-${card.slug}`}
            onClick={() => push(card.slug)}
            whileHover={{ y: -4 }}
            className="panel group overflow-hidden rounded-2xl text-left"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              {card.image.endsWith(".pdf") ? (
                <div className="flex h-full w-full items-center justify-center bg-ink-raised">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-accent">
                    <path
                      d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm7 0v4h4"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                  </svg>
                </div>
              ) : (
                <Frame
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl tracking-tight text-paper md:text-2xl">{card.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-paper-dim">{card.sub}</p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                Click to zoom in →
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </DetailShell>
  );
}
