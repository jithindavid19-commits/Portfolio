"use client";

import { AnimatePresence, LayoutGroup } from "framer-motion";
import { ZoomNavigatorProvider, useZoomNavigator } from "./ZoomNavigator";
import Breadcrumb from "./Breadcrumb";
import OverviewCanvas from "./OverviewCanvas";
import AboutDetail from "./levels/AboutDetail";
import ExperienceDetail from "./levels/ExperienceDetail";
import ProjectsDetail from "./levels/ProjectsDetail";
import SkillsDetail from "./levels/SkillsDetail";
import EducationDetail from "./levels/EducationDetail";
import ConnectDetail from "./levels/ConnectDetail";
import CaseStudyDetail from "./levels/CaseStudyDetail";
import InstagramDetail from "./levels/InstagramDetail";
import CreativeDetail from "./levels/CreativeDetail";

function Stage() {
  const { current } = useZoomNavigator();

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      {current === "overview" && <OverviewCanvas key="overview" />}
      {current === "about" && <AboutDetail key="about" />}
      {current === "experience" && <ExperienceDetail key="experience" />}
      {current === "projects" && <ProjectsDetail key="projects" />}
      {current === "skills" && <SkillsDetail key="skills" />}
      {current === "education" && <EducationDetail key="education" />}
      {current === "connect" && <ConnectDetail key="connect" />}
      {current === "project-eleve" && <CaseStudyDetail key="project-eleve" slug="eleve" />}
      {current === "project-magnifly" && <CaseStudyDetail key="project-magnifly" slug="magnifly" />}
      {current === "project-instagram" && <InstagramDetail key="project-instagram" />}
      {current === "project-creative" && <CreativeDetail key="project-creative" />}
    </AnimatePresence>
  );
}

export default function ZoomPortfolio() {
  return (
    <ZoomNavigatorProvider>
      <LayoutGroup>
        <Stage />
        <Breadcrumb />
      </LayoutGroup>
    </ZoomNavigatorProvider>
  );
}
