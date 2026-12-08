import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Certifications from "./components/Certifications/Certifications";
import CursorBall from "./UI/CursorBall";
import VisitorBadge from "./UI/VisitorBadge";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <CursorBall />
        <VisitorBadge />
        <motion.div className="scroll-progress-bar" style={{ scaleX }} />
        <Header />
        <main>
          <Hero />
          <About />
          <Experience />
          <Certifications />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
