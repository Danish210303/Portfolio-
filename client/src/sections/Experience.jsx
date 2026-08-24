import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { experience } from "../data/experience.js";
import {
  staggerContainer,
  staggerItem,
  defaultViewport,
  EXPO_OUT,
} from "../lib/motion.js";

function ExperienceCard({ entry, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <motion.div variants={staggerItem} className="relative pl-10">
      <span className="absolute left-0 top-1.5 grid h-6 w-6 place-items-center rounded-full border border-line/70 dark:border-white/10 bg-base dark:bg-base-dark shadow-sm">
        <span className="h-2 w-2 rounded-full bg-accent" />
      </span>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full rounded-xl2 border border-line/70 dark:border-white/10 bg-surface/40 dark:bg-surface-dark/40 p-5 text-left backdrop-blur-sm transition-all duration-300 hover:border-accent/40 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-body text-[12.5px] font-semibold uppercase tracking-[3px] text-accent">{entry.period}</p>
            <h3 className="mt-1.5 font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold leading-snug">{entry.role}</h3>
            <p className="mt-1 flex items-center gap-1.5 font-body text-[15px] font-medium text-muted dark:text-muted-dark">
              {entry.company}
              <span aria-hidden="true">·</span>
              <MapPin className="h-3.5 w-3.5" /> {entry.location}
            </p>
          </div>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3, ease: EXPO_OUT }}>
            <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-muted dark:text-muted-dark" />
          </motion.span>
        </div>

        <p className="mt-3.5 font-body text-[17px] leading-[1.7] text-muted dark:text-muted-dark max-w-prose">{entry.summary}</p>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EXPO_OUT }}
              className="overflow-hidden"
            >
              <ul className="mt-5 space-y-4 border-t border-line/50 dark:border-white/10 pt-5">
                {entry.responsibilities.map((r) => (
                  <li key={r.text}>
                    <p className="font-body text-[16px] leading-[1.7] text-ink/90 dark:text-ink-dark/90">{r.text}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {r.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line/70 dark:border-white/10 px-2.5 py-0.5 font-mono text-[11.5px] font-medium text-muted dark:text-muted-dark"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="Where the work has happened."
          description="Tap an entry to see the responsibilities and technologies behind it."
        />

        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative mt-14 space-y-6 before:absolute before:bottom-0 before:left-3 before:top-2 before:w-px before:bg-line/70 dark:before:bg-white/10"
        >
          {experience.map((entry, i) => (
            <ExperienceCard key={entry.id} entry={entry} defaultOpen={i === 0} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

