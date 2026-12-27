import { useEffect, useRef, useState } from "react";
import { motion, useScroll, MotionConfig } from "motion/react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import DataLab from "./components/datalab/DataLab";
import Projects from "./components/projects/Projects";
import Beyond from "./components/beyond/Beyond";
import Contact from "./components/contact/Contact";

export default function App() {
  const { scrollYProgress } = useScroll();
  const heroRef = useRef(null);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* stockage indisponible : le thème reste en mémoire */
    }
  }, [dark]);

  return (
    <MotionConfig reducedMotion="user">
      <div className={dark ? "app dark" : "app"}>
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
        <Navbar heroRef={heroRef} dark={dark} onToggleTheme={() => setDark((current) => !current)} />
        <Hero heroRef={heroRef} />

        <About />

        <DataLab />

        <Projects />

        <Beyond />

        <Contact />
      </div>
    </MotionConfig>
  );
}
