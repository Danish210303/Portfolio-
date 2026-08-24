import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { site } from "../data/site.js";
import MagneticButton from "../components/MagneticButton.jsx";
import { usePrefersReducedMotion } from "../hooks/useReducedMotion.js";
import {
  EXPO_OUT,
  staggerContainer,
  staggerItem,
  heroWordVariant,
  defaultViewport,
} from "../lib/motion.js";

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
          transition={{ duration: 0.45, ease: EXPO_OUT }}
          className="text-accent dark:text-accent-dark font-display font-bold tracking-tight"
        >
          {site.heroRotating[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Premium developer portrait card with seamless single-card structure */
function HeroPortrait() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.2 }}
      className="relative mx-auto w-[88%] sm:w-full max-w-[360px] sm:max-w-[430px] lg:max-w-[480px] xl:max-w-[500px]"
    >
      {/* Ambient Radial Glow */}
      <div
        className="absolute -inset-3 rounded-[36px] bg-gradient-to-tr from-accent/25 via-purple-500/15 to-transparent blur-3xl opacity-40 dark:opacity-25 -z-10"
        aria-hidden="true"
      />

      <motion.div
        animate={reduceMotion ? {} : { y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-[28px] border border-line/80 dark:border-white/10 bg-surface/50 dark:bg-surface-dark/50 shadow-soft dark:shadow-soft-dark backdrop-blur-md h-[400px] sm:h-[480px] lg:h-[520px] xl:h-[535px] w-full"
      >
        <div className="absolute inset-0 dot-field opacity-15 pointer-events-none" aria-hidden="true" />

        <img
          src="/Dani.jpeg"
          alt="Danish P — Python Full Stack Developer"
          className="h-full w-full object-cover object-[center_12%] transition-transform duration-700 hover:scale-[1.025]"
          loading="eager"
        />

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent opacity-80 pointer-events-none" />

        <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 dark:border-white/15 bg-base/90 dark:bg-base-dark/90 backdrop-blur-md px-3.5 py-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="font-body text-[12px] sm:text-[12.5px] font-semibold text-ink dark:text-ink-dark">
              Full Stack Developer
            </span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/20 dark:border-white/15 bg-base/90 dark:bg-base-dark/90 backdrop-blur-md px-3 py-1.5 shadow-sm">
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
  const line1Words = site.heroHeading[0].split(" ");
  const line2Words = site.heroHeading[1].split(" ");

  return (
    <section id="hero" className="relative overflow-hidden pt-36 sm:pt-48 pb-20 sm:pb-28">
      {/* Low-opacity Animated Gradient Glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.12, 0.22, 0.12],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 right-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-accent to-purple-600 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-page grid items-center gap-12 lg:gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {/* Availability Badge */}
          <motion.div
            variants={staggerItem}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line dark:border-white/10 bg-surface/60 dark:bg-surface-dark/60 px-3.5 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="font-body text-[12.5px] font-semibold tracking-wide text-muted dark:text-muted-dark">
              {site.availability}
            </span>
          </motion.div>

          {/* Staggered Word Entrance Headline */}
          <motion.h1 className="text-balance font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.035em] sm:tracking-[-0.04em]">
            <span className="inline-block">
              {line1Words.map((word, i) => (
                <motion.span
                  key={`line1-${i}`}
                  variants={heroWordVariant}
                  className="inline-block mr-[0.25em]"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <br />
            <span className="inline-block">
              {line2Words.map((word, i) => (
                <motion.span
                  key={`line2-${i}`}
                  variants={heroWordVariant}
                  className="inline-block mr-[0.25em]"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="mt-5 max-w-xl font-body text-[17px] sm:text-[19px] leading-[1.7] text-ink/80 dark:text-ink-dark/80 font-normal"
          >
            {site.tagline}
          </motion.p>

          <motion.p variants={staggerItem} className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight">
            <RotatingWord />
          </motion.p>

          <motion.div variants={staggerItem} className="mt-8 flex flex-wrap items-center gap-3.5">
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

