// Centralized Motion Design Primitives (Apple x Linear x Vercel Aesthetic)

export const EXPO_OUT = [0.16, 1, 0.3, 1];
export const EXPO_IN_OUT = [0.65, 0, 0.35, 1];

export const SPRING_MICRO = {
  type: "spring",
  stiffness: 400,
  damping: 25,
};

export const SPRING_CARD = {
  type: "spring",
  stiffness: 320,
  damping: 22,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: EXPO_OUT,
    },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: EXPO_OUT,
    },
  },
};

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EXPO_OUT,
    },
  },
};

export const staggerContainer = (staggerDelay = 0.09, initialDelay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: initialDelay,
    },
  },
});

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EXPO_OUT,
    },
  },
};

export const heroWordVariant = {
  hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      ease: EXPO_OUT,
    },
  },
};

export const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EXPO_OUT,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.35,
      ease: EXPO_IN_OUT,
    },
  },
};

export const defaultViewport = {
  once: true,
  margin: "-100px",
};
