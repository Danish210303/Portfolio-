import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/useReducedMotion.js";

/**
 * A restrained ambient background: a dot grid (the site's recurring
 * "node network" motif — echoed again in the AI Systems section),
 * two soft gradient blobs, and a glow that drifts gently toward the
 * cursor on pointer-capable, motion-safe devices.
 */
export default function AnimatedBackground() {
  const reduceMotion = usePrefersReducedMotion();
  const containerRef = useRef(null);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const springX = useSpring(glowX, { stiffness: 40, damping: 20, mass: 0.6 });
  const springY = useSpring(glowY, { stiffness: 40, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (reduceMotion) return;
    function handlePointerMove(e) {
      glowX.set(e.clientX);
      glowY.set(e.clientY);
    }
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [glowX, glowY, reduceMotion]);

  return (
    <div ref={containerRef} className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base dot grid */}
      <div className="absolute inset-0 dot-field text-ink/[0.05] dark:text-ink-dark/[0.06]" />

      {/* soft gradient blobs */}
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[110px]" />
      <div className="absolute top-1/3 -right-52 h-[560px] w-[560px] rounded-full bg-accent/[0.08] blur-[120px]" />

      {/* cursor-following glow (desktop, motion-safe only) */}
      {!reduceMotion && (
        <motion.div
          className="absolute h-[420px] w-[420px] rounded-full bg-accent/[0.06] blur-[90px] hidden md:block"
          style={{
            x: springX,
            y: springY,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      )}

      {/* fade to base at the very top for text legibility */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-base dark:from-base-dark to-transparent" />
    </div>
  );
}
