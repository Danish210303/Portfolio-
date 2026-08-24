import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/useReducedMotion.js";

export default function CustomCursor() {
  const reduceMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 400, damping: 26 });
  const ringY = useSpring(y, { stiffness: 400, damping: 26 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isTouch = "ontouchstart" in window;
    const shouldEnable = isFinePointer && !isTouch && !reduceMotion;
    setEnabled(shouldEnable);
    document.documentElement.classList.toggle("custom-cursor", shouldEnable);
    return () => document.documentElement.classList.remove("custom-cursor");
  }, [reduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    function move(e) {
      x.set(e.clientX);
      y.set(e.clientY);
    }
    function over(e) {
      setHovering(
        Boolean(
          e.target.closest("a, button, [role='button'], input, textarea, .group")
        )
      );
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <motion.div
        className="absolute h-1.5 w-1.5 rounded-full bg-accent"
        style={{ left: x, top: y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="absolute rounded-full border border-accent/60 backdrop-blur-[1px] transition-[width,height,border-color] duration-200"
        style={{
          left: ringX,
          top: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: hovering ? 44 : 26,
          height: hovering ? 44 : 26,
        }}
      />
    </div>
  );
}

