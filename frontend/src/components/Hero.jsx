
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Download,
  GitBranch,
  Code2,
  Database,
  Terminal,
  Cpu,
} from "lucide-react";
import Scene3D from "./Scene3D";

const roles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "React Developer",
  "AI Application Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let delay = deleting ? 45 : 90;

    if (!deleting && text === currentRole) {
      delay = 1600;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === currentRole) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText(
          currentRole.substring(
            0,
            text.length + (deleting ? -1 : 1)
          )
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <section id="home" className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9 }}
      >
        <div className="availability">
          <span className="status-dot" />
          Open to opportunities
        </div>

        <p className="hero-intro">HELLO, WORLD! I'M</p>

        <h1>
          Tanishk
          <br />
          <span className="gradient-text">Thakur.</span>
        </h1>

        <div className="typing-text">
          <Terminal size={23} />
          <span>{text}</span>
          <span className="typing-cursor">|</span>
        </div>

        <p className="hero-description">
          I build scalable web applications, intelligent digital
          experiences, and modern full-stack solutions that turn
          complex ideas into reality.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work <ArrowRight size={19} />
          </a>

          <a href="/resume.pdf" download className="secondary-btn">
            <Download size={18} /> Resume
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/thakurtaniishk-sudo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <GitBranch size={22} />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
      >
        <Scene3D />

        <motion.div
          className="floating-card card-react"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Code2 size={23} color="#22d3ee" />
          React.js
        </motion.div>

        <motion.div
          className="floating-card card-node"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <Terminal size={23} color="#4ade80" />
          Node.js
        </motion.div>

        <motion.div
          className="floating-card card-mongo"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4.5, repeat: Infinity }}
        >
          <Database size={23} color="#34d399" />
          MongoDB
        </motion.div>

        <motion.div
          className="floating-card card-ai"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          <Cpu size={23} color="#c084fc" />
          AI Integration
        </motion.div>
      </motion.div>
    </section>
  );
}
