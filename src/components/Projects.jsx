
import { useState } from "react";

import {
  motion,
  AnimatePresence
} from "motion/react";

import {
  ArrowUpRight
} from "lucide-react";

import SectionHeading from "./SectionHeading";
import ProjectModal from "./ProjectModal";
import { projects } from "../data/content";

function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const categories = [
    "All",
    "Machine Learning",
    "Cybersecurity",
    "Networking"
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === filter
        );

  return (
    <section id="projects" className="section">

      <SectionHeading
        label="SELECTED WORK"
        title="Featured Projects."
      />

      {/* FILTER */}
      <div className="filter-row">
        {categories.map((category) => (
          <button
            key={category}
            className={
              filter === category
                ? "filter-button selected"
                : "filter-button"
            }
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* PROJECT GRID */}
      <div className="project-grid">

        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.id}
              className="project-card glass-card"

              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}

              transition={{ duration: 0.3 }}
            >

              {/* PROJECT THUMBNAIL */}
              <div className="project-art">

                {project.images?.length > 0 ? (
                  <img
                    src={project.images[0]}
                    alt={`${project.title} preview`}
                    className="project-thumbnail"
                  />
                ) : (
                  <div className="project-placeholder">
                    {project.category}
                  </div>
                )}

              </div>

              {/* PROJECT INFO */}
              <div className="project-body">

                <p className="project-category">
                  {project.category}
                </p>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                {/* TECH STACK */}
                <div className="project-tags">
                  {project.tech?.map((tech) => (
                    <span key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                {/* DETAILS BUTTON */}
                <button
                  className="project-link"
                  onClick={() => setSelected(project)}
                >
                  View Details
                  <ArrowUpRight size={17} />
                </button>

              </div>
            </motion.article>
          ))}
        </AnimatePresence>

      </div>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {selected && (
          <ProjectModal
            key={selected.id}
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>

    </section>
  );
}

export default Projects;
