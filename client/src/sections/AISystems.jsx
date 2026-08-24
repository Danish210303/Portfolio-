import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import { aiPillars } from "../data/aiSystems.js";
import { defaultViewport, EXPO_OUT } from "../lib/motion.js";

export default function AISystems() {
  return (
    <section id="ai" className="py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading
          eyebrow="AI Engineering"
          title="Where software meets AI."
          description="Voice, language, and image models wired into real product surfaces — not just notebooks."
          align="center"
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          {/* Root Node */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.55, ease: EXPO_OUT }}
            className="mx-auto w-fit rounded-full border border-accent/40 bg-accent/10 px-5 py-2 font-body text-[12.5px] font-semibold uppercase tracking-[3px] text-accent backdrop-blur-md"
          >
            AI Applications
          </motion.div>

          {/* Connecting Trunk */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={defaultViewport}
            transition={{ duration: 0.45, delay: 0.25, ease: EXPO_OUT }}
            style={{ originY: 0 }}
            className="mx-auto h-8 w-px bg-line/70 dark:bg-white/10"
          />

          <div className="grid gap-6 sm:grid-cols-3">
            {aiPillars.map((pillar, i) => (
              <motion.div key={pillar.id} className="relative">
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={defaultViewport}
                  transition={{ duration: 0.4, delay: 0.35 + i * 0.08, ease: EXPO_OUT }}
                  style={{ originY: 0 }}
                  className="mx-auto h-6 w-px bg-line/70 dark:bg-white/10"
                />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={defaultViewport}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.55, delay: 0.45 + i * 0.08, ease: EXPO_OUT }}
                  className="rounded-xl2 border border-line/70 dark:border-white/10 bg-surface/40 dark:bg-surface-dark/40 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-accent/40"
                >
                  <h3 className="font-display text-[clamp(1.15rem,1.5vw,1.35rem)] font-semibold leading-snug">{pillar.label}</h3>
                  <p className="mt-2 font-body text-[15px] leading-[1.65] text-muted dark:text-muted-dark">
                    {pillar.detail}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {pillar.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line/70 dark:border-white/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted dark:text-muted-dark"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

