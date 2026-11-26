
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bot,
  MapPin,
  ShoppingBag,
  ArrowUpRight,
  X,
  CheckCircle,
  Briefcase,
} from "lucide-react";

import {
  projects,
  clientProjects,
} from "../data/portfolioData";

const icons = {
  bot: Bot,
  map: MapPin,
  shopping: ShoppingBag,
};

const filters = [
  "All",
  "Artificial Intelligence",
  "Full Stack Development",
  "Frontend Development",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  useEffect(() => {
    if (!selectedProject) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="portfolio-section">
      <div className="section-heading">
        <span className="section-label">
          03 / SELECTED WORK
        </span>

        <h2>
          Featured <span className="gradient-text">Projects.</span>
        </h2>

        <p>
          Turning ideas into functional digital solutions.
        </p>
      </div>

      <div className="project-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${
              activeFilter === filter ? "selected" : ""
            }`}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const Icon = icons[project.icon];

            return (
              <motion.article
                layout
                key={project.id}
                className="futuristic-card project-card"
                style={{ "--card-accent": project.color }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8 }}
              >
                <div className="project-visual">
                  <div className="project-orbit orbit-one" />
                  <div className="project-orbit orbit-two" />

                  <Icon size={65} strokeWidth={1.3} />

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <div className="project-content">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="technology-list">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    className="project-view-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Project Details
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <div className="client-projects futuristic-card">
        <div className="section-icon">
          <Briefcase size={25} />
        </div>

        <h3>Professional Client Projects</h3>

        <p>
          Live client projects I have contributed to at
          Webmobril Technologies.
        </p>

        <div className="client-project-list">
          {clientProjects.map((project) => (
            <div key={project} className="client-project-item">
              <CheckCircle size={18} />
              {project}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                aria-label="Close project details"
                autoFocus
                onClick={() => setSelectedProject(null)}
              >
                <X size={23} />
              </button>

              <span className="section-label">
                {selectedProject.category}
              </span>

              <h2 id="project-modal-title">
                {selectedProject.title}
              </h2>

              <p>{selectedProject.subtitle}</p>
              <p>{selectedProject.description}</p>

              <h3>Key Features</h3>

              <div className="project-features">
                {selectedProject.features.map((feature) => (
                  <div key={feature}>
                    <CheckCircle size={18} />
                    {feature}
                  </div>
                ))}
              </div>

              <h3>Technology Stack</h3>

              <div className="technology-list">
                {selectedProject.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
