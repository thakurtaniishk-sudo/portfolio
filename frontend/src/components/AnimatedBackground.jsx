
import { useEffect, useRef } from "react";
import "../styles/background.css";

export default function AnimatedBackground() {
  const canvasRef = useRef(null);
  const backgroundRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const background = backgroundRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrame;

    let scrollProgress = 0;
    let smoothScroll = 0;

    let mouseX = 0;
    let mouseY = 0;

    let smoothMouseX = 0;
    let smoothMouseY = 0;

    let particles = [];

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function createParticles() {
      const count = width < 768 ? 70 : 220;

      particles = Array.from(
        { length: count },
        () => ({
          angle: Math.random() * Math.PI * 2,
          radius: Math.random(),
          depth: Math.random(),
          size: Math.random() * 1.8 + 0.4,
          speed: Math.random() * 0.12 + 0.03,
          opacity: Math.random() * 0.7 + 0.2,
        })
      );
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
      handleScroll();
    }

    function handleScroll() {
      const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

      scrollProgress =
        maxScroll > 0
          ? Math.min(
              1,
              Math.max(0, window.scrollY / maxScroll)
            )
          : 0;
    }

    function handleMouseMove(event) {
      mouseX = event.clientX / width - 0.5;
      mouseY = event.clientY / height - 0.5;
    }

    function drawParticles(time, hue) {
      const centerX =
        width / 2 + smoothMouseX * 80;

      const centerY =
        height / 2 + smoothMouseY * 80;

      particles.forEach((particle) => {
        const angle =
          particle.angle +
          time * particle.speed +
          smoothScroll * Math.PI * 3;

        const depth =
          (particle.depth +
            time * 0.04 +
            smoothScroll * 1.8) %
          1;

        const radius =
          particle.radius *
          Math.max(width, height) *
          (0.15 + depth * 0.65);

        const x =
          centerX + Math.cos(angle) * radius;

        const y =
          centerY + Math.sin(angle) * radius;

        const size =
          particle.size * (0.5 + depth);

        ctx.beginPath();

        ctx.arc(
          x,
          y,
          size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `hsla(
          ${hue + particle.radius * 65},
          90%,
          78%,
          ${particle.opacity * (0.3 + depth * 0.7)}
        )`;

        ctx.fill();
      });
    }

    function drawEnergyRings(time, hue) {
      const centerX =
        width / 2 + smoothMouseX * 100;

      const centerY =
        height / 2 + smoothMouseY * 100;

      const ringCount = width < 768 ? 5 : 9;

      for (let i = 0; i < ringCount; i++) {
        const progress =
          (i / ringCount +
            time * 0.035 +
            smoothScroll * 2) %
          1;

        const radius =
          progress *
          Math.max(width, height) *
          0.85;

        if (radius < 1) continue;

        ctx.beginPath();

        ctx.ellipse(
          centerX,
          centerY,
          radius,
          radius * 0.55,
          smoothScroll * Math.PI + time * 0.08,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle = `hsla(
          ${hue + i * 8},
          90%,
          65%,
          ${Math.sin(progress * Math.PI) * 0.16}
        )`;

        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    function drawWaves(time, hue) {
      const waveCount = width < 768 ? 2 : 4;

      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath();

        for (let x = 0; x <= width; x += 12) {
          const y =
            height * (0.25 + i * 0.17) +
            Math.sin(
              x * 0.004 +
                time * 0.6 +
                i +
                smoothScroll * 10
            ) *
              (40 + smoothScroll * 60) +
            Math.cos(
              x * 0.002 - time * 0.4
            ) *
              30;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = `hsla(
          ${hue + i * 20},
          85%,
          65%,
          0.09
        )`;

        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    function animate(timestamp) {
        handleScroll();
      const time = reducedMotion
        ? 0
        : timestamp * 0.001;

      const targetScroll = reducedMotion
        ? 0
        : scrollProgress;

      smoothScroll +=
        (targetScroll - smoothScroll) * 0.065;

      smoothMouseX +=
        (mouseX - smoothMouseX) * 0.04;

      smoothMouseY +=
        (mouseY - smoothMouseY) * 0.04;

      // Purple → Blue → Cyan → Purple
      const colorStops = [
  { position: 0.0, hue: 270 },
  { position: 0.25, hue: 220 },
  { position: 0.5, hue: 180 },
  { position: 0.75, hue: 310 },
  { position: 1.0, hue: 270 },
];

let hue = 270;

for (let i = 0; i < colorStops.length - 1; i++) {
  const start = colorStops[i];
  const end = colorStops[i + 1];

  if (
    smoothScroll >= start.position &&
    smoothScroll <= end.position
  ) {
    const progress =
      (smoothScroll - start.position) /
      (end.position - start.position);

    hue =
      start.hue +
      (end.hue - start.hue) * progress;

    break;
  }
}
      ctx.clearRect(0, 0, width, height);

      drawEnergyRings(time, hue);
      drawWaves(time, hue);
      drawParticles(time, hue);

      background.style.setProperty(
        "--background-hue",
        hue
      );

      background.style.setProperty(
        "--scroll-offset",
        `${smoothScroll * 350}px`
      );

      background.style.setProperty(
        "--scroll-rotation",
        `${smoothScroll * 180}deg`
      );

      background.style.setProperty(
        "--mouse-x",
        `${smoothMouseX * 100}px`
      );

      background.style.setProperty(
        "--mouse-y",
        `${smoothMouseY * 100}px`
      );

      if (!reducedMotion) {
        animationFrame =
          requestAnimationFrame(animate);
      }
    }

    function handleResize() {
      resize();

      if (reducedMotion) {
        animate(0);
      }
    }

    resize();

    window.addEventListener(
      "resize",
      handleResize
    );

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    if (!reducedMotion) {
      window.addEventListener(
        "mousemove",
        handleMouseMove,
        { passive: true }
      );
    }

    animationFrame =
      requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener(
        "resize",
        handleResize
      );

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      className="scroll-animated-background"
      aria-hidden="true"
    >
      <div className="space-aurora aurora-one" />

      <div className="space-aurora aurora-two" />

      <div className="space-aurora aurora-three" />

      <div className="space-grid" />

      <div className="space-orbit" />

      <canvas
        ref={canvasRef}
        className="space-particles"
      />

      <div className="space-vignette" />
    </div>
  );
}
