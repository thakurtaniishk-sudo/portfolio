
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const pointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!pointer.matches || reduced.matches) return;

    let mouseX = -100;
    let mouseY = -100;

    let ringX = -100;
    let ringY = -100;

    let frame;
    let visible = false;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;

    const handleMouseMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }

      dot.style.opacity = "1";
      ring.style.opacity = "1";
      glow.style.opacity = "1";

      dot.style.transform =
        `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      glow.style.transform =
        `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      const interactive =
        event.target instanceof Element &&
        event.target.closest(
          "a, button, input, textarea, select, [role='button']"
        );

      ring.classList.toggle(
        "cursor-hover",
        Boolean(interactive)
      );
    };

    const handleMouseLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      glow.style.opacity = "0";
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      ring.style.transform =
        `translate3d(${ringX}px, ${ringY}px, 0)`;

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);

    document.documentElement.addEventListener(
      "mouseleave",
      handleMouseLeave
    );

    window.addEventListener("blur", handleMouseLeave);

    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );

      window.removeEventListener("blur", handleMouseLeave);

      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
      <div ref={glowRef} className="cursor-glow" />
    </div>
  );
}
