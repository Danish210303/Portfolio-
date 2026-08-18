import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/useReducedMotion.js";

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
  const springX = useSpring(x, { stiffness: 200, damping: 16, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 16, mass: 0.4 });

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
      ? "bg-ink text-base dark:bg-ink-dark dark:text-base-dark hover:opacity-90"
      : "border border-line dark:border-line-dark text-ink dark:text-ink-dark hover:border-accent/40";

  return (
    <motion.div style={{ x: springX, y: springY }} className="inline-block">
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
