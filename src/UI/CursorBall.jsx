import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import "./CursorBall.scss";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, .card, .cert-card, .stats-item, .tech-items";

function CursorBall() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (typeof window === "undefined" || shouldReduceMotion) {
      setEnabled(false);
      return undefined;
    }

    const mediaQuery = window.matchMedia("(pointer: fine)");
    const updatePointerMatch = () => setEnabled(mediaQuery.matches);
    updatePointerMatch();

    mediaQuery.addEventListener("change", updatePointerMatch);
    return () => mediaQuery.removeEventListener("change", updatePointerMatch);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMouseMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target;
      if (target instanceof Element) {
        setIsHovering(Boolean(target.closest(INTERACTIVE_SELECTOR)));
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("blur", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("blur", handleMouseLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const scale = isPressed ? 0.75 : isHovering ? 1.55 : 1;

  return (
    <motion.div
      className={`cursor-ball ${isHovering ? "hovering" : ""}`}
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale,
      }}
      transition={{
        opacity: { duration: 0.2 },
        scale: { type: "spring", stiffness: 360, damping: 24 },
      }}
    />
  );
}

export default CursorBall;
