import ChapterPager from "@/components/pager/ChapterPager";
import HeroChapter from "@/components/chapters/HeroChapter";
import AboutChapter from "@/components/chapters/AboutChapter";
import SkillsChapter from "@/components/chapters/SkillsChapter";
import WorkChapter from "@/components/chapters/WorkChapter";
import InsightsChapter from "@/components/chapters/InsightsChapter";
import CreativeChapter from "@/components/chapters/CreativeChapter";
import ContactChapter from "@/components/chapters/ContactChapter";

const chapters = [
  { id: "hero", label: "Intro", index: "00", content: <HeroChapter /> },
  { id: "about", label: "About", index: "01", content: <AboutChapter /> },
  { id: "skills", label: "Skills", index: "02", content: <SkillsChapter /> },
  { id: "work", label: "Work", index: "03", content: <WorkChapter /> },
  { id: "insights", label: "Insights", index: "04", content: <InsightsChapter /> },
  { id: "creative", label: "Creative", index: "05", content: <CreativeChapter /> },
  { id: "contact", label: "Contact", index: "06", content: <ContactChapter /> },
];

export default function Home() {
  return <ChapterPager chapters={chapters} />;
}
