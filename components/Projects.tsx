"use client";

import React, { useState } from "react";
import { projectsData, siteSections } from "@/lib/data";
import Project from "./Project";
import ProjectModal from "./ProjectModal";
import SectionHead from "./section-heading";
import { useSectionInView } from "@/lib/hooks";

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.15);
  const [selectedProject, setSelectedProject] = useState<
    (typeof projectsData)[number] | null
  >(null);
  const { kicker, heading, intro } = siteSections.projects;

  return (
    <>
      <section ref={ref} id="projects" className="section">
        <SectionHead index={3} kicker={kicker} heading={heading} intro={intro} />

        <div className="flex flex-col">
          {projectsData.map((project, index) => (
            <Project
              key={project.title}
              index={index}
              onOpen={() => setSelectedProject(project)}
              {...project}
            />
          ))}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
