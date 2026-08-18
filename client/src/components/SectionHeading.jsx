import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      {eyebrow && (
        <span className="mb-3 inline-block font-body text-[12.5px] font-semibold uppercase tracking-[3px] text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="text-balance font-display text-[clamp(2.125rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.025em]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 font-body text-[17px] sm:text-[18px] leading-[1.7] text-muted dark:text-muted-dark max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}
