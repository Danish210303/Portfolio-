import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import { certifications, education, journey } from "../data/journey.js";
import {
  staggerContainer,
  staggerItem,
  defaultViewport,
  EXPO_OUT,
} from "../lib/motion.js";

export default function Journey() {
  return (
    <section id="journey" className="py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading eyebrow="Developer Journey" title="From degree to deployment." />

        {/* Timeline with Staggered Reveal */}
        <motion.div
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative mt-14 pl-6"
        >
          <div className="absolute bottom-0 left-[7px] top-1 w-px bg-line/70 dark:bg-white/10" />
          <div className="space-y-8">
            {journey.map((step) => (
              <motion.div
                key={`${step.year}-${step.title}`}
                variants={staggerItem}
                className="relative flex flex-wrap items-baseline gap-x-4 gap-y-1"
              >
                <span className="absolute -left-6 top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-base dark:ring-base-dark" />
                <span className="font-body text-[12.5px] font-semibold text-accent tracking-[2px]">{step.year}</span>
                <span className="font-display text-[17px] sm:text-[18px] font-semibold">{step.title}</span>
                <span className="font-body text-[15px] sm:text-[16px] text-muted dark:text-muted-dark">{step.detail}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education + Certifications */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-display text-[clamp(1.2rem,1.6vw,1.35rem)] font-semibold">
              <GraduationCap className="h-5 w-5 text-accent" /> Education
            </h3>
            <div className="space-y-3">
              {education.map((ed) => (
                <motion.div
                  key={ed.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: EXPO_OUT }}
                  className="rounded-xl2 border border-line/70 dark:border-white/10 bg-surface/40 dark:bg-surface-dark/40 p-5 backdrop-blur-sm transition-all duration-300 hover:border-accent/40"
                >
                  <p className="font-display text-[16px] sm:text-[17px] font-semibold">{ed.degree}</p>
                  <p className="mt-1 font-body text-[14.5px] text-muted dark:text-muted-dark">{ed.institution}</p>
                  <div className="mt-2 flex items-center gap-3 font-mono text-[12px] text-muted dark:text-muted-dark">
                    <span>{ed.period}</span>
                    {ed.score && <span className="text-accent">{ed.score}</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 flex items-center gap-2 font-display text-[clamp(1.2rem,1.6vw,1.35rem)] font-semibold">
              <Award className="h-5 w-5 text-accent" /> Certifications
            </h3>
            <div className="space-y-3">
              {certifications.map((cert) => (
                <motion.div
                  key={cert.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: EXPO_OUT }}
                  className="rounded-xl2 border border-line/70 dark:border-white/10 bg-surface/40 dark:bg-surface-dark/40 p-5 backdrop-blur-sm transition-all duration-300 hover:border-accent/40"
                >
                  <p className="font-display text-[16px] sm:text-[17px] font-semibold">{cert.title}</p>
                  <p className="mt-1 font-body text-[14.5px] text-muted dark:text-muted-dark">{cert.org}</p>
                  <p className="mt-2 font-mono text-[12px] text-muted dark:text-muted-dark">{cert.period}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

