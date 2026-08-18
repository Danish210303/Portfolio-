import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import { aiPillars } from "../data/aiSystems.js";
import AIVoiceAgents from "../components/AIVoiceAgents.jsx";

export default function AISystems() {
  return (
    <section id="ai" className="py-24 sm:py-32 relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="AI Engineering"
          title="Where software meets AI."
          description="Voice, language, and image models wired into real product surfaces — not just notebooks."
          align="center"
        />

        {/* AI Voice Agent Fleet Showcase */}
        <AIVoiceAgents />

        {/* AI Systems Architecture Tree */}
        <div className="relative mx-auto mt-20 max-w-4xl pt-10 border-t border-line/40 dark:border-line-dark/40">
          {/* root node */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto w-fit rounded-full border border-accent/30 bg-accent/10 px-5 py-2 font-body text-[12.5px] font-semibold uppercase tracking-[3px] text-accent"
          >
            AI Applications Architecture
          </motion.div>

          {/* connecting trunk */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            style={{ originY: 0 }}
            className="mx-auto h-8 w-px bg-line dark:bg-line-dark"
          />

          <div className="grid gap-6 sm:grid-cols-3">
            {aiPillars.map((pillar, i) => (
              <motion.div key={pillar.id} className="relative">
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  style={{ originY: 0 }}
                  className="mx-auto h-6 w-px bg-line dark:bg-line-dark"
                />
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  className="rounded-xl2 border border-line dark:border-line-dark bg-surface/40 dark:bg-surface-dark/40 p-5 text-center transition-colors hover:border-accent/30"
                >
                  <h3 className="font-display text-[clamp(1.15rem,1.5vw,1.35rem)] font-semibold leading-snug">{pillar.label}</h3>
                  <p className="mt-2 font-body text-[15px] leading-[1.65] text-muted dark:text-muted-dark">
                    {pillar.detail}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {pillar.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line dark:border-line-dark px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted dark:text-muted-dark"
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
