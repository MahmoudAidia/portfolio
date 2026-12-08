import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { EASE_OUT_EXPO } from "../utils/motion";

function CountUpNumber({ target, format = false }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [displayValue, setDisplayValue] = useState(
    typeof target === "number" ? target : null
  );

  useEffect(() => {
    if (!isInView || typeof target !== "number") return undefined;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  if (typeof displayValue !== "number") {
    return <span ref={ref}>...</span>;
  }

  return (
    <span ref={ref}>
      {format ? displayValue.toLocaleString() : displayValue}
    </span>
  );
}

export default CountUpNumber;
