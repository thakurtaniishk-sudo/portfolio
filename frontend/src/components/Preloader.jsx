
import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setLoading(false);
      return;
    }

    const start = performance.now();
    let frame;
    let timeout;

    const duration = 2200;

    function updateProgress(now) {
      const value = Math.min(
        100,
        Math.floor(((now - start) / duration) * 100)
      );

      setProgress(value);

      if (value < 100) {
        frame = requestAnimationFrame(updateProgress);
      } else {
        timeout = setTimeout(() => {
          setLoading(false);
        }, 300);
      }
    }

    frame = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="preloader"
          exit={{
            y: "-100%",
            opacity: 0,
          }}
          transition={{
            duration: 0.8,
            ease: [0.76, 0, 0.24, 1],
          }}
          role="status"
          aria-label="Portfolio introduction"
        >
          <div className="loader-grid" />
          <div className="loader-glow" />

          <div className="loader-content">
            <div className="loader-logo-wrapper">
              <div className="loader-ring ring-one" />
              <div className="loader-ring ring-two" />

              <motion.div
                className="loader-logo"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                TT
              </motion.div>
            </div>

            <motion.p
              className="loader-title"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              INITIALIZING PORTFOLIO
            </motion.p>

            <div className="loader-progress">
              <div
                className="loader-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="loader-bottom">
              <span>SYSTEM INITIALIZING</span>
              <span>{progress}%</span>
            </div>

            <div className="loader-brand">
              TANISHK THAKUR / DEVELOPER
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
