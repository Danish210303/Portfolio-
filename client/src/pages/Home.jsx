import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { pageTransition } from "../lib/motion.js";
import Hero from "../sections/Hero.jsx";
import About from "../sections/About.jsx";
import Experience from "../sections/Experience.jsx";
import Projects from "../sections/Projects.jsx";
import Skills from "../sections/Skills.jsx";
import AISystems from "../sections/AISystems.jsx";
import Journey from "../sections/Journey.jsx";
import Contact from "../sections/Contact.jsx";

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <motion.main
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <AISystems />
      <Journey />
      <Contact />
    </motion.main>
  );
}

