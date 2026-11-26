
import { motion } from "motion/react";
import {
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Code2,
  MapPin,
} from "lucide-react";

import { profile } from "../data/portfolioData";

const cards = [
  {
    icon: Briefcase,
    title: "Professional Experience",
    description: "Webmobril Technologies",
    detail: "Feb 2026 - Present",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Master of Computer Applications",
    detail: "Raj Kumar Goel Institute of Technology",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity Internship",
    description: "Elevate Labs",
    detail: "Jun 2025 - Jul 2025",
  },
  {
    icon: Code2,
    title: "Development Focus",
    description: "Frontend & Full Stack Development",
    detail: "Modern Web Applications",
  },
];

export default function About() {
  return (
    <section id="about" className="portfolio-section">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">
          01 / DISCOVER MY STORY
        </span>

        <h2>
          Beyond the <span className="gradient-text">Code.</span>
        </h2>

        <p>Developer. Learner. Problem Solver.</p>
      </motion.div>

      <div className="about-layout">
        <motion.div
          className="about-introduction futuristic-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="about-avatar">
            <Code2 size={55} />
          </div>

          <h3>{profile.name}</h3>

          <span className="about-role">{profile.role}</span>

          <p>{profile.description}</p>

          <div className="about-location">
            <MapPin size={18} />
            {profile.location}
          </div>
        </motion.div>

        <div className="about-cards">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.title}
                className="futuristic-card info-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div className="section-icon">
                  <Icon size={25} />
                </div>

                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span>{card.detail}</span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
