import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { site } from "../data/site.js";
import MagneticButton from "../components/MagneticButton.jsx";
import { usePrefersReducedMotion } from "../hooks/useReducedMotion.js";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % site.heroRotating.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={site.heroRotating[index]}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="text-accent dark:text-accent-dark font-display font-bold tracking-tight"
        >
          {site.heroRotating[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Premium developer portrait card with seamless single-card structure and 70-75% portrait scale. */
function HeroPortrait() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      className="relative mx-auto w-[88%] sm:w-full max-w-[360px] sm:max-w-[430px] lg:max-w-[480px] xl:max-w-[500px]"
    >
      {/* Subtle Purple Ambient Glow Behind Card */}
      <div
        className="absolute -inset-2 rounded-[32px] bg-gradient-to-tr from-accent/20 via-purple-500/10 to-transparent blur-2xl opacity-35 dark:opacity-20 -z-10"
        aria-hidden="true"
      />

      {/* Main Single Card Container (No Inner Floating Box) */}
      <motion.div
        animate={reduceMotion ? {} : { y: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-[28px] border border-line/80 dark:border-line-dark/80 bg-surface/50 dark:bg-surface-dark/50 shadow-soft dark:shadow-soft-dark backdrop-blur-sm h-[400px] sm:h-[480px] lg:h-[520px] xl:h-[535px] w-full"
      >
        {/* Background Dot Field Overlay */}
        <div className="absolute inset-0 dot-field opacity-15 pointer-events-none" aria-hidden="true" />

        {/* Seamless Full Portrait - Occupying ~72-75% of Card Area */}
        <img
          src="/Dani.jpeg"
          alt="Danish P — Python Full Stack Developer"
          className="h-full w-full object-cover object-[center_12%] transition-transform duration-700 hover:scale-[1.02]"
          loading="eager"
        />

        {/* Subtle Bottom Vignette Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/60 via-ink/20 to-transparent opacity-80 pointer-events-none" />

        {/* Clean Glassmorphism Floating Badges */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 dark:border-line-dark/80 bg-base/85 dark:bg-base-dark/85 backdrop-blur-md px-3.5 py-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="font-body text-[12px] sm:text-[12.5px] font-semibold text-ink dark:text-ink-dark">
              Full Stack Developer
            </span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/20 dark:border-line-dark/80 bg-base/85 dark:bg-base-dark/85 backdrop-blur-md px-3 py-1.5 shadow-sm">
            <span className="font-body text-[11px] sm:text-[11.5px] font-semibold text-accent uppercase tracking-wider">
              Python · React · AI
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pb-16 sm:pb-20 pt-36 sm:pt-44">
      {/* Background Soft Purple Glow */}
      <div className="absolute top-1/3 right-1/4 -z-10 h-80 w-80 rounded-full bg-accent/10 blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="container-page grid items-center gap-12 lg:gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line dark:border-line-dark bg-surface/60 dark:bg-surface-dark/60 px-3.5 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="font-body text-[12.5px] font-semibold tracking-wide text-muted dark:text-muted-dark">{site.availability}</span>
          </motion.div>

          <motion.h1 variants={item} className="text-balance font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.035em] sm:tracking-[-0.04em]">
            {site.heroHeading[0]}
            <br />
            {site.heroHeading[1]}
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-xl font-body text-[17px] sm:text-[19px] leading-[1.7] text-ink/80 dark:text-ink-dark/80 font-normal">
            {site.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight">
            <RotatingWord />
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              as="button"
              variant="solid"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              as="button"
              variant="outline"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Let's Connect
            </MagneticButton>
            <a
              href={site.resumeUrl}
              download
              className="inline-flex h-[46px] items-center gap-1.5 px-4 rounded-full border border-transparent font-body text-[15px] font-semibold text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark transition-colors"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
          </motion.div>
        </motion.div>

        <HeroPortrait />
      </div>
    </section>
  );
}
