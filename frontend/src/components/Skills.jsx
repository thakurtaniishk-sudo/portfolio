
import { motion } from "motion/react";
import {
  Monitor,
  Server,
  Brain,
  ShieldCheck,
} from "lucide-react";

import { skills } from "../data/portfolioData";

const icons = {
  frontend: Monitor,
  backend: Server,
  ai: Brain,
  security: ShieldCheck,
};

export default function Skills() {
  return (
    <section id="skills" className="portfolio-section">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">
          02 / MY TECH ARSENAL
        </span>

        <h2>
          Technical <span className="gradient-text">Expertise.</span>
        </h2>

        <p>
          Technologies and tools I use to build modern digital
          experiences.
        </p>
      </motion.div>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = icons[skill.icon];

          return (
            <motion.article
              key={skill.category}
              className="futuristic-card skill-card"
              style={{ "--card-accent": skill.color }}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -8 }}
            >
              <div className="skill-icon">
                <Icon size={30} />
              </div>

              <h3>{skill.category}</h3>

              <div className="technology-list">
                {skill.technologies.map((technology) => (
                  <span key={technology} className="tech-tag">
                    {technology}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
