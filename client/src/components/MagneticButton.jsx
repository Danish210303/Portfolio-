import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/useReducedMotion.js";
import { SPRING_MICRO } from "../lib/motion.js";

export default function MagneticButton({
  as: Component = "button",
  children,
  className = "",
  variant = "solid",
  ...props
}) {
  const ref = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  function handleMouseMove(e) {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.25);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const styles =
    variant === "solid"
      ? "bg-ink text-base dark:bg-ink-dark dark:text-base-dark hover:opacity-90 shadow-soft dark:shadow-soft-dark"
      : "border border-line/70 dark:border-white/10 text-ink dark:text-ink-dark hover:border-accent/40 backdrop-blur-sm";

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={SPRING_MICRO}
      className="inline-block"
    >
      <Component
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-body text-[15px] sm:text-[16px] font-semibold tracking-tight transition-colors ${styles} ${className}`}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
}

